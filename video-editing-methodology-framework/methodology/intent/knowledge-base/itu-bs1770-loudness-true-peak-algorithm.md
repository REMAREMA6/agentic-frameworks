# ITU-R BS.1770 — Algorithms to measure audio programme loudness and true-peak audio level

- **Title:** Recommendation ITU-R BS.1770 "Algorithms to measure audio programme loudness and true-peak audio level" (BS.1770-5)
- **Author/Site:** International Telecommunication Union, Radiocommunication Sector (ITU-R) — https://www.itu.int/rec/R-REC-BS.1770
- **Source URLs:** https://www.itu.int/rec/R-REC-BS.1770 (status page, current version + history); https://www.itu.int/dms_pubrec/itu-r/rec/bs/R-REC-BS.1770-4-201510-S!!PDF-E.pdf (BS.1770-4 text; quotes below from that edition's body)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official ITU Recommendation; status-page verbatim and body excerpts captured directly.

**Capture note:** status page (current version list) via direct fetch; algorithm quotes from the official BS.1770-4 PDF text via search capture, quoted at the edition they come from. This is the normative algorithm behind LUFS, not a summary. Legitimacy flag: standards body Recommendation (primary).

---

## 1. What it says (verbatim excerpts — ITU-R BS.1770)

Status page (as of access):

> "Algorithms to measure audio programme loudness and true-peak audio level"
> "BS.1770-5 (11/2023) In force"
> "Superseded: BS.1770-4 (10/2015), BS.1770-3 (08/2012), BS.1770-2 (03/2011), BS.1770-1 (09/2007), BS.1770-0 (07/2006)"

Algorithm body (BS.1770-4, 10/2015):

> "True-peak level is the maximum (positive or negative) value of the signal waveform in the continuous time domain; this value may be higher than the largest sample value in the 48 kHz time-sampled domain."

> "In order to meter the true-peak value of a sampled signal it is necessary to 'over-sample' (or 'up-sample') the signal, essentially recreating the original signal between the existing samples, and thus increasing the sampling frequency of the signal."

> "To calculate a gated loudness measurement, the interval T is divided into a set of overlapping gating block intervals. A gating block is a set of contiguous audio samples of duration Tg = 400 ms, to the nearest sample."

> "The results of this evaluation indicate that the multichannel loudness measurement algorithm, based on the Leq(RLB) loudness measure, performs very well over the 336 sequences of the subjective database."

## 2. Facts

- Current version is BS.1770-5 (11/2023); the algorithm has been revised from BS.1770-0 (07/2006) through five editions.
- Defines: the K-weighting + mean-square loudness measure (Leq(RLB)) per channel, channel weighting, the 400 ms gating-block integration, the gated Programme Loudness measurement (the basis of EBU R 128), and a true-peak algorithm that over-samples the 48 kHz signal to catch inter-sample peaks above the largest sample value.
- "True-peak" is a continuous-time quantity — higher than any individual sample — which is exactly why peak-sample clipping checks (e.g., volumedetect) can miss inter-sample clipping.
- Was validated against a 336-sequence subjective database.

## 3. What it teaches

- BS.1770 is the concrete algorithm an agent can implement or call (via FFmpeg ebur128/loudnorm, pyloudnorm, or a meter) to get the normative loudness and true-peak numbers for a finished edit.
- The 400 ms gated integration means "loudness" is a long-window statistic, not a peak meter — silence or a single loud event inside an edit is masked at the integrated level and must be found with separate tools (silencedetect, LRA, short-term/momentary).
- True-peak QC requires over-sampling; the 1 dB headroom rule of EBU Tech 3343 (M-136) exists precisely because of this "under-read".

**Cross-check note:** the loudness target/tolerances that consume BS.1770 numbers are in M-134 (R 128) and M-136 (Tech 3341/3342/3343); FFmpeg (M-139) and pyloudnorm (M-140) are BS.1770-compliant measurement tools; Clearcast (M-137) enforces BS.1770-based limits (-23 LUFS, -3 dBTP).

**M-135** — Gap 17, Tier 4 material gathering — audio output QC: the normative measurement algorithm behind LUFS and true peak.