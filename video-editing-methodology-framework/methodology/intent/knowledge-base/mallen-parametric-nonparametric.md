# mallen-parametric-nonparametric — "When Not to Trust Language Models": PopQA and the entity-popularity threshold — retrieve non-parametric memories only when necessary (adaptive/selective retrieval — Gap 27)

- **Source:** Mallen, Asai, Zhong, Das, Khashabi, Hajishirzi — "When Not to Trust Language Models: Investigating Effectiveness of Parametric and Non-Parametric Memories", arXiv:2212.10511 (Findings of ACL 2023). https://aclanthology.org/2023.findings-acl.527/
- **Captured from:** ACL Anthology author page + official citation record (verbatim abstract) and the Adaptive-RAG full-text description (M-269) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — peer-reviewed (Findings of ACL 2023); very influential (PopQA dataset); abstract verified from the ACL Anthology.

**Capture note:** The paper whose *whole point* is "only retrieve when necessary" — with a concrete, checkable trigger: entity popularity below a threshold.

---

## 1. What it says (verbatim excerpts)

> "Despite their impressive performance on diverse tasks, large language models (LMs) still struggle with tasks requiring rich world knowledge, implying the difficulty of encoding a wealth of world knowledge in their parameters."

> "This paper aims to understand LMs' strengths and limitations in memorizing factual knowledge, by conducting large-scale knowledge probing experiments on two open-domain entity-centric QA datasets: PopQA, our new dataset with 14k questions about long-tail entities, and EntityQuestions, a widely used open-domain QA dataset."

> "We find that LMs struggle with less popular factual knowledge, and that retrieval augmentation helps significantly in these cases. Scaling, on the other hand, mainly improves memorization of popular knowledge, and fails to appreciably improve memorization of factual knowledge in the tail."

> "Based on those findings, we devise a new method for retrieval-augmentation that improves performance and reduces inference costs by only retrieving non-parametric memories when necessary."

> (as described in Adaptive-RAG, M-269) "Mallen et al. (2023) proposed to decide the query's complexity level based on the frequency of its entities and suggested using the retrieval modules only when the frequency falls below a certain threshold."

## 2. What it teaches

- **The first explicit "when necessary = when popularity < threshold" rule:** entity frequency in the pretraining corpus (estimated via entity-linking, e.g., BLINK) is a deterministic, checkable trigger for "this is a long-tail fact → retrieve."
- **The empirical basis is stratified knowledge:** parametric memory is good at popular facts and bad at long-tail facts; scaling helps popularity, not the tail; retrieval helps exactly the tail. This is the *evidence-based justification* for a selective KB-lookup policy.
- **Lookups are a cost to minimize:** retrieval is invoked only when needed — inference-cost reduction is an explicit design goal, matching the framework's desire not to open KB materials gratuitously.
- **Trigger implementation is concrete:** entity-linking → frequency estimate → threshold comparison. Any of the framework's trigger families can be swapped in, but this one is fully implementable today.

## 3. Facts

- PopQA: new dataset, ~14K questions about long-tail entities (per the abstract line); EntityQuestions: existing ODQA dataset.
- Finding: LM factual accuracy correlates with entity popularity; retrieval augmentation helps most for unpopular (tail) entities; scaling mostly helps popular ones.
- Method: adaptive retrieval that decides by entity frequency, retrieving only when frequency is below a threshold; reduces inference cost while improving accuracy.
- Authors + venue: Mallen et al., Findings of ACL 2023 (aclanthology 2023.findings-acl.527). Also known in its ICLR 2024 form as "When Should You Use a Large Language Model? A Hardness-Based Approach."
- Reused as the standard "Adaptive Retrieval" baseline in Adaptive-RAG (M-269) and MBA-RAG (M-272).

**Cross-check:** the population/threshold trigger family (with FLARE M-256 thresholds and semantic entropy M-261); "adaptive retrieval" baseline for M-269/M-272; the long-tail evidence motivates KB lookups for low-frequency, high-specificity knowledge.

**M-270** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: entity-popularity threshold as the concrete "retrieve only when necessary" rule.