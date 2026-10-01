# adaptive-rag-complexity — Adaptive-RAG: a small classifier routes each query into no-retrieval / single-step / multi-step retrieval by predicted question complexity (adaptive/selective retrieval — Gap 27)

- **Source:** Jeong, Baek, Cho, Hwang, Park — "Adaptive-RAG: Learning to Adapt Retrieval-Augmented Large Language Models through Question Complexity", arXiv:2403.14403 (NAACL 2024, Long Papers). https://arxiv.org/abs/2403.14403 ; https://aclanthology.org/2024.naacl-long.389/
- **Captured from:** Direct fetch of the arXiv abs/PDF and the ACL Anthology page (verbatim abstract and mechanism) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — peer-reviewed (NAACL 2024 Long); abstract and mechanism verified from primary sources.

**Capture note:** The starkest "don't retrieve for easy queries" design — retrieval effort becomes a routing decision made by a separate, small, inspectable model.

---

## 1. What it says (verbatim excerpts)

> "the adaptive retrieval strategy aims to dynamically decide whether to retrieve documents or not, based on each query's complexity."

> "a classifier based on the T5-large model predicts one of the three outcomes: whether not to retrieve at all, retrieve once and retrieve multiple times with IRCoT." (mechanism as described in the paper)

> "Retrieval-Augmented Large Language Models (LLMs), which incorporate the non-parametric knowledge from external knowledge bases into LLMs, have emerged as a promising approach to enhancing response accuracy in several tasks, such as Question-Answering (QA)."

> "We use the GPT-3.5-Turbo-Instruct as the base LLM." (experimental setup)

## 2. What it teaches

- **Retrieval effort is a routing decision:** the classifier's three outcomes = no retrieval / retrieve once / retrieve multiple times (with IRCoT). This is the *explicit, checkable trigger* pattern at full strength: hard-coded labels from a trained router, logged per query.
- **A separate small model is fine:** a 770M-class T5-large makes the decision before the big LLM answers — cheap, inspectable gating (MBA-RAG M-272 later uses an even smaller DistilBERT).
- **Complexity is the proxy for necessity:** question complexity predicts whether external knowledge is needed — one candidate criterion for the framework's KB lookup (evaluate the request's complexity against the mental-model/ontology layers).
- **Multi-hop needs multi-step retrieval:** the multi-retrieval branch (IRCoT) shows the trigger can also control *how many* lookups, not just whether one happens.

## 3. Facts

- Router: T5-large-based classifier → {no-retrieval, single-step retrieval, multi-step retrieval (IRCoT)}.
- Base LLM: GPT-3.5-Turbo-Instruct; evaluated on QA tasks (MuSiQue, HotpotQA, 2WikiMultiHopQA, etc. per dataset lineage).
- Routes: no-retrieval answers from parametric knowledge; single-step retrieves once; multi-step iterates retrieval with chain-of-thought (IRCoT).
- Baselines compared: no-retrieval, single-step, adaptive-retrieval (Mallen M-270), Self-RAG (M-255).
- Naming lineage: simple (no-retrieval, single-step), adaptive (Mallen, Self-RAG, Adaptive-RAG), complex (multi-step).

**Cross-check:** the complexity-router family (this, CRAG M-259, MBA-RAG M-272's selection over methods); Mallen M-270 gives the first adaptive-retrieval trigger (entity frequency); the router-is-checkable pattern matches the framework's deterministic-gate needs.

**M-269** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: query-complexity routing as an explicit three-level lookup-effort trigger.