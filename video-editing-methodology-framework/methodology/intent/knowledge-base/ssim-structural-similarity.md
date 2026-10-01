# SSIM (Wang, Bovik, Sheikh & Simoncelli, IEEE TIP 2004) — structural similarity full-reference image quality

- **Title:** "Image Quality Assessment: From Error Visibility to Structural Similarity"
- **Author/Site:** Zhou Wang, Alan C. Bovik, Hamid R. Sheikh, Eero P. Simoncelli; official page at the Laboratory for Computational Vision (NYU), https://www.cns.nyu.edu/~lcv/ssim/
- **Source URLs:** https://www.cns.nyu.edu/~lcv/ssim/ and https://live.ece.utexas.edu/publications/2004/zwang_ssim_ieeeip2004.pdf — IEEE Transactions on Image Processing, vol. 13, no. 4, pp. 600-612, April 2004
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official author page for a peer-reviewed IEEE journal paper; both quotes below captured verbatim at access time.

**Capture note:** The official SSIM page and the paper PDF URL were both captured verbatim at access time; quotes are from the page text itself, not reconstructed from memory. Legitimacy flag: peer-reviewed publication plus author-maintained page with free reference implementation (`ssim_index.m`).

---

## 1. What it says (verbatim excerpts — official SSIM page, cns.nyu.edu)

> "The SSIM index can be viewed as a quality measure of one of the images being compared, provided the other image is regarded as of perfect quality. It is an improved version of the universal image quality index."

> "Z. Wang, A. C. Bovik, H. R. Sheikh and E. P. Simoncelli, 'Image Quality Assessment: From Error Visibility to Structural Similarity', IEEE Transactions on Image Processing, vol. 13, no. 4, pp. 600-612, Apr. 2004."

## 2. Facts

- SSIM measures the similarity between two images by comparing luminance, contrast and structure in local windows; one image plays the role of a perfect-quality reference and the other is measured against it — i.e. it is a **full-reference** metric.
- It is the direct improvement of the earlier universal image quality index by the same group.
- The author page makes the reference MATLAB function `ssim_index.m` freely downloadable, and the paper PDF is freely hosted at live.ece.utexas.edu.
- Widely used in later work as the perceptual baseline: the scikit-image note (M-193) contrasts it with MSE, and VMAF comparisons treat it as a standard incumbent (M-196).

## 3. What it teaches

- SSIM is the canonical "perceptual, but still full-reference" comparison: when both the rendered output and a trusted reference exist, SSIM scores closeness in structure rather than raw pixel difference.
- Its official definition as "quality of one image when the other is regarded as perfect quality" restates exactly the FR condition for an automated output check: we need a reference that is trusted to be good.
- The same-role pair with MSE (M-193) is the working lesson for output validation: raw pixel error is a poor perception proxy; a structural comparison is the next step up.

**Cross-check note:** VMAF's authors (M-184) cite SSIM as one of the traditional metrics that "fail to provide scores that consistently predict the DMOS ratings from observers," and MSU (M-196) reports MS-SSIM correlating better than SSIM — so SSIM is a baseline to improve on, not the final word.

**M-181** — Gap 18 material gathering — technical quality metrics: the structural-similarity full-reference metric, its official definition and reference implementation.