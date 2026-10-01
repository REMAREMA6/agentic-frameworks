# TorchAudio-Squim — reference-less speech quality and intelligibility measures in PyTorch

- **Title:** "TorchAudio-Squim: Reference-less Speech Quality and Intelligibility Measures in TorchAudio" (arXiv:2304.01448; IEEE ICASSP 2023)
- **Author/Site:** Anurag Kumar, Ke Tan, Zhaoheng Ni, Pranay Manocha, Xiaohui Zhang, Ethan Henderson, Buye Xu (Meta Reality Labs) — released inside the TorchAudio library
- **Source URLs:** https://arxiv.org/abs/2304.01448 (verbatim abstract fetched at access time)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed conference paper + official library release; abstract captured verbatim.

**Capture note:** arXiv abstract page fetched directly (clean text) at access time; quotes below from that verbatim abstract. The tools described are in the open-source TorchAudio distribution. Legitimacy flag: published research paper + official library docs (primary).

---

## 1. What it says (verbatim excerpts — TorchAudio-Squim abstract)

> "We refer to it as TorchAudio-Squim, TorchAudio-Speech QUality and Intelligibility Measures. More specifically, in the current version of TorchAudio-squim, we establish and release models for estimating PESQ, STOI and SI-SDR among objective metrics and MOS among subjective metrics."

> "We develop a novel approach for objective metric estimation that … estimates … reference-less thereby obviating the need for a clean reference signal."

> "…the released model(s) are shown to be useful for both evaluation and training purposes."

## 2. Facts

- TorchAudio-Squim is the reference-free estimation of classic intrusive metrics: it predicts **PESQ, STOI, SI-SDR** (normally reference-required objective metrics) and **MOS** (normally human-rated) from the degraded signal alone.
- Part of the official TorchAudio library (Meta), so it is production-installable (`pip install torchaudio`) rather than a research-only artifact.
- Positioning: non-intrusive versions of the same quantities the Gap 10 materials treat intrusively (PESQ/POLQA) — the single largest practical difference for a finished-edit QC agent is **no clean reference needed**.
- Suited to speech content; the "SI-SDR" estimate is a signal-quality proxy usable in training objectives too.

## 3. What it teaches

- An agent can obtain the familiar objective numbers (PESQ/STOI/SI-SDR) *without* a reference, from one open-source Python API — exactly the situation of auditing a finished edit where the "clean" source may be gone.
- "Reference-less" does not mean "heuristic": these are learned estimators of the subjective/intrusive quantities, so their confidence is bounded by training-domain match (speech).
- For the loudness/glitch numeric checks of Gap 17, keep the deterministic meters (M-139, M-140); use learned models (M-141..M-144) where only perceptual judgment would otherwise be possible.

**Cross-check note:** complements Gap 10's intrusive PESQ/POLQA materials (reference-free variant); same non-intrusive family as M-141 (NISQA) and M-142 (DNSMOS); speech-domain — general content covered by M-144/M-145.

**M-143** — Gap 17, Tier 4 material gathering — audio output QC: open-source learned estimators of PESQ/STOI/SI-SDR/MOS without a reference.