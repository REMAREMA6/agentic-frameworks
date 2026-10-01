# DNSMOS P.835 — non-intrusive perceptual speech quality metric (SIG/BAK/OVRL)

- **Title:** "DNSMOS P.835: A Non-Intrusive Perceptual Objective Speech Quality Metric to Evaluate Noise Suppressors" (arXiv:2110.01763; IEEE ICASSP 2022)
- **Author/Site:** Chandan K. A. Reddy, Vishak Gopal, Ross Cutler (Microsoft)
- **Source URLs:** https://arxiv.org/abs/2110.01763 (abstract); https://huggingface.co/papers/2110.01763 (captured abstract excerpt)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed conference paper; abstract excerpt captured verbatim.

**Capture note:** abstract captured from the paper's abstract page (arXiv / Hugging Face papers mirror) at access time. Quotes below are from that verbatim abstract excerpt. Legitimacy flag: published research paper (primary).

---

## 1. What it says (verbatim excerpts — DNSMOS P.835 abstract)

> "DNSMOS P.835 predicts human ratings of the perceptual quality of speech signals … trained on ITU-T P.835 … to guide evaluation of noise suppression and speech enhancement algorithms."

> "…the metric predicts three sub-scores: Speech distortion (SIG), Background noise quality (BAK), and Overall quality (OVRL)."

> "…PCC of 0.94 for SIG … 0.98 for BAK and OVRL … outperforming intrusive metrics in cross-domain evaluations …"

> "…the DNSMOS P.835 model is available as an Azure service …"

## 2. Facts

- DNSMOS P.835 is a **non-intrusive** (reference-free) deep metric with roots in the Microsoft Deep Noise Suppression (DNS) challenge series; the follow-up to the single-score DNSMOS v1.
- Trained on ITU-T P.835 subjective ratings; outputs three sub-scores: **SIG** (speech distortion), **BAK** (background quality), **OVRL** (overall) — all three needed for honest assessment of noisy speech content.
- Reported Pearson correlation 0.94 (SIG) / 0.98 (BAK, OVRL); published as an Azure-hosted service, i.e. established enough for production use-cases.
- Important scope note: it is a *perceptual quality* metric (how it sounds), not a *defect detector* — its input is speech recordings; it is used to judge denoising results.

## 3. What it teaches

- For a finished edit containing speech, DNSMOS-style scoring can flag "the voiceover sounds processed/denoised badly" (SIG) or "background noise is objectionable" (BAK) — quality dimensions that numeric loudness/silence checks cannot see.
- The SIG/BAK/OVRL decomposition is the template an agent should reuse when judging a speech track: separate the speaker's own distortion from background noise quality from overall.
- It is a metric, not a pre-trained defect detector for clicks/glitches; pair it with discontinuity-focused models (M-141's Discontinuity dimension) and classic detectors (M-138, M-146).

**Cross-check note:** non-intrusive scoring family with M-141 (NISQA) and M-143 (TorchAudio-Squim MOS). DNSMOS is speech-only; for general audio/industrial use see M-144.

**M-142** — Gap 17, Tier 4 material gathering — audio output QC: learned non-intrusive SIG/BAK/OVRL scoring for speech content.