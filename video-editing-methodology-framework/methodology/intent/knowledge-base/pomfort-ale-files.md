# Pomfort — "ALE — Avid Log Exchange files: what they are and why you should understand them"

- **Title:** ALE — Avid Log Exchange files: what they are and why you should understand them
- **Author/Site:** Pomfort (pomfort.com) — dailies/DIT software vendor (Silverstack); article author listed as Pomfort
- **Source URLs:** https://pomfort.com/article/ale-avid-log-exchange-files-what-they-are-and-why-you-should-understand-them
- **Date accessed:** 2026-09-10

**Capture note:** fetched directly (markdown); full article text captured verbatim. Pomfort is the vendor of the Silverstack dailies toolset and writes this explainer about its own formats — technical reference material, mild vendor interest only; the ALE format facts are verified against the Autodesk Flame page in this same section.

---

## 1. What it says (verbatim excerpts — pomfort.com, 2026-09-10)

> "ALE stands for Avid Log Exchange. It is a video file format with a list of metadata (i.e., a metadata log file) that is used for exchanging metadata between Avid Media Composer and other applications."

> "An ALE contains information that matches the media files, for example recording date, clip name, camera model..." 

The ALE file structure (three sections):

> "Usually an ALE file consists of three main parts — the heading, the column descriptors and the data itself."

> "The heading [...] defines things like the video format, the frame rate or the timecode display format."

> "The column descriptors define the columns of the data section. The data section always has one line (or row) per clip."

On timecode:

> "An ALE does not contain the actual media data and no video timecode, only embedded comments and metadata."

On tabs and usage:

> "An ALE is a tab-separated text file that contains the header and the metadata values..."; it is the format used to import logging information into Avid Media Composer, where each row becomes one master clip in a bin.

## 2. Facts

- ALE = Avid Log Exchange: a metadata log file format (not media, not video timecode — metadata only).
- Used to exchange logging metadata between Avid Media Composer and other applications (Pomfort Silverstack, camera data tools).
- Three parts: heading (video format, frame rate, timecode display), column descriptors, data rows (one row per clip).
- Tab-separated text file; imported into Avid bins where rows become master clips.
- Companion pages on pomfort.com: ALE vs. XML/AAF/MXF and "the difference between ALE and a complete metadata workflow" — ALE carries the logging/annotation information, not the essence.

## 3. What it teaches

- The dailies-to-editor metadata hand-off: an ALE is "one line per clip" of logging metadata — scene, take, camera, notes — exactly the junk-to-kept classification surface a dailies triage needs to carry.
- Column descriptors make the format self-describing: a framework emitting ALE can define the columns for its own selection state (e.g., a "Good"/"NG" per clip).
- Timecode is NOT inside the ALE itself (the media has the timecode); the ALE points at clips — a reminder that logging metadata is separate from media essence and from sync timecode.