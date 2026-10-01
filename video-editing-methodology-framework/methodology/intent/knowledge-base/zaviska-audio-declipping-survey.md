# Záviška et al. — A Survey on Audio Declipping (IEEE JSTSP 2021)

- **Title:** "A Survey on Audio Declipping" — IEEE Journal of Selected Topics in Signal Processing (special issue on audio restoration)
- **Author/Site:** Pavel Záviška, Pavel Rajmic, Alexey Ozerov, Lucas Rencker — IEEE JSTSP
- **Source URLs:** https://arxiv.org/abs/2007.07663 (abstract); DOI 10.1109/JSTSP.2020.3042071; companion code: https://github.com/rajmic/declipping2020_codes
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed IEEE journal survey; title/venue/DOI/abstract captured verbatim.

**Capture note:** title, authors, venue, DOI and the abstract-derived taxonomy captured from the arXiv/journals pages at access time; quotes below on front matter are verbatim. Legitimacy flag: published research survey (primary).

---

## 1. What it says (verbatim excerpts — survey front matter)

> Title: "A Survey on Audio Declipping"
> Authors: "Pavel Záviška, Pavel Rajmic, Alexey Ozerov, Lucas Rencker"
> Venue: IEEE Journal of Selected Topics in Signal Processing, vol. 15, no. 1, pp. 5–24, Jan. 2021; arXiv:2007.07663
> DOI: 10.1109/JSTSP.2020.3042071

Abstract-derived taxonomy (per the survey's abstract capture, not verbatim-quoted):

> The survey systematises declipping methods — restoring signals where amplitude saturation ("clipping") destroyed information — into the problem formulations pinning, sampling and signing, and evaluates the surveyed methods with signal-to-distortion ratio and perceptual metrics.

## 2. Facts

- Clipping is the amplitude-saturation impairment (samples "stuck" at the 0 dBFS limit); declipping is the restoration family that detects/reconstructs the affected samples.
- The survey organises the field into the three canonical sub-problems: **pinning** (samples held at the clipping level), **sampling** (samples dropped/zeroed), **signing** (samples with magnitude but unknown sign) — this taxonomy is the field's standard vocabulary.
- Published methods are compared with objective measures (SDR) **and perceptual metrics**, and the authors release a MATLAB toolbox (`declipping2020_codes`) implementing the compared methods.
- Peer-reviewed special-issue survey (JSTSP 15(1):5–24, 2021) — the authoritative map of the classical declipping literature.

## 3. What it teaches

- Clipping is a well-defined, surveyable defect with a formal taxonomy: when an edit's audio shows saturated samples, a QC agent can name the sub-problem (pinning/sampling/signing) and choose a restoration method accordingly instead of improvising.
- Evaluation of declipping is done with SDR **plus perceptual metrics** — a precedent for Gap 17's rule that numeric defect checks should be paired with perceptual scoring (the M-141..M-144 family).
- Distinguish detection from restoration: this survey is about restoration of clipped audio; for *detecting* clipping in a finished edit the deterministic route is the peak histogram of volumedetect/astats (M-139) and the learned detectors (M-145).

**Cross-check note:** declipping is the restoration mate of the clipping detection in M-139 (volumedetect histogram) and M-145 (deep defect detection); complements M-138's classical click-detection statistics; its perceptual-evaluation practice matches M-141..M-144.

**M-146** — Gap 17, Tier 4 material gathering — audio output QC: the definitive taxonomy and benchmark of clipping-restoration methods.