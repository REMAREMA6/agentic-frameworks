# SWGDE — documented frame-level MD5 validation methodology for FFmpeg (forensic video examination)

- **Title:** SWGDE Technical Notes on FFmpeg for Forensic Video Examinations (16-V-002), §12 Validation — Frame-level MD5
- **Author/Site:** Scientific Working Group on Digital Evidence (SWGDE)
- **Source URLs:** https://www.swgde.org/documents/published-complete-listing/16-v-002-technical-notes-on-ffmpeg-for-forensic-video-examinations (published 2025-08-27; §12 captured via websearch excerpt at access time)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official document of a standards-body-style working group (forensic digital-evidence community); methodology is concrete and executable.

**Capture note:** §12 "Validation — Frame-level MD5" captured via websearch excerpt at access time, including the procedure steps and example commands; excerpt wording quoted verbatim. Legitimacy flag: government/forensic standards-body technical notes.

---

## 1. What it says (verbatim excerpts — SWGDE 16-V-002, §12)

> "12. Validation — 12.1 Frame-level MD5 — This procedure provides a methodology for verifying lossless changing of a codec from one container to another container while utilizing the md5 algorithm. First, generate md5 values for every frame/sample in a file. Then, change the container of the file into a new container (e.g., AVI, MOV). Then create md5 values for the new file."

The exact command recipe:

> "First use ffmpeg to create a text file that includes an md5 value for each frame in the first file that you want to compare. `ffmpeg -i input.dvr -f framemd5 file1.md5.txt`" — "`-f framemd5` — Instructs ffmpeg to create md5 hash values for each frame/sample of data"

> "12.1.2 Compare the two sets of frame md5 values — To compare the two files, use a comparison technique to compare the text of the two frame md5 files to look for any differences in them. If there are no differences, then you have an exact match in frame count, frame size, and byte order per frame. `FC file1.md5.txt file2.md5.txt > result.txt`" — "`FC` — FC is a Windows operating system command to compare the textual content of two specified files"

## 2. Facts

- SWGDE 16-V-002 (Technical Notes on FFmpeg for Forensic Video Examinations) documents, as a formal procedure, the **frame-level MD5 comparison** of two files using `ffmpeg -f framemd5`.
- The workflow: generate per-frame MD5 lists of both files, then text-compare the two lists (the FC command shown is Windows, but the comparison is just a text diff).
- The stated guarantee when the lists match: **"an exact match in frame count, frame size, and byte order per frame"** — i.e. hash equality simultaneously proves frame count, frame size, and per-frame byte order.
- The working example changes only the container (same decoded content) — hashing is done on decoded frames, so container difference does not break comparability.

## 3. What it teaches

- A complete, documented, reproducible method for "compare the output against the source whatever it was": emit per-frame hashes of both files, diff the lists, and a match proves identical frame count + frame size + content — the strongest form of the "duration/resolution/frame count vs plan" check, and the standard forensic practice.
- The method catches dropped/duplicated frames: a missing line (fewer frames) or a repeated hash (duplicated frame) shows up directly in the list diff — while a naive duration check would miss identical-but-duplicated content.
- Because the procedure came from the forensic-evidence community, it is written to be defensible/auditable — a good model for the validation report an editing agent should produce.

**Cross-check note:** built on the official framemd5 primitive (M-161); the "match = same frame count and frame size" logic parallels the duration/AV-mismatch container checks of M-155 and the CPL/PKL hash comparisons of M-157; the audit-ability idea aligns with the Gap 28 evidence materials.

**M-162** — Gap 15, Tier 4 material gathering — output-file validation: the documented forensic procedure for frame-level MD5 comparison of output vs reference, proving exact frame count, frame size and byte order per frame.