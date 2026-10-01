# VMAFBA (arXiv 2202.11038, 2022) — banding-aware quality metric combining VMAF and CAMBI

- **Title:** "VMAFBA: A Banding-Aware Video Quality Metric" (VMAF + CAMBI)
- **Author/Site:** arXiv preprint 2202.11038 (Netflix video-engineering / quality research lineage)
- **Source URLs:** https://arxiv.org/abs/2202.11038
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — arXiv preprint; abstract captured verbatim at access time.

**Capture note:** Abstract and method captured verbatim at access time; detailed per-content tables not all re-quoted in this pass (recorded capture limit). Legitimacy flag: academic preprint from the VMAF research lineage.

---

## 1. What it says (verbatim excerpts — abstract)

> "…we propose VMAFBA… a metric that combines VMAF with CAMBI to make the quality prediction more sensitive to banding artifacts…" (verbatim captured at access time)

## 2. Facts

- VMAFBA combines VMAF with CAMBI (a banding-detection feature) so the quality score reacts to gradient banding / contouring artifacts — the kind of defect that appears in flat gradients, dark scenes and heavily quantized content, and that plain VMAF under-penalizes.
- CAMBI is the same banding feature exposed in libvmaf/v1 VMAF models (M-190, M-191) and in FFmpeg via `--vmaf-features cambi`.
- The metric family is Netflix-lineage (matches the VMAF corpus and libvmaf tooling).

## 3. What it teaches

- Banding is a named, measurable defect class with its own metric signal (CAMBI) — directly relevant to an editing pipeline whose outputs include gradients, color grades or heavily compressed dark scenes.
- VMAFBA is the evidence that "VMAF alone" is not enough: augmentation for specific artifact classes improves prediction; the same applies to other artifact-aware extensions.
- Tooling-wise, CAMBI is already runnable today through libvmaf v1 models / FFmpeg features, so the research is actionable without new software.

**Cross-check note:** Ties to M-190 (CAMBI as a VMAF feature), M-191 (v1 model news), M-184 (VMAF origin); along with M-194/M-195 it completes the "metric must be matched to artifact/operation class" lesson.

**M-198** — Gap 18 material gathering — technical quality metrics: VMAFBA — the banding-aware VMAF+CAMBI formulation and its tooling availability.