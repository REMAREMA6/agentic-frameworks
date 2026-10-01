# fast-vqa-fragment-sampling — main idea: review sampling that preserves local quality information (sampling strategy for review — Gap 21)

- **Source:** Wu, Zhang, Zhou, et al., "FAST-VQA: Efficient End-to-end Video Quality Assessment with Fragment Sampling", ECCV 2022 (arXiv:2207.02595).
- **Captured from:** https://arxiv.org/abs/2207.02595 — full abstract fetched directly and verbatim.
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — peer-reviewed conference paper (ECCV 2022); official arXiv abstract captured verbatim.

**Capture note:** Abstract captured in full via direct fetch of the arXiv abs page. Legitimacy flag: peer-reviewed paper (primary source for its own claims).

---

## 1. What it says (verbatim excerpts)

> "With the explosive growth of video data, efficient video quality assessment (VQA) has become increasingly important. However, existing efficient VQA methods perform naive sampling to reduce the computational cost, such as resizing and cropping. The main problem of such methods is that they obviously corrupt quality-related information (e.g., blocking and blurring), which results in inaccurate quality predictions."

> "To solve these problems, we propose Grid Mini-patch Sampling (GMS), which allows consideration of local quality by sampling patches at their raw resolution, and covers global quality with contextual relations via mini-patches sampled in uniform grids. Based on GMS, we propose Fragment Attention Network (FANet) to predict quality scores by imperceptible fragments. FANet uses 3D ConvNext blocks with different receptive fields to extract motion features at fragment level, and effectively models long-distance spatiotemporal dependencies via a multi-head self-attention mechanism to adaptively perceive the quality distortion of different fragments."

> "Extensive experiments show that our method improves state-of-the-art accuracy by around 10% while reducing 99.5% FLOPs on 1080P high-resolution videos."

## 2. Facts

- Naive-downsampling strategies (resizing/cropping the whole frame) destroy the very artifacts a reviewer cares about (blocking, blurring), so "efficient review by shrinking the content" is the wrong trade.
- The proposed sampling is **patch-based, at raw resolution**: Grid Mini-patch Sampling (GMS) samples patches at native resolution while covering global context via mini-patches in uniform grids, and the network processes those fragments (Fragment Attention Network, 3D ConvNext + multi-head self-attention).
- Reported result: ~10% accuracy gain over SOTA with 99.5% FLOPs reduction on 1080p — i.e. high-resolution-aware sparse sampling is both cheaper and better.

## 3. What it teaches

- The naive approach — downscale or crop to make review cheap — is explicitly known to fail; the correct move is to **sample patches at native resolution and keep global coverage with a grid**, then let attention relate the fragments.
- For the framework's review stage this supports a **fragment/patch sampling** strategy over static-shot interiors vs. full-exhaustive checking: sample raw-resolution mini-patches on a uniform grid rather than resizing the whole file. The framework's actual pixel-check gate (Gap 20) and defect detectors already operate per-region/per-frame; GMS says the *sampling density* should come from a grid covering the whole frame, not from a global downscale.
- "Adaptively perceive the quality distortion of different fragments" — attention weighting is itself a verdict mechanism: let the reviewer spend its effort on the fragments that matter (same philosophy as cut-focused review in M-214/M-215).

**Cross-check:** cut-focused, human-consensus sampling (M-214 Huang; M-215 Pinson) and the raw-resolution-over-downscale principle also appear in Pinson's selection guidance; the grid-patch idea pairs naturally with frame-gap-based sampling of cut/transition moments (Gap 21 brief sub-area d).

**M-210** — Gap 21, Tier 4 material gathering — sampling strategy: raw-resolution fragment/grid sampling beats naive downscale for efficient quality review.