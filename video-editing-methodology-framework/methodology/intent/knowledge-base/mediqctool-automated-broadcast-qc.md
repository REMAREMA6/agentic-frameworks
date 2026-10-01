# MediaQCTool — automated broadcast QC pipeline built on FFmpeg detectors (black, silence, loudness, freeze-frame)

- **Title:** MediaQCTool — QC tools for media files using FFmpeg and Python3
- **Author/Site:** Keith Kee KW — https://github.com/keithkeekw/MediaQCTool
- **Source URLs:** https://github.com/keithkeekw/MediaQCTool (README captured via websearch excerpt at access time)
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — open-source third-party tool; README captured via search excerpt (some excerpts truncated).

**Capture note:** README content captured via websearch at access time; quotes below are from that capture and the excerpt was partially truncated — re-verify exact phrasing on the GitHub README before quoting in any built artifact. Legitimacy flag: open-source pipeline (secondary capture).

---

## 1. What it says (verbatim excerpts — MediaQCTool README, as captured)

> "MediaQCTool provides a set of useful tools for QC of media files using FFmpeg and Python3."

> Features listed (as captured): "black detection (blackdetect)", "silence detection (silencedetect)", "loudness measurement (ebur128)", "volume measurement (volumedetect)", "freeze frame detection (OpenCV)"

> Config/baselines referenced (as captured): presets "EBU R128" (-23 LUFS) and "ATSC A/85" (-24 LKFS, ± 2 LU) with corresponding true-peak limits

## 2. Facts

- MediaQCTool is a concrete, open-source broadcast/media QC pipeline that composes the **same FFmpeg filters as M-139** (blackdetect, silencedetect, ebur128, volumedetect) and adds OpenCV-based freeze-frame detection (the video mate of "silence").
- It ships configurable threshold presets from the two industry norms: EBU R128 (Europe: -23 LUFS) and ATSC A/85 (US: -24 LKFS ± 2 LU) — evidence that both loudness regimes are implemented verbatim in tooling.
- Architecture pattern: a QC *runner* that maps named checks to FFmpeg/OpenCV and reports per-check pass/fail against configured thresholds.

## 3. What it teaches

- The pattern "run several FFmpeg detection filters over the file, compare against a named standard's thresholds, report per-check results" is an established, public blueprint an agent can copy for its own audio-QC step — no research-grade code needed.
- The ATSC A/85 preset is the one difference an agent must remember: North American loudness targets -24 LKFS vs Europe's -23 LUFS (same BS.1770 measurement), so delivered-content QC depends on the territory.
- Freeze-frame (a video-only "silence" equivalent) pairs naturally with audio silence detection in a combined output QC — matching Gap 4's "paired with visual review" rule.

**Cross-check note:** reuses the exact filters documented in M-139; thresholds map to the R 128/BS.1770 family M-134/M-135/M-136 and the tighter Clearcast spec M-137; the runner pattern recurs in M-149/M-150.

**M-147** — Gap 17, Tier 4 material gathering — audio output QC: an open-source composite QC pipeline blueprint with standards-based presets.