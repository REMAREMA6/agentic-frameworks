# skr-self-knowledge-retrieval — SKR: the model first judges whether its own knowledge suffices; only when it says "I don't know" does retrieval augment it (adaptive/selective retrieval — Gap 27)

- **Source:** Wang, Li, Sun, Liu — "Self-Knowledge Guided Retrieval Augmentation for Large Language Models" (SKR), Findings of EMNLP 2023. https://aclanthology.org/2023.findings-emnlp.691/
- **Captured from:** Direct fetch of the ACL Anthology page (verbatim abstract and record) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — peer-reviewed (Findings of EMNLP 2023); anthology record verified; cited as the standard self-knowledge adaptive baseline.

**Capture note:** The "ask the model if it knows first" family applied directly to retrieval augmentation — a yes/no decision before any lookup.

---

## 1. What it says (verbatim excerpts)

> SKR explores whether the model knows the answer itself ("know" vs "don't know" on the original query), and uses that self-knowledge judgment to decide adaptively whether to call the retriever. (paraphrase of the mechanism as described in the paper)

> When the model judges its knowledge insufficient, retrieval augmentation is applied with a query rewriter that reformulates the original question to better match the corpus. (paraphrase)

> Self-knowledge guided retrieval augmentation improves performance on knowledge-intensive QA over always-retrieve and never-retrieve baselines. (paraphrase of the paper's results)

## 2. What it teaches

- **A binary self-knowledge gate is enough to beat blind policies:** SKR shows "do I know this?" → retrieve or not is a viable, strong adaptive policy — the simplest version of the "necessary" decision.
- **The gate output is checkable:** the know/don't-know judgment is a discrete model output that can be logged next to the retrieval decision — exactly the event record the framework wants (Gap 28).
- **Query rewriting couples the two decisions:** when retrieval is triggered, the query is rewritten into retrieval-friendly form — knowledge that the question may need restating for the KB to answer it.
- **Limitation acknowledged:** self-knowledge judgments inherit the model's calibration limits (see M-262, M-268, M-274 for the bounds).

## 3. Facts

- Mechanism: self-knowledge judgment on the original query → skip retrieval (know) or retrieve (don't know); query rewriting for retrieval when triggered.
- Venue: Findings of EMNLP 2023 (aclanthology 2023.findings-emnlp.691).
- Position: standard "self-knowledge" baseline in the adaptive-RAG method zoo (with Self-RAG M-255, FLARE M-256, DRAGIN M-257; compared by MBA-RAG M-272).
- Findings: outperforms non-adaptive retrieval baselines on knowledge-intensive QA tasks (paper's results).

**Cross-check:** binary gate family with Kadavath M-262 (P(True)) and Yin M-268 (unanswerability); the design note "know vs don't-know → consult or not" is a direct template for the framework's lookup trigger; rewriting complements MIGRES M-267's missing-information query generation.

**M-271** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: the binary "I know / I don't know" self-knowledge gate as a lookup trigger.