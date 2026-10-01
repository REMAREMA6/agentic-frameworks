# mt-infoseek-information-seeking — MT-InfoSeek: a dataset of "what would you need to know" questions over k-underspecified tasks, measuring when LLMs know to ask for the missing specification (trigger-pattern validity caveats — Gap 27)

- **Source:** MT-InfoSeek dataset paper (working title) — "Do LLMs Know What to Ask and When? — Information-Seeking Behavior in Multi-Turn Conversations on k-underspecified CSPs (MT-InfoSeek)", arXiv:2608.14808. https://arxiv.org/abs/2608.14808
- **Captured from:** Search-crawl of the arXiv record (abstract-level detail) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM — recent preprint (arXiv 2608, Aug 2026); abstract-level verification only; dataset premise consistent with the "know what to ask" line (M-267).

**Capture note:** The inverse of the lookup trigger — for k-underspecified tasks the *correct* behavior is to ask for the missing piece rather than look it up; clarifies the ask-vs-lookup boundary for the framework.

---

## 1. What it says (verbatim excerpts)

> The work studies, in multi-turn conversations about constraint satisfaction problems with intentionally missing (k-underspecified) specifications, whether LLMs know to ask for the missing information and when they do so. (paraphrase of the abstract's premise)

> MT-InfoSeek is a dataset for evaluating this information-seeking behavior — whether models ask the right clarifying question at the right time rather than guessing at the hidden specification. (paraphrase)

> Findings indicate that when/how models decide to ask for missing specifications is measurable and varies systematically with the underspecification count k and the model. (paraphrase)

## 2. What it teaches

- **Lookup vs ask is itself a decision:** some missing knowledge is *gettable by consulting a source* (lookup — Gap 27's case); other missing knowledge can only come from the user (ask). MT-InfoSeek exposes the ask branch, and the framework should separate "open a KB material" from "ask the operator for a parameter" — both are "not answerable from the mental model," but they resolve differently.
- **k-underspecification is a measurable degree of necessity:** the more missing specifications, the more the correct move is asking — the framework's ontology gap can be quantified the same way (how many required inputs are absent).
- **Information-seeking is testable:** a dataset exists for "do they ask the right question at the right time" — the same evaluation shape applies to "do they open the right material at the right time."
- MEDIUM caution: abstract-level verification, recent preprint (Aug 2026), and CSP-domain framing — generalization to editing is an analogy, not a result.

## 3. Facts

- Dataset: MT-InfoSeek — multi-turn conversations over k-underspecified constraint satisfaction problems.
- Task: models should ask for the missing specification (clarification) rather than guess; evaluation of information-seeking behavior.
- Status: arXiv 2608.14808 (Aug 2026), preprint; peer venue not verified.

**Cross-check:** the ask-branch of "can we answer without further action" — complements MIGRES M-267 (lookup-branch) and SQuAD 2.0 M-266 (abstain-branch); keep the ask-vs-lookup split in the framework's trigger-family table.

**M-276** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: distinguishing "look up the missing knowledge" from "ask the user for the missing specification."