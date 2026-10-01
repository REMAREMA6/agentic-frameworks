# VIF (Sheikh & Bovik, IEEE TIP 2006) — visual information fidelity

- **Title:** "Image Information and Visual Quality"
- **Author/Site:** Hamid R. Sheikh, Alan C. Bovik (The University of Texas at Austin)
- **Source URLs:** IEEE Xplore doc 1576816, DOI https://doi.org/10.1109/TIP.2005.859378 — IEEE Transactions on Image Processing, vol. 15, no. 2, pp. 430-444, February 2006
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed IEEE journal paper; abstract captured verbatim at access time; the career footnote is from the official CV/paper-award record of the authors.

**Capture note:** Abstract captured verbatim; the "core picture quality prediction engine" sentence is the official footnote to the paper's 2017 Classic Paper Award record. Legitimacy flag: peer-reviewed publication.

---

## 1. What it says (verbatim excerpts — abstract)

> "Image QA algorithms generally interpret image quality as fidelity or similarity with a 'reference' or 'perfect' image in some perceptual space. Such 'full-reference' QA methods attempt to achieve consistency in quality prediction by modeling salient physiological and psychovisual features of the human visual system (HVS), or by signal fidelity measures."

Career / award footnote (verbatim, from the paper's Classic Paper Award record):

> "…is a core picture quality prediction engine used to quality-assess all encodes streamed globally by Netflix."

## 2. Facts

- VIF is a **full-reference** metric grounded in information theory: quality is interpreted as the fidelity of information passed through the HVS between reference and distorted image, not as raw error magnitude.
- It was published in IEEE TIP 15(2):430-444, February 2006, and is the award-winning paper of the Sheikh-Bovik group (2017 IEEE Signal Processing Society / Google Scholar Classic Paper Award).
- VIF is a core elementary feature of VMAF (M-184): "In VMAF, we adopt a modified version of VIF where the loss of fidelity in each scale is included as an elementary metric."
- FFmpeg ships a `vif` filter computing it directly between two input videos (M-188), and it is exposed per-scale in slhck's tool (M-190).

## 3. What it teaches

- VIF represents the information-theoretic branch of quality assessment — a "how much information about the reference survived" view — as opposed to similarity/error branches (SSIM, PSNR).
- Its Netflix footnote is the strongest practical proof-of-use in the whole metric family: when Netflix says it quality-assesses "all encodes streamed globally," that is the production-scale precedent for an automated metric-based QC gate.
- For an editing pipeline, VIF is available as an FFmpeg filter and as a VMAF feature, so it is runnable without extra tooling.

**Cross-check note:** MSU (M-196) reports VMAF correlating with subjective scores better than VIF alone — i.e. VIF is best used inside VMAF, not as a standalone verdict. Netflix's TechBlog (M-184) describes exactly that fusion.

**M-183** — Gap 18 material gathering — technical quality metrics: the information-theoretic full-reference metric and its Netflix production use.