# MS-SSIM (Wang, Simoncelli & Bovik, Asilomar 2003) — multiscale structural similarity

- **Title:** "Multiscale structural similarity for image quality assessment"
- **Author/Site:** Zhou Wang, Eero P. Simoncelli, Alan C. Bovik
- **Source URLs:** DOI https://doi.org/10.1109/ACSSC.2003.1292216 — 37th Asilomar Conference on Signals, Systems and Computers, 2003, pp. 1398-1402; free PDF: https://live.ece.utexas.edu/publications/2003/zw_asil2003_msssim.pdf (also the basis of the IEEE TIP 2004 jacket-cited version)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed conference paper; abstract captured verbatim at access time.

**Capture note:** Abstract captured from the freely hosted PDF at live.ece.utexas.edu at access time. Legitimacy flag: peer-reviewed IEEE conference publication, author-hosted PDF.

---

## 1. What it says (verbatim excerpts — abstract)

> "The structural similarity image quality paradigm is based on the assumption that the human visual system is highly adapted for extracting structural information from the scene, and therefore a measure of structural similarity can provide a good approximation to perceived image quality. This paper proposes a multiscale structural similarity method, which supplies more flexibility than previous single-scale methods in incorporating the variations of viewing conditions."

## 2. Facts

- MS-SSIM generalizes single-scale SSIM (M-181) by evaluating luminance and structure at several scales, with **viewing-condition flexibility** as the stated motivation: what looks good at close viewing distance differs from a distance.
- The paper reports the multiscale weight scheme used to combine scales into one score.
- The MATLAB reference implementation (`multissim`) uses scale weights [0.0448, 0.2856, 0.3001, 0.2363, 0.1333] for the five scales when the data are given as RGB frames.
- MS-SSIM is now a standard component of image-quality libraries: piq lists it (M-192), and libvmaf's FFmpeg integration exposes `float_ms_ssim` as a VMAF feature (M-191).

## 3. What it teaches

- Multiscale comparison is the documented fix for one of SSIM's weaknesses: a single window size cannot match how a viewer perceives content watched at different distances/display sizes.
- For edited-video output checks, MS-SSIM is the "slightly better SSIM" option that the metric libraries expose with one flag — worth using instead of SSIM when the pipeline already computes SSIM but resolution/display distance varies.
- The scale-weight table is a concrete, quotable specification of how the metric aggregates; it is also the metric MSU found second-best after VMAF in subjective correlation (M-196).

**Cross-check note:** MSU codec comparison (M-196) reports "VMAF variations have the highest correlation with subjective quality scores… They are followed by VMAF NEG and MS-SSIM," positioning MS-SSIM as the strongest non-fused classic metric. ERQA (M-195) warns MS-SSIM performs poorly on super-resolution content.

**M-182** — Gap 18 material gathering — technical quality metrics: the multiscale structural-similarity metric and its scale-weight specification.