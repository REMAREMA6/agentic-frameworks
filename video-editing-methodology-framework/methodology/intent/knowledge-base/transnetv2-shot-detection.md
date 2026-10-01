# TransNet V2 — An effective deep network architecture for fast shot transition detection

- **Title:** TransNet V2: An effective deep network architecture for fast shot transition detection
- **Author/Site:** Tomáš Souček, Jakub Lokoč — arXiv paper + reference implementation (github.com/soCzech/TransNetV2)
- **Source URL:** https://arxiv.org/abs/2008.04838 · https://github.com/soCzech/TransNetV2
- **Date accessed:** 2026-09-08
- **Predecessor:** original TransNet paper — Souček, Moravec & Lokoč, arXiv 1906.03363 (2019)

Captured from the arXiv abstract page (arXiv 2008.04838) and the repository README
evaluation table. Scope: the deep-network approach to shot transition detection covering
hard cuts and gradual changes, its windowed evaluation formulation, and the reported F1
figures on three public datasets. Methodology-level framing is provided by M-16/M-17.

---

## 1. The method, from the abstract

Deep-learning approaches "significantly improved the accuracy of shot transition
detection using 3D convolutional architectures"; the model addresses "common shot
transitions like hard cuts or simple gradual changes" and "reaches state-of-the-art
performance on respected benchmarks."

## 2. Reported evaluation (from the repository's evaluation table)

TransNet V2 F1 scores: **77.9 on ClipShots, 96.2 on BBC Planet Earth, 93.9 on RAI.**

## 3. The predecessor paper (original TransNet, arXiv 1906.03363 — 2019)

Same line of work: "a simple modular convolutional neural network architecture that
achieves state-of-the-art results on the RAI dataset with well above real-time inference
speed even on a single mediocre GPU", using "dilated convolutions" on "small resized
frames", trained on "randomly generated transitions using selected shots from the TRECVID
IACC.3 dataset".

Citation note: a summary link labeled "TransNet V2 → 1906.03363" actually points to this
2019 original, not to V2; V2 is arXiv 2008.04838.

## 4. Facts (context, not restriction)

- A deep-learning (3D-convolutional) method; a trained model instance is provided for
  convenient use.
- Evaluates windows of frames rather than a single frame pair — the windowed formulation
  also used by M-19's SHOT method and by the M-21 C/T/E dataset (61-frame clips).
- Trained on artificial data (randomly generated transitions); M-19 (AutoShot) reports
  beating TransNet V2 by 4.2% F1 on its short-form SHOT dataset and by 1.1%/0.9%/1.2% on
  ClipShots/BBC/RAI.
- Tool-level source; the methodology is covered by the surveys M-16/M-17.

## 5. What it teaches

- Shot transition detection covering hard cuts and gradual changes, using a
  3D-convolutional deep network trained on artificial data.
- A provided trained model for analyzing large video archives.
- Window-of-frames evaluation as the standard learned-SBD formulation.