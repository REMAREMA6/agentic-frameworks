# QCTools (Bay Area Video Coalition) — open audiovisual analytics for digitized video files

- **Title:** QCTools — github.com/bavc/qctools (README)
- **Author/Site:** Bay Area Video Coalition (BAVC); opened/funded with NEH and Knight Foundation support
- **Source URLs:** https://github.com/bavc/qctools (README captured via websearch excerpt at access time)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH for the quoted README wording — official repository of a well-known open-source tool; captured via search excerpt of the primary source.

**Capture note:** README opening and feature bullets captured via websearch excerpt at access time; noted the tool's analytic graph names (TOUT, VREP, BRNG, CropW/CropH, PSNRf/MSEf) as listed in the README's feature summary. Legitimacy flag: official open-source project documentation (non-profit, grant-funded).

---

## 1. What it says (verbatim excerpts — QCTools README, as captured)

> "QCTools is a free and open source software tool that helps users analyze and understand their digitized video files through use of audiovisual analytics and filtering."

Funding/background (README background section, as captured):

> "QCTools was developed by the Bay Area Video Coalition" — with support from the National Endowment for the Humanities (NEH) and the John S. and James L. Knight Foundation.

Analytics graphs (feature summary, as captured): the tool generates statistical plots per frame/timecode, including **YUV/RGB value plots**, **Temporal Outliers (TOUT)**, **Vertical Line Repetitions (VREP)**, **Broadcast Range (BRNG)**, **Crop Width/Height (CropW/CropH)**, and **PSNRf/MSEf differences** (frame-quality comparison metrics).

## 2. Facts

- QCTools is a free, open-source audiovisual-analysis program from BAVC (the Bay Area Video Coalition), grant-funded (NEH, Knight Foundation).
- It produces per-frame statistical plots over the whole file — designed for archival/digitization QC: spotting dropout, jitter, freeze, illegal levels, and comparisons between two files.
- Its graph portfolio includes temporal outliers (TOUT), vertical line repetitions (VREP), broadcast-range compliance (BRNG), crop widths/heights, and PSNR/MSE per-frame difference metrics (PSNRf/MSEf) used when comparing a file against a reference.
- It is filterable/analyzable at scale — built to review long digitized files without watching them.

## 3. What it teaches

- The open, non-commercial precedent for automated finished-file review: compute per-frame statistics, plot them against time, and let anomalies (outlier frames, repeated lines, out-of-range values) surface without a human watching the video — the same "digest, then inspect the digest" idea as the agent's validation pass.
- PSNRf/MSEf are the named per-frame comparison metrics for output-vs-reference — a documented formulation of "how close is the render to the expected frames" in the archival world.
- Freeze/repetition detection appears as a named statistic family (repeated lines, temporal outliers) — a frame-level corruption/freeze signal.

**Cross-check note:** per-frame statistics vs content review complements M-147 (MediaQCTool freeze-frame detection) and the Gap 19 future gap (glitch/freeze/black); PSNR/MSE comparison is the same axis as RapidPipeline's pixel comparison (M-164) in a different domain.

**M-163** — Gap 15, Tier 4 material gathering — output-file validation: the open-source audiovisual analytics toolkit (per-frame statistical plots; TOUT/VREP/BRNG/PSNRf/MSEf as the frame-level comparison metrics).