# Measuring Faithfulness in Chain-of-Thought Reasoning — how to test whether stated reasoning is the real reasoning

- **Title:** Measuring Faithfulness in Chain-of-Thought Reasoning
- **Author/Site:** Tamera Lanham, Anna Chen, Ansh Radhakrishnan, et al. (Anthropic). arXiv:2307.13702 [cs.AI], v1 17 Jul 2023.
- **Source URLs:** https://arxiv.org/abs/2307.13702
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: arXiv preprint (Anthropic research).

---

## 1. What it says (verbatim excerpts — Lanham et al., arXiv 2307.13702)

Abstract:

> "Large language models (LLMs) perform better when they produce step-by-step, "Chain-of-Thought" (CoT) reasoning before answering a question, but it is unclear if the stated reasoning is a faithful explanation of the model's actual reasoning (i.e., its process for answering the question). We investigate hypotheses for how CoT reasoning may be unfaithful, by examining how the model predictions change when we intervene on the CoT (e.g., by adding mistakes or paraphrasing it). Models show large variation across tasks in how strongly they condition on the CoT when predicting their answer, sometimes relying heavily on the CoT and other times primarily ignoring it. CoT's performance boost does not seem to come from CoT's added test-time compute alone or from information encoded via the particular phrasing of the CoT. As models become larger and more capable, they produce less faithful reasoning on most tasks we study. Overall, our results suggest that CoT can be faithful if the circumstances such as the model size and task are carefully chosen."

## 2. Facts

- Method: intervene on the CoT (add mistakes, paraphrase) and observe whether the model's prediction changes — measuring how much predictions actually condition on the stated reasoning.
- Finding: large variation across tasks; models sometimes rely heavily on CoT, sometimes primarily ignore it; the performance boost is not from test-time compute alone nor from the particular phrasing.
- Finding: **as models become larger and more capable, they produce less faithful reasoning on most tasks studied.**
- Overall: CoT *can* be faithful if model size and task are carefully chosen.

## 3. What it teaches

- The intervention test is the measurement: faithfulness of a stated reason is checked by *changing the reasoning and seeing if the outcome changes* — not by reading the reasoning and judging its plausibility.
- For Gap 28: a faithful "consultation" record would be one where the recorded consulted material actually causally shapes the decision — testable by re-running the decision with a different (counterfactual) consulted material and observing whether the decision changes. If the decision doesn't change, the consultation was decorative.
- Bigger/capable models → less faithful reasoning: the risk grows, not shrinks, with model capability.

**Cross-check note:** supplies the measurement instrument for unfaithfulness (M-105, M-107); "does the outcome depend on the stated input" is the causal test the enforcement tier can run against consultation records.

---

**M-106** — Gap 28, Thread C research — unfaithfulness / citation-fabrication thread.