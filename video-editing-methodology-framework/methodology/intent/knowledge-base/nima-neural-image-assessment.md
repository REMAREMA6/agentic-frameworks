# NIMA — Neural Image Assessment (Talebi & Milanfar, IEEE TIP 2018)

- **Title:** NIMA: Neural Image Assessment
- **Author/Site:** Hossein Talebi, Peyman Milanfar — Google Research. IEEE Transactions on Image Processing 27(8):3998-4011, 2018 (first posted arXiv 15 Sep 2017; v2 26 Apr 2018).
- **Source URLs:** arXiv https://arxiv.org/abs/1709.05424 (captured); DOI 10.1109/TIP.2018.2831899 (IEEE page not directly fetchable)
- **Date accessed:** 2026-09-10

**Capture note:** Full arXiv abstract page captured to `/tmp/opencode/gap10/nima-arxiv.html.txt` (4.3 KB extract) with the correct arXiv ID **1709.05424** — the earlier guess 1609.06645 was wrong (that ID fetches an asteroseismology paper). Peer-reviewed paper (IEEE TIP 2018). Legitimacy flag: peer-reviewed.

---

## 1. What it says (verbatim excerpts — arXiv abstract page)

Abstract:

> "Automatically learned quality assessment for images has recently become a hot topic due to its usefulness in a wide variety of applications such as evaluating image capture pipelines, storage techniques and sharing media. Despite the subjective nature of this problem, most existing methods only predict the mean opinion score provided by datasets such as AVA and TID2013. Our approach differs from others in that we predict the distribution of human opinion scores using a convolutional neural network. Our architecture also has the advantage of being significantly simpler than other methods with comparable performance. Our proposed approach relies on the success (and retraining) of proven, state-of-the-art deep object recognition networks. Our resulting network can be used to not only score images reliably and with high correlation to human perception, but also to assist with adaptation and optimization of photo editing/enhancement algorithms in a photographic pipeline. All this is done without need for a 'golden' reference image, consequently allowing for single-image, semantic- and perceptually-aware, no-reference quality assessment."

Venue/cite:

> "Comments: IEEE Transactions on Image Processing 2018. … Related DOI: https://doi.org/10.1109/TIP.2018.2831899"

History: submitted 15 Sep 2017 (v1), last revised 26 Apr 2018 (v2).

## 2. Facts

- NIMA: no-reference image quality assessment predicting the **distribution** of human opinion scores (not just mean opinion score), via CNN.
- Reuses/retrains deep object-recognition networks (simpler than comparable methods).
- Applications: evaluating capture pipelines, storage, sharing media; guiding photo editing/enhancement.
- No golden reference needed — single-image, semantic- and perceptually-aware no-reference scoring.
- Published IEEE TIP 2018; DOI 10.1109/TIP.2018.2831899; arXiv 1709.05424.

## 3. What it teaches

- The distribution-prediction idea: instead of a single MOS, predict the score distribution — a richer quality signal (uncertainty/agreement) than a point score.
- No-reference, single-image quality scoring as the image-side counterpart to DOVER (M-86, video) and JNB (M-74, sharpness) — usable in per-frame/take quality screening.

**Cross-check note:** image-level no-reference quality (cf. M-74 JNB sharpness; M-86 DOVER video).