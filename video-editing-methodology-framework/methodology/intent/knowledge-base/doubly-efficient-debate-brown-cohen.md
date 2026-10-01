# Scalable AI Safety via Doubly-Efficient Debate — the theoretical guarantee

- **Title:** Scalable AI Safety via Doubly-Efficient Debate
- **Author/Site:** Jonah Brown-Cohen, Geoffrey Irving, Georgios Piliouras. arXiv:2311.14125 [cs.AI], submitted 23 Nov 2023.
- **Source URLs:** https://arxiv.org/abs/2311.14125
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: arXiv preprint (theory paper; optional/background material for Gap 28).

---

## 1. What it says (verbatim excerpts — Doubly-Efficient Debate, arXiv 2311.14125)

Abstract:

> "The emergence of pre-trained AI systems with powerful capabilities across a diverse and ever-increasing set of complex domains has raised a critical challenge for AI safety as tasks can become too complicated for humans to judge directly. Irving et al. [2018] proposed a debate method in this direction with the goal of pitting the power of such AI models against each other until the problem of identifying (mis)-alignment is broken down into a manageable subtask. While the promise of this approach is clear, the original framework was based on the assumption that the honest strategy is able to simulate deterministic AI systems for an exponential number of steps, limiting its applicability. In this paper, we show how to address these challenges by designing a new set of debate protocols where the honest strategy can always succeed using a simulation of a polynomial number of steps, whilst being able to verify the alignment of stochastic AI systems, even when the dishonest strategy is allowed to use exponentially many simulation steps."

## 2. Facts

- Original debate (M-89) assumed the honest strategy can simulate deterministic AI systems for an exponential number of steps — a limiting assumption.
- New "doubly-efficient" debate protocols: the honest strategy always succeeds using a **polynomial** number of simulation steps.
- The protocols verify the alignment of **stochastic** AI systems, even when the dishonest strategy is allowed exponentially many steps.

## 3. What it teaches

- Theoretical backing for debate-style verification: an honest agent does not need unlimited power to win a debate — polynomial simulation suffices against even a much stronger dishonest opponent.
- This matters for Gap 28's feasibility: the "second opinion" checker does not have to be as powerful as the agent being checked to make verified claims sustainable.
- Gives the vocabulary ("honest strategy", "dishonest strategy", "doubly-efficient") for reasoning about when a proof-of-consultation protocol is sound.

**Cross-check note:** theory companion to debate (M-89); optional background — the practical patterns for Gap 28 come from M-87/M-88/M-92/M-93 (verifiers) and Thread B (proof-of-process).

---

**M-90** — Gap 28, Thread A research (optional/theory) — verification research thread.