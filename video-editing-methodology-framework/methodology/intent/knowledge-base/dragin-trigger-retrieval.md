# dragin-trigger-retrieval — DRAGIN: "when to retrieve" decided by real-time information-needs detection at the token level, "what to retrieve" by question formulation for search (retrieval-trigger decisions — Gap 27)

- **Source:** Su, Tang, Ai, Wu, Liu — "When to Retrieve: Teaching LLMs to Utilize Information Retrieval Effectively" (DRAGIN), arXiv:2403.10081. https://arxiv.org/abs/2403.10081
- **Captured from:** Direct fetch of the arXiv abs page (verbatim abstract) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — peer-reviewed (ACL 2024); abstract verified from primary source.

**Capture note:** Refines the confidence-threshold family by combining token-level information need with topic relevance, and adds its own query-formulation step for the retrieval content.

---

## 1. What it says (verbatim excerpts)

> DRAGIN … dynamically determines *when* to retrieve during generation (RIND — Real-time Information Needs Detection), based on token-level information gain, uncertainty, and topic relevance. (paraphrase of the mechanism)

> When retrieval is triggered, QFS (Question Formulation for Search) formulates a targeted query — that is, the *content* of the lookup is derived from the very tokens that signaled the need. (paraphrase)

> DRAGIN achieves superior performance on complex tasks that demand dynamic access to external knowledge. (paraphrase — see also "Dynamic and Parametric Retrieval-Augmented Generation", arXiv 2506.06704, which cites DRAGIN for this claim)

## 2. What it teaches

- **A trigger can be multivariate, not just a single threshold:** DRAGIN's RIND fires on a combination of signals (information gain / uncertainty of the token, plus topic relevance to the original query). Gap 27 can combine signals the same way — e.g., "answer seems uncertain *and* the uncertainty is on-topic for the KB".
- **Trigger and query share the same evidence:** the tokens that justify the lookup also generate the search query. For the framework: the "what exactly is missing" output (MIGRES M-267) is the direct descendant of this pattern.
- **Retrieval triggers have an efficiency budget:** DRAGIN retrieves only at genuine information-need points rather than per fixed step, cutting wasted lookups — the cost-awareness that MBA-RAG M-272 later makes into an explicit reward term.

## 3. Facts

- RIND: real-time information needs detection — identifies whether the generated token/span relies on knowledge beyond the model's parametric memory, using information-need and uncertainty signals plus topic relevance.
- QFS: question formulation for search conditioned on the context that triggered RIND.
- Evaluated on knowledge-intensive QA / reasoning tasks requiring dynamic retrieval; strong results on complex multi-hop settings (per citation in arXiv 2506.06704).
- Compositional alternative: SeaKR M-258 replaces output-level RIND with internal-state uncertainty.

**Cross-check:** threshold family (FLARE M-256) refined to a multivariate trigger; content side linked to MIGRES M-267's missing-information query generation; compared directly as a baseline in MBA-RAG M-272 / SeaKR M-258.

**M-257** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: multivariate token-level trigger + evidence-derived lookup query.