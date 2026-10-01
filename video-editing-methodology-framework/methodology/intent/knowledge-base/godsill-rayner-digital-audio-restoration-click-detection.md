# Godsill & Rayner — Digital Audio Restoration: a statistical model based approach (click/impulse detection)

- **Title:** "Digital Audio Restoration — a statistical model based approach" (Springer, 1998)
- **Author/Site:** Simon Godsill & Peter Rayner, Cambridge University Engineering Department (book, Springer 1998)
- **Source URLs:** PDF copy: http://www-igm.univ-mlv.fr/~jyt/digital_audio_restoration.pdf
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — published Springer book (primary source); verbatim captured from the book PDF front matter/TOC.

**Capture note:** book PDF captured via search excerpts. Verbatim quotes below are from the book's front matter and table of contents. The chapter/section titles ("Removal of Clicks", "Detection of clicks") appeared in the PDF TOC excerpt; the excerpt was truncated, so only titles that were readable in the capture are quoted. Legitimacy flag: published reference book (primary).

---

## 1. What it says (verbatim excerpts — Godsill & Rayner, 1998)

Front matter:

> "Digital Audio Restoration: a statistical model based approach"
> "Simon Godsill · Peter Rayner"
> "Both authors were founding members of CEDAR (Computer Enhanced Digital Audio Restoration), the Cambridge-based audio restoration company"

Glossary terms present (study has used these to build detection logic):

> "AR (autoregressive), ARMA (autoregressive moving average), CDF (cumulative distribution function), DFT (discrete Fourier transform)"

Table of contents (statistical machinery the book applies to restoration):

> "Expectation-maximisation (EM) for MAP estimation"
> "Markov chain Monte Carlo (MCMC)"

Chapter/section titles on click removal as they appeared in the captured TOC:

> "Removal of Clicks"
> "Detection of clicks"

## 2. Facts

- Godsill and Rayner wrote the canonical statistical treatment of audio restoration; both were founding members of CEDAR, the commercial company whose declick/decrackle systems are industry-standard.
- The book treats clicks/crackles as outliers — localized impulsive noise to be detected (an AR-model-based detection problem) then reconstructed, using EM for MAP estimation and MCMC.
- The same statistical foundation (AR modelling of the clean signal, outlier detection) underlies modern declicking systems.
- This is a detection-of-defects problem solved through model-based statistics, published two and a half decades before the DL work in M-145.

## 3. What it teaches

- Click/pop detection is a serious, long-studied statistical signal-processing problem with named founders and commercial tooling (CEDAR) — an editing agent must not treat "find the clicks" as a trivial threshold check.
- The principled formulation is: model the underlying clean signal (AR), then flag samples that deviate as impulsive outliers (detection), then interpolate (restoration).
- A gap-17 agent comparing approaches can use this as the classical baseline: AR-model click detection vs modern learned detectors (Wolff et al., M-145) and the declipping survey's taxonomy (M-146).

**Cross-check note:** classical statistical click detection here vs deep/learned defect detection in M-145 (Wolff, Mignot, Roebel) and the declipping survey M-146 (Záviška et al., which also covers click removal as one declipping family).

**M-138** — Gap 17, Tier 4 material gathering — audio output QC: the founding statistical treatment of click/pop detection in audio.