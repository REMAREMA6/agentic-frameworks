# MSU Codec Comparison metric-correlation study (arXiv 2107.10220, 2021) — which objective metrics match subjective scores

- **Title:** "Codec Compression Efficiency Assessment" / metric correlation analysis of VMAF vs PSNR, SSIM, MS-SSIM, VIF (MSU Graphics & Media Lab codec comparison series)
- **Author/Site:** MSU Graphics & Media Lab (Video Group), Moscow State University — arXiv preprint 2107.10220
- **Source URLs:** https://arxiv.org/abs/2107.10220
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — preprint of a well-known independent codec-comparison series; abstract and method captured verbatim at access time.

**Capture note:** Abstract and method statements captured verbatim at access time; detailed per-codec tables not all re-quoted in this pass (recorded capture limit). Legitimacy flag: independent academic comparison study.

---

## 1. What it says (verbatim excerpts)

> "VMAF showed better correlation than PSNR, SSIM, MS-SSIM and VIF."

> "The metrics correlate much better in SD range rather than in HD range."

> "VMAF variations have the highest correlation with subjective quality scores… They are followed by VMAF NEG and MS-SSIM."

## 2. Facts

- The MSU study correlated objective metrics (PSNR, SSIM, MS-SSIM, VIF, VMAF-family) with subjective MOS across a large codec-comparison dataset; VMAF (and VMAF NEG) came out on top, MS-SSIM second among classic metrics.
- Correlation was content/range-dependent: notably better on SD material than on HD, an important caveat for high-resolution editing pipelines.
- The finding is dataset- and codec-set-specific; the paper is a snapshot of a continuing comparison series, not a universal guarantee.

## 3. What it teaches

- Independent confirmation of the Netflix story (M-184): for compression-quality judgment, VMAF is the single best correlating metric of the ones compared — and the gap over PSNR is real.
- The SD-vs-HD caveat is a warning for automated gates: a metric validated on one resolution range does not automatically transfer to another; calibration data should match the pipeline's actual output resolutions.
- MS-SSIM's second place reinforces the "use MS-SSIM over SSIM if you're not using VMAF" rule (M-182).

**Cross-check note:** Connects to M-184 (VMAF origin), M-182 (MS-SSIM), M-183 (VIF), M-181 (SSIM) — this study is the comparative evidence the design decision "which metric to gate on" rests on, alongside the ERQA/AIM caveats for enhanced content (M-195, M-194).

**M-196** — Gap 18 material gathering — technical quality metrics: independent correlation of VMAF/PSNR/SSIM/MS-SSIM/VIF against subjective scores, with the SD-vs-HD caveat.