"""Pack all recordings into about a hundred larger files for "Download everything".

25,000 single files take very long because every one is its own request; these hold the same clips.
The files are a snapshot: a few new lines later on stay single files ("loose"), so a small text change
does not add megabytes to the repository. The snapshot is made anew once too many lines are loose.

    python3 tools/build-voice-bundles.py [--fresh]

File format: 4 bytes length of the header (big endian), header {name: [start, length]}, then the clips.
"""
import json
import sys
from hashlib import sha256
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PACK, OUT, LIST = ROOT / "voice-pack", ROOT / "voice-pack/all", ROOT / "voice-pack/bundles.json"
PARTS = {"de": 32, "en": 32, "nb": 32, "town": 4}
TOO_MANY = 500


def names(file):
    text = file.read_text(encoding="utf-8")
    return json.loads(text[text.index("{"):text.rindex("}") + 1])


def part(name, language):   # the same sum is in js/lock.js
    return int(name.split("-")[-1][:2], 16) * PARTS[language] // 256


def header(file):
    data = file.read_bytes()
    size = int.from_bytes(data[:4], "big")
    return json.loads(data[4:4 + size])


clips = {language: {n: PACK / n for n in bank.values()} for language, bank in names(PACK / "index.js").items()}
clips["town"] = {f"{n}.mp3": ROOT / "town-audio" / f"{n}.mp3" for n in names(ROOT / "town-audio/index.js").values()}
old = json.loads(LIST.read_text(encoding="utf-8")) if LIST.exists() else None
result = {"parts": PARTS, "bundles": {}, "loose": {}}
OUT.mkdir(exist_ok=True)
for language, files in clips.items():
    if old and "--fresh" not in sys.argv:
        packed = {n for file, _ in old["bundles"].get(language, []) for n in header(OUT / file)}
        loose = sorted(set(files) - packed)
        if packed and len(loose) <= TOO_MANY:
            result["bundles"][language], result["loose"][language] = old["bundles"][language], loose
            continue
    bundles = []
    for i in range(PARTS[language]):
        index, body = {}, bytearray()
        for name in sorted(n for n in files if part(n, language) == i):
            data = files[name].read_bytes()
            index[name] = [len(body), len(data)]
            body += data
        head = json.dumps(index, separators=(",", ":")).encode()
        data = len(head).to_bytes(4, "big") + head + bytes(body)
        file = f"{language}-{i}-{sha256(data).hexdigest()[:12]}.bin"
        (OUT / file).write_bytes(data)
        bundles.append([file, len(data)])
    result["bundles"][language], result["loose"][language] = bundles, []
current = {file for bank in result["bundles"].values() for file, _ in bank}
for file in OUT.glob("*.bin"):
    if file.name not in current:
        file.unlink()
LIST.write_text(json.dumps(result, separators=(",", ":")), encoding="utf-8")
print({k: (len(v), round(sum(b for _, b in v) / 1e6), len(result["loose"][k])) for k, v in result["bundles"].items()})
