# RapidPipeline QC Tools — automated pixel-by-pixel comparison of processed output vs source (3D assets)

- **Title:** "QC Tools Overview" — RapidPipeline Docs
- **Author/Site:** RapidPipeline (docs.rapidpipeline.com)
- **Source URLs:** https://docs.rapidpipeline.com/docs/componentDocs/QcTools/qc-tools-overview (captured via websearch excerpt at access time)
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — vendor documentation (RapidPipeline's own docs); the comparison method (pixel-by-pixel, red-pixel diff, threshold) is concrete and checkable, but the described behaviour is self-published.

**Capture note:** method description and threshold wording captured via websearch excerpt at access time; quotes kept verbatim from that capture. Legitimacy flag: vendor documentation (capability/methodology vocabulary, no independent verification).

---

## 1. What it says (verbatim excerpts — RapidPipeline QC Tools, as captured)

> "RapidPipeline QC Tools offer a quality assurance system to automate the comparisons of 3D assets after they've been modified by RapidPipeline."

> "RapidPipeline QC Tools compares input files with processed outputs, rendering multiple angles plus any cameras already present in the scene file."

> "Comparisons are performed on a pixel-by-pixel basis to spotlight areas where differences may be more prevalent. A red-pixel difference image is prepared for each image pair. Automated success/fail scores are then calculated based on the amount of differing pixels plus whether any asset errors were detected."

> "When created QC Reports a maximum threshold value can be set (default 13%); if the asset's Maximum Difference is below this value the asset will be labeled as "QCTools approved"."

Controller of the comparison:

> "For best results, image pairs should be generated using the same renderer, camera angles, and lighting."

Major functionalities (as captured): automated rendering of six cardinal angles plus any cameras in the scene; render-agnostic pairs (renders can be provided by the user from any render engine/DCC); comparison of e.g. glTF vs USDz outputs rendered with the same processor.

## 2. Facts

- RapidPipeline QC Tools automates input-vs-output comparison: it renders the source and the processed asset from the same angles/cameras, compares the image pairs pixel-by-pixel, and produces a red-pixel difference image per pair.
- Success/fail is computed deterministically: amount of differing pixels + detected asset errors; a configurable maximum-difference threshold (default 13%) gates the "QCTools approved" label.
- The methodology explicitly controls the comparison variables: "the same renderer, camera angles, and lighting" — comparison validity depends on isolating the asset change from render variance.
- It exists in the 3D/VFX asset-pipeline world (processing/converting assets), not broadcast.

## 3. What it teaches

- A documented, toolised instance of "compare the rendered output against the source specification" in a VFX-adjacent pipeline: render both sides identically, diff pixels, threshold the difference — the concrete mechanics of the plan-vs-output comparison the user asked about.
- The **threshold + automated pass/fail label** pattern ("QCTools approved" below X% max difference) is the operational form of a quality gate — verification produces a named verdict, not just a measurement.
- The "same renderer, camera angles, and lighting" rule is the key experimental-design insight: any output-vs-source comparison must hold rendering variables constant so differences are attributable to the asset/output change itself.

**Cross-check note:** pixel-threshold gating parallels the tolerance-based acceptance model of M-153 (DPP tolerance levels) and the per-frame PSNR/MSE comparison metrics of M-163; output-vs-source diffing is the same intent as M-161/M-162 at image level.

**M-164** — Gap 15, Tier 4 material gathering — output-file validation: the documented pixel-by-pixel output-vs-source comparison with red-pixel diff, threshold and automated pass/fail verdict.