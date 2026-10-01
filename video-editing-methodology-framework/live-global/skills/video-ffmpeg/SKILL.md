---
name: video-ffmpeg
description: "Authoritative ffmpeg and ffprobe reference — the operation-to-reference map for probing, cutting, concatenating, seeking, and encoding, with the exact syntax and flags for each. Use when a command needs ffmpeg or ffprobe flags and you must not guess at them."
---

# ffmpeg — how to use the engine

Technical reference for the ffmpeg engine: authoritative syntax and flags for ffprobe and
ffmpeg, kept as-is so an agent operates the engine correctly and does not guess. This layer
carries no craft and no methodology.

## How to use this index

1. Identify the technical operation you need from the table below.
2. Open the listed reference under `references/`; it contains the authoritative syntax/flags.
3. Prefer local ground truth: `video-probe` (ffprobe) reports durations, streams, dimensions,
   and fps for the actual files. Don't guess at a file's properties.

## Operation → reference map

| Operation | What to consult |
| --- | --- |
| Probe a media file (get duration, streams, dimensions, fps, codecs) | `references/man-pages.md` (ffprobe(1): synopsis + main options `-show_streams`, `-show_format`, `-show_entries`, `-output_format`/`-of`, `-select_streams`, `-unit`, `-pretty`) · `references/official-docs.md` (ffprobe section) |
| Cut / trim a section out of a file (stream copy for speed) | `references/ffmpeg-wiki.md` (Seeking: input vs output seeking, cutting small sections, `-avoid_negative_ts`, seeking while codec copy) · `references/man-pages.md` (`-ss`, `-t`, `-to`, `-c`/`-codec`, `-accurate_seek`, `-seek_timestamp`) · `references/official-docs.md` (3.1 Stream copy, 3.2 Transcoding, options `-ss`/`-t`/`-to`/`-fs`) |
| Concatenate clips into one file | `references/ffmpeg-wiki.md` (Concatenate: concat demuxer, concat protocol, concat filter — and when each applies) · `references/man-pages.md` (concat demuxer is not in man page; use the wiki's `file list` + `-f concat -safe 0` recipe) · `references/official-docs.md` (description/concat context) |
| Seek accurately (frame-accurate cut points) | `references/ffmpeg-wiki.md` (Seeking: output seeking for accuracy, `-vsync`/frame-accurate notes, `-avoid_negative_ts`) · `references/man-pages.md` (`-ss` output-position vs input-position, `-accurate_seek`) |
| Encode / re-encode (x264, quality/CRF, preset, speed/size tradeoffs) | `references/ffmpeg-wiki.md` (Encode/H.264: CRF, preset, tune, profile, two-pass, lossless, CBR, VBV, faststart, NvEnc) · `references/man-pages.md` (`-qscale`, `-r`, `-s`, `-ar`, `-ac`, `-acodec`, `-c:v`) · `references/official-docs.md` (3.2 Transcoding, options list) |
| Stream copy vs re-encode (when to re-encode vs remux copy) | `references/official-docs.md` (3.1 Streamcopy / 3.2 Transcoding) · `references/man-pages.md` (stream copy concept section) — copy when changing container only; re-encode when changing codec/resolution/fps or cutting inaccurately codec-keyframe-limited |
| Find/choose libraries or further ffmpeg resources | `references/awesome-ffmpeg.md` (curated tool/language library list) |

## Layer boundaries

- This layer is technical only. Craft, methodology, and technique live in
  `video-framework-principles`, `video-editing-vocabulary`, and the process skills — not here.
- The reference material stays as-is (verbatim captures with sources); only this index is
  authored.

## References

- `references/official-docs.md` — ffmpeg.org official documentation
- `references/ffmpeg-wiki.md` — FFmpeg Wiki (trac.ffmpeg.org)
- `references/man-pages.md` — local man pages (ffmpeg 6.1.1)
- `references/awesome-ffmpeg.md` — curated tool/language library list
