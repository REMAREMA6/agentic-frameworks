# EBU Tech 3341 / 3342 / 3343 — 'EBU Mode' loudness metering, Loudness Range, and production guidelines

- **Title:** EBU Tech 3341 "Loudness Metering: 'EBU Mode' metering to supplement loudness normalisation in accordance with EBU R 128" (Tech 3341-2023); EBU Tech 3342 "Loudness Range: A descriptor to supplement loudness normalisation in accordance with EBU R 128"; EBU Tech 3343 "Guidelines for Production of Programmes in accordance with EBU R 128"
- **Author/Site:** European Broadcasting Union (EBU) — https://tech.ebu.ch/publications
- **Source URLs:** https://tech.ebu.ch/docs/tech/tech3341.pdf; https://tech.ebu.ch/docs/tech/tech3342.pdf; https://tech.ebu.ch/files/live/sites/tech/files/shared/tech/tech3343v3_0.pdf; older edition https://tech.ebu.ch/docs/tech/tech3343-v2.pdf
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official EBU Technical Documents; verbatim excerpts from the PDF bodies.

**Capture note:** PDF bodies captured via search excerpts from the three official tech.ebu.ch documents. The trio implements and operationalises R 128 (M-134): the meter spec, the Loudness Range descriptor, and the production guidelines. Legitimacy flag: standards body Technical Documents (primary).

---

## 1. What it says (verbatim excerpts — EBU Tech 3341, 3342, 3343)

Tech 3341 ('EBU Mode' meter, minimum feature set):

> "A minimum feature set is required for all 'EBU Mode' loudness meters: an 'EBU Mode' compliant meter shall be able to measure and display the three main measures 'Programme Loudness', 'Loudness Range' and 'Maximum True Peak Level'."

> "1. range −18.0 LU to +9.0 LU (−41.0 LUFS to −14.0 LUFS), named 'EBU +9 scale'  2. range −36.0 LU to +18.0 LU (−59.0 LUFS to −5.0 LUFS), named 'EBU +18 scale' … The 'EBU +9 scale' shall be used by default."

> "For a basic calibration and alignment check of signal level, a 1 kHz stereo sine-wave (signal applied in phase to both channels simultaneously), with its peak level at −18 dBFS, is recommended. The meter should read −18.0 LUFS."

Tech 3342 (Loudness Range descriptor):

> "Loudness Range (abbreviated 'LRA') quantifies the variation in a time-varying loudness measurement."

> "LRA is defined as the difference between the estimates of the 10th and the 95th percentiles of the distribution."

> "The lower percentile of 10%, can, for example, prevent the fade-out of a music track from dominating Loudness Range. The upper percentile of 95% ensures that a single unusually loud sound, such as a gunshot in a movie, cannot by itself be responsible for a large Loudness Range."

Tech 3343 (production guidelines):

> "The Programme Loudness Level shall be normalised to -23.0 LUFS;"
> "The tolerance is generally ±1.0 LU for programmes where an exact normalisation is not achievable practically;"

> "The measures 'Programme Loudness', 'Loudness Range' and 'Maximum True Peak Level' characterise an audio signal;"

> "It is only necessary to leave a headroom of 1 dB below 0 dBFS to still accommodate the potential under-read of about 0.5 dB (for a 4x oversampling true-peak meter; basic sample rate: 48 kHz)."

> (Tech 3343-2016) "a Maximum Permitted True Peak Level of − 1 dBTP" / "First experiences at broadcasting stations suggest a maximum LRA value of approximately 20 LU for highly dynamic material, such as action movies or classical music."

## 2. Facts

- An 'EBU Mode' meter must display three measures: Programme Loudness, Loudness Range (LRA), and Maximum True Peak Level; two display scales are defined, with EBU +9 the default.
- LRA is a non-parametric percentile difference (95th − 10th percentile) of a time-varying loudness distribution, in LU; 10th-percentile gating prevents fade-outs dominating; 95th-percentile gating prevents one gunshot inflating it.
- Production guidance: normalise Programme Loudness to -23.0 LUFS (tolerance generally ±1.0 LU), keep maximum true peak under -1 dBTP, and expect LRA of roughly ≤20 LU for highly dynamic material.
- The 1 dB true-peak headroom rule follows from the ~0.5 dB under-read of a 4× over-sampled BS.1770 true-peak meter — direct operational translation of M-135's continuous-time true peak.

## 3. What it teaches

- The verification triple for a finished edit's audio: integrated loudness (target), LRA (consistency of loudness within the programme), and maximum true peak (overload safety) — all three are checkable as numbers by an agent.
- LRA is the defended numeric answer to "volume inconsistency": two edits with the same integrated loudness can differ wildly in LRA, which is what listeners hear as dynamic-range mismatch.
- FFmpeg's `ebur128` and `loudnorm` and pyloudnorm's LRA all implement exactly these descriptors (M-139, M-140), and Clearcast's QC enforces the R 128 trio in practice (M-137).

**Cross-check note:** the -23 LUFS target here is the R 128 target (M-134), measured with the BS.1770 algorithm (M-135). Clearcast (M-137) tightens the envelope to -23 LUFS ±0.5 LU and -3 dBTP for UK broadcast clearance.

**M-136** — Gap 17, Tier 4 material gathering — audio output QC: the metering spec, LRA descriptor, and production limits that define "loudness-correct" for a finished edit.