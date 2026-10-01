# Colorfront On-Set Dailies — QC automation (black/repeated frames) and dailies output

- **Title:** On-Set Dailies (OSD) — dailies processing system, QC tools page
- **Author/Site:** Colorfront — dailies processing vendor
- **Source URLs:** https://colorfront.com/software/on-set-dailies/
- **Date accessed:** 2026-09-10

**Capture note:** Product page captured to `/tmp/opencode/gap10/colorfront-onset-dailies.html.txt` (91-line extract from the correct URL colorfront.com/software/on-set-dailies; an earlier guess URL 404'd). Vendor product page — legitimacy flag: **vendor marketing** (claims unverified; capability vocabulary only).

---

## 1. What it says (verbatim excerpts — colorfront.com)

Positioning:

> "On-Set Dailies handles camera original media from ingest through delivery — editorial formats, web review proxies, and VFX pulls, all processed simultaneously. Multi-GPU acceleration and optimized storage I/O keep up with the volume of a full production day without becoming the bottleneck on set or at the lab."

QC capability:

> "Automated QC inspection to detect issues such as clipped highlights or crushed blacks."

Advanced Framing Detection (QC Tools):

> "The Auto QC encoder on the Render Page now offers enhanced visual QC by detecting black borders, black frames, and repeated frames. In addition to the existing framing detection track, two new marker tracks are generated when the BLACK FRM and REPEAT FRM settings are enabled in the Configuration Pane for the Auto QC encoder, helping users pinpoint black or repeated frames directly in the timeline."

Marker Navigator:

> "The new Marker Navigator window simplifies navigation across marker tracks in the timeline. Users can switch between tracks, browse markers and bounding boxes, and view timecodes. It includes status icons to accept or reject detections and a thumbnail panel for previewing issues."

Marker import/export:

> "Transkoder now supports importing and exporting marker tracks using the EDL format. Markers exported from DaVinci Resolve can be imported via a Timeline menu option, creating a new EDL track in the timeline."

ALE export:

> "On-Set Dailies now supports exporting dailies metadata in CSV format alongside ALE, directly from the ALE encoder in the Metadata presets."

What OSD is used for (FAQ):

> "On-Set Dailies (OSD) is Colorfront's professional dailies processing application designed for on-set and near-set workflows. It is used to ingest, transcode, grade, and output dailies from camera originals in real time or near real time."

## 2. Facts

- Colorfront OSD: ingest → grade → output dailies (editorial formats, proxies, VFX pulls) from camera originals, real time/near real time.
- Auto QC detects: black borders, **black frames**, **repeated frames**, clipped highlights, crushed blacks — with timeline marker tracks (BLACK FRM, REPEAT FRM) and a Marker Navigator with accept/reject status icons.
- Metadata exchange: ALE and now CSV export for dailies metadata; markers importable/exportable as EDL tracks.
- Vendor claims: multi-GPU acceleration, ACES, ASC FDL, automatic look application from clip metadata.

## 3. What it teaches

- The concrete set of automated QC signals that flag a take as technically bad — black frames (head/tail or dead frames) and repeated frames are exactly the "dead take" signals a scanner would flag, and they map to the NG/usability classification (M-67/68).
- Black-frame and repeated-frame detection is a production-ready analog of the "junk" detection in TRECVID rushes summarization (M-44/45).
- The marker/exchange model: QC issues surfaced as timeline markers exportable via EDL — a machine-readable take-flag surface.

**Cross-check note:** vendor claims only — capability vocabulary, not verified performance numbers; flag as such when leveraged.