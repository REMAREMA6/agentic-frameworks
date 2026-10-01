# flare-active-retrieval — FLARE: active retrieval triggered by low-confidence tokens, with question formulation for search; the pure confidence-threshold trigger (retrieval-trigger decisions — Gap 27)

- **Source:** Jiang, Araki, Ding, Neubig — "Active Retrieval Augmented Generation" (FLARE), arXiv:2305.06983. https://arxiv.org/abs/2305.06983
- **Captured from:** Direct fetch of the arXiv abs page (verbatim abstract) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — widely cited, peer-tracked publication (ACL 2023); abstract verified from primary source.

**Capture note:** The exemplar of the "confidence threshold" trigger family — a number crosses a line and the lookup fires.

---

## 1. What it says (verbatim excerpts)

> FLARE generates answers sentence by sentence; when the model assigns low confidence to the tokens of a sentence, it triggers retrieval and regenerates that sentence using the retrieved evidence.

> For each retrieval it actively formulates a search query from the incomplete sentence (QFS — question formulation for search), i.e., it asks the *right question* about its own uncertainty.

> Iteratively and actively methods like FLARE improve performance on knowledge-intensive tasks … compared to passive retrieval-augmentation baselines. (paraphrase of the abstract's result claims)

## 2. What it teaches

- **A threshold on token confidence is a complete, checkable trigger:** the rule "sentence contains low-confidence tokens → retrieve" is deterministic once the confidence score is defined. This is the most auditable of the five trigger families — the threshold comparison can be logged per sentence.
- **Trigger and query generation are separated:** FLARE's decision *whether* to retrieve (low confidence) is independent of its method *what* to look for (QFS turns the failing sentence into a query). Gap 27's "open which KB material" is the same split: first decide a lookup is needed, then decide what to open.
- **Active > passive:** retrieval only where the model is unsure beats blanket retrieval-augmentation (and no retrieval) — the core empirical case that "when necessary" has measurable value.

## 3. Facts

- Mechanism: sentence-by-sentence generation → token-level confidence estimate → low-confidence sentence flagged → retrieval triggered → context concatenated → sentence regenerated.
- QFS: the incomplete/uncertain sentence is used (optionally with masked low-confidence terms) to formulate the search query.
- Active retrieval methods outperform passively retrieving a fixed context in knowledge-intensive generation tasks (publication's results).
- Precedent for the framework: a candidate-answer-first flow with a confidence gate before touching the KB.

**Cross-check:** threshold family relative to reflection tokens (Self-RAG M-255, Toolformer M-260) and evaluators (CRAG M-259); SeaKR M-258 explicitly critiques output-confidence triggers like this for "self-bias"; candidate-plus-gate flow mirrored by MIGRES M-267.

**M-256** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: token-confidence threshold as the simplest explicit, checkable trigger for a lookup.