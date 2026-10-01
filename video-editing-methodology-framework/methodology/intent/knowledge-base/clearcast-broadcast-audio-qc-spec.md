# Clearcast — QC steps, failures and templates for UK broadcast clearance

- **Title:** Clearcast Help — "QC steps, failures and templates"
- **Author/Site:** Clearcast (Clearcast Ltd, UK) — the body that administers UK broadcast advertising clearance for the major TV broadcasters — https://help.clearcast.co.uk
- **Source URLs:** https://help.clearcast.co.uk/en/article/qc-steps-failures-templates
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — the adopting broadcaster body's own spec document, fetched verbatim (full page body captured).

**Capture note:** full help-page body captured via direct fetch (no JS wall; clean text). This is the operative QC specification a UK TV ad must pass, so it is evidence of what "publishable audio" means in a real delivery pipeline. Legitimacy flag: industry QC spec (primary).

---

## 1. What it says (verbatim excerpts — Clearcast QC steps page)

> "This page lists the default QC steps run as part of a browser-based QC session, showing the steps, their thresholds and failure states. The steps are written using the SQA (Standard QA) pages found in the QC Playbook, and default thresholds are applied."

Audio definition step:

> "Audio – Ensuring all audio content (including embedded audio in MPEG-2, AC-3, etc.) is correctly formed and can be both heard and understood and is at an acceptable level."

The loudness, true peak and phase steps:

> "Audio Loudness (R128) – Audio Normalisation Target −23.0 LUFS accepted within ±0.5 LU"

> "Audio Max True Peak – Max True Peak ≤ −3.0 dBTP"

> "Phase coherence – The mean phase must not be below −0.95. If it is below −0.95, an operator-level failure will result."

The silence step (start/end and clock-slate):

> "6 frames of audio silence at the start and 6 frames of silence at the end. 3 seconds of black and audio silence between the 7-second clock/slate and first frame of picture."

Failure classification (same page):

> "Clearance failures – gating failures that will stop the piece from being approved for broadcast"
> "Operator-level failures – failures requiring manual review by an operator before the piece can be approved"
> "Viewer-level failures – failures where the viewer is likely to notice the problem"

## 2. Facts

- Clearcast is not a tool vendor; it is the UK body that clears TV commercials. Its QC spec turns the R 128 / BS.1770 measures into hard, checkable thresholds for every delivered ad.
- Audio thresholds enforced: integrated loudness normalised to **−23.0 LUFS within ±0.5 LU** (tighter than Tech 3343's ±1.0 LU), **max true peak ≤ −3.0 dBTP**, **mean phase not below −0.95** (i.e. left/right anti-phase tolerance), and **6 frames of silence at head and tail**, plus 3 s of black-and-silence between clock/slate and picture.
- Failures are graded: clearance (gating), operator-level (manual review), viewer-level (user-noticeable).
- The page also documents Vidchecker-based QC pages covering chroma/luma levels, RGB gamut, and the same R 128 audio checks.

## 3. What it teaches

- There is a documented, enforceable threshold set for "broadcast-ready audio", and an editing agent can check every one of them with FFmpeg: ebur128/loudnorm for LUFS and dBTP, silencedetect for the head/tail silence rule, and astats (Mid_side / phase statistics) for phase coherence.
- The numbers an agent should cite for finished-edit audio QC: **-23 LUFS ±0.5 LU**, **≤ -3 dBTP**, **phase ≥ -0.95**, head/tail silence.
- Loudness is not judged subjectively anywhere in this chain — it is measured per BS.1770 (M-135) against R 128 (M-134) using the descriptors of Tech 3341/3342/3343 (M-136).

**Cross-check note:** the −23 LUFS target and dBTP limits come from EBU R 128 / Tech 3341-3343 (M-134, M-136) — Clearcast is more restrictive (−3 dBTP vs −1 dBTP; ±0.5 LU vs ±1.0 LU). The phase floor is a QC step not in the EBU documents; it maps to FFmpeg astats' stereo/phase statistics (M-139).

**M-137** — Gap 17, Tier 4 material gathering — audio output QC: the operative broadcast acceptance spec for loudness, true peak, phase and silence.