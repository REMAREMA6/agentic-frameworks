# evaluation-agent-open-evaluator — human-like dynamic multi-round few-sample evaluation; fully open-sourced (validator implementation — Gap 22)

- **Source:** Chen, Xu, Yan, Zhang, ... (Vchitect / Shanghai AI Lab team) — "Evaluation Agent: Efficient and Painless Evaluation for Text-to-Video Generation Models", arXiv:2412.09645 (v1, 12 Dec 2024), ACL 2025. https://arxiv.org/abs/2412.09645
- **Captured from:** Direct webfetch of the arXiv abs page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — ACL 2025, primary source captured.

**Capture note:** Abstract captured verbatim in this research session. The abs page shows venue acceptance at ACL 2025; the project page confirms open source release.

---

## 1. What it says (verbatim excerpts)

> "we propose Evaluation Agent, a human-like, dynamic, multi-round, few-sample evaluation framework"

> "Compared to existing evaluation frameworks, Evaluation Agent reduces time consumption by up to 10% while maintaining comparable performance"

> "our Evaluation Agent provides explainable evaluation processes and generates performance trends, exhibiting comprehensive capabilities"

> "our Evaluation Agent is fully open-sourced"

## 2. Facts

- Evaluation Agent rethinks T2V model evaluation as a **human-like, dynamic, multi-round, few-sample** process instead of a one-shot, large-sample benchmark run.
- Cost/benefit headline: up to **10% of the time consumption** of conventional evaluation while keeping comparable performance.
- Outputs are **explainable**: it produces scored explanations and **performance trends**, not just one number.
- The whole framework is **fully open-sourced** (Vchitect/Evaluation-Agent, including the evaluator prompts) — a directly reusable open implementation for a validator stage.

## 3. What it teaches

- An evaluator need not score every frame/clip: a **dynamic few-sample, multi-round** design (evaluate a sample, then refine the query/prompt set, then re-evaluate) is both cheaper and explainable — the same "query adjustment" loop the DIRECT-Claw validator uses (M-231).
- **Explainability contract:** verdicts must carry reasons and trends, not just a score — matching the feedback-first output contracts of Prometheus (M-218) and DIRECT itself (direct-paper.md).
- Open-sourced prompts are a drop-in reference implementation for the "Quality Assessment Specialist" role.

**Cross-check:** dynamic multi-round loops = VideoJudge's generator/evaluator bootstrapping (M-219) and DIRECT-Claw's validator→query-adjustment (M-231); explainable outputs = G-Eval rationale-then-score (M-217) and Prometheus Feedback-then-[RESULT] (M-218).

**M-223** — Gap 22, Tier 4 material gathering — MLLM content validator (DIRECT): open-sourced dynamic few-sample multi-round evaluator; explainable verdicts + trends.