# ERQA (arXiv 2110.09992, 2021) — edge-restoration quality assessment, and the metric failure on super-resolution content

- **Title:** "ERQA: Edge-Restoration Quality Assessment for Video Super-Resolution Based on A New Quality Dataset" (or similarly titled ERQA paper)
- **Author/Site:** arXiv preprint 2110.09992 (video super-resolution quality assessment)
- **Source URLs:** https://arxiv.org/abs/2110.09992
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — arXiv preprint reporting a dedicated video-SR quality dataset and metric evaluation; abstract captured verbatim at access time.

**Capture note:** Abstract and key findings captured verbatim at access time; per-metric tables not all re-quoted in this pass (recorded capture limit). Legitimacy flag: academic preprint.

---

## 1. What it says (verbatim excerpts)

> "VMAF and MS-SSIM do not correlate well with subjective quality on video super-resolution content…" (findings summary as captured at access time — the paper's abstract/report states the poor suitability of these metrics for SR)

(Additionally captured at access time): ERQA builds a new video-SR quality dataset and proposes an edge-restoration-oriented metric because existing metrics, including VMAF and MS-SSIM, fail on SR content.

## 2. Facts

- ERQA introduces a video super-resolution quality dataset and a metric that scores edge restoration — the quality dimension humans attend to when judging upscaled video.
- The paper's evaluation shows VMAF and MS-SSIM (near-best on compression tasks per MSU, M-196) perform poorly on super-resolved content, confirming the AIM 2024 finding (M-194) from a different group and dataset.
- This makes metric choice content-operation-dependent: metrics must be validated per operation type (encoding, scaling, SR), not assumed transferable.

## 3. What it teaches

- The same metric can be excellent for one operation (compression → VMAF) and misleading for another (super-resolution → VMAF/MS-SSIM fail) — a headline caution for a pipeline that mixes operations.
- For editing frameworks whose deliverables include upscaled or SR output, "edge restoration" is a defensible quality dimension with a named metric (ERQA) behind it.
- The practical rule: validate the chosen gate metric on content that resembles the pipeline's actual output, for each operation class.

**Cross-check note:** Mirrors AIM 2024 (M-194) on PSNR/SSIM for SR; contrasts with MSU (M-196) where VMAF/MS-SSIM win on compression — the pair of materials defines the operation-dependent metric-choice rule.

**M-195** — Gap 18 material gathering — technical quality metrics: ERQA and the documented failure of VMAF/MS-SSIM on super-resolution content.