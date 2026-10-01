# AQA survey (Pattern Recognition 2026) — modality-driven taxonomy & unified benchmark

- **Title:** A comprehensive survey of action quality assessment: Method and benchmark
- **Author/Site:** K. Zhou, R. Cai, L. Wang, H.P. Shum, X. Liang — Pattern Recognition, vol. 179, 113933, 2026 (arXiv 2412.11149)
- **Source URLs:** ScienceDirect S0031320326008988 (webfetch 400 via direct; abstract verified via arXiv) https://www.sciencedirect.com/science/article/pii/S0031320326008988 ; arXiv abstract https://arxiv.org/abs/2412.11149
- **Date accessed:** 2026-09-10

**Capture note:** Direct ScienceDirect fetch returns 400; full abstract captured from the arXiv version to `/tmp/opencode/gap10/aqa-survey-arxiv.html.txt` (4.5 KB extract), which is the same paper (Pattern Recognition, pub. 2026). Peer-reviewed journal survey. Legitimacy flag: peer-reviewed.

---

## 1. What it says (verbatim excerpts — arXiv abstract, Pattern Recognition 2026)

> "Action Quality Assessment (AQA) aims to automatically evaluate how well human actions are performed and has been widely applied in sports analysis, skill assessment, and healthcare. However, AQA studies are often developed under heterogeneous datasets and evaluation settings, making systematic comparison across methods difficult."

The taxonomy:

> "To address these challenges, we present a comprehensive survey of recent advances in AQA. In particular, we propose a modality-driven hierarchical taxonomy that organizes existing methods into video-based, skeleton-based, and multi-modal approaches, and analyze the methodological evolution of representative models."

The benchmark:

> "We further establish a unified benchmark for representative video-based AQA methods by integrating diverse datasets and standardized evaluation protocols, enabling consistent comparison in terms of both accuracy and computational efficiency."

Future directions:

> "Finally, we analyze emerging research trends, identify key challenges in current AQA research, and outline future directions ranging from near-term methodological advances to longer-term opportunities enabled by emerging AI paradigms."

## 2. Facts

- AQA = automatic evaluation of how well human actions are performed (sports, skill, healthcare).
- Proposed taxonomy: modality-driven hierarchical — video-based, skeleton-based, multi-modal.
- Establishes a unified video-based AQA benchmark with six datasets and seven metrics (per search-result summary of the article highlights).
- Pattern Recognition vol. 179, article 113933 (2026); arXiv 2412.11149.
- Authors: K. Zhou, R. Cai, L. Wang, H.P. Shum, X. Liang (Tsinghua-affiliated).

## 3. What it teaches

- The three-modality taxonomy (video / skeleton / multi-modal) for performance-quality evaluation — the structure to map any action-quality method onto.
- AQA benchmarking needs unified datasets + standardized protocols (heterogeneous settings block comparison) — the same comparability lesson as VQA (DOVER M-86) and shot detection (M-64/65).
- Relevant to judging "how well a performance was done" in takes.

**Cross-check note:** one of three AQA surveys (M-81 expressive, M-82 this, M-83 sports AV) — this is the general method-and-benchmark survey.