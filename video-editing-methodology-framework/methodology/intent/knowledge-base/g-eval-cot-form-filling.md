# g-eval-cot-form-filling — chain-of-thought then form-filling evaluation with LLM judges (structured verdicts — Gap 22)

- **Source:** Liu, Iter, Xu, Wang, Xu, Zhu — "G-Eval: NLG Evaluation using GPT-4 with Better Human Alignment", arXiv:2303.16634 (v1 29 Mar 2023, v3 23 May 2023). https://arxiv.org/abs/2303.16634
- **Captured from:** Direct webfetch of the arXiv abs page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — peer-reviewed (EMNLP 2023), primary source captured.

**Capture note:** Abstract captured verbatim. The session earlier corrected the venue note: EMNLP 2023 (aclanthology 2023.emnlp-main.153), not NAACL.

---

## 1. What it says (verbatim excerpts)

> "We present G-Eval, a framework of using large language models with chain-of-thoughts (CoT) and a form-filling paradigm, to assess the quality of NLG outputs."

> "We show that G-Eval with GPT-4 as the backbone model achieves a Spearman correlation of 0.514 with human on summarization task, outperforming all previous methods by a large margin."

> "We also propose preliminary analysis on the behavior of LLM-based evaluators, and highlight the potential issue of LLM-based evaluators having a bias towards the LLM-generated texts."

## 2. Facts

- G-Eval's evaluation structure has two parts: (1) the LLM writes a **chain-of-thought** evaluation first; (2) then it **fills in a form/template** with the scoring verdict — CoT-write-then-form-fill, not one-shot scoring.
- With GPT-4 as backbone: Spearman 0.514 with humans on summarization — beating prior evaluation methods by a large margin at the time.
- The paper flags the **self-enhancement bias** hazard: LLM-based evaluators tend to prefer texts the LLM itself generated.
- The G-Eval codebase is public (the abs page links "The code is at this https URL").

## 3. What it teaches

- **The structured-verdict prompting pattern for the content validator:** force a reasoning pass (CoT) before the verdict, then fill a fixed form — this keeps rationale and verdict separate and parseable, and gives the "critique first, verdict last" shape the DIRECT validator's prompt already uses.
- A named caveat to engineer around: judges biased toward LLM-generated candidates (self-enhancement) — pair with reference grounding (M-218 Prometheus, M-220 JudgeLM reference support) rather than letting the validator judge purely by taste.
- The template/form is machine-extractable — one of the practical "verdict schema" patterns the Gap 22 search asked for.

**Cross-check:** form-fill + rationale = Prometheus's "Feedback then [RESULT] score" output (M-218); CoT-then-score echoes the G-Eval lineage used by promptfoo/DeepEval tooling (not stored — tool-level candidates); the bias warning cross-references the MT-Bench/Zheng evidence already stored as llm-as-a-judge-zheng.md (Gap 28) and the TMLR 2026 bias study (M-222).

**M-217** — Gap 22, Tier 4 material gathering — MLLM content validator (DIRECT): CoT-then-form-fill structured verdicts; self-enhancement bias warning.