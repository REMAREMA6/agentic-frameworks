# Netflix TechBlog (Zhi Li et al., 2016) — "Toward A Practical Perceptual Video Quality Metric" (VMAF design story)

- **Title:** "Toward A Practical Perceptual Video Quality Metric"
- **Author/Site:** Zhi Li, Anne Aaron, Ioannis Katsavounidis, Anush Moorthy, Megha Manohara — Netflix Technology Blog, June 6, 2016
- **Source URLs:** https://netflixtechblog.com/toward-a-practical-perceptual-video-quality-metric-653f208b9652 (captured via the Wayback Machine: https://web.archive.org/web/2017id_/https://netflixtechblog.com/toward-a-practical-perceptual-video-quality-metric-653f208b9652)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — first-party engineering blog by the metric's creators describing their own design and dataset; full body captured verbatim via the Internet Archive (the Medium page itself returned HTTP 403 without the archive).

**Capture note:** Full article body captured verbatim through the archive at access time; quotes below are direct excerpts. Legitimacy flag: first-party primary source (the authors' own description of VMAF's purpose, dataset and construction).

---

## 1. What it says (verbatim excerpts)

> "Our method, Video Multimethod Assessment Fusion (VMAF), seeks to reflect the viewer's perception of our streaming quality. We are open-sourcing this tool and invite the research community to collaborate with us on this important project."

> "Although researchers and engineers in the field are well-aware that PSNR does not consistently reflect human perception, it remains the de facto standard for codec comparisons and codec standardization work."

> "It can be seen from the graphs that these metrics fail to provide scores that consistently predict the DMOS ratings from observers. For example, focusing on the PSNR graph on the upper left corner, for PSNR values around 35 dB, the 'ground-truth' DMOS values range anywhere from 10 (impairments are annoying) to 100 (impairments are imperceptible)."

On the dataset:

> "To build a dataset more tailored to the Netflix use case, we selected a sample of 34 source clips (also called *reference videos*), each 6 seconds long, from popular TV shows and movies from the Netflix catalog… Using the source clips, we encoded H.264/AVC video streams at resolutions ranging from 384×288 to 1920×1080 and bitrates from 375 kbps to 20,000 kbps, resulting in about 300 *distorted videos*."

On the method:

> "By 'fusing' elementary metrics into a final metric using a machine-learning algorithm — in our case, a Support Vector Machine (SVM) regressor — which assigns weights to each elementary metric, the final metric could preserve all the strengths of the individual metrics, and deliver a more accurate final score."

> "The current version of the VMAF algorithm and model (denoted as VMAF 0.3.1)… uses the following elementary metrics fused by Support Vector Machine (SVM) regression: Visual Information Fidelity (VIF)…; Detail Loss Metric (DLM)…; Motion. This is a simple measure of the temporal difference between adjacent frames."

On production use:

> "VMAF, together with other metrics, have been integrated into our encoding pipeline to improve on our automated QC."

On an honest limitation:

> "Because of this, it can be inaccurate to compare (or summarize) VMAF scores across different titles. For example, when a video stream generated from an SD source achieves a VMAF score of 99 (out of 100), it by no means has the same perceptual quality as a video encoded from an HD source with the same score of 99."

## 2. Facts

- VMAF was designed because PSNR and SSIM did not track human opinion (DMOS) on Netflix's streaming content; the blog shows PSNR ≈ 35 dB mapping to DMOS anywhere from 10 to 100, and SSIM ≈ 0.90 mapping to DMOS 10-100.
- The NFLX Video Dataset: 34 reference clips of 6 s each; H.264/AVC encodes from 384×288 to 1920×1080, 375 kbps to 20,000 kbps ≈ 300 distorted videos; DSIS subjective methodology, DMOS normalized 0-100 with 100 = reference.
- VMAF 0.3.1 = SVM fusion (LIBSVMNuSVR) of elementary features: VIF (modified, per-scale), DLM (detail loss), and motion (average absolute luminance frame difference).
- The authors explicitly flag that VMAF scores are full-reference and therefore **not comparable across different source titles** (an SD-source score of 99 ≠ HD-source score of 99).
- Released as the VMAF Development Kit (VDK 1.0.0) on GitHub under Apache License Version 2.0; C core for feature extraction, Python control code.

## 3. What it teaches

- The blog is the designers' own statement of **why metrics are needed in production QC at all**: manual subjective review "is operationally and economically infeasible for the throughput of our production," and PSNR "remains the de facto standard" despite being known-wrong — the exact gap an automated editing pipeline faces for render validation.
- VMAF's construction (fuse strong elementary metrics via ML, trained on viewer opinions) and its main caveat (reference-relative, not absolute across titles) are both directly relevant to deciding when and how to use VMAF as a render QC gate.
- The concrete numbers (PSNR 35 dB with DMOS 10-100) are quotable evidence that a PSNR-only threshold is unreliable for "was the render good."

**Cross-check note:** The companion README (M-191) documents VMAF v1 models (2026) and the inclusive libvmaf metrics (PSNR, PSNR-HVS, SSIM, MS-SSIM, CIEDE2000). MSU (M-196) independently confirms VMAF correlates best with subjective scores.

**M-184** — Gap 18 material gathering — technical quality metrics: the origin of VMAF — why PSNR/SSIM failed Netflix's QC, the NFLX dataset, the SVM-fusion design, and the cross-title comparability caveat.