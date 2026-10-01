# Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena — one model judging another

- **Title:** Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena
- **Author/Site:** Lianmin Zheng, Wei-Lin Chiang, Ying Sheng, Siyuan Zhuang, Zhanghao Wu, Yonghao Zhuang, Zi Lin, Zhuohan Li, Dacheng Li, Eric P. Xing, Hao Zhang, Joseph E. Gonzalez, Ion Stoica (UC Berkeley et al.). arXiv:2306.05685 [cs.CL], submitted 9 Jun 2023 (v4 24 Dec 2023). NeurIPS 2023 Datasets and Benchmarks Track.
- **Source URLs:** https://arxiv.org/abs/2306.05685
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: peer-reviewed (NeurIPS 2023 D&B Track).

---

## 1. What it says (verbatim excerpts — LLM-as-a-Judge, arXiv 2306.05685)

Abstract:

> "Evaluating large language model (LLM) based chat assistants is challenging due to their broad capabilities and the inadequacy of existing benchmarks in measuring human preferences. To address this, we explore using strong LLMs as judges to evaluate these models on more open-ended questions. We examine the usage and limitations of LLM-as-a-judge, including position, verbosity, and self-enhancement biases, as well as limited reasoning ability, and propose solutions to mitigate some of them. We then verify the agreement between LLM judges and human preferences by introducing two benchmarks: MT-bench, a multi-turn question set; and Chatbot Arena, a crowdsourced battle platform. Our results reveal that strong LLM judges like GPT-4 can match both controlled and crowdsourced human preferences well, achieving over 80% agreement, the same level of agreement between humans. Hence, LLM-as-a-judge is a scalable and explainable way to approximate human preferences, which are otherwise very expensive to obtain. Additionally, we show our benchmark and traditional benchmarks complement each other by evaluating several variants of LLaMA and Vicuna. The MT-bench questions, 3K expert votes, and 30K conversations with human preferences are publicly available."

## 2. Facts

- LLM-as-a-judge: using strong LLMs to evaluate other LLMs on open-ended questions.
- Documented limitations of judges: **position bias, verbosity bias, self-enhancement bias**, and limited reasoning ability — with proposed mitigations.
- Benchmarks: MT-bench (multi-turn question set) and Chatbot Arena (crowdsourced battle platform).
- Strong LLM judges (GPT-4) match controlled and crowdsourced human preferences with **over 80% agreement — the same level as human-human agreement**.
- Claims: LLM-as-a-judge is a scalable and explainable way to approximate human preferences.

## 3. What it teaches

- A model CAN serve as a judge of another model's output at near-human agreement — but only when the judge's known biases (position, verbosity, self-enhancement) are controlled for.
- The judge-as-gate idea for a consultant: a second model evaluates whether the consultation record genuinely reflects the mental model — with explicit bias controls (e.g., swap order, normalize length, anonymize which model produced what).
- "Self-enhancement bias" warns specifically against having the *same* model (or same-family model) judge its own work — a direct argument for a separate judge in Gap 28.

**Cross-check note:** the separate-judge pattern supports verifier lines (M-87, M-92, M-93) and RLAIF evaluation (M-91); its bias catalogue is the practical checklist for designing any LLM-based consultation check.

---

**M-94** — Gap 28, Thread A research — verification research thread.