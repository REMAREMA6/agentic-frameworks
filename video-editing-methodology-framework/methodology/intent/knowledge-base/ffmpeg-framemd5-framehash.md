# FFmpeg framehash / framemd5 / md5 muxers — per-frame hash checks (frame-by-frame equality)

- **Title:** FFmpeg Formats Documentation — the `framehash`, `framemd5` and `md5` muxers
- **Author/Site:** FFmpeg project — ffmpeg.org
- **Source URLs:** https://ffmpeg.org/ffmpeg-formats.html (framemd5 section); muxers.texi (ffmpeg-formats source, GitHub FFmpeg/FFmpeg)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official FFmpeg documentation; section captured via direct webfetch of the formats page plus the muxers.texi source excerpt.

**Capture note:** framemd5 verified on the official formats page; framehash/framemd5 wording and examples also captured from the muxers.texi source (GitHub) and the shipped manpage at access time. Legitimacy flag: official tool documentation.

---

## 1. What it says (verbatim excerpts — ffmpeg-formats / muxers.texi)

> "`framehash` — Per-packet hash testing format. This muxer computes and prints a cryptographic hash for each audio and video packet. This can be used for packet-by-packet equality checks without having to individually do a binary comparison on each."

> "`framemd5` — Per-packet MD5 testing format. This is a variant of the `framehash` muxer. Unlike that muxer, it defaults to using the MD5 hash function."

> "This muxer computes and prints the MD5 hash for each audio and video packet. By default audio frames are converted to signed 16-bit raw audio and video frames to raw video before computing the hash. The output of the muxer consists of a line for each audio and video packet of the form: `<stream_index>, <packet_dts>, <packet_pts>, <packet_duration>, <packet_size>, <MD5>`"

Examples:

> "To compute the MD5 hash of the audio and video frames in `INPUT`, converted to raw audio and video packets, and store it in the file `out.md5`: `ffmpeg -i INPUT -f framemd5 out.md5`"

> "To print the information to stdout, use the command: `ffmpeg -i INPUT -f framemd5 -`"

The `hash`/`framehash` family supported algorithms (muxers.texi, as captured):

> "Supported values include 'MD5', 'murmur3', 'RIPEMD128', 'RIPEMD160', 'RIPEMD256', 'RIPEMD320', 'SHA160', 'SHA224', 'SHA256' (default), 'SHA512/224', 'SHA512/256', 'SHA384', 'SHA512', 'CRC32' and 'adler32'."

## 2. Facts

- FFmpeg's `framehash` muxer prints a cryptographic hash per decoded audio/video packet; `framemd5` is its MD5-defaulting variant; `hash`/`md5` muxers do the whole-file variant.
- Each output line carries stream index, DTS, PTS, packet duration, packet size, and the hash — i.e. the hash is aligned to the packet's time/size identity, not a bare digest.
- Audio packets are by default converted to signed 16-bit raw audio, video frames to raw video, before hashing — a canonicalisation step that makes hashes comparable across containers.
- The intended use is stated: "packet-by-packet equality checks without having to individually do a binary comparison on each."

## 3. What it teaches

- The documented primitive for comparing a rendered output against a reference at **frame granularity**: emit per-frame hashes for both files and diff the lists — equality of per-frame hashes = equality of decoded frames, with the hash lines' DTS/PTS/size fields catching frame-count and frame-timing differences at the same time.
- The canonicalisation rule (raw audio/video before hashing) is the key practical detail: hashes must be computed on decoded content, not container bytes, to survive container changes.
- This is the standard FFmpeg building block underlying the SWGDE documented methodology (M-162) and the frame-count/dropped-frame checks of the commercial tools (M-154/M-155).

**Cross-check note:** the canonicalisation-before-hash principle is exactly what the SWGDE procedure (M-162) applies for forensic verification; per-frame equality complements the CPL/PKL package hashes of M-157/M-158 at the decoded-frame level.

**M-161** — Gap 15, Tier 4 material gathering — output-file validation: the official per-frame hash primitives (`framehash`/`framemd5`) for frame-by-frame equality comparison of decoded output.