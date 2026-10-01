# it-just-works/shot-boundary-detection — windowed C/T/E classification dataset (Hugging Face, 2026)

- **Title:** it-just-works/shot-boundary-detection — Shot Boundary Detection Dataset
- **Author/Site:** it-just-works — Hugging Face Datasets
- **Source URL:** https://huggingface.co/datasets/it-just-works/shot-boundary-detection
- **Date accessed:** 2026-09-08

Captured from the Hugging Face dataset card, verified 2026-09-08. Scope: the windowed
classification formulation of shot-boundary detection — 61-frame clips centered on a
labeled key frame, labeled C (Cut) / T (Transition) / E (Empty) — and the dataset's
documented composition, evaluation guidance, and limitations.

---

## 1. What the dataset provides

It provides "over 3.4 million uniformly structured 61-frame video clips. Each clip is
centered on a key frame (the 31st), labeled as C (Cut): a direct shot boundary; T
(Transition): a gradual transition (e.g., fade, dissolve); E (Empty): no boundary
present."

## 2. Composition and provenance

Data is sourced "from AutoShot, ClipShots, and crawled Pexels videos, with both real and
synthetically generated examples." Each instance carries 60 frames of temporal context
around the labeled frame (61 frames total, boundary at the center).

## 3. Evaluation guidance

Evaluation is recommended "using Precision, Recall, F1-score, and confusion matrices."

## 4. Facts (context, not restriction)

- A dataset resource (not a method); it aggregates AutoShot + ClipShots + Pexels and
  documents its own windowing/labeling/preprocessing decisions and known limitations
  (annotation noise, synthetic biases, FFMPEG artifacts).
- The C/T/E windowed shape is the standard training/evaluation formulation for learned
  SBD models — the same window-of-frames idea used by M-15 (TransNet V2) and M-19
  (AutoShot/SHOT).
- The `scenedataset` PyPI package (v1.0.2, single-author cookiecutter) merely wraps
  PySceneDetect — at most a footnote here, not a methodology source.

## 5. What it teaches

- The windowed classification formulation of shot-boundary detection (a 61-frame clip
  with the boundary at the center, labeled C/T/E).
- A concrete train/test resource over real footage (AutoShot + ClipShots + Pexels), with
  documented limitations.
- Standard evaluation metrics for such models (Precision/Recall/F1/confusion matrix).