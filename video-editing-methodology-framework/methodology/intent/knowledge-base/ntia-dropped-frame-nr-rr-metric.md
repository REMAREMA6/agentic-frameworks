# NTIA TM-09-456 (Stephen Wolf) — No Reference and Reduced Reference metrics for dropped video frames (drops and dips)

- **Title:** "A No Reference (NR) and Reduced Reference (RR) Metric for Detecting Dropped Video Frames" — NTIA Technical Memorandum TM-09-456
- **Author/Site:** Stephen Wolf, Institute for Telecommunication Sciences (ITS), National Telecommunications and Information Administration (NTIA), U.S. Department of Commerce, Boulder, CO
- **Source URLs:** https://its.ntia.gov/publications/download/TR-09-456.pdf ; https://its.ntia.gov/publications/download/vpqm_09.pdf (conference-paper variant); publication record at https://its.ntia.gov/research/qoe/video-quality-research/publications
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official US government research report (NTIA Technical Memorandum TM-09-456, October 2008); quotes below from search capture of the official document.

**Capture note:** The direct PDF download was corrupt at access time ("Missing 'endstream'... Couldn't read xref table"); the quotes below were re-captured from search excerpts of the official NTIA document (both the TR and the vpqm conference-paper variant) on 2026-09-10 — secondary capture, flagged. The formula fragments in the text extraction are garbled by the extractor's rendering of equations; the FDF formula is stated as captured semantically and flagged accordingly. Legitimacy flag: official US government technical memorandum.

---

## 1. What it says (verbatim excerpts — NTIA TM-09-456 / vpqm_09)

Abstract:

> "Digital video transmission systems consisting of a video encoder, a digital transmission method (e.g., Internet Protocol – IP), and a video decoder can produce pauses in the video presentation that result from dropped or repeated video frames."

> "For example, a common response of a video decoder to dropped IP packets is to momentarily freeze the video by repeating the last good video frame. This paper presents a No Reference (NR) metric and a Reduced Reference (RR) metric for detecting these dropped video frames. These metrics may have application for in-service video quality monitoring."

The two causes of dropped frames:

> "The first reason is that the video encoder may decide to reduce the video frame transmission rate in order to save bits. For example, an original video stream with a frame rate of 30 frames per second (fps) may be reduced to 15 fps by dropping every other video frame."

> "The second reason is that the video decoder may decide to freeze the last good video frame when errors such as IP packet loss are detected. This is a simple error concealment algorithm that is used by many video decoders."

Method basis:

> "The NR and RR metrics in this paper are derived by examining the behavior of the motion energy in the video stream, which is computed from simple frame differences."

> "Thus, these metrics should be easily implemented in real time by modern signal processing components."

Drop vs dip — the subjective element:

> "Thus, there is an element of subjective perception involved in determining the level of motion where these minor frame updates are counted as dropped video frames and not as new video frames."

> "When more motion is present in the video scene, the dropped frames can contain more residual motion yet still be perceived as dropped frames. In addition, brief frame drops of one frame duration (called dips in this section) can contain even greater amounts of residual motion than a series of dropped frames."

Ground-truth verification:

> "When there was some doubt as to whether or not certain video frames should be classified as drops or dips, the video clips themselves were examined using frame-by-frame playback."

The TI² waveform and dynamic frame dropping:

> "Figure 4 shows an example of a TI2 waveform where the video coder performs dynamic frame dropping that depends upon the amount of motion in the video scene. Low motion portions of the scene are transmitted at full or near full frame rates (from frames 1 to 24, only one frame drop occurred at frame 10) while high motion portions are transmitted at reduced frame rates by dropping selected video frames (from frames 25 to 40, frame drops occurred at frames 25, 28, 30, 32, 34, 36, 38, and 40). This is a common method used to save on transmission bits."

Algorithm steps (fragments as captured): "Step 7) Compute the Boolean variable dips (equal to 1 when a frame dip is detected, otherwise equal to 0) as ..." and the frame-defect formula **FDF = sum(drops OR dips) / (N−3)** (formula text garbled in extraction; semantics from the captured excerpt). "Step 9) (Optional for RR measurement.) If one has access to the corresponding time-aligned original source video clip, one can ad[just ...]" (truncated).

## 2. Facts

- Title: "A No Reference (NR) and Reduced Reference (RR) Metric for Detecting Dropped Video Frames"; NTIA Technical Memorandum **TM-09-456**, **October 2008**; author Stephen Wolf (NTIA/ITS). A conference-paper variant exists (vpqm_09.pdf), "Conference Paper, January 2009".
- The report defines a **drop** (a series of dropped frames, with residual motion dependent on scene motion) versus a **dip** (a brief drop of one-frame duration, which can contain even greater residual motion).
- The metric family derives from the **TI² (temporal-information squared) waveform** computed from simple frame differences; the report describes how decoders/encoders create the drop pattern (bit-saving frame-rate reduction vs packet-loss error concealment).
- Detection involves an element of subjective perception: the motion level at which "minor frame updates" count as drops is a judgment; the authors resolved doubtful cases by frame-by-frame playback.
- The Frame-Defect Factor accumulates drops OR dips over the clip, normalised by (N−3) — i.e. a per-clip defect rate ignoring the first/last frames.
- The RR variant adds step 9: with access to the time-aligned original source, one can additionally cross-check (excerpt truncated).

## 3. What it teaches

- Dropped/repeated frames are detectable **without the source** (NR) from motion-energy (frame-difference) behaviour alone — the same signal family as FFmpeg's YDIF and freezedetect (M-167/M-168), but formalised into a named metric with a publication trail.
- "Freeze by repeating the last good frame" is a *decoder behaviour class*: a repeated-frame run in a decoded file is expected evidence of packet-loss concealment, not necessarily of a source defect — a validator should distinguish encoding/transmission drops from editorial ones.
- The drops-vs-dips distinction matters for tolerance setting: one-frame dips tolerate more residual motion than longer drop runs — a nuance for freeze detectors (something like "freeze with jitter" vs "clean freeze").
- The FDF formulation (defect count over clip length) is a ready-made per-clip defect rate for a finished render — exactly the "did N frames of my output get lost" question in Gap 19 terms — and the (N−3) normalisation shows where boundary frames are excluded.
- The authors explicitly note a subjective element and resolve it by human frame-by-frame playback — evidence that even the ground truth for dropped-frame detection needed human review (relevant to auto-validation limits).

**Cross-check note:** the freeze-by-frame-repetition mechanism pairs with FFmpeg freezedetect and mpdecimate (M-167/M-168); Vidchecker's "freeze/corrupt frames, dropouts, cadence" product tests (M-154) implement the same detection commercially; EBU 0044B's similarity threshold (M-169) is the near-identical decision this metric makes via motion energy.

**M-174** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: the NTIA drops/dips NR+RR metric — motion-energy detection of repeated/dropped frames, with the FDF per-clip defect rate.