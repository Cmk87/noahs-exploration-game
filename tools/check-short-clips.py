"""Listen to the one-word clips with a speech recogniser and re-record those it cannot understand.

Piper swallows very short texts: "sheep" on its own lasts a fifth of a second and is often not
recognisable. Said at the end of a sentence the same voice is clear, so the word is recorded in a
sentence and cut out at the pause. A clip is only replaced by a take the recogniser understands.

    pip install faster-whisper
    python3 tools/check-short-clips.py --models M --lines lines.json --cache C --language en --part 0/4
    python3 tools/build-voice-pack.py ...        # puts the new clips into the pack
"""
import argparse
import json
import re
import time
from hashlib import sha256
from pathlib import Path

import av
import lameenc
import numpy as np
import onnxruntime
from faster_whisper import WhisperModel
from piper import PiperConfig, PiperVoice, SynthesisConfig

CARRIERS = {"en": ("Now say this word: {}.", "Listen to this one: {}!"),
            "de": ("Jetzt sag dieses Wort: {}.", "Hör dir das an: {}!"),
            "nb": ("Nå sier vi dette ordet: {}.", "Hør på dette: {}!")}

p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
p.add_argument("--models", required=True, type=Path)
p.add_argument("--lines", required=True, type=Path)
p.add_argument("--cache", required=True, type=Path)
p.add_argument("--language", required=True, choices=CARRIERS)
p.add_argument("--longest", type=int, default=9, help="longest word to check, in letters")
p.add_argument("--part", default="0/1")
p.add_argument("--known", type=Path, help="an older voice-pack/index.js: words recorded there are not checked again")
p.add_argument("--whisper", default="small")
p.add_argument("--whisper-dir")
a = p.parse_args()
part, parts = map(int, a.part.split("/"))
known = {}
if a.known:
    text = a.known.read_text(encoding="utf-8")
    known = json.loads(text[text.index("{"):text.rindex("}") + 1]).get(a.language, {})
words = [t for t in json.loads(a.lines.read_text(encoding="utf-8-sig"))[a.language]
         if t not in known and re.fullmatch(rf"[^\W\d_]{{3,{a.longest}}}[!?.]?", t)][part::parts]
if not words:
    print(a.language, "no words to check")
    raise SystemExit

options = onnxruntime.SessionOptions()
options.intra_op_num_threads = options.inter_op_num_threads = 1
model = a.models / f"{a.language}.onnx"
voice = PiperVoice(onnxruntime.InferenceSession(str(model), sess_options=options, providers=["CPUExecutionProvider"]),
                   PiperConfig.from_dict(json.loads(model.with_suffix(".onnx.json").read_text(encoding="utf-8"))))
rate = voice.config.sample_rate
ears = WhisperModel(a.whisper, device="cpu", compute_type="int8", cpu_threads=1, download_root=a.whisper_dir)


def sounds(text):
    """What the text sounds like, so that "boar" and "bore", or "seven" and "7", count as the same."""
    text = re.sub(r"[^\w\s]", "", text.lower()).strip()
    return re.sub(r"[ˈˌː\s]", "", "".join("".join(s) for s in voice.phonemize(text))) if text else ""


def heard(audio):
    x = np.interp(np.arange(0, len(audio), rate / 16000), np.arange(len(audio)), audio)
    x = np.concatenate([np.zeros(8000), x, np.zeros(8000)]).astype("float32")
    found, _ = ears.transcribe(x, language={"nb": "no"}.get(a.language, a.language), beam_size=1, temperature=0,
                               without_timestamps=True, max_new_tokens=12)
    return " ".join(s.text for s in found).strip()


def load(file):
    resampler, out = av.AudioResampler(format="s16", layout="mono", rate=rate), []
    with av.open(str(file)) as c:
        for frame in c.decode(audio=0):
            out += [x.to_ndarray().reshape(-1) for x in resampler.resample(frame)]
    return np.concatenate(out).astype("float32") / 32768


def say(text, scale):
    return np.concatenate([np.frombuffer(c.audio_int16_bytes, dtype=np.int16)
                           for c in voice.synthesize(text, syn_config=SynthesisConfig(length_scale=scale))]).astype("float32") / 32768


def last_word(audio):
    """Everything after the longest pause in the second half, or None without a clear pause."""
    f = rate // 100
    level = np.array([np.sqrt((audio[i:i + f] ** 2).mean()) for i in range(0, len(audio) - f, f)])
    loud = np.where(level > 0.012)[0]
    gap, start = max(((y - x, y) for x, y in zip(loud, loud[1:]) if y > len(level) * .4), default=(0, 0))
    if gap < 10:
        return None
    out = audio[(start - min(9, gap // 2)) * f:].copy()     # keep the quiet beginning of f, s and h
    fade = int(rate * .01)
    out[:fade] *= np.linspace(0, 1, fade)
    return out


def takes(word):
    bare = word.strip("!?. ")
    for scale in (1.2, 1.35):
        for carrier in CARRIERS[a.language]:
            yield last_word(say(carrier.format(bare), scale))
    yield say(bare.capitalize() + ".", 1.5)


def write(file, audio):
    encoder = lameenc.Encoder()
    encoder.set_bit_rate(48)
    encoder.set_in_sample_rate(rate)
    encoder.set_channels(1)
    encoder.set_quality(3)
    data = encoder.encode((np.clip(audio, -1, 1) * 32767).astype(np.int16).tobytes()) + encoder.flush()
    file.write_bytes(data)


ledger = a.cache / f"checked-{a.language}-{part}-{parts}.json"
done = json.loads(ledger.read_text(encoding="utf-8")) if ledger.exists() else {}
began = time.time()
for n, word in enumerate(words):
    file = a.cache / (sha256(f"v1\0{a.language}\0{word}".encode()).hexdigest() + ".mp3")
    if word in done or not file.exists():
        continue
    want, first = sounds(word), heard(load(file))
    done[word] = ["ok"] if sounds(first) == want else ["unclear", first]
    if done[word][0] != "ok":
        for take in takes(word):
            if take is not None and sounds(heard(take)) == want:
                write(file, take)
                done[word][0] = "replaced"
                break
    if n % 20 == 0:
        ledger.write_text(json.dumps(done, ensure_ascii=False), encoding="utf-8")
        print(f"{a.language} {part}/{parts}: {n}/{len(words)} after {time.time() - began:.0f} s", flush=True)
ledger.write_text(json.dumps(done, ensure_ascii=False), encoding="utf-8")
state = [x[0] for x in done.values()]
print(a.language, "finished:", {s: state.count(s) for s in ("ok", "replaced", "unclear")}, flush=True)
