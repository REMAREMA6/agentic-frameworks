# Measuring Progress on Scalable Oversight for Large Language Models — the framing problem

- **Title:** Measuring Progress on Scalable Oversight for Large Language Models
- **Author/Site:** Samuel R. Bowman et al. (46 authors, Anthropic). arXiv:2211.03540 [cs.HC], submitted 4 Nov 2022 (v2 11 Nov 2022).
- **Source URLs:** https://arxiv.org/abs/2211.03540
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: arXiv preprint by Anthropic (widely cited; the scalable-oversight framing paper).

---

## 1. What it says (verbatim excerpts — Scalable Oversight, arXiv 2211.03540)

Abstract:

> "Developing safe and useful general-purpose AI systems will require us to make progress on scalable oversight: the problem of supervising systems that potentially outperform us on most skills relevant to the task at hand. Empirical work on this problem is not straightforward, since we do not yet have systems that broadly exceed our abilities. This paper discusses one of the major ways we think about this problem, with a focus on ways it can be studied empirically. We first present an experimental design centered on tasks for which human specialists succeed but unaided humans and current general AI systems fail. We then present a proof-of-concept experiment meant to demonstrate a key feature of this experimental design and show its viability with two question-answering tasks: MMLU and time-limited QuALITY. On these tasks, we find that human participants who interact with an unreliable large-language-model dialog assistant through chat -- a trivial baseline strategy for scalable oversight -- substantially outperform both the model alone and their own unaided performance. These results are an encouraging sign that scalable oversight will be tractable to study with present models and bolster recent findings that large language models can productively assist humans with difficult tasks."

## 2. Facts

- **Scalable oversight** defined: supervising systems that potentially outperform us on most skills relevant to the task at hand.
- Experimental design: tasks where human specialists succeed but unaided humans and current general AI systems fail.
- Proof-of-concept on MMLU and time-limited QuALITY: humans interacting with an unreliable LLM dialog assistant through chat (a "trivial baseline strategy for scalable oversight") substantially outperform both the model alone and their own unaided performance.
- Interpreted as: scalable oversight is tractable to study with present models.

## 3. What it teaches

- The core question Gap 28 addresses is the scalable-oversight problem: when the system being supervised can outrun the supervisor on the substance of the task, the supervisor needs *assistance to verify*, not just direct inspection.
- Key empirical result: a weak/unreliable assistant used as a *checking aid* still substantially improves human oversight — human + flawed assistant > human alone and > model alone.
- Frames "who verifies the verifier": the human specialist remains the ultimate judge, and the model's role is to make oversight tractable — the same shape as a consultation record that a human (or trusted checker) reviews.

**Cross-check note:** the framing paper for the whole thread — why verification matters at all; connects to debate theory (M-89, M-90) and to the enforcement-tier design of Gap 28 (Tier 6).

---

**M-95** — Gap 28, Thread A research — verification research thread.