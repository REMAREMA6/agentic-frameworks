# Let's Verify Step by Step — process supervision: check each step, not just the answer

- **Title:** Let's Verify Step by Step
- **Author/Site:** Hunter Lightman, Vineet Kosaraju, Yura Burda, Harri Edwards, Bowen Baker, Teddy Lee, Jan Leike, John Schulman, Ilya Sutskever, Karl Cobbe (OpenAI). arXiv:2305.20050 [cs.LG], submitted 31 May 2023. Reported venue: ICLR 2024 (per gap-research venue verification).
- **Source URLs:** https://arxiv.org/abs/2305.20050
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: peer-reviewed conference paper (ICLR 2024) / arXiv preprint with the same content.

---

## 1. What it says (verbatim excerpts — Let's Verify Step by Step, arXiv 2305.20050)

Abstract:

> "In recent years, large language models have greatly improved in their ability to perform complex multi-step reasoning. However, even state-of-the-art models still regularly produce logical mistakes. To train more reliable models, we can turn either to outcome supervision, which provides feedback for a final result, or process supervision, which provides feedback for each intermediate reasoning step. Given the importance of training reliable models, and given the high cost of human feedback, it is important to carefully compare the both methods. Recent work has already begun this comparison, but many questions still remain. We conduct our own investigation, finding that process supervision significantly outperforms outcome supervision for training models to solve problems from the challenging MATH dataset. Our process-supervised model solves 78% of problems from a representative subset of the MATH test set. Additionally, we show that active learning significantly improves the efficacy of process supervision. To support related research, we also release PRM800K, the complete dataset of 800,000 step-level human feedback labels used to train our best reward model."

## 2. Facts

- Two supervision modes: **outcome supervision** (feedback only for the final result) vs **process supervision** (feedback for each intermediate reasoning step).
- Finding: process supervision significantly outperforms outcome supervision on the MATH dataset; process-supervised model solves 78% of a representative MATH test subset.
- Active learning significantly improves the efficacy of process supervision.
- PRM800K: complete dataset of 800,000 step-level human feedback labels used to train the best reward model.

## 3. What it teaches

- The unit of verification can be the **step**, not just the final output — each intermediate reasoning step is separately checkable, and checking per step trains more reliable behavior than checking only the conclusion.
- A "verifiable mental-model consultation" can be designed at step granularity: the consultation's sub-claims become individually verifiable artifacts (see M-96 FActScore's atomic-fact decomposition for the claim-level version).
- Concrete lesson for Gap 28: marking "consulted" at the outcome level is the weaker form; per-step/per-claim evidence is the stronger form and measurably improves reliability.

**Cross-check note:** direct follow-on of verifier training (M-87); the step-level check idea pairs with atomic-fact checking (M-96) and with MRKL/tool-grounded verification patterns in the agent literature.

---

**M-88** — Gap 28, Thread A research — verification research thread.