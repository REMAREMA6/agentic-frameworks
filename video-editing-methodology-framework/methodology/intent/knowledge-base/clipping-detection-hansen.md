# Clipping detection on speech — Hansen & Stauffer 2021 (Speech Communication)

- **Title:** Nonlinear waveform distortion: Assessment and detection of clipping on speech data and systems
- **Author/Site:** John H.L. Hansen, Allen Stauffer — Center for Robust Speech Systems (CRSS), University of Texas at Dallas. Speech Communication 134:20-31, 2021.
- **Source URLs:** PMC article https://pmc.ncbi.nlm.nih.gov/articles/PMC9246086/ (open access); DOI 10.1016/j.specom.2021.07.007
- **Date accessed:** 2026-09-10

**Capture note:** Full open-access article body captured to `/tmp/opencode/gap10/pmc-clipping.html.txt` (65 KB extract). Peer-reviewed open-access paper — legitimacy flag: peer-reviewed.

---

## 1. What it says (verbatim excerpts — Hansen & Stauffer 2021, Speech Communication)

Abstract:

> "In this study, we propose a waveform based clipping detection algorithm for naturalistic audio streams and examine the impact of clipping at different severities on speech quality measurements and automatic speaker recognition systems. We use the TIMIT and NIST SRE08 corpora as case studies. The results show, as expected, that clipping introduces a nonlinear distortion into clean speech data, which reduces speech quality and performance for speaker recognition."

Definition of clipping:

> "Audio peak clipping occurs when the volume of the captured audio signal exceeds the input range of the microphone's pre-amplifier, or the audio data is recorded without an appropriate input automatic gain control (AGC). Portions of the signal above the maximum voltage would be clamped to the maximum value of the signal when it passes through the analog to digital (A/D) converter. The loss of high amplitude samples introduces a non-linear distortion in the form of odd harmonics in high frequencies, resulting in audible artifacts in the recorded audio."

Two definitions of clipping rate:

> "For clipping, it is possible to suggest two alternative definitions for impacting clip distortion on clean speech. This includes: (i) Clip-by-Sample over time: in this definition, a clipping rate of 10% implies a clipping threshold is set, such that 10% of the overall time-domain samples are clipped; (ii) Clip-by-Amplitude: in this definition, the clipping threshold is set simply as the portion of the maximum waveform amplitude to be hard limited. In this study, we use 'Clip-by-Sample over time' as our definition."

Causes (abridged):

> "Naturalistic or uncontrolled recordings can contain clipping caused by many different sources, including loud but short impulse-type noises, such as hard impact sounds, construction tool noise sources, gunshots, and other unseen events such as screaming, sirens, fire, and car horns. A subject coughing, sneezing, touching a microphone, or adjusting their clothing, if a lapel-mounted microphone is being used, can all cause clipping to be introduced into the recording."

Impact on quality measures (abridged):

> "We use four speech quality measures to evaluate the clipped speech data. The first, Perceptual Evaluation of Speech Quality (PESQ) (Rix et al., 2001) is a full reference measure derived from the ITU-T P.862 recommendation regarding speech quality for telephony applications."

## 2. Facts

- Clipping = waveform peaks clamped at the A/D maximum (preamp saturation / missing AGC), producing odd-harmonic distortion and audible artifacts.
- The paper defines clipping rate as Clip-by-Sample over time (percentage of time-domain samples clipped), arguing Clip-by-Amplitude is misleading for speech.
- Empirically (TIMIT + NIST SRE08): clipping degrades speech quality measures and speaker recognition; jump from 1% to 5% clipping has a much larger impact than 0.5%→1%.
- Proposes a waveform-based detection algorithm (ClipDaT) for naturalistic streams, to be released.
- Uses PESQ (ITU-T P.862) as one of four quality measures — the paper explicitly references PESQ/P.862.

## 3. What it teaches

- Audio clipping is a concrete, detectable technical defect in captured audio — a "sound distorted" NG cause (M-68) that an automated pipeline can flag with a named algorithm.
- Clipping-rate definition matters (sample-based vs amplitude-based) — a precision lesson for quality metrics.
- Connects the take-quality surface to objective audio quality assessment (PESQ/P.862, see M-76).

**Cross-check note:** PESQ/P.862 connection — see M-76 (PESQ-POLQA-ITU).