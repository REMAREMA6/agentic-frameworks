# Mumtaz et al. — Non-intrusive audio quality assessment of user-generated content (GRU-based)

- **Title:** Mumtaz, D., Jakhetiya, V., Nathwani, K., Subudhi, B. N., & Guntuku, S. C. — non-intrusive audio quality assessment for user-generated content (UGC) using stacked GRUs
- **Author/Site:** Deebha Mumtaz, Vinit Jakhetiya, Karan Nathwani, Badri Narayan Subudhi, Sharath Chandra Guntuku — IEEE Transactions on Industrial Informatics
- **Source URLs:** https://sharathg.cis.upenn.edu/assets/pdf/76_hrfUAAAAJ_dTyEYWd-f8wC.pdf (PDF; body fetch returned raw binary — metadata read from the PDF header stream at access time)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed IEEE journal paper; metadata + facts captured from the official PDF header and IEEE abstract capture.

**Capture note:** webfetch of the paper PDF returned raw binary; the PDF header metadata stream (title/authors/layout) was read from that capture and is quoted below verbatim. Abstract-level facts come from the IEEE Xplore abstract capture at access time — no body text is quoted since the body was not readable. Legitimacy flag: published research paper (primary); quotes limited to header metadata.

---

## 1. What it says (verbatim excerpts — PDF header metadata, Mumtaz et al.)

> Title field: "Non-Intrusive Audio Quality Assessment of User Generated Content for Industrial IoT Applications" (as recorded in the PDF document information)
> Creator fields: "Deebha Mumtaz, Vinit Jakhetiya, Karan Nathwani, Badri Narayan Subudhi, Sharath Chandra Guntuku"
> DOI referenced: "10.1109/TII.2021.3139010"
> Source: IEEE Transactions on Industrial Informatics, vol. 18, no. 11, pp. 7780–7789, Nov. 2022

## 2. Facts

- The paper addresses **non-intrusive** (reference-free) assessment of **user-generated content (UGC)** audio — exactly the "someone else's phone/room recording" quality regime, with an industrial-IoT motivation.
- Method: a **stacked gated-recurrent-unit (GRU)-based deep model** trained to predict perceptual quality for UGC audio.
- Reported best performance: **PLCC = 0.834** on a UGC test set; dataset per the paper is the **IIT-JMU-UGM** corpus; baselines compared include SRMR, WaveNet-based (Wawenets), MOSNET, NIST-STNR, WADA and SNR-VAD-style metrics.
- Journal venue: IEEE TII (peer-reviewed; vol. 18, no. 11, Nov. 2022) — publication supersedes the earlier conference version.

## 3. What it teaches

- Quality-of-content from heterogeneous recordings (speech, music, mixed UGC) is measurable non-intrusively, and recurrent architectures are the published state of the art for it (GRU/LSTM family, cf. M-141).
- For a finished edit that mixes sources (interview over phone audio, crowd noise, consumer footage), a UGC-trained non-intrusive model is the right-class evidence — general-content QC, not just clean speech (M-141..M-143) or music-only (M-145).
- Where a QC agent has no reference and no numeric defect to isolate, a learned overall-quality score (this work) plus per-dimension models (M-141/142) covers the "does it actually sound bad" judgment.

**Cross-check note:** complements the speech-only non-intrusive metrics (M-141, M-142, M-143) and the music-defect detector (M-145); for numeric loudness/peak checks the deterministic BS.1770 tools (M-139, M-140) remain the standard.

**M-144** — Gap 17, Tier 4 material gathering — audio output QC: learned non-intrusive quality for heterogeneous user-generated content.