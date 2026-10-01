# EBU R 128 — Loudness normalisation and permitted maximum level of audio signals

- **Title:** R 128 Loudness Normalisation and Permitted Maximum Level of Audio Signals (R 128-2023)
- **Author/Site:** European Broadcasting Union (EBU), Technical Recommendation — https://tech.ebu.ch/publications/r128
- **Source URLs:** https://tech.ebu.ch/docs/r/r128.pdf (Recommendation PDF; excerpts below from the PDF body via search capture); https://tech.ebu.ch/loudness (programme page)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official Recommendation of a standards body; verbatim excerpts captured directly from the PDF text.

**Capture note:** PDF body captured via search excerpts from the official tech.ebu.ch document (R 128, Geneva, November 2023). This is the EBU's normative loudness recommendation, not a tutorial. Legitimacy flag: standards body Recommendation (primary).

---

## 1. What it says (verbatim excerpts — EBU R 128, 2023)

> "LOUDNESS NORMALISATION AND PERMITTED MAXIMUM LEVEL OF AUDIO SIGNALS"
> "Status: EBU Recommendation"
> "R 128-2023"

> "The EBU recommends the measurement of the average loudness of a programme ('Programme Loudness') for the normalisation of audio signals"

> "peak normalisation caused loudness differences … loudness inconsistencies between programmes and between channels are the cause of the most viewer/listener complaints"

> "The loudness of a programme is defined in terms of LUFS … the level-gated measurement of Programme Loudness defined in ITU-R BS.1770 Eq.(7)"

> EBU Tech 3341-2023 context from the tech.ebu.ch loudness page: "EBU Tech 3341 specifies the 'EBU Mode', which includes a Momentary (400 ms), Short term (3s) and Integrated (from start to stop) meter."

## 2. Facts

- R 128 is the EBU Recommendation that replaces peak normalisation with loudness normalisation for broadcast and file-based delivery; current version is R 128-2023 (Geneva, November 2023).
- The normative measure is "Programme Loudness" — average loudness over the whole programme — measured per ITU-R BS.1770 (level-gated, Eq. (7)); units are LUFS.
- The recommendation's motivation is viewer/listener complaints caused by loudness inconsistencies between programmes and channels under peak normalisation.
- Companion documents define the metering, the Loudness Range measure, and the production/distribution guidelines: EBU Tech 3341, 3342, 3343, 3344.
- The related ITU-T/P side is separate: ITU-T P.808/P.835 drive DNSMOS's subjective labels (see M-142).

## 3. What it teaches

- Loudness QC of a finished edit has a normative, industry-wide target and measurement procedure — Programme Loudness in LUFS per BS.1770 — not a subjective "does it sound right" check.
- The unit system an editing agent must speak: LUFS for loudness, LU for relative loudness and Loudness Range, dBTP for true peak.
- An agent QCing a finished edit should measure (not set) integrated loudness and compare against the R 128 target and tolerance rather than trusting export settings.

**Cross-check note:** the numbers (-23.0 LUFS target, ±1.0 LU tolerance, -1 dBTP maximum permitted true peak) are stated in EBU Tech 3343 (M-136); FFmpeg's loudnorm/ebur128 implement this norm directly (M-139); Clearcast is a real-world enforcement of it in broadcast QC (M-137).

**M-134** — Gap 17, Tier 4 material gathering — audio output QC: the EBU loudness normalisation recommendation that defines the target an editor's audio must meet.