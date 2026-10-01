# EBU QC item 0044B "Video Freeze" v2.0 — the parameterised freeze check (minimum duration, similarity threshold, ignore black)

- **Title:** EBU.IO/QC — item 0044B "Video Freeze" v2.0 (parameterised check; complement to M-152 which captured the v1.x definition)
- **Author/Site:** European Broadcasting Union (EBU), Strategic Programme for Quality Control — lead editor Andy Quested (BBC)
- **Source URLs:** https://qc.ebu.io/items/0044B (v2.0 page, fetched directly); versioned URL https://qc.ebu.io/items/0044B/versions/2-0-0/
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official EBU QC platform; definitions published under CC-BY 4.0; page fetched directly and verbatim.

**Capture note:** M-152 (Gap 15) captured the v2.0 definition line. This material captures the v2.0 parameterisation — the Inputs/Outputs model, the two worked Examples, and the Remarks — fetched directly from the item page on 2026-09-10. The page displayed a platform banner ("QP API v1/v2 output frozen. — Publishing temporarily disabled. API v3 in test (currently ALSO shows Items in draft!).") — recorded here as a platform-status note; it does not affect the item's published validity. Legitimacy flag: official standards-body publication (CC-BY 4.0).

---

## 1. What it says (verbatim excerpts — EBU QC platform, item 0044B v2.0)

Definition:

> "Used as Check, the System shall verify if 'frozen' (i.e. non-moving) pictures appear in the video for multiple adjacent identical (or near-identical) frames. Used as Measure, the System shall report where frozen video appear"

Aliases: "freeze frames", "still frames". Category: objective. Status: published. Lead editor: Andy Quested (BBC).

Inputs (parameter hierarchy): "Video Freeze Minimum Duration" (VideoFreezeMinimumDuration); "Video Freeze Similarity Threshold" (VideoFreezeSimilarityThreshold); "Video Freeze Maximum Duration" (VideoFreezeMaximumDuration); "Video Freeze Ignore Black" (VideoFreezeIgnoreBlack).

Outputs: "Check Result" (CheckResult); "Video Freeze Segment" (VideoFreezeSegment, locator); "Video Freeze Average Similarity" (VideoFreezeAverageSimilarity, locator).

Worked example — used as Check:

> "Input: "Video Freeze Minimum Duration"= 5 frames Input: "Video Freeze Similarity Threshold"= 0.85 Output: "Check Result"= false Output: "Video Freeze Average Similarity" = 0.91 from 01:00:02:00 to 001:00:02:20 Output: "Video Freeze Average Similarity" = 0.89 from 01:00:02:00 to 002:05:03:00"

Remark: "Used as Check. CheckResult false means that the chek failed because at least one frozen segment longer than MinimumFreezeDuration was found."

Worked example — used as Measure:

> "Input: "Video Freeze Minimum Duration"= 5 frames Input: "Video Freeze Similarity Threshold"= 0.85 Output:"Video Freeze Average Similarity" = 0.88 from 01:05:01:00 to 001:05:12:22 Output:"Video Freeze Average Similarity" = 0.82 from 01:00:02:00 to 002:05:03:00"

Remark: "Used as Measure. The System simply reports the frozen segments longer than MinimumFreezeDuration."

Remarks:

> "It may be helpul to provide additional configuration options, for example: ignore black frames, report freeze only if accompanied by audio silence. System may be set tightly to only detect identical frames occurring for a given period (e.g. 5 seconds). Decisions if pixels are 'near identical' or not could be based on luminance differences of corresponding pixels of adjacent frames. In practice pixels are very often not exactly identical in freeze frames, e.g. due to encoding after freeze."

## 2. Facts

- 0044B v2.0 is a completely parameterised check: 4 inputs (Minimum Duration, Similarity Threshold, Maximum Duration, Ignore Black) and 3 outputs (Check Result, per-segment Video Freeze Segment locators, per-segment Video Freeze Average Similarity).
- The worked examples use Minimum Duration = **5 frames** and Similarity Threshold = **0.85**.
- Semantics: used as Check, the output is a boolean — false means the check failed because at least one frozen segment longer than Minimum Freeze Duration was found. Used as Measure, the system only reports frozen segments longer than the minimum duration, each with a locator and an average-similarity score.
- The Remarks document the design space: optional ignore-black and audio-silence gating; a tight configuration detecting "identical frames occurring for a given period (e.g. 5 seconds)"; near-identical decisions "based on luminance differences of corresponding pixels of adjacent frames"; and the explicit caveat that pixels are "very often not exactly identical in freeze frames, e.g. due to encoding after freeze".

## 3. What it teaches

- A broadcast freeze check is a **thresholds problem**: minimum AND maximum duration, a similarity threshold, and exclusion rules (ignore black) — and its report is segment-localised with a per-segment average similarity. That is the exact shape a "freeze report" for a finished edit should take.
- The striking default scale: **5 frames** minimum at **0.85** similarity — a ~100-ms freeze at 50 fps. FFmpeg freezedetect's 2 s default (M-167) is 20-40× looser; a validator that silently adopts the FFmpeg default would miss the short freezes broadcast QC flags.
- The near-identical decision must tolerate re-encoding: "pixels are very often not exactly identical in freeze frames, e.g. due to encoding after freeze" — a direct warning against exact pixel-equality freeze tests (contrast with the forensic exact-match comparisons in M-178).
- The "Ignore Black" input is the EBU's answer to the black-adjacent-freeze ambiguity: freeze detection and black-frame detection interact, so the check can simply exclude black.

**Cross-check note:** the v1.x framing of 0044B ("Used as Check, the System shall verify if 'frozen' (i.e. non-moving) pictures appear in the video for multiple adjacent identical (or near-identical) frames.") is stored in M-152 (Gap 15); this material adds the v2.0 parameterisation. Similarity thresholds elsewhere: FFmpeg freezedetect −60 dB/0.001 noise floor (M-167); Auto QC freeze detection (M-173); black-exclusion interacts with EBU 0016B/0272B (M-170, M-171).

**M-169** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: the EBU's parameterised freeze check — 5-frame/0.85 defaults, segment reporting, ignore-black and encoding-tolerance design notes.