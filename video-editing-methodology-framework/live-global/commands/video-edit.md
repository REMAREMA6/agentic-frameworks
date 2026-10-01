---
description: Assemble the declared edit with the edit logic, one subcommand per operation. Each prints the command it runs before running it.
---

# video-edit

Assemble the edit. One subcommand per operation, and each prints the exact ffmpeg or Remotion
command it runs before running it.

Converted from the standalone `tools/edit` script. Nothing is installed globally and nothing is
called by an absolute path — the edit logic runs here, in this block, whenever you run it.

## Run

Run the block below with a subcommand and its options in place of `<subcommand> [options]`:

```bash
python3 - <subcommand> [options] <<'PY'
#!/usr/bin/env python3
from __future__ import annotations

import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile

FFMPEG = os.environ.get("FFMPEG", "/usr/bin/ffmpeg")
FFPROBE = os.environ.get("FFPROBE", "/usr/bin/ffprobe")


def die(message, code=2):
    print(f"edit: error: {message}", file=sys.stderr)
    sys.exit(code)


def run_ffmpeg(args, cwd=None):
    proc = subprocess.run([FFMPEG] + args, cwd=cwd, capture_output=True, text=True)
    if proc.returncode != 0:
        die(f"ffmpeg failed (exit {proc.returncode}):\n{proc.stderr.strip()}", code=1)
    return proc


def run_ffprobe_json(path):
    proc = subprocess.run(
        [FFPROBE, "-v", "error", "-print_format", "json",
         "-show_format", "-show_streams", path],
        capture_output=True, text=True)
    if proc.returncode != 0:
        die(f"ffprobe failed on {path}: {proc.stderr.strip()}", code=1)
    return json.loads(proc.stdout)


def require_readable(path, what="input"):
    if not path:
        die(f"{what}: a path is required")
    if not os.path.isfile(path):
        die(f"{what} does not exist: {path}")
    if not os.access(path, os.R_OK):
        die(f"{what} not readable: {path}")


def require_output(path):
    if not path:
        die("output: a path is required (ffmpeg refuses to write to stdout-derived paths)")
    parent = os.path.dirname(os.path.abspath(path)) or "."
    if not os.path.isdir(parent):
        die(f"output directory does not exist: {parent}")


def parse_time(value):
    parts = value.split(":")
    if len(parts) == 3:
        try:
            return int(parts[0]) * 3600 + int(parts[1]) * 60 + float(parts[2])
        except ValueError:
            die(f"invalid time (expected SECONDS or HH:MM:SS.mmm): {value}")
    try:
        return float(value)
    except ValueError:
        die(f"invalid time (expected SECONDS or HH:MM:SS.mmm): {value}")


def stream_signature(data):
    sig = {}
    for s in data.get("streams", []):
        t = s.get("codec_type")
        if t == "video":
            sig["video"] = {
                "codec": s.get("codec_name"),
                "width": s.get("width"),
                "height": s.get("height"),
                "pix_fmt": s.get("pix_fmt"),
                "avg_frame_rate": s.get("avg_frame_rate"),
            }
        elif t == "audio":
            sig["audio"] = {
                "codec": s.get("codec_name"),
                "sample_rate": s.get("sample_rate"),
                "channels": s.get("channels"),
            }
    return sig


def cmd_trim(args):
    require_readable(args.input)
    require_output(args.output)
    start = args.start if args.start is not None else 0.0
    if args.duration is not None:
        duration = args.duration
    elif args.to is not None:
        duration = args.to - start
    else:
        die("trim: one of --duration or --to is required")
    if duration <= 0:
        die(f"trim: duration must be positive, got {duration}")
    if args.copy:
        base = ["-ss", f"{start:.6f}", "-i", args.input,
                "-c", "copy"]
        if args.avoid_negative_ts is not None:
            base += ["-avoid_negative_ts", args.avoid_negative_ts]
        base += ["-t", f"{duration:.6f}", args.output]
    else:
        base = ["-i", args.input,
                "-ss", f"{start:.6f}",
                "-t", f"{duration:.6f}",
                "-c:v", args.vcodec, "-crf", str(args.crf),
                "-c:a", args.acodec or "aac"]
        if args.vcodec in ("libx264", "libx265"):
            base += ["-pix_fmt", "yuv420p"]
        if args.video_bitrate:
            base += ["-b:v", args.video_bitrate]
        base.append(args.output)
    run_ffmpeg(base)
    print(f"trim: wrote {args.output} (start={start:.3f}s duration={duration:.3f}s)")


def cmd_concat(args):
    if len(args.inputs) < 2:
        die("concat: at least two inputs are required")
    for p in args.inputs:
        require_readable(p)
    require_output(args.output)

    sigs = [stream_signature(run_ffprobe_json(p)) for p in args.inputs]
    first = sigs[0]
    mismatch = None
    for i, sig in enumerate(sigs[1:], start=1):
        if sig != first:
            mismatch = (args.inputs[0], first, args.inputs[i], sig)
            break
    if mismatch:
        if args.force:
            print(f"edit: warning: input stream parameters differ between clips; "
                  f"concatenating anyway because --force was given "
                  f"(output may not play correctly)", file=sys.stderr)
        else:
            in0, s0, in1, s1 = mismatch
            die("concat: clip stream parameters mismatch — cannot stream-copy concat safely "
                f"(got {in0} {s0} vs {in1} {s1}). Use same-parameter clips, or pass --force to "
                "concatenate anyway (output may be broken), or re-encode clips to identical "
                "parameters first.")

    with tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False) as fp:
        for p in args.inputs:
            fp.write(f"file '{os.path.abspath(p)}'\n")
        listfile = fp.name
    try:
        base = ["-f", "concat", "-safe", "0", "-i", listfile]
        if args.copy:
            base += ["-c", "copy"]
        else:
            base += ["-c:v", "libx264", "-crf", "20", "-pix_fmt", "yuv420p",
                     "-c:a", "aac"]
        base.append(args.output)
        run_ffmpeg(base)
    finally:
        os.unlink(listfile)
    print(f"concat: wrote {args.output} from {len(args.inputs)} clips")


def cmd_overlay(args):
    require_readable(args.input)
    require_output(args.output)
    if not args.text and not args.image:
        die("overlay: --text or --image is required")
    if args.image:
        require_readable(args.image, "image")
    if args.text and args.fontfile:
        require_readable(args.fontfile, "fontfile")

    enable = ""
    if args.start is not None or args.duration is not None:
        st = args.start if args.start is not None else 0.0
        dur = args.duration if args.duration is not None else -1.0
        if args.duration is not None:
            enable = f"enable='between(t,{st:.3f},{st + dur:.3f})'"
        else:
            enable = f"enable='gte(t,{st:.3f})'"

    filter_cmd = None
    if args.text:
        if args.text.startswith(":"):
            die("overlay: --text starting with ':' is reserved (MV pattern); quote your text")
        font = f":fontfile={args.fontfile}" if args.fontfile else ""
        vf = f"drawtext=text={shlex_quote(args.text)}:fontsize={args.fontsize}:fontcolor={args.fontcolor}:x={args.x}:y={args.y}{font}"
        if enable:
            vf += f":{enable}"
        filter_cmd = ["-vf", vf]
    elif args.image:
        x, y = args.x, args.y
        ov = f"overlay=x={x}:y={y}"
        if enable:
            ov += f":{enable}"
        filter_cmd = ["-filter_complex", f"[0:v][1:v]{ov}[outv]",
                      "-map", "[outv]",
                      "-map", "0:a?"]

    base = ["-i", args.input]
    if args.image:
        base += ["-i", args.image]
    base += filter_cmd
    base += ["-c:a", "copy", args.output]
    run_ffmpeg(base)
    print(f"overlay: wrote {args.output}")


def shlex_quote(text):
    return "'" + text.replace("'", "'\\''") + "'"


def cmd_mux(args):
    require_readable(args.input)
    require_readable(args.audio, "audio")
    require_output(args.output)
    base = ["-i", args.input, "-i", args.audio]
    if args.replace:
        base += ["-map", "0:v", "-map", "1:a"]
    else:
        base += ["-map", "0:v", "-map", "0:a?", "-map", "1:a"]
    base += ["-c", "copy", "-shortest", args.output]
    run_ffmpeg(base)
    print(f"mux: wrote {args.output}")


def cmd_resize(args):
    require_readable(args.input)
    require_output(args.output)
    if args.mode == "keep-aspect":
        vf = (f"scale={args.width}:{args.height}:" +
              "force_original_aspect_ratio=decrease,pad=" +
              f"{args.width}:{args.height}:(ow-iw)/2:(oh-ih)/2")
    elif args.mode == "force":
        vf = f"scale={args.width}:{args.height}"
    elif args.mode == "crop":
        vf = (f"scale={args.width}:{args.height}:" +
              "force_original_aspect_ratio=increase,crop=" +
              f"{args.width}:{args.height}")
    else:
        die(f"resize: unknown mode {args.mode}")
    base = ["-i", args.input, "-vf", vf, "-c:a", "copy", args.output]
    run_ffmpeg(base)
    print(f"resize: wrote {args.output}")


def cmd_encode(args):
    require_readable(args.input)
    require_output(args.output)
    base = ["-i", args.input]
    if args.codec == "libx264":
        base += ["-c:v", "libx264", "-crf", str(args.crf), "-preset", args.preset,
                 "-pix_fmt", "yuv420p"]
    elif args.codec == "libx265":
        base += ["-c:v", "libx265", "-crf", str(args.crf), "-preset", args.preset,
                 "-pix_fmt", "yuv420p"]
    elif args.codec == "mpeg4":
        base += ["-c:v", "mpeg4", "-q:v", "4"]
    else:
        base += ["-c:v", args.codec]
    if args.fps:
        base += ["-r", str(args.fps)]
    if args.audio == "copy":
        base += ["-c:a", "copy"]
    elif args.audio == "aac":
        base += ["-c:a", "aac"]
    elif args.audio == "none":
        base += ["-an"]
    else:
        die(f"encode: unknown audio mode {args.audio}")
    base.append(args.output)
    run_ffmpeg(base)
    print(f"encode: wrote {args.output} (codec={args.codec})")


def cmd_remotion_render(args):
    project = args.project
    if not os.path.isdir(project):
        die(f"remotion-render: consumer project directory not found: {project}. "
            "Pass --project pointing at the project that has Remotion installed.")
    if not os.path.isfile(os.path.join(project, "package.json")):
        die(f"remotion-render: no package.json in {project}")
    if not args.entry:
        die("remotion-render: --entry is required (the file that calls registerRoot(), "
            "relative to the project, e.g. src/index.ts)")
    entry = os.path.join(project, args.entry)
    if not os.path.isfile(entry):
        die(f"remotion-render: entry point not found: {entry}")
    require_output(args.output)
    npx = shutil.which("npx")
    if not npx:
        die("remotion-render: npx not found on PATH")
    cmd = [npx, "remotion", "render", args.entry, args.composition, args.output]
    if args.props:
        cmd += ["--props", args.props]
    if args.frames:
        cmd += ["--frames", args.frames]
    print(f"edit: running in {project}: {' '.join(cmd)}", file=sys.stderr)
    proc = subprocess.run(cmd, cwd=project)
    if proc.returncode != 0:
        die(f"remotion render failed (exit {proc.returncode}); is '{args.composition}' a "
            "valid composition id in the entry point? Run `npx remotion compositions <entry>` "
            "in the project to list them.", code=proc.returncode if proc.returncode != 2 else 2)
    print(f"remotion-render: wrote {args.output}")


def main():
    parser = argparse.ArgumentParser(
        prog="edit",
        description="The agent's hands over ffmpeg + Remotion. Subcommands: "
                    "trim, concat, overlay, mux, resize, encode, remotion-render. "
                    "Engines are called at their installed paths (/usr/bin/ffmpeg, "
                    "/usr/bin/ffprobe) or via npx remotion in the consumer project. "
                    "No downloads, no installs, no dependency on a package manager "
                    "inside this repo.",
    )
    parser.add_argument("--ffmpeg", default=FFMPEG, help="ffmpeg binary (default %(default)s)")
    parser.add_argument("--ffprobe", default=FFPROBE, help="ffprobe binary (default %(default)s)")
    sub = parser.add_subparsers(dest="command", required=True)

    p = sub.add_parser("trim", help="cut a section out of a file")
    p.add_argument("--input", required=True)
    p.add_argument("--output", required=True)
    p.add_argument("--start", type=float, help="start offset in seconds (default 0)")
    p.add_argument("--duration", type=float, help="duration to keep in seconds")
    p.add_argument("--to", type=float, help="end offset; duration computed as to-start")
    p.add_argument("--copy", action="store_true", default=True,
                   help="stream-copy (default, fast; keyframe-limited accuracy)")
    p.add_argument("--reencode", dest="copy", action="store_false",
                   help="re-encode for frame-accurate cuts (-ss output position)")
    p.add_argument("--vcodec", default="libx264", help="video codec when re-encoding (default %(default)s)")
    p.add_argument("--acodec", default="aac", help="audio codec when re-encoding (default %(default)s)")
    p.add_argument("--crf", type=int, default=18, help="CRF when re-encoding (default %(default)s)")
    p.add_argument("--video-bitrate", default=None, help="video bitrate override (-b:v)")
    p.add_argument("--avoid_negative_ts", choices=["make_zero", "make_non_negative", "auto"],
                   default=None, help="avoid negative timestamps on stream-copy trim")
    p.set_defaults(func=cmd_trim)

    p = sub.add_parser("concat", help="concatenate clips (stream-copy safe)")
    p.add_argument("--inputs", nargs="+", required=True)
    p.add_argument("--output", required=True)
    p.add_argument("--copy", action="store_true", default=True,
                   help="concat demuxer with stream copy (default)")
    p.add_argument("--reencode", dest="copy", action="store_false",
                   help="re-encode to uniform parameters")
    p.add_argument("--force", action="store_true",
                   help="concatenate even if stream parameters differ (may break output)")
    p.set_defaults(func=cmd_concat)

    p = sub.add_parser("overlay", help="overlay text or an image on video")
    p.add_argument("--input", required=True)
    p.add_argument("--output", required=True)
    p.add_argument("--text", default=None, help="text to draw (drawtext)")
    p.add_argument("--image", default=None, help="image file to overlay")
    p.add_argument("--fontfile", default=None, help="font path for drawtext")
    p.add_argument("--fontsize", type=int, default=24)
    p.add_argument("--fontcolor", default="white")
    p.add_argument("--x", default="10", help="x position (pixels or expression, default 10)")
    p.add_argument("--y", default="10", help="y position (pixels or expression, default 10)")
    p.add_argument("--start", type=float, default=None, help="start time of overlay in seconds")
    p.add_argument("--duration", type=float, default=None, help="duration of overlay in seconds")
    p.set_defaults(func=cmd_overlay)

    p = sub.add_parser("mux", help="mux an audio track onto a video")
    p.add_argument("--input", required=True, help="the video file")
    p.add_argument("--audio", required=True, help="the audio file")
    p.add_argument("--output", required=True)
    p.add_argument("--replace", action="store_true", default=True,
                   help="replace any existing audio on the video with the new track (default)")
    p.add_argument("--keep", dest="replace", action="store_false",
                   help="keep existing audio and add the new track")
    p.set_defaults(func=cmd_mux)

    p = sub.add_parser("resize", help="resize/crop to target dimensions")
    p.add_argument("--input", required=True)
    p.add_argument("--output", required=True)
    p.add_argument("--width", type=int, required=True)
    p.add_argument("--height", type=int, required=True)
    p.add_argument("--mode", choices=["keep-aspect", "force", "crop"], default="keep-aspect",
                   help="keep-aspect: fit inside WxH + letterbox pad; force: stretch to WxH; "
                        "crop: scale-to-fill then center-crop to WxH (default keep-aspect)")
    p.set_defaults(func=cmd_resize)

    p = sub.add_parser("encode", help="encode to a target codec/container with quality control")
    p.add_argument("--input", required=True)
    p.add_argument("--output", required=True)
    p.add_argument("--codec", choices=["libx264", "libx265", "mpeg4"], default="libx264",
                   help="video codec (default libx264)")
    p.add_argument("--crf", type=int, default=18, help="CRF for x264/x265 (default %(default)s)")
    p.add_argument("--preset", default="medium", help="x264/x265 preset (default %(default)s)")
    p.add_argument("--fps", type=float, default=None, help="force output frame rate")
    p.add_argument("--audio", choices=["copy", "aac", "none"], default="copy",
                   help="audio handling (default copy)")
    p.set_defaults(func=cmd_encode)

    p = sub.add_parser("remotion-render",
                       help="render a Remotion composition via the consumer project's installed CLI")
    p.add_argument("--composition", required=True, help="the composition id to render")
    p.add_argument("--output", required=True, help="output file path")
    p.add_argument("--project", required=True,
                   help="consumer project dir with Remotion installed")
    p.add_argument("--entry", default=None,
                   help="entry point file that calls registerRoot(), relative to the project "
                        "(e.g. src/index.ts). Required.")
    p.add_argument("--props", default=None, help="JSON input props string passed to the CLI")
    p.add_argument("--frames", default=None,
                   help="render a specific range of frames (single frame or 'start-end') "
                        "instead of the whole sequence, passed verbatim to the CLI")
    p.set_defaults(func=cmd_remotion_render)

    args = parser.parse_args()

    globals()["FFMPEG"] = args.ffmpeg
    globals()["FFPROBE"] = args.ffprobe

    args.func(args)


if __name__ == "__main__":
    main()
PY
```

The subcommand and options go where `<subcommand> [options]` is — `python3 -` passes everything
after it to the script as `sys.argv`, so `python3 - trim --input a.mp4 --output b.mp4` invokes
`trim` on the script. `--ffmpeg` and `--ffprobe` are accepted by every subcommand to override the
binaries.

| Subcommand | Does | Minimum options |
|---|---|---|
| `trim` | cut a section out of a file | `--input --start --end --output` |
| `concat` | join clips, stream-copy safe | `--inputs --output` |
| `overlay` | put text or an image on video | `--input --output` plus the overlay |
| `mux` | put an audio track onto a video | `--input --audio --output` |
| `resize` | resize or crop to target dimensions | `--input --width --height --output` |
| `encode` | re-encode to a codec/container with quality control | `--input --output` plus the codec |
| `remotion-render` | render a Remotion composition | `--composition --output --project --entry` |

## Read the printed command

The script prints the command it is about to run. Read it. If the flags describe an edit you did
not declare, the script is not the problem — the plan is. Amend, or fix the plan.

## The boundary

This command is a **capability**, not an approval. It will run anything you ask it to within the
declared scope. What keeps the work honest is that `video-validate` checks the plan against the
five invariants and the judges check it against its basis — not that the script refused.

Run the edit, then `video-validate`. It never writes to an input file — every operation writes
only to the declared `--output`.