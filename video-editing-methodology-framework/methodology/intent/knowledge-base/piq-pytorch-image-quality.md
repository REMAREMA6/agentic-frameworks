# piq (TorchMetrics/PyTorch Image Quality) — metric library for image/video quality research and loss functions

- **Title:** piq — PyTorch Image Quality ("Measures and metrics for image2image tasks")
- **Author/Site:** Photosult/piq project — PyPI package `piq`
- **Source URLs:** https://pypi.org/project/piq/ (captured at access time); repository https://github.com/photosynthesis-team/piq
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — captured verbatim from the PyPI metadata/README; library reliability depends on its own testing and maintenance, and the current version's coverage was not exhaustively re-verified in this pass (recorded capture limit).

**Capture note:** PyPI listing captured at access time; metric list reflects the captured description, not an exhaustive audit of the package version. Legitimacy flag: third-party open-source library metadata (PyPI).

---

## 1. What it says (verbatim excerpts — PyPI description)

> "Measures and metrics for image2image tasks. PyTorch."

> "The library provides functional and class interfaces for all metrics, and wraps them so that any metric can be used as a loss function."

## 2. Facts

- piq is a PyTorch-ecosystem metric library: PSNR, SSIM, MS-SSIM, VIF, FSIM, GMSD, LPIPS-family and no-reference options (BRISQUE-family) among the documented metrics available (list per captured PyPI/repo description).
- Functional and class APIs, with the notable property that every metric can double as a training loss — metrics are first-class citizens of a PyTorch pipeline.
- Install: `pip install piq`.

## 3. What it teaches

- When a pipeline already lives in PyTorch (e.g. an ML-driven editing or analysis stack), piq supplies FR and NR metrics without shelling out to FFmpeg — a genuine alternative to filter-based inspection (M-188).
- "Any metric can be used as a loss" shows the metrics are not just verdicts but optimization targets — relevant if a framework ever tunes a render step against a quality signal.
- The metric names overlap exactly with the FFmpeg/slhck set (PSNR, SSIM, MS-SSIM, VIF), so the same conceptual metric battery is available in two runtime worlds.

**Cross-check note:** Same metric family as M-181/M-182/M-183 (SSIM, MS-SSIM, VIF) and M-180's BRISQUE lineage; the FR/NR split mirrors the NIQE no-reference option (M-186).

**M-192** — Gap 18 material gathering — technical quality metrics: the piq PyTorch metric library — FR/NR metrics as functions, classes and losses.