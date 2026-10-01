# video-review-os — real pipeline: silencedetect → audio-truth silence removal + EBU R 128 render

- **Title:** video-review-os — AI generated video review / silence-aware trimming pipeline (Python/FFmpeg)
- **Author/Site:** cgallic (GitHub) — https://github.com/cgallic/video-review-os
- **Source URLs:** https://github.com/cgallic/video-review-os (README captured via websearch excerpt at access time)
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — open-source third-party pipeline; README captured via search excerpt (some excerpts truncated).

**Capture note:** README content captured via websearch at access time; commands below are quoted as they appeared in the capture — re-verify on the repo before quoting in any built artifact. Legitimacy flag: open-source pipeline (secondary capture).

---

## 1. What it says (verbatim excerpts — video-review-os README, as captured)

> "… splits media into segments based on detected silence … dropped segments are recorded in a JSON manifest ('silence.json') with start/end/duration per silence …"

> "… runs silencedetect over the whole file first, e.g. … silencedetect=noise=-30dB:d=1 … then renders each kept segment in a single pass with loudnorm (EBU R 128), reading the measured loudness ('loudness_lufs') …"

## 2. Facts

- The pipeline works in two passes exactly like an editor's cut/render cycle: **detect** (silencedetect over the full file → a JSON of silences with timestamps) then **act** (trim out dropped segments, re-render with loudness normalisation).
- It uses **single-pass loudnorm** — i.e. it accepts loudnorm's dynamic mode rather than doing the two-pass linear measurement-then-normalise recommended by the FFmpeg docs (M-139) — a documented simplification real repos make.
- Silence detection threshold is a user-set dB whose choice directly controls over/under-trimming (false cuts on quiet speech vs missed silences).
- The `silence.json` (start/end/duration records) is exactly the artifact shape an agent needs to *report* what it cut.

## 3. What it teaches

- The end-to-end automated audio-editing loop (detect silence → cut → normalise) is not hypothetical: an open-source repo does it with the two FFmpeg filters from M-139.
- The measure-then-normalise split matters: single-pass loudnorm is convenient but changes loudness dynamics; the doc-faithful route (ebur128/metadata or loudnorm measurement, then linear audio-volume, or loudnorm linear mode) preserves dynamics — an agent should prefer the two-pass route documented in M-139.
- A reproducible QC/cut product needs a JSON manifest of what was detected and removed — that is the agent's audit trail.

**Cross-check note:** uses silencedetect + loudnorm from M-139, targeting the EBU R 128 numbers of M-134/M-136; the "paired with visual review" principle of Gap 4 applies to its segment decisions; the same detect→JSON→act pattern appears in M-150.

**M-149** — Gap 17, Tier 4 material gathering — audio output QC: a real open-source silence-detection and loudness-normalisation editing pipeline.