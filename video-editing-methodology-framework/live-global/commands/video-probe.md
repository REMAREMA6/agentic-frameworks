---
description: Probe a media file for real, readable facts. The first step of any edit.
---

# video-probe

Read a media file's actual properties. This is the first step of every edit: never assume a
frame rate, a duration, a resolution, or a codec.

Converted from the standalone `tools/probe` script. Nothing is installed globally and nothing is
called by an absolute path — the probe logic runs here, in this block, whenever you run it.

## Run

Run the block below with the media file path in place of `<media_file>`:

```bash
python3 - <media_file> <<'PY'
#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import os
import subprocess
import sys

FFPROBE = os.environ.get("FFPROBE", "/usr/bin/ffprobe")


def run_ffprobe(path, binary):
    args = [
        binary,
        "-v", "error",
        "-print_format", "json",
        "-show_format",
        "-show_streams",
        path,
    ]
    proc = subprocess.run(args, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(proc.stderr.strip() or f"ffprobe failed on {path}")
    return json.loads(proc.stdout)


def parse_rational(value, default=None):
    if not value or value == "N/A":
        return default
    try:
        num, den = value.split("/")
        num, den = float(num), float(den)
        if den == 0:
            return default
        return round(num / den, 6)
    except (ValueError, ZeroDivisionError):
        return default


def probe(path, binary=FFPROBE):
    data = run_ffprobe(path, binary)
    fmt = data.get("format", {})
    duration = None
    try:
        duration = float(fmt.get("duration"))
    except (TypeError, ValueError):
        duration = None

    streams = []
    max_stream_duration = None
    for i, s in enumerate(data.get("streams", [])):
        codec_type = s.get("codec_type")
        sdur = None
        try:
            sdur = float(s.get("duration"))
        except (TypeError, ValueError):
            sdur = None
        if sdur is not None:
            max_stream_duration = sdur if max_stream_duration is None else max(max_stream_duration, sdur)

        if codec_type == "video":
            fps = parse_rational(s.get("avg_frame_rate"))
            if fps is None:
                fps = parse_rational(s.get("r_frame_rate"))
            streams.append({
                "index": s.get("index"),
                "type": "video",
                "codec": s.get("codec_name"),
                "codec_long_name": s.get("codec_long_name"),
                "width": s.get("width"),
                "height": s.get("height"),
                "fps": fps,
                "pix_fmt": s.get("pix_fmt"),
                "duration_seconds": sdur,
                "avg_frame_rate": s.get("avg_frame_rate"),
            })
        elif codec_type == "audio":
            streams.append({
                "index": s.get("index"),
                "type": "audio",
                "codec": s.get("codec_name"),
                "codec_long_name": s.get("codec_long_name"),
                "sample_rate": s.get("sample_rate"),
                "channels": s.get("channels"),
                "duration_seconds": sdur,
            })
        else:
            streams.append({
                "index": s.get("index"),
                "type": codec_type,
                "codec": s.get("codec_name"),
                "codec_long_name": s.get("codec_long_name"),
                "duration_seconds": sdur,
            })

    if duration is None:
        duration = max_stream_duration

    video = next((s for s in streams if s["type"] == "video"), None)
    audio = next((s for s in streams if s["type"] == "audio"), None)

    return {
        "file": os.path.abspath(path),
        "duration_seconds": duration,
        "format": {
            "format_name": fmt.get("format_name"),
            "format_long_name": fmt.get("format_long_name"),
            "size_bytes": fmt.get("size"),
        },
        "streams": streams,
        "video": video,
        "audio": audio,
    }


def main():
    parser = argparse.ArgumentParser(
        prog="probe",
        description="Media ground truth via ffprobe. Emits JSON to stdout.\n"
                    "Schema (stable):\n"
                    "  file: absolute path probed\n"
                    "  duration_seconds: format duration, or max stream duration when format has none\n"
                    "  format: {format_name, format_long_name, size_bytes}\n"
                    "  streams: per-stream {index, type, codec, codec_long_name, ...}\n"
                    "           video adds {width, height, fps, pix_fmt, avg_frame_rate}\n"
                    "           audio adds {sample_rate, channels}\n"
                    "  video: first video stream (or null)\n"
                    "  audio: first audio stream (or null)\n"
                    "Exit 0 on success; non-zero with a clear message if the file cannot be read.",
    )
    parser.add_argument("media_file", help="path to the media file to probe")
    parser.add_argument("--ffprobe", default=None,
                        help="override the ffprobe binary (default " + FFPROBE + ")")
    args = parser.parse_args()

    ffprobe = args.ffprobe or FFPROBE

    if not os.path.isfile(args.media_file):
        print(f"probe: error: file does not exist: {args.media_file}", file=sys.stderr)
        return 2

    try:
        result = probe(args.media_file, ffprobe)
    except RuntimeError as exc:
        print(f"probe: error: cannot read media: {exc}", file=sys.stderr)
        return 1

    sys.stdout.write(json.dumps(result, indent=2))
    sys.stdout.write("\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
PY
```

Optional: add `--ffprobe <path>` after the media file to point at a different `ffprobe` binary.

## Read the output

The probe emits one JSON object. Read its real facts:

| Field | What it is |
|---|---|
| `duration_seconds` | the format duration, or the max stream duration when the format has none |
| `format.format_name` | container (e.g. `mov,mp4,m4a`) |
| `video`/`audio` | the first stream of each type, or `null` when absent |
| `video.width`/`height`/`fps` | the true picture geometry and frame rate |

Exit 0 on success. If the file cannot be read, the command says why and exits non-zero.

## Semantics

- **You run it, nothing watches.** No hook fires, no process triggers on its own.
- The block only reads the media file — it never writes to it.
- If `ffprobe` is not at `/usr/bin/ffprobe`, set `FFPROBE` in the environment or pass `--ffprobe`.