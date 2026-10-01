# RAPIQUE (arXiv 2101.10955) — rapid, accurate, no-reference video quality prediction for user-generated content

- **Title:** "RAPIQUE: Rapid and Accurate Video Quality Prediction of User Generated Content"
- **Author/Site:** Zhengzhong Tu, Xiangxu Yu, Yilin Wang, Neil Birkbeck, Balu Adsumilli, Alan C. Bovik
- **Source URLs:** https://arxiv.org/abs/2101.10955 (abstract captured directly and verbatim); related DOI https://doi.org/10.1109/OJSP.2021.3090333 (IEEE Open Journal of Signal Processing, 2021)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed publication (IEEE OJSP 2021); abstract captured verbatim from the arXiv abs page.

**Capture note:** arXiv abs page fetched directly; title, author list, abstract, submission history and related DOI captured verbatim. Legitimacy flag: peer-reviewed journal paper; open arXiv preprint.

---

## 1. What it says (verbatim excerpts — arXiv abs page for 2101.10955)

Title: "RAPIQUE: Rapid and Accurate Video Quality Prediction of User Generated Content". Authors: Zhengzhong Tu, Xiangxu Yu, Yilin Wang, Neil Birkbeck, Balu Adsumilli, Alan C. Bovik. Submitted on 26 Jan 2021 (v1), last revised 14 Nov 2021 (v2). Comments: "IEEE Open Journal of Signal Processing 2021".

Abstract (verbatim):

> "Blind or no-reference video quality assessment of user-generated content (UGC) has become a trending, challenging, heretofore unsolved problem. Accurate and efficient video quality predictors suitable for this content are thus in great demand to achieve more intelligent analysis and processing of UGC videos. Previous studies have shown that natural scene statistics and deep learning features are both sufficient to capture spatial distortions, which contribute to a significant aspect of UGC video quality issues. However, these models are either incapable or inefficient for predicting the quality of complex and diverse UGC videos in practical applications. Here we introduce an effective and efficient video quality model for UGC content, which we dub the Rapid and Accurate Video Quality Evaluator (RAPIQUE), which we show performs comparably to state-of-the-art (SOTA) models but with orders-of-magnitude faster runtime. RAPIQUE combines and leverages the advantages of both quality-aware scene statistics features and semantics-aware deep convolutional features, allowing us to design the first general and efficient spatial and temporal (space-time) bandpass statistics model for video quality modeling. Our experimental results on recent large-scale UGC video quality databases show that RAPIQUE delivers top performances on all the datasets at a considerably lower computational expense. We hope this work promotes and inspires further efforts towards practical modeling of video quality problems for potential real-time and low-latency applications. To promote public usage, an implementation of RAPIQUE has been made freely available online: this https URL."

## 2. Facts

- RAPIQUE = "Rapid and Accurate Video Quality Evaluator"; IEEE Open Journal of Signal Processing, 2021; arXiv:2101.10955 (v2, 14 Nov 2021).
- It is a **no-reference** (blind) video quality model aimed at user-generated content (UGC).
- Design: combines quality-aware **natural scene statistics** features with **semantics-aware deep convolutional** features — described as "the first general and efficient spatial and temporal (space-time) bandpass statistics model for video quality modeling".
- Reported performance: comparable to SOTA models with orders-of-magnitude faster runtime, top performance "on all the datasets" at "considerably lower computational expense"; implementation freely available online.

## 3. What it teaches

- For finished UGC output, a learned no-reference quality score is available that is both accurate and cheap enough for large-scale use — an option when all the manual thresholding of black/freeze/duplicate checks (M-167..M-174) needs a single overall quality verdict.
- The model unifies two feature families — scene-statistics (the BRISQUE lineage, M-180) and deep-convolutional semantics — the standard architecture pattern for modern NR metrics.
- "Space-time bandpass statistics" is the explicit temporal extension of spatial NSS: the temporal dimension is modelled with bandpass statistics, not just appended frames — directly relevant to detecting temporal defects (freeze, drop, jerkiness) as quality-relevant signal, not only spatial impairments.
- UGC is named as a hard, distinct problem class: "heretofore unsolved", "complex and diverse" — an agent validating heterogeneous content (social clips, screen recordings) should expect learned-quality baseline behavior to differ from broadcast content.

**Cross-check note:** The NSS lineage connects to BRISQUE (M-180); freeze/drop/jerkiness as temporal quality signals: freezedetect (M-167), NTIA TI² motion-energy metric (M-174); the "does the overall video look good" verdict complements the per-defect detectors (M-167..M-174) and the frame-extraction review band (Gap 16).

**M-179** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: a rapid no-reference UGC video-quality model — scene statistics + deep features, space-time bandpass statistics, and an overall-quality verdict for finished output.