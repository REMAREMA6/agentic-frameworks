# ffprobe — programmatic stream probing (decode success, duration, frame counts, timecode, machine output)

- **Title:** ffprobe Documentation (official FFmpeg manual)
- **Author/Site:** FFmpeg project — ffmpeg.org
- **Source URLs:** https://ffmpeg.org/ffprobe.html (full documentation page captured verbatim via direct webfetch)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official tool documentation, captured in full.

**Capture note:** the whole documentation page was captured via direct webfetch; all quotes letter-verified against that capture. Legitimacy flag: official tool documentation (FFmpeg).

---

## 1. What it says (verbatim excerpts — ffprobe docs)

> "ffprobe gathers information from multimedia streams and prints it in human- and machine-readable fashion."

> "For example it can be used to check the format of the container used by a multimedia stream and the format and type of each media stream contained in it."

> "If a url is specified in input, ffprobe will try to open and probe the url content. If the url cannot be opened or recognized as a multimedia file, a positive exit code is returned."

The options that suit output validation:

> "`-show_format` — Show information about the container format of the input multimedia stream. All the container format information is printed within a section with name "FORMAT"."

> "`-count_frames` — Count the number of frames per stream and report it in the corresponding stream section."

> "`-count_packets` — Count the number of packets per stream and report it in the corresponding stream section."

> "`-select_streams` stream_specifier — Select only the streams specified by stream_specifier. This option affects only the options related to streams (e.g. `show_streams`, `show_packets`, etc.)."

> "`-show_entries` section_entries — Set list of entries to show… For example, to show only the index and type of each stream, and the PTS time, duration time, and stream index of the packets, you can specify the argument: `packet=pts_time,duration_time,stream_index : stream=index,codec_type`"

> "`-show_error` — Show information about the error found when trying to probe the input. The error information is printed within a section with name "ERROR"."

> "`-read_intervals` read_intervals — Read only the specified intervals… Read only the first 20 seconds from the start: `%+20`"

> "`-show_data_hash` algorithm — Show a hash of payload data, for packets with `-show_packets` and for codec extradata with `-show_streams`."

Timecode extraction:

> "`ffprobe` supports Timecode extraction: MPEG1/2 timecode is extracted from the GOP, and is available in the video stream details (`-show_streams`, see timecode). MOV timecode is extracted from tmcd track, so is available in the tmcd stream metadata (`-show_streams`, see TAG:timecode). DV, GXF and AVI timecodes are available in format metadata (`-show_format`, see TAG:timecode)."

Output writers:

> "ffprobe output is designed to be easily parsable by a textual filter, and consists of one or more sections of a form defined by the selected writer…" — writers: default, compact/csv, flat, ini, json, xml (JSON/XML/CSV all supported).

## 2. Facts

- ffprobe opens/probes a media file and reports container + per-stream information in machine-readable form (default/text, CSV, flat, INI, JSON, XML writers); a positive exit code is returned when the file "cannot be opened or recognized as a multimedia file" — a decode-success signal.
- It can count frames per stream (`-count_frames`) and packets (`-count_packets`), select streams (`-select_streams`), limit output entries (`-show_entries`), probe only specified time intervals (`-read_intervals`), and report probe errors (`-show_error`).
- It extracts timecodes from MPEG-1/2 GOPs, MOV tmcd tracks, and DV/GXF/AVI format metadata.
- It can hash packet payload data (`-show_data_hash`), enabling content digests at probe time.

## 3. What it teaches

- The standard programmatic primitives for "verify the finished output file": open the file, check it is recognized (exit code), read container format, count frames per stream, extract duration/timestamps per stream, extract timecode, and compare with the plan — all scriptable, all official FFmpeg.
- Frame count is a first-class query (`-count_frames`), exactly the "frame count vs the source plan" axis of Gap 15; per-stream duration via `-show_entries` gives the duration comparison.
- The probe step is deliberately non-destructive and fast (metadata/streams, not full decode) — the first filter in a validation pipeline, before heavier decode-level checks.

**Cross-check note:** the exit-code decode signal complements the hash-based verification of M-161/M-162 and the tool-level check taxonomy of M-154/M-155; duration/frame-count comparison appears as a named BATON container check in M-155.

**M-160** — Gap 15, Tier 4 material gathering — output-file validation: the official probe primitives for decode success, container format, per-stream duration and frame counts, and timecode extraction.