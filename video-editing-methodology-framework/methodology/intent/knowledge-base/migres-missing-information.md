# migres-missing-information — MIGRES: the model decides whether the question can be answered from current context and, if not, emits the *specific missing information* that steers the next lookup (answerability criteria — Gap 27)

- **Source:** Wang, Duan, Li, Wang, Cai — "LLMs Know What They Need: Leveraging a Missing Information Guided Framework to Empower Retrieval-Augmented Generation" (MIGRES), arXiv:2404.14043 (COLING 2025, main). https://arxiv.org/abs/2404.14043 ; https://aclanthology.org/2025.coling-main.163/
- **Captured from:** Direct fetch of the arXiv abs/HTML/PDF and the COLING anthology PDF (verbatim abstract) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — peer-reviewed (COLING 2025 main); abstract and mechanism verified from primary sources.

**Capture note:** The most directly usable answerability mechanism for Gap 27 — an explicit "can we answer now? if not, what's missing?" output.

---

## 1. What it says (verbatim excerpts)

> "In this work, we first experimentally verified the ability of LLMs to extract information as well as to know the missing."

> "we propose a Missing Information Guided Retrieve-Extraction-Solving paradigm (MIGRES), where we leverage the identification of missing information to generate a targeted query that steers the subsequent knowledge retrieval."

> "Surprisingly, we discover that, even in zero-shot scenarios, LLMs can precisely identify what knowledge points is missing with an average accuracy of 95.6%."

> "Main module … takes the query and useful information extracted from the retrieved contexts as input to determines whether the question can be answered. It will return the final answer with an explanation or the missing information depending on its determination."

> "we design a sentence-level re-ranking filtering approach to filter the irrelevant content out from document, along with the information extraction capability of LLMs to extract useful information from cleaned-up documents."

## 2. What it teaches

- **The two-output contract is the pattern:** the main module returns *either* the final answer *or* the missing information. This is the deterministic answerability criterion the framework needs: "can the current knowledge answer the question? — Yes → answer; No → here is precisely what is missing, and that is what the next lookup targets."
- **Missing-information identification is empirically strong:** 95.6% zero-shot accuracy at naming *what* is missing — the model can usually say what it lacks, so the lookup trigger can carry its content with it (no blind search).
- **The trigger → query loop closes Gap 27 organically:** "necessary" becomes "the main module said the question is not answerable from current context"; "what to open" becomes "the missing-information output, turned into a targeted query."
- **Filter the retrieved content:** sentence-level re-ranking removes irrelevant content before it reaches the answerer — retrieved ≠ useful; noise control is part of making the lookup worth it.

## 3. Facts

- Components: Main module (answerability decision + answer-or-missing-output), retrieval module (query generator, retriever, knowledge filter), sentence-level re-ranking filter.
- Findings: LLMs identify missing knowledge points with 95.6% accuracy zero-shot (Missing Information Generation task); information extraction precision ~90.6%.
- Mechanism: missing information → targeted single-hop query → next retrieval → extracted useful info → answer.
- Venue: COLING 2025 main conference, pages 2379-2400; earlier version arXiv 2404.14043 (Apr 2024).

**Cross-check:** the direct descendant of DRAGIN M-257's query-from-evidence idea; gives SQuAD 2.0 M-266's abstain decision a *content* output; the "answer-with-explanation or missing-info" contract is a concrete template for the framework's lookup gate.

**M-267** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: the explicit "answerable now / here is what's missing" decision as the lookup trigger.