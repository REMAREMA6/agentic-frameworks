# BRISQUE (Mittal, Moorthy & Bovik, IEEE TIP 2012) — distortion-generic no-reference image quality in the spatial domain

- **Title:** "No-Reference Image Quality Assessment in the Spatial Domain" (BRISQUE)
- **Author/Site:** Anish Mittal, Anush Krishna Moorthy, Alan Conrad Bovik (The University of Texas at Austin, Laboratory for Image and Video Engineering)
- **Source URLs:** DOI https://doi.org/10.1109/TIP.2012.2214050 — IEEE Transactions on Image Processing, vol. 21, no. 12, pp. 4695-4708, December 2012
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed IEEE journal paper; abstract fragment captured verbatim; the abstract's remaining sentences not re-verified in this pass (capture limit recorded).

**Capture note:** The core sentence of the abstract was captured verbatim from the paper record at access time; the rest of the abstract text is not re-quoted here (capture limit recorded in-material rather than re-constructing from memory). Legitimacy flag: peer-reviewed publication.

---

## 1. What it says (verbatim excerpts — IEEE TIP 21(12), 2012)

From the abstract (verbatim fragment):

> "…does not compute distortion-specific features, such as ringing, blur, or blocking, but instead uses scene statistics of locally normalized luminance coefficients…"

(model name and remaining abstract sentences elided in this capture.)

## 2. Facts

- BRISQUE is the natural-scene-statistics-based, distortion-generic **no-reference** image quality model of Mittal, Moorthy & Bovik (IEEE TIP 21(12):4695-4708, Dec 2012, DOI 10.1109/TIP.2012.2214050).
- It operates **in the spatial domain**: quality is inferred from the statistics of locally normalized luminance coefficients ("scene statistics"), without computing distortion-specific features such as ringing, blur or blocking.
- The model's premise: distortion reduces the "naturalness" of image statistics, so quality can be related to natural scene statistics.

## 3. What it teaches

- The flagship result of the NSS approach: a blind quality score computed from locally-normalized luminance statistics — no reference image, no distortion taxonomy needed. It is the spatial-domain ancestor whose feature family RAPIQUE (M-179) reuses for video.
- "No distortion-specific features" is the lesson for generic QC: a statistics-based detector can flag "unnatural" content without knowing what kind of defect caused it — complementary to the explicit per-defect detectors (black, freeze, duplicate: M-167..M-174).
- Its place in the validation stack: per-frame BRISQUE scores (or a learned video metric like RAPIQUE) give a continuous "does this frame look degraded" signal, while the dedicated filters give the categorical verdicts (black interval, freeze run, duplicated frames).

**Cross-check note:** RAPIQUE (M-179) explicitly builds on the NSS/deep feature combination and reports video-level results on UGC databases; the frame-level no-reference score pairs with per-frame FFmpeg statistics (M-168) and the review-frame selection work of Gap 16.

**M-180** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: the canonical distortion-generic no-reference spatial-domain image quality model — locally-normalized luminance scene statistics as a generic degradation signal.