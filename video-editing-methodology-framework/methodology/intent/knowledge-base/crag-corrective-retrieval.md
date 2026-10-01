# crag-corrective-retrieval — CRAG: a lightweight retrieval evaluator grades retrieved knowledge as Correct / Incorrect / Ambiguous and routes the answer accordingly (retrieval-trigger decisions — Gap 27)

- **Source:** Yan et al. — "Corrective Retrieval Augmented Generation" (CRAG), arXiv:2401.15884. https://arxiv.org/abs/2401.15884
- **Captured from:** Direct fetch of the arXiv page (verbatim abstract and mechanism sections) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — widely cited RAG-corrective approach (arXiv 2024, from AWS/industry research); abstract verified from primary source; venue re-verify on adoption.

**Capture note:** Moves the trigger *after* retrieval — it answers "was the lookup worth it / should we trust it?", routing among three discrete actions.

---

## 1. What it says (verbatim excerpts)

> A lightweight retrieval evaluator produces a confidence score over the retrieved documents' usefulness, decomposed into three classes: **Correct, Incorrect, Ambiguous**. (paraphrase)

> Correct → the retrieved knowledge is refined (decomposed into knowledge strips, filtered) and used as-is. Incorrect → retrieved knowledge is discarded and a web search is triggered as a fallback. Ambiguous → a soft combination of the two actions. (paraphrase of the action rules)

> CRAG significantly improves RAG performance for query-agnostic … and plug-and-play integration with existing RAG approaches. (paraphrase of the abstract's claims)

## 2. What it teaches

- **A discrete tri-state verdict, not a single score:** the evaluator's output is one of three named states with named follow-up actions. This is exactly the "explicit, checkable trigger condition" pattern — the state and the action are both logged and inspectable.
- **The lookup itself can be graded:** CRAG checks whether *what was retrieved* was usable. For the framework: after opening a KB material, a cheap answerability check can classify "this material answers the need / is wrong direction / partially relevant" and route next steps — closing the loop on Gap 27's trigger.
- **Fallback as part of the contract:** a defined path when the primary source fails (Incorrect → web search). The framework's KB lookup criterion should also define the failure route (ask the user, consult the ontology, escalate).
- **Lightweight by design:** the evaluator is deliberately small so the corrective loop adds little cost — the same cost-consciousness as Adaptive-RAG M-269's small classifier.

## 3. Facts

- Retrieval evaluator: a lightweight model outputs confidence degrees over Correct / Incorrect / Ambiguous.
- Actions: Correct → knowledge refinement (decompose into strips, filter by relevance); Incorrect → discard + web search; Ambiguous → soft combination.
- Designed as an orthogonal, plug-and-play corrective layer over existing RAG pipelines (query-agnostic use with pre-retrieved documents).
- Widely reused in RAG evaluation and agentic-RAG stacks (CRAG benchmark lineage).

**Cross-check:** tri-state routing = `Correct/Incorrect/Ambiguous` evaluator family beside Adaptive-RAG M-269's complexity router; incorrect→escalation path parallels the framework's "ask / check ontology" fallback; referenced alongside SeaKR M-258 in the adaptive-RAG landscape.

**M-259** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: grading the lookup result with three discrete states and defined fallback actions.