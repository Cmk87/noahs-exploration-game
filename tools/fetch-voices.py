"""Download the pinned local preview voices and their configuration files."""
import argparse
from pathlib import Path
from urllib.request import urlretrieve

PIPER = "https://huggingface.co/rhasspy/piper-voices/resolve/670c4b326e8dfbdbbe6c14a9c5f56d4bb93dcd05/"
MODELS = {
    "de": "https://huggingface.co/Thorsten-Voice/Piper-Thorsten-CC0/resolve/"
          "9beb8542b91ec176ad58adbf9f6085f96b6caa17/onnx/de_DE-thorsten_cc0-medium",
    "en": PIPER + "en/en_US/ljspeech/high/en_US-ljspeech-high",
    "nb": PIPER + "no/no_NO/talesyntese/medium/no_NO-talesyntese-medium",
}

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    args.destination.mkdir(parents=True, exist_ok=True)
    for language, base in MODELS.items():
        for suffix in (".onnx", ".onnx.json"):
            output = args.destination / (language + suffix)
            if output.exists():
                continue
            incoming = output.with_suffix(output.suffix + ".part")
            print(f"Downloading {language}{suffix}", flush=True)
            urlretrieve(base + suffix, incoming)
            incoming.replace(output)
