# JNB blur metric — Ferzli & Karam 2009 (IEEE TIP)

- **Title:** A no-reference objective image sharpness metric based on the notion of just noticeable blur (JNB)
- **Author/Site:** Rony Ferzli, Lina J. Karam — IEEE Transactions on Image Processing 18(4):717-728, 2009. Arizona State University.
- **Source URLs:** PubMed record https://pubmed.ncbi.nlm.nih.gov/19278916/ ; https://doi.org/10.1109/TIP.2008.2011760 (correct DOI, verified via NCBI eutils)
- **Date accessed:** 2026-09-10

**Capture note:** Abstract + metadata captured via NCBI eutils efetch (PubMed PMID 19278916) to `/tmp/opencode/gap10/pubmed-job.txt`. Peer-reviewed paper abstract (full text paywalled) — legitimacy flag: peer-reviewed.

---

## 1. What it says (verbatim excerpts — PubMed record, IEEE TIP 2009)

> "A no-reference objective image sharpness metric based on the notion of just noticeable blur (JNB)."

Abstract:

> "This work presents a perceptual-based no-reference objective image sharpness/blurriness metric by integrating the concept of just noticeable blur into a probability summation model. Unlike existing objective no-reference image sharpness/blurriness metrics, the proposed metric is able to predict the relative amount of blurriness in images with different content. Results are provided to illustrate the performance of the proposed perceptual-based sharpness metric. These results show that the proposed sharpness metric correlates well with the perceived sharpness being able to predict with high accuracy the relative amount of blurriness in images with different content."

Citation details (PubMed record):

> "JNB-blur (Ferzli & Karam 2009). IEEE Trans Image Process. 2009 Apr;18(4):717-28. doi: 10.1109/TIP.2008.2011760. PMID: 19278916."

## 2. Facts

- No-reference image sharpness/blurriness metric built on the perceptual concept of just noticeable blur (JNB) integrated into a probability summation model.
- Predicts *relative* blurriness across images with different content — unlike earlier no-reference metrics.
- Peer-reviewed IEEE TIP paper; the DOI 10.1109/TIP.2008.2011760 verified through the PubMed record (2009).

## 3. What it teaches

- A perceptual, content-relative way to score blurriness without a reference — the kind of technical-quality signal an editor/automated pipeline can use to flag soft takes (the "focus soft" NG cause from M-68).
- The JNB concept: blur is noticeable only relative to local contrast/context — matches the perceptual rationale used in later no-reference metrics.

**Cross-check note:** pairs with the DOVER technical-perspective VQA (M-86) and NIMA (M-84) as no-reference quality measurement; this one is image-level sharpness only.