# NTIA/ITS — Subjective video quality test standards and methodology comparison (perceptual review — Gap 21)

- **Source:** (a) NTIA/ITS web page "Subjective Video Quality Test Standards" (its.ntia.gov); (b) NTIA/ITS SPIE 2003 paper "Comparing Subjective Video Quality Testing Methodologies".
- **Captured from:** https://its.ntia.gov/research/qoe/video-quality-research/standards/subjective-testing (full page verbatim); https://its.ntia.gov/publications/download/spie03subj.pdf via indexed excerpts.
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — US government lab (NTIA/ITS, the nation's telecommunications lab) primary pages; page (a) fetched verbatim in full; paper (b) captured via search excerpts of the official PDF.
- **Capture note:** Legitimate — direct fetch of the official ITS page (full body). The SPIE 2003 PDF was NOT downloaded whole; excerpts quoted from the paper's abstract/intro/table at access time. Capture limit recorded.

---

## 1. What it says (verbatim excerpts)

From the ITS standards page (full verbatim):

> "The International Telecommunication Union (ITU) creates standards, referred to as 'Recommendations,' that describe best practices for performing subjective video quality experiments."

> "ITU-R Rec. BT.500 is the oldest of these standards and has been repeatedly updated over the past 60 years. BT.500 is controlled by the Radiocommunication (R) sector's Working Party 6C, which focus on the needs of broadcasters to evaluate broadcast television services. BT.500 emphasizes controlled environment and well-defined experimental methods."

> "ITU-T Rec. P.910 is controlled by the Standardization (T) sector's Study Group 12, which focuses on end-to-end quality measurements for multimedia services: quality of experience (QoE) and quality of service (QoS). P.910 focuses on the needs of researchers to evaluate modern video services (like video streaming) presented on modern devices (including phones, tablets, and laptops). P.910 emphasizes flexibility of environment, rating scale, display technology, and stimulus modality. This flexibility is needed when examining cutting-edge video services and devices."

> "ITU-T Rec. P.910 analyzes whether or not a video link can be used for a specific task, such as reading license plates or evaluating medical imagery." (as stated for P.912 on the page)

From the SPIE 2003 paper (search excerpts):

> "International recommendations for subjective video quality assessment (e.g., ITU-R BT.500-11) include specifications for how to perform many different types of subjective tests. Some of these test methods are double stimulus where viewers rate the quality or change in quality between two video streams (reference and impaired)."

> "the DSCQS method is claimed to be less sensitive to context (i.e., subjective ratings are less influenced by the severity and ordering of the impairments within the test session)"

> "Table 1 summarizes each of the six video tests, listing the subjective method used, the number of viewers, the total number of video clips evaluated, and the version of ITU-R Recommendation BT.500 that was used. … One DSCS 32 42 BT.500-3; Two DSCS 32 105 BT.500-3; Three DSCS 32 112 BT.500-3; Four DSCQS 67 90 BT.500-8; Six DSCQS 80 90 BT.500-8; Twelve SSCQE 32 40 BT.500-10"

> "Although all six original subjective tests conformed to some version of Rec. ITU-R Recommendation BT.500, each test had its own unique set of variables that influenced the subjective scores (e.g., subjective scale, viewer expectations, and range of video quality included in the test)."

## 2. Facts

- NTIA/ITS (Institute for Telecommunication Sciences, Boulder CO) is the U.S. federal telecommunications lab that led video-quality research, participates in VQEG, and hosts the CDVL video library.
- The standards map per ITS: BT.500 (broadcast television services; Working Party 6C; controlled environment) vs P.910 (multimedia/streaming on modern devices; Study Group 12; flexible environment/rating scale/display/modality) vs P.912 (recognition tasks).
- The SPIE 2003 comparison analyzed SIX real subjective tests (DSCS, DSCQS, SSCQE) with 32–80 viewers and 40–112 clips each, across BT.500 versions -3/-8/-10.
- DSCQS context claim: less sensitive to the severity/ordering of impairments within a session. Practical setup numbers: a review panel of tens of viewers over tens of clips is the scale of published practice.
- Cross-test comparability: even when conforming to BT.500, different tests are not directly comparable — scores must be transformed onto a common scale ("2.4 Putting scores on a common scale").
- IMPORTANT page typo recorded: the ITS page attributes the P.912 description ("whether or not a video link can be used for a specific task") to P.910 in its P.912 paragraph — the description is about P.912 per the ITU's own P.912 title; the sentence is quoted verbatim with this anomaly flagged.

## 3. What it teaches

- The official map for choosing a perceptual-review methodology: controlled broadcast-style (BT.500) vs flexible multimedia (P.910) vs task-level (P.912).
- Practical scale: published perceptual tests use tens of viewers and tens of clips — the review step does not need hundreds of people to be defensible.
- The context-sensitivity reason to prefer double-stimulus continuous methods (DSCQS) over single-stimulus when comparing variants of the same render.
- The comparability caution: a score from one review session cannot be naively compared to a score from another review session.

Cross-check: BT.500-15 material (M-199) confirms version/status; P.910 material (M-200) confirms the method menu and subjects engineering; VQEG FR-TV2 material (M-187) is the same lab's institutional context (VQEG validation → ITU Recommendations).

**M-201**