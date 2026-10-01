# NISQA — Deep CNN + self-attention non-intrusive speech quality prediction

- **Title:** "NISQA: A Deep CNN-Self-Attention Model for Multidimensional Speech Quality Prediction with Crowdsourced Datasets" (arXiv:2104.09494)
- **Author/Site:** Gabriel Mittag, Babak Naderi, Assmaa Chehadi, Sebastian Möller (TU Berlin) — arXiv preprint, extended in INTERSPEECH 2021
- **Source URLs:** https://arxiv.org/abs/2104.09494 (verbatim abstract fetched at access time)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed conference paper; abstract captured verbatim from arXiv.

**Capture note:** arXiv abstract page fetched directly (clean text, no JS wall) at access time; quotes below are from that verbatim abstract. Legitimacy flag: published research paper (primary).

---

## 1. What it says (verbatim excerpts — NISQA abstract, arXiv:2104.09494)

> "Currently, the most successful and widely used models for automatic speech quality prediction are intrusive and rely on a comparison to a high-quality reference signal. In this paper we introduce NISQA, a non-intrusive speech quality prediction model …"

> "…the model is trained end-to-end and the time-dependency modelling and time-pooling is achieved through a Self-Attention mechanism."

> "Besides overall speech quality, the model also predicts the four speech quality dimensions Noisiness, Coloration, Discontinuity, and Loudness."

> "…the model is tested on a new, live-talking test dataset … new datasets with over 13,000 speech files were created … NISQA was trained and evaluated on 81 datasets."

## 2. Facts

- NISQA is a **non-intrusive** (no reference signal) deep speech-quality model: CNN + bidirectional LSTM + self-attention; trained end-to-end on raw audio.
- It outputs overall MOS-like quality plus the four dimensions **Noisiness, Coloration, Discontinuity, Loudness** — the dimensional split is the important part for a QC agent: it separates "too noisy", "wrong colouration/equalisation", "discontinuous/glitchy", and "too loud/quiet" into four scores.
- Trained/evaluated on 81 datasets incl. >13,000 new files; validated on live-talking (spontaneous speech) data, not just read speech.
- The motivating claim: reference-based (intrusive) metrics are the current best practice — which the agent should keep in mind when choosing (cf. the reference-required PESQ/POLQA in Gap 10) — but non-intrusive prediction is now viable.

## 3. What it teaches

- Non-intrusive quality assessment is a real, published capability an editing agent can invoke on a finished edit's voiceover/speech track without needing the clean reference.
- NISQA's per-dimension output ("Discontinuity" = glitch/dropout, "Loudness") maps one-to-one onto the defect families of Gap 17 (clicks/jumps, loudness inconsistency), giving a learned-metric complement to B.1770 numeric checks (M-134..M-136).
- Note the domain: NISQA is trained on **speech**; it is evidence for speech-voiceover QC, not music/effects QC (see M-144/M-145 for those directions).

**Cross-check note:** non-intrusive lineage continues with DNSMOS (M-142, same lab/external) and TorchAudio-Squim (M-143, est. MOS). Compare with Gap 10's intrusive PESQ/POLQA materials — Gap 17 uses non-intrusive models because a finished edit has no reference.

**M-141** — Gap 17, Tier 4 material gathering — audio output QC: learned non-intrusive speech-quality scoring with defect-dimension breakdown.