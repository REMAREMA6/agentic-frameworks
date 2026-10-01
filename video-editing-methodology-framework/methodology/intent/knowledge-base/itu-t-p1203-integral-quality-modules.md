# itu-t-p1203-integral-quality-modules — an international standard that fuses per-second audio and video quality signals into one integral verdict (AI end-to-end review — Gap 21)

- **Source:** ITU-T, Recommendation P.1203 — "Parametric bitstream-based quality assessment of progressive download and adaptive audiovisual streaming services over reliable transport" (approved 2017-10-29, status In force) and its module Recommendations P.1203.1 (01/19, Video quality estimation module), P.1203.2 (audio), P.1203.3 (integration module).
- **Captured from:** https://www.itu.int/rec/T-REC-P.1203/page.shtml (landing, direct fetch, full body); https://www.itu.int/rec/T-REC-P.1203.1 / module page wording via search excerpts.
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — international standard (ITU-T Recommendation, openly published; modules verified as In force with displayed dates 01/19 for P.1203.1 and superseded versions 12/16, 10/17).

**Capture note:** Landing page captured directly and verbatim; the summary page (dologin_pub.asp SUM-HTM-E) returned HTTP 500 on both direct and CDP fetches — the module structure and per-second integration wording below come from the landing page itself plus the P.1203.1 module page (via search at access time). Legitimacy flag: standards-body publication (primary).

---

## 1. What it says (verbatim excerpts)

> "Recommendation ITU-T P.1203 describes parametric bitstream-based quality assessment of progressive download and adaptive audiovisual streaming services over reliable transport. Model algorithms for monitoring the integral media session quality for TCP-type video streaming services, such as progressive download and adaptive bitrate streaming, are provided."

> "The model algorithms comprise modules for short-term audio quality estimation, short-term video quality estimation and an audiovisual integration module to estimate the impact of stalling events and initial loading delay. The per-one-second outputs of the short-term modules are integrated into estimates of audiovisual quality and, together with information about initial loading delay and media playout stalling events, further integrated into the final model output, the estimate of integral quality. The modular structure of the model is shown in the figure below."

> "Recommendation ITU-T P.1203.1 (01/19) — Video quality estimation module — In force" (P.1203.1 module page, captured wording)

> "The P.1203 family of standards defines a way to predict the quality perceived by users for adaptive streaming services … the model calculates per-second scores based on the input, and an overall audiovisual integrated quality score according to the P.1203 standards." (github.com/itu-p1203 — reference implementation README, via search excerpt)

## 2. Facts

- ITU-T P.1203 (10/17) is a **standards-body model that combines multiple per-second signals into one final verdict**: separate short-term audio and video quality estimations, then an audiovisual integration module, then a final integral-quality estimate that additionally folds in initial loading delay and stalling events.
- The model is **modular and formally split across Recommendations**: P.1203.1 (video module, In force, 01/19), P.1203.2 (audio module), P.1203.3 (integration module) — each short-term module outputs per-one-second scores that the integration stage consumes.
- A public reference implementation exists (github.com/itu-p1203, python) that emits per-second audio/video scores and an overall audiovisual integrated score.
- Publication status surfaced: P.1203.1 (01/19) In force with superseded traces (12/16), (10/17) — the standard has had active revisions since approval in 2017.

## 3. What it teaches

- "One verdict out of many signals" is a solved, standardized pattern: **short-term per-signal estimators → integration stage → final scalar with a defined scale** (integral quality). A video review stage can copy this two-tier structure (per-second/per-signal detectors first, then a weighted integration into a verdict) instead of attempting one monolithic judgment.
- The audio/video signals are estimated **independently first** and only combined at the integration tier — the same separation the framework already has (separate audio QC, visual defect detectors, metric checks) and that COVER (M-211) and the TwelveLabs QC node (M-212) mirror.
- The integration stage consumes **temporal aggregation plus event flags** (stalling, initial delay) — i.e. the reviewer should aggregate per-frame/per-second findings over time and then weight *events* (freezes, black runs, sync offsets as in M-207) into the verdict, not just average the scores.

**Cross-check:** the same signal-then-integrate verdict shape appears in M-211 (COVER weighted sum of technical/aesthetic/semantic sub-scores) and M-212 (FiveLabs/QC-node composite checks); per-second aggregation complements the EBU QC report schema (M-208) and the Google per-stream issue taxonomy (M-207). The reference implementation's JSON output style (per-second O21/O22 scores, overall O46) is a concrete machine-readable shape for the framework's review report.

**M-209** — Gap 21, Tier 4 material gathering — AI end-to-end review: international standard fusing per-second audio/video signals plus event flags into one integral-quality verdict.