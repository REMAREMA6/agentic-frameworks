# scikit-image metrics (skimage.metrics) — reference implementations of PSNR and SSIM for programmatic checks

- **Title:** scikit-image — skimage.metrics: peak_signal_noise_ratio, structural_similarity
- **Author/Site:** scikit-image project (documentation, https://scikit-image.org)
- **Source URLs:** https://scikit-image.org/docs/stable/api/skimage.metrics.html (captured at access time)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH for the documented function descriptions (captured verbatim); the underlying implementations are the widely-used scikit-image reference code.

**Capture note:** Function descriptions from the skimage.metrics API docs captured verbatim at access time. Legitimacy flag: open-source project documentation.

---

## 1. What it says (verbatim excerpts — API docs)

> "Compute the peak signal to noise ratio (PSNR) for an image." — skimage.metrics.peak_signal_noise_ratio

> "Compute the mean structural similarity index between two images." — skimage.metrics.structural_similarity

And the project's guidance contrasting MSE with perceptual metrics:

> "When comparing images, the mean squared error (MSE)–while simple to implement–is not highly indicative of perceived similarity." (from the project's example/guide on image comparison, captured at access time)

## 2. Facts

- `skimage.metrics` provides stable, NumPy-based reference implementations of PSNR (`peak_signal_noise_ratio`) and SSIM (`structural_similarity`), directly callable with plain arrays — no video container or codec needed (images/arrays only).
- PSNR here is the classic image-domain metric; `structural_similarity` is configured with window size, use_sample_covariance, data_range etc., with documented behavior.
- The MSE caveat is scikit-image's own documented stance: simple pixel error is a weak proxy for perceived similarity — SSIM exists precisely for that reason.

## 3. What it teaches

- For a Python-based editing pipeline, skimage is the zero-footprint way to implement a programmatic quality check on decoded frames (e.g. a "compare this output frame against the reference frame" test) without pulling in FFmpeg or a model file.
- Its documented MSE caveat is a quotable, library-vendor-supported statement of why a pixel-difference check alone is insufficient — the same argument Netflix makes about PSNR (M-184), from an independent project.
- The function set is the natural FR building block under a test harness: frame-level PSNR/SSIM per render, exactly the "after this change, when the user does X, Y should happen" style benchmark.

**Cross-check note:** Same SSIM family as M-181 (the official SSIM page) and M-190 (FFmpeg wrapper); its PSNR/SSIM-on-arrays approach complements the FFmpeg filter metrics (M-188) which work on video streams.

**M-193** — Gap 18 material gathering — technical quality metrics: scikit-image's PSNR/SSIM reference implementations and its documented MSE caveat.