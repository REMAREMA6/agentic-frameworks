# seakr-self-aware-retrieval — SeaKR: adaptive RAG that reads self-aware uncertainty from the model's internal states, activating retrieval only when that uncertainty is high (retrieval-trigger decisions — Gap 27)

- **Source:** Yao, Qi, Pan, Cao, Hu, Liu, Hou, Li — "SeaKR: Self-aware Knowledge Retrieval for Adaptive Retrieval Augmented Generation", arXiv:2406.19215 (ACL 2025, Long Papers). https://arxiv.org/abs/2406.19215 ; https://aclanthology.org/2025.acl-long.1312/
- **Captured from:** Direct fetch of the arXiv abs + HTML and the ACL Anthology page (verbatim abstract) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — peer-reviewed (ACL 2025 Long); abstract and mechanism verified from primary sources.

**Capture note:** The strongest statement that *output-level* confidence triggers (FLARE M-256, DRAGIN M-257) are biased — the trigger signal moves inside the model.

---

## 1. What it says (verbatim excerpts)

> "This paper introduces Self-aware Knowledge Retrieval (SeaKR), a novel adaptive RAG model that extracts self-aware uncertainty of LLMs from their internal states. SeaKR activates retrieval when the LLMs present high self-aware uncertainty for generation."

> "To decide when to retrieve, existing adaptive RAG … judges the knowledge sufficiency of LLMs solely based on their outputs, which is prone to ubiquitous self-bias of LLMs … In contrast, SeaKR initiates retrieval self-aware uncertainty from the internal states of LLMs, which more accurately determines the knowledge demand."

> "the self-aware uncertainty of LLMs is extracted from the internal states in the feed-forward network (FFN) of each layer corresponding to the last generated token … The consistency measure across multiple generations to the same prompt is computed as the self-aware uncertainty score of LLMs."

> "SeaKR is the first to leverage self-awareness from the internal states of LLMs to dynamically determine when to retrieve and effectively integrate retrieved knowledge."

## 2. What it teaches

- **Trigger source matters:** the *same* "when to retrieve" question has output-based answers (FLARE/DRAGIN) and internal-state-based answers (SeaKR); the literature explicitly argues internal states beat outputs because models can confidently generate wrong text ("self-bias").
- **A trigger can also drive integration:** SeaKR re-ranks retrieved snippets by which one reduces the model's uncertainty most (self-aware re-ranking) and picks reasoning strategies by uncertainty (self-aware reasoning) — one signal serving decide-retrieve, choose-evidence, and choose-strategy.
- **Multiple generations → consistency as the measure:** uncertainty here = agreement across sampled generations to the same prompt, measured on hidden states — a concrete, reproducible statistic.
- For the framework: if we want a *deterministic* gate usable in logs, internal-state extraction is heavyweight; SeaKR is the evidence that more robust signals exist, and the critique it levels at output-confidence motivates leaning on external evidence (event-gate philosophy, Gap 28) rather than model self-reports.

## 3. Facts

- Three components: self-aware retrieval (when to retrieve), self-aware re-ranking (which snippet), self-aware reasoning (how to integrate, incl. iterative retrieval for complex tasks).
- Uncertainty extracted from FFN internal states of each layer at the last generated token; multi-generation consistency as score.
- Outperforms existing adaptive RAG methods on complex and simple QA datasets (per abstract).
- Explicitly contrasts with FLARE (M-256) and DRAGIN (M-257) as output-based, self-bias-prone approaches.

**Cross-check:** internal-state critique of M-256/M-257; "self-bias" warning corroborates the Gap 27 caveat materials (M-273 uncertainty-zoo, M-274 llms-do-not-know); adaptive routing baseline in MBA-RAG M-272.

**M-258** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: internal-state uncertainty as a more robust trigger, and the self-bias critique of output triggers.