# SelfCheckGPT — sampling-based hallucination detection without external databases

- **Title:** SelfCheckGPT: Zero-Resource Black-Box Hallucination Detection for Generative Large Language Models
- **Author/Site:** Potsawee Manakul, Adian Liusie, Mark J. F. Gales (University of Cambridge). arXiv:2303.08896 [cs.CL], submitted 15 Mar 2023 (v3 11 Oct 2023). EMNLP 2023 main conference.
- **Source URLs:** https://arxiv.org/abs/2303.08896
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: peer-reviewed (EMNLP 2023 main conference).

---

## 1. What it says (verbatim excerpts — SelfCheckGPT, arXiv 2303.08896)

Abstract:

> "Generative Large Language Models (LLMs) such as GPT-3 are capable of generating highly fluent responses to a wide variety of user prompts. However, LLMs are known to hallucinate facts and make non-factual statements which can undermine trust in their output. Existing fact-checking approaches either require access to the output probability distribution (which may not be available for systems such as ChatGPT) or external databases that are interfaced via separate, often complex, modules. In this work, we propose 'SelfCheckGPT', a simple sampling-based approach that can be used to fact-check the responses of black-box models in a zero-resource fashion, i.e. without an external database. SelfCheckGPT leverages the simple idea that if an LLM has knowledge of a given concept, sampled responses are likely to be similar and contain consistent facts. However, for hallucinated facts, stochastically sampled responses are likely to diverge and contradict one another. We investigate this approach by using GPT-3 to generate passages about individuals from the WikiBio dataset, and manually annotate the factuality of the generated passages. We demonstrate that SelfCheckGPT can: i) detect non-factual and factual sentences; and ii) rank passages in terms of factuality. We compare our approach to several baselines and show that our approach has considerably higher AUC-PR scores in sentence-level hallucination detection and higher correlation scores in passage-level factuality assessment compared to grey-box methods."

## 2. Facts

- Fact-checking without: (a) access to the model's output probability distribution, or (b) external databases — "zero-resource" and black-box.
- Core idea: **if the LLM has knowledge of a concept, sampled responses are similar and consistent; hallucinated facts make sampled responses diverge and contradict each other.**
- Method: sample multiple responses, check consistency between samples to detect non-factual sentences and rank passages by factuality.
- Results: considerably higher AUC-PR in sentence-level hallucination detection and higher correlation in passage-level factuality vs grey-box methods.

## 3. What it teaches

- **Consistency across independent samples is evidence of knowledge**: a claim that survives multiple independent regenerations is more trustworthy than a one-off assertion — no external database or probability access required.
- For Gap 28: before trusting a self-reported "I consulted the mental model," sample the claim repeatedly — a genuine consultation should reproduce consistently; a fabricated one will diverge/contradict across samples.
- Zero-resource constraint is relevant: the check needs nothing but the model itself, so it can be applied even when no external judge is available (though it is weaker than external verification — see M-87..M-96).

**Cross-check note:** the sampling-consistency family complements atomic-fact checking (M-96); relates to Thread C's point that self-consistency is not the same as external truth (M-104).

---

**M-97** — Gap 28, Thread A research — verification research thread.