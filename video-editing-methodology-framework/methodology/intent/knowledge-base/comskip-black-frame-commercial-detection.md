# ComSkip — open-source commercial detection by black frames and volume (thresholds and detection rules)

- **Title:** ComSkip — tuning/documentation of an open-source commercial-skipping tool (black-frame and volume detection)
- **Author/Site:** ComSkip (open-source PVR tool) — tuning documentation hosted at kaashoek.com
- **Source URLs:** https://www.kaashoek.com/gbpvr/tuning.htm
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — open-source tool documentation, self-published and unversioned; a real deployed implementation with named thresholds, but no formal specification or peer review.

**Capture note:** The tuning page was captured and the thresholds/candidate definition read verbatim; the black-frame-list example line and the single/multi-pixel exclusion behaviour are presented as captured (the page's exact prose around the exclusion rules was abbreviated in the capture — those two items are flagged as capture-summary rather than full verbatim). Legitimacy flag: open-source community tool documentation; MEDIUM reliability.

---

## 1. What it says (verbatim excerpts — ComSkip tuning page)

The black-frame candidacy rule:

> "A frame is a candidate black frame when the average of the brightness of its pixels if below max_avg_brightness"

(sic — "if below" as printed on the page.)

Named thresholds (as displayed on the page): max_avg_brightness = 20; max_brightness = 60; test_brightness = 40; non_uniformity = 1000; max_volume = 1000; intelligent_brightness = 0.

Black Frame List example line (captured verbatim): `14 16776 16 35 77`

Exclusion behaviour (capture summary, not full verbatim): the tuning doc defines rules for white pixels inside a black frame — a single bright pixel versus a multi-pixel bright area are treated differently, so that isolated pixels (for example a logo or watermark pixel) do not disqualify a black frame.

## 2. Facts

- ComSkip is an open-source tool that detects and skips commercials in PVR recordings, primarily by finding black frames between segments, with volume (loudness) as a secondary cue.
- It is deliberately declined into named, user-tunable thresholds: black-frame candidacy uses the *average* pixel brightness (max_avg_brightness = 20), with a per-frame ceiling (max_brightness = 60), a tested brightness (test_brightness = 40), a uniformity parameter (non_uniformity = 1000), a volume ceiling (max_volume = 1000), and an intelligent-brightness mode flag (default 0).
- Detection output is a "Black Frame List" of frame ranges (example line `14 16776 16 35 77`), which downstream logic turns into cut/in points for commercial removal.

## 3. What it teaches

- Commercial/pause black segments are a *recognisable, detectable category* in a real deployed tool — confirming the EBU's "commercial black" alias (M-171) and blackdetect's stated use case ("chapter transitions, commercials", M-167).
- A working implementation expresses "blackness" as an **average-brightness** test plus strict per-frame ceiling and uniformity controls — a different decision surface from EBU 0016B's colour-window + area (M-170) and from average-brightness-only tools (Auto QC, M-173).
- The single-pixel vs multi-pixel exclusion rule is the practical form of the "logo/watermark shouldn't un-black a frame" problem — the same concern EBU's Minimum Area parameter addresses at 90% coverage.
- The numeric scale is informative: avg brightness ≤ 20 and per-frame max ≤ 60 on a 0–255 scale is far stricter about "black" than the EBU tolerance model — because ComSkip is tuned for broadcast recordings where true blacks are common.

**Cross-check note:** "commercial black" appears as a named alias in EBU 0272B (M-171); blackdetect's docs list commercials as a primary use case (M-167); Auto QC's black threshold works on average brightness too, but at 10/255 with a 0.5 s minimum duration (M-173).

**M-172** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: an open-source commercial-break detector — its threshold set, black-frame list output and logo/watermark exclusion handling.