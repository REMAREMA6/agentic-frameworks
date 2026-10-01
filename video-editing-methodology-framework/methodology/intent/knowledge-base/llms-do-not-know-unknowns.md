# llms-do-not-know-unknowns — "Large Language Models Do NOT Really Know What They Don't Know": meta-evaluation showing self-knowledge reports are inflated and task-dependent — a caveat on every "I don't know" trigger (trigger-pattern validity caveats — Gap 27)

- **Source:** Cheang, Fei, Zhu, Guan, Wong et al. (SMU, DAMO Academy, SUTD) — "Large Language Models Do NOT Really Know What They Don't Know: On the Pitfalls of Self-Knowledge Evaluation", arXiv:2510.09033. https://arxiv.org/abs/2510.09033
- **Captured from:** Direct fetch of the arXiv abs/HTML in the Gap 27 research session (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM — preprint (Oct 2025, no verified peer venue); critique consistent with the underlying theory (M-278) and other meta-evaluations; treat as a caveat source.

**Capture note:** The meta-critique of the entire "ask the model if it knows" family — how to read M-262/M-268/M-271 without over-trusting their premise.

---

## 1. What it says (verbatim excerpts)

> The paper examines how self-knowledge evaluations are constructed and shows that reported self-knowledge rates are strongly influenced by the evaluation setup — the same models appear to know or not know depending on how the test is built. (paraphrase of the core argument)

> models' apparent ability to recognize their own ignorance depends on the task distribution, the phrasing of the abstention output, and the specific metrics used, so "knowing what they don't know" is far weaker than headline numbers suggest. (paraphrase)

> The takeaway for its title: self-knowledge as usually measured is not a reliable, transferable estimate of what a model truly cannot answer. (paraphrase of the paper's conclusion)

## 2. What it teaches

- **Do not build the lookup trigger on self-knowledge numbers alone:** reports of high self-knowledge are inflated by evaluation construction; the framework inherits this risk wherever it uses "I don't know" as the gate.
- **The trigger needs external anchoring:** pair any self-knowledge judgment with an independent, checkable criterion (a competency question against the layer M-263/M-264, an explicit threshold M-270/M-261) rather than trusting the model's introspection.
- **Task-dependence is a feature of the gate:** a lookup policy tuned on QA-style questions may behave differently on procedural/editing questions — validate the gate on the actual task distribution, not on a benchmark's.
- This paper is the empirical counterpart to Kalai & Vempala's theoretical bound (M-278): even in the best case, calibrated models must hallucinate somewhere, so don't expect self-knowledge to be a complete gate.

## 3. Facts

- arXiv:2510.09033, dated Oct 2025 (post-cutoff of the primary RAG papers — newest-critical voice in this group).
- Method: meta-evaluation of self-knowledge evaluation setups; demonstrates sensitivity of measured self-knowledge to setup choices.
- Claim: self-knowledge results are inflated/task-dependent; models' ignorance-awareness is weaker than reported.
- Status: preprint (arXiv); peer venue not verified — flagged MEDIUM.

**Cross-check:** the designated caveat for the whole self-knowledge family (M-262, M-268, M-271, and M-267's 95.6%); pairs with Kalai & Vempala's theory M-278; supports the framework's rule "never gate on introspection alone."

**M-274** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: the meta-critique that bounds how much the framework may trust self-knowledge triggers.