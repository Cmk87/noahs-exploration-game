"""Serve Little Explorer and synthesize speech on this computer."""
import argparse
from functools import lru_cache, partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import io
import json
from pathlib import Path
import re
from threading import Lock
from urllib.parse import parse_qs, urlsplit
import wave

import lameenc
import onnxruntime
from piper import PiperVoice, SynthesisConfig

GAME = Path(__file__).resolve().parents[1]
LABELS = {"de": "Thorsten", "en": "LJ Speech", "nb": "Talesyntese"}


class VoiceBank:
    def __init__(self, models):
        self.models = models
        self.voices = {}
        self.locks = {language: Lock() for language in LABELS}

    def available(self):
        return {language: name for language, name in LABELS.items()
                if (self.models / (language + ".onnx")).is_file()
                and (self.models / (language + ".onnx.json")).is_file()}

    @lru_cache(maxsize=256)
    def speak(self, language, text, speed):
        with self.locks[language]:
            if language not in self.voices:
                model = self.models / (language + ".onnx")
                voice = PiperVoice.load(model)
                options = onnxruntime.SessionOptions()
                options.intra_op_num_threads = 2
                options.inter_op_num_threads = 1
                voice.session = onnxruntime.InferenceSession(
                    str(model), sess_options=options, providers=["CPUExecutionProvider"]
                )
                self.voices[language] = voice
            result = io.BytesIO()
            timing = SynthesisConfig(length_scale=1.09 * 0.8 / speed)
            with wave.open(result, "wb") as stream:
                self.voices[language].synthesize_wav(text, stream, syn_config=timing)
            result.seek(0)
            with wave.open(result, "rb") as stream:
                encoder = lameenc.Encoder()
                encoder.set_bit_rate(64)
                encoder.set_in_sample_rate(stream.getframerate())
                encoder.set_channels(1)
                encoder.set_quality(2)
                frames = encoder.encode(stream.readframes(stream.getnframes()))
                return frames + encoder.flush()


class PreviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, bank, **kwargs):
        self.bank = bank
        super().__init__(*args, directory=str(GAME), **kwargs)

    def send_bytes(self, content_type, payload):
        total = len(payload)
        byte_range = re.fullmatch(r"bytes=(\d+)-(\d*)", self.headers.get("Range", ""))
        if byte_range and content_type == "audio/mpeg":
            start = int(byte_range[1])
            end = min(int(byte_range[2]), total - 1) if byte_range[2] else total - 1
            if start > end:
                self.send_response(416)
                self.send_header("Content-Range", f"bytes */{total}")
                self.end_headers()
                return
            self.send_response(206)
            self.send_header("Content-Range", f"bytes {start}-{end}/{total}")
            self.send_header("Accept-Ranges", "bytes")
            payload = payload[start:end + 1]
        else:
            self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        try:
            self.wfile.write(payload)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass

    def do_GET(self):
        url = urlsplit(self.path)
        if url.path == "/_voice/status":
            payload = json.dumps(self.bank.available()).encode("utf-8")
            return self.send_bytes("application/json", payload)
        if url.path == "/_voice/play":
            fields = parse_qs(url.query)
            return self.voice({name: values[0] for name, values in fields.items()})
        return super().do_GET()

    def do_POST(self):
        if self.path != "/_voice/say":
            return self.send_error(404)
        origin = self.headers.get("Origin")
        if origin and origin != "http://" + self.headers.get("Host", ""):
            return self.send_error(403)
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if not 0 < size <= 4096:
                raise ValueError
            request = json.loads(self.rfile.read(size))
        except (TypeError, ValueError):
            return self.send_error(400)
        self.voice(request)

    def voice(self, request):
        try:
            language, text = request["language"], request["text"].strip()
            speed = float(request["speed"])
            if language not in self.bank.available() or not 0 < len(text) <= 800 or not 0.35 <= speed <= 1.3:
                raise ValueError
        except (TypeError, ValueError, KeyError, AttributeError):
            return self.send_error(400)
        try:
            payload = self.bank.speak(language, text, round(speed, 2))
        except RuntimeError:
            return self.send_error(503)
        self.send_bytes("audio/mpeg", payload)

    def log_message(self, fmt, *args):
        pass


class PreviewServer(ThreadingHTTPServer):
    # Startup loads the page and fills the offline cache concurrently.
    request_queue_size = 128


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--models", required=True, type=Path)
    parser.add_argument("--port", type=int, default=4173)
    args = parser.parse_args()
    bank = VoiceBank(args.models.resolve())
    handler = partial(PreviewHandler, bank=bank)
    print(f"Little Explorer at http://127.0.0.1:{args.port}/. Voices: {', '.join(bank.available())}", flush=True)
    with PreviewServer(("127.0.0.1", args.port), handler) as server:
        server.serve_forever()
