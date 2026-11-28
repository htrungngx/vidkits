"""Bridge for the `edge` engine: one line of text -> mp3 + word times.

Runs Microsoft Edge online voices through the Python `edge-tts` package
(>= 7.3.0), which speaks the service's Sec-MS-GEC v2 handshake. The JS
`edge-tts-universal` (1.4.0) still sends v1 and gets 403 since Oct 2026
(rany2/edge-tts#490, travisvn/edge-tts-universal#28).

Usage: .venv-edge/bin/python edge_bridge.py --voice V --out FILE.mp3 < text
Prints one JSON object to stdout: {"words": [{"start": s, "end": s}, ...]}.
Setup: python3 -m venv .venv-edge && .venv-edge/bin/pip install "edge-tts==7.3.1"
"""

import argparse
import asyncio
import json
import sys

import edge_tts


async def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", required=True)
    ap.add_argument("--out", required=True)
    args = ap.parse_args()
    text = sys.stdin.read().strip()
    if not text:
        raise SystemExit("edge_bridge: empty text")
    comm = edge_tts.Communicate(text, args.voice, boundary="WordBoundary")
    words = []
    got_audio = False
    with open(args.out, "wb") as f:
        async for ch in comm.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
                got_audio = True
            elif ch["type"] == "WordBoundary":
                # offsets are in 100 ns ticks
                words.append({"start": ch["offset"] / 1e7, "end": (ch["offset"] + ch["duration"]) / 1e7})
    if not got_audio:
        raise SystemExit("edge_bridge: no audio received")
    json.dump({"words": words}, sys.stdout)


asyncio.run(main())
