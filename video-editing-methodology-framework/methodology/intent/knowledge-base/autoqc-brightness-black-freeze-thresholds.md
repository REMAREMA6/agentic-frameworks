# Auto QC — a commercial automated video QC tool with tunable brightness / black / freeze detection thresholds

- **Title:** Auto QC (autoqc.app) — product documentation for an automated video quality control tool
- **Author/Site:** Auto QC (commercial product, autoqc.app)
- **Source URLs:** https://www.autoqc.app/resource/document
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — commercial product documentation (unversioned), captured via search excerpts of the official page at access time; named, tunable thresholds but no specification version or peer review.

**Capture note:** Direct webfetch of autoqc.app returned a Transport error at access time; the verbatim lines below were captured from search-engine excerpts of the official documentation page on 2026-09-10 (secondary capture, flagged). An EBU QC API XML description encountered in the same research is quoted as a cross-source (the QC platform's API materialises the same Minimum Duration / Minimum Area semantics). Legitimacy flag: vendor documentation — capability/concept vocabulary only.

---

## 1. What it says (verbatim excerpts — Auto QC documentation page, via search capture)

> "Auto QC is an automated video quality control tool... runs up to seven video quality checks. Each can be individually enabled, disabled, and tuned in the analysis settings."

Black Frame Threshold:

> "Frames where average brightness falls below this value are flagged as underexposed or blacked out"

Parameter rows (as displayed): **Bad Edit Detection** — Minimum Gap Duration default **5 frames**, range 1–15; **Black Frame Threshold** default **10/255**, range 2–30; **White Frame Threshold** default **245/255**, range 200–254; **Minimum Duration** default **0.5 s**, range 1 frame–5 s. The check family also includes freeze detection, blur detection and an audio-clip detector.

Cross-source (EBU QC API, XML description — same research session):

> "The minimum temporal duration and spatial area that count as a detection are set by the Minimum Duration and Minimum Area input parameters."

## 2. Facts

- Auto QC is a commercial automated QC tool that runs up to seven per-check enable/disable/tune quality checks on a video.
- Its black test is **average-brightness based**: frames whose average brightness falls below **10/255** are flagged; the tunable range is 2–30 (≈0.8%–11.8% of full luma).
- White-frame threshold defaults to 245/255 (range 200–254); the "Bad Edit Detection" minimum gap defaults to 5 frames (range 1–15); a global Minimum Duration defaults to 0.5 s (range 1 frame–5 s).
- The seven-check family covers brightness/black, white, freeze, blur, bad-edit gaps and audio clipping — all individually togglable and tunable.

## 3. What it teaches

- A modern commercial QC product treats detection thresholds as *product policy*: everything is individually enabled, disabled and tuned at the analysis-settings level — evidence that there is no single right threshold; the defaults ARE the vendor's stated operating point.
- Its black definition (average brightness < 10/255) is a softer, brightness-based alternative to EBU 0016B's colour-window + area test (M-170) and to blackdetect's 98%-coverage ratio (M-167) — the same "black" question, three different operationalisations.
- The Minimum Duration default of 0.5 s (range 1 frame–5 s) braces the freeze/black duration axis between the EBU frame counts (3–5 frames; M-169/M-170) and FFmpeg's 2 s default (M-167).
- The EBU QC API wording ties the same knobs to "minimum temporal duration and spatial area" — i.e. detection = duration ∩ area, whatever product implements it.

**Cross-check note:** Black as average-brightness also appears in ComSkip (max_avg_brightness, M-172); area+duration semantics in EBU 0016B (M-170) and 0044B (M-169); FFmpeg's ratio-based blackdetect (M-167) is the open-source counterpart to this commercial tool's brightness test.

**M-173** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: a commercial QC tool's tunable brightness/black/freeze thresholds and the duration×area semantics of detection.