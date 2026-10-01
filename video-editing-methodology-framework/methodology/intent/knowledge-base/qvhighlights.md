# QVHighlights — moment retrieval & highlight detection via natural language queries (NeurIPS 2021)

- **Title:** QVHighlights: Detecting Moments and Highlights in Videos via Natural Language Queries
- **Author/Site:** Jie Lei, Tamara L. Berg, Mohit Bansal — Department of Computer Science, University of North Carolina at Chapel Hill. NeurIPS 2021 (dataset + Moment-DETR baseline).
- **Source URLs:** arXiv https://arxiv.org/abs/2107.09609 (paper PDF captured)
- **Date accessed:** 2026-09-10

**Capture note:** PDF downloaded and text-extracted to `/tmp/opencode/gap10/qvhighlights.txt` (735 lines). Peer-reviewed conference paper + public dataset. Legitimacy flag: peer-reviewed.

---

## 1. What it says (verbatim excerpts — QVHighlights paper)

Abstract:

> "Detecting customized moments and highlights from videos given natural language (NL) user queries is an important but under-studied topic. One of the challenges in pursuing this direction is the lack of annotated data. To address this issue, we present the Query-based Video Highlights (QVHighlights) dataset. It consists of over 10,000 YouTube videos, covering a wide range of topics, from everyday activities and travel in lifestyle vlog videos to social and political activities in news videos. Each video in the dataset is annotated with: (1) a human-written free-form NL query, (2) relevant moments in the video w.r.t. the query, and (3) five-point scale saliency scores for all query-relevant clips. This comprehensive annotation enables us to develop and evaluate systems that detect relevant moments as well as salient highlights for diverse, flexible user queries."

Moment-DETR:

> "We also present a strong baseline for this task, Moment-DETR, a transformer encoder-decoder model that views moment retrieval as a direct set prediction problem, taking extracted video and query representations as inputs and predicting moment coordinates and saliency scores end-to-end."

Existing-dataset limitations:

> "However, most of the datasets are reported to have a strong temporal bias, where more moments appear at the beginning of the videos than at the end. Meanwhile, for each video-query pair, all of the datasets provide annotations with only a single moment. In reality, there are often multiple moments, i.e., several disjoint moments in a video, that are related to a given query."

## 2. Facts

- QVHighlights: >10,000 YouTube videos annotated with (1) free-form NL query, (2) relevant moments per query, (3) 5-point saliency scores per query-relevant clip.
- Covers lifestyle vlog videos (everyday activities, travel) and news videos (social/political activities).
- Moment-DETR baseline: transformer encoder-decoder; moment retrieval as direct set prediction (moment coordinates + saliency scores end-to-end); outperforms prior methods with weakly supervised pretraining on ASR captions.
- Prior datasets had temporal bias (moments concentrated at video starts) and single-moment annotations; QVHighlights addresses both.
- Data and code public: https://github.com/jayleicn/moment_detr (UNC Chapel Hill; Lei, Berg, Bansal).

## 3. What it teaches

- The joint moment-retrieval + highlight-detection task: given a natural-language query, find the relevant time ranges AND the salient highlights — exactly the "find the good parts" operation a dialogue-driven editor performs.
- Multi-moment reality: one query often matches several disjoint moments — supports multiple picks per query, unlike old single-moment datasets.
- Saliency scores (5-point) per clip as the highlight label — a concrete annotation scheme for ranking candidate shots.

**Cross-check note:** complements HIVE/AURORA-style perception (M-46/38) and EditIQ (M-80)'s LLM-driven shot selection; query-conditioned relevance is distinct from the open-ended highlight detection in M-85-related works.