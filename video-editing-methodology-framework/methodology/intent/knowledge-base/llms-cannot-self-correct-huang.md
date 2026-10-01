# Large Language Models Cannot Self-Correct Reasoning Yet — the limits of intrinsic self-correction

- **Title:** Large Language Models Cannot Self-Correct Reasoning Yet
- **Author/Site:** Jie Huang, Xinyun Chen, Swaroop Mishra, Huaixiu Steven Zheng, Adams Wei Yu, Xinying Song, Denny Zhou (Google DeepMind / University of Toronto). arXiv:2310.01798 [cs.CL], v1 3 Oct 2023, v2 14 Mar 2024. ICLR 2024.
- **Source URLs:** https://arxiv.org/abs/2310.01798
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: peer-reviewed (ICLR 2024).

---

## 1. What it says (verbatim excerpts — Huang et al., arXiv 2310.01798)

Abstract:

> "Large Language Models (LLMs) have emerged as a groundbreaking technology with their unparalleled text generation capabilities across various applications. Nevertheless, concerns persist regarding the accuracy and appropriateness of their generated content. A contemporary methodology, self-correction, has been proposed as a remedy to these issues. Building upon this premise, this paper critically examines the role and efficacy of self-correction within LLMs, shedding light on its true potential and limitations. Central to our investigation is the notion of intrinsic self-correction, whereby an LLM attempts to correct its initial responses based solely on its inherent capabilities, without the crutch of external feedback. In the context of reasoning, our research indicates that LLMs struggle to self-correct their responses without external feedback, and at times, their performance even degrades after self-correction. Drawing from these insights, we offer suggestions for future research and practical applications in this field."

## 2. Facts

- **Intrinsic self-correction** = the model attempts to correct its initial responses based only on its inherent capabilities, without external feedback.
- Finding: in reasoning, LLMs struggle to self-correct without external feedback; performance sometimes *degrades* after self-correction.
- Implication drawn by authors: external feedback is needed for correction to work; suggestions offered for future research/applications.

## 3. What it teaches

- A model cannot be the sole verifier of its own reasoning: self-correction without external feedback fails or degrades output.
- For Gap 28: the "consultation happened" record must be checked by something *external* to the agent that made the claim — an independent re-reader/validator, or a deterministic state/document check (M-99..M-103) — never the agent itself.
- Same lesson as the prover-verifier line (M-92, M-93): separation of the producer from the checker is the load-bearing design rule.

**Cross-check note:** directly supports Threads A and B: intrinsic self-correction ≈ asking whether the model "consulted the mental model faithfully" and trusting its own say-so — which this paper shows fails; the external-feedback requirement is exactly the enforcement tier.

---

**M-104** — Gap 28, Thread C research — unfaithfulness / citation-fabrication thread.