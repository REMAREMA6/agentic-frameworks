# NIQE (Mittal, Soundararajan & Bovik, IEEE SPL 2013) — Natural Image Quality Evaluator, a "completely blind" no-reference metric

- **Title:** "Making a 'Completely Blind' Image Quality Analyzer"
- **Author/Site:** Anish Mittal, Rajiv Soundararajan, Alan C. Bovik (LIVE, The University of Texas at Austin)
- **Source URLs:** DOI https://doi.org/10.1109/LSP.2012.2227726 — IEEE Signal Processing Letters, vol. 20, no. 3, pp. 209-212, March 2013; free PDF: http://live.ece.utexas.edu/research/quality/niqe_spl.pdf — plus the LIVE NR QA page http://live.ece.utexas.edu/research/Quality/nrqa.htm
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed IEEE journal paper; abstract captured verbatim at access time from the author-hosted PDF record and the publisher record.

**Capture note:** Abstract captured verbatim from the indexed record of the author-hosted PDF at access time. Legitimacy flag: peer-reviewed publication.

---

## 1. What it says (verbatim excerpts — abstract)

> "An important aim of research on the blind image quality assessment (IQA) problem is to devise perceptual models that can predict the quality of distorted images with as little prior knowledge of the images or their distortions as possible."

> "However we have recently derived a blind IQA model that only makes use of measurable deviations from statistical regularities observed in natural images, without training on human-rated distorted images, and, indeed without any exposure to distorted images. Thus, it is 'completely blind.' The new IQA model, which we call the Natural Image Quality Evaluator (NIQE) is based on the construction of a 'quality aware' collection of statistical features based on a simple and successful space domain natural scene statistic (NSS) model. These features are derived from a corpus of natural, undistorted images."

> "Experimental results show that the new index delivers performance comparable to top performing NR IQA models that require training on large databases of human opinions of distorted images."

## 2. Facts

- NIQE is a **no-reference (blind)** image quality index: it measures how far an image's natural-scene statistics deviate from statistics learned from a corpus of natural, undistorted images — no reference image and no training on human quality opinions.
- "Completely blind" = no exposure to distorted images and no human opinion training in the parameter learning.
- Published IEEE SPL 20(3):209-212, 2013; a software release is available from the authors (niqe_release.zip at live.ece.utexas.edu).
- It belongs to the same LIVE NSS lineage as BRISQUE (M-180) and RAPIQUE (M-179); the LIVE NRQA page groups NIQE, BRISQUE and DIIVINE as its no-reference offerings.

## 3. What it teaches

- NIQE answers the "no reference exists" case that FR metrics cannot: it can score a final render or a delivered file with no master to compare against — e.g. checking a file that came in from an external source.
- Its premise ("deviations from natural-image statistics") is the theoretical basis for a whole class of quality monitors: a file that starts behaving non-naturally (blocky, unsharp, banded) gets a higher NIQE distance score.
- It is one of the few NR options a pipeline can run offline with the authors' software, and it pairs with the frame-statistics detectors (Gap 19) as a generic degradation signal.

**Cross-check note:** FR metrics (PSNR/SSIM/VMAF, M-181..M-184) need a reference; NIQE is the quoted counterpoint that deliberately needs none. BRISQUE (M-180) is its spatial-domain sibling and RAPIQUE (M-179) its video-level descendant.

**M-186** — Gap 18 material gathering — technical quality metrics: the "completely blind" no-reference NSS-based image quality index for the no-reference QC case.