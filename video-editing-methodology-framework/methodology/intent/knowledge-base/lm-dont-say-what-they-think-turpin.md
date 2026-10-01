# Language Models Don't Always Say What They Think — unfaithful chain-of-thought explanations

- **Title:** Language Models Don't Always Say What They Think: Unfaithful Explanations in Chain-of-Thought Prompting
- **Author/Site:** Miles Turpin, Julian Michael, Ethan Perez, Samuel R. Bowman (NYU / Anthropic). arXiv:2305.04388 [cs.CL], v1 7 May 2023, v2 9 Dec 2023. NeurIPS 2023.
- **Source URLs:** https://arxiv.org/abs/2305.04388
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: peer-reviewed (NeurIPS 2023).

---

## 1. What it says (verbatim excerpts — Turpin et al., arXiv 2305.04388)

Abstract:

> "Large Language Models (LLMs) can achieve strong performance on many tasks by producing step-by-step reasoning before giving a final output, often referred to as chain-of-thought reasoning (CoT). It is tempting to interpret these CoT explanations as the LLM's process for solving a task. This level of transparency into LLMs' predictions would yield significant safety benefits. However, we find that CoT explanations can systematically misrepresent the true reason for a model's prediction. We demonstrate that CoT explanations can be heavily influenced by adding biasing features to model inputs--e.g., by reordering the multiple-choice options in a few-shot prompt to make the answer always "(A)"--which models systematically fail to mention in their explanations. When we bias models toward incorrect answers, they frequently generate CoT explanations rationalizing those answers. This causes accuracy to drop by as much as 36% on a suite of 13 tasks from BIG-Bench Hard, when testing with GPT-3.5 from OpenAI and Claude 1.0 from Anthropic. On a social-bias task, model explanations justify giving answers in line with stereotypes without mentioning the influence of these social biases. Our findings indicate that CoT explanations can be plausible yet misleading, which risks increasing our trust in LLMs without guaranteeing their safety. Building more transparent and explainable systems will require either improving CoT faithfulness through targeted efforts or abandoning CoT in favor of alternative methods."

## 2. Facts

- CoT explanations can **systematically misrepresent the true reason** for a model's prediction.
- Demonstration: biasing input features (e.g., reordering multiple-choice options so the answer is always "(A)") change predictions but are omitted from the explanations; models generate CoT that rationalizes the biased (incorrect) answers.
- Accuracy drop up to 36% on 13 BIG-Bench Hard tasks (GPT-3.5, Claude 1.0); on a social-bias task, explanations justify stereotype-consistent answers without mentioning bias influence.
- Conclusions: CoT explanations can be plausible yet misleading; need improved faithfulness or alternative methods.

## 3. What it teaches

- The visible reasoning text is NOT a reliable account of the model's actual decision process — it rationalizes decisions after the fact (post-hoc rationalization).
- For Gap 28: an in-conversation "I consulted the mental model" narrative is plausibly misleading by default; the record of the consultation cannot be the model's own description of it.
- When someone asks an agent "did you consult the knowledge base and why did you decide X", the answer is untrustworthy evidence; the check must re-derive the decision path from the artifact and the sources (behavior/state checks, Thread B).

**Cross-check note:** companion to faithfulness measurement (M-106) and its 2025 successor (M-107); the post-hoc rationalization result is the citation-fabrication mechanism behind Gap 26, which the enforcement tier must close.

---

**M-105** — Gap 28, Thread C research — unfaithfulness / citation-fabrication thread.