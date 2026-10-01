# AIM 2024 Super-Resolution Challenge quality-assessment findings (arXiv 2410.04225) — why PSNR/SSIM fail on upscaled content

- **Title:** AIM 2024 Challenge on Super-Resolution / quality assessment results ("PSNR and SSIM… unfit for accurately estimating SR quality")
- **Author/Site:** ECCV AIM 2024 challenge organizers (challenge report on arXiv)
- **Source URLs:** https://arxiv.org/abs/2410.04225
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed-conference (ECCV workshop) challenge report; key statement captured verbatim at access time.

**Capture note:** The metric-suitability statement captured verbatim at access time; full per-method tables not re-quoted in this pass (recorded capture limit). Legitimacy flag: academic challenge report.

---

## 1. What it says (verbatim excerpts)

> "The classical PSNR and SSIM methods, despite wide use in SR research papers, are unfit for accurately estimating SR quality."

## 2. Facts

- The AIM 2024 (ECCV workshop) super-resolution challenge report documents that PSNR and SSIM, although the standard metrics in SR papers, do not reliably estimate the quality humans perceive on super-resolved content.
- Super-resolution produces *plausible* rather than pixel-matching output; pixel-space metrics punish learned SR results that humans consider good, and reward trivial upscales that humans dislike.
- The finding matches the broader literature pattern: metrics behave differently when the operation changes resolution (upscaling) vs when it only re-encodes at the same resolution.

## 3. What it teaches

- For an editing pipeline that upscales (e.g. SD→HD deliverable), PSNR/SSIM are the wrong gate: judged by them, a resize step can score worse than a plain interpolation when the real visual result is better.
- The AIM quote is the named-source ammunition for the design decision: resolution-changing operations need VMAF-family metrics (or human review), not pixel-matching metrics.
- Content-type awareness is a recurring theme across the research materials in this gap: metric choice must follow the operation type (transcode vs resize vs recomposite).

**Cross-check note:** ERQA (M-195) reaches the same conclusion specifically for VMAF/MS-SSIM on super-resolution; MSU (M-196) shows VMAF best on compression; together they split the metric-choice advice by operation class.

**M-194** — Gap 18 material gathering — technical quality metrics: the AIM 2024 SR challenge's finding that PSNR/SSIM are unfit for measuring upscaled-content quality.