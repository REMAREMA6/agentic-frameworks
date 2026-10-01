# Shot boundary detection method based on a new extensive dataset and mixed features (Gushchin, Antsiferova & Vatolin, 2021)

- **Title:** Shot boundary detection method based on a new extensive dataset and mixed features
- **Author/Site:** Artem Gushchin, Anastasia Antsiferova, Dmitriy Vatolin (Lomonosov Moscow State University) — arXiv 2109.01057
- **Source URL:** https://arxiv.org/abs/2109.01057
- **Date accessed:** 2026-09-08

Captured from the arXiv abstract page (arXiv 2109.01057v1, submitted 2 Sep 2021), fetched
2026-09-08. Scope: a modern hybrid (non-learned) method combining color-histogram features
with object-boundary features, evaluated on a dataset larger than TRECVID with a reported
F-score of 0.9794 on BBC Planet Earth / RAI.

---

## 1. The abstract (verbatim)

> Shot boundary detection in video is one of the key stages of video data processing. A
> new method for shot boundary detection based on several video features, such as color
> histograms and object boundaries, has been proposed. The developed algorithm was tested
> on the open BBC Planet Earth [1] and RAI [2] datasets, and the MSU CC datasets, based on
> videos used in the video codec comparison conducted at MSU, as well as videos from the
> IBM set, were also plotted. The total dataset for algorithm development and testing
> exceeded the known TRECVID datasets. Based on the test results, the proposed algorithm
> for scene change detection outperformed its counterparts with a final F-score of
> 0.9794.

## 2. Reported comparison (Table 2 of the paper, as documented)

Proposed method at F-score **0.9794** (precision 0.9784, recall 0.9803, 31 FPS) versus
VQMT 0.9476, FFmpeg 0.9448, and PySceneDetect 0.9526 on BBC Planet Earth / RAI.

## 3. Facts (context, not restriction)

- A heuristic/feature-based method (not deep learning); combines color histograms with
  **object-boundary features**.
- Reported F-score 0.9794 vs PySceneDetect 0.9526 on BBC/RAI — a concrete comparison of a
  method against the M-14 tool on the same footage.
- Also documented in CEUR-WS Vol-3027 (paper18) with the same tables.

## 4. What it teaches

- That a non-learned, mixed-feature method (color histograms + object boundaries) can
  outperform classic tools and reach F-score ≈ 0.98 on raw continuous footage (BBC Planet
  Earth, RAI) — a concrete expectation for what feature-based SBD can achieve.
- The object-boundary feature is the connective tissue to the edge-based family described
  in M-16/M-17.