# mba-rag-bandit — MBA-RAG: a multi-armed bandit selects the retrieval strategy per query, rewarded for accuracy minus retrieval cost (adaptive/selective retrieval — Gap 27)

- **Source:** Tang, Gao, Li, Du, Li, Xie — "MBA-RAG: a Bandit Approach for Adaptive Retrieval-Augmented Generation through Question Complexity", arXiv:2412.01572 (COLING 2025, main). https://arxiv.org/abs/2412.01572 ; https://aclanthology.org/2025.coling-main.218/
- **Captured from:** Direct fetch of the arXiv abs/HTML and the COLING anthology PDF (verbatim abstract, table, and mechanism) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — peer-reviewed (COLING 2025 main); abstract, mechanism, and headline numbers verified from primary sources.

**Capture note:** The cost-aware version of Adaptive-RAG M-269 — instead of a rigid classifier, the strategy choice is learned by exploration, and unnecessary retrieval is explicitly penalized.

---

## 1. What it says (verbatim excerpts)

> "Our approach leverages a multi-armed bandit algorithm, which treats each retrieval method as a distinct 'arm' and adapts the selection process by balancing exploration and exploitation."

> "we introduce a dynamic reward function that balances accuracy and efficiency, penalizing methods that require more retrieval steps, even if they lead to a correct result."

> "Existing RAG framework either indiscriminately perform retrieval or rely on rigid single-class classifiers to select retrieval methods, leading to inefficiencies and suboptimal performance across queries of varying complexity."

> Results table (FLAN-T5-XL, MuSiQue): "Adaptive-RAG … 37.17 | 46.94 | 42.10 | 2.17" vs "MBA-RAG (Ours) | 38.80 | 48.61 | 43.57 | 1.80" (EM | F1 | Acc | Step) — higher accuracy at *fewer* retrieval steps.

> "the model is supervised by the feedback of the chosen generation strategy, without indiscriminately penalizing the strategies that were not selected."

## 2. What it teaches

- **Lookup policy can be learned by feedback, not rules:** the bandit selects among {no-retrieval, adaptive-retrieval (Mallen), Self-RAG, DRAGIN, SeaKR, Adaptive-RAG} per query; exploration/exploitation replaces a hand-built or classifier-based rule.
- **The reward makes "necessary" measurable:** reward = accuracy − λ·cost — a lookup that adds cost without accuracy is *penalized by definition*. This is the most direct operationalization of "necessary vs skippable": necessary ⇔ the lookup's accuracy contribution outweighs its cost at the current λ.
- **Smaller router is enough:** MBA-RAG uses DistilBERT (66M) vs Adaptive-RAG's T5-large (770M) classifier — 10× smaller for the routing decision.
- **Hybrid strategy is possible:** if the bandit has access to multiple retrieval methods as arms, the framework can let the policy learn when to no-retrieve vs single vs multi-lookup.

## 3. Facts

- Framework: multi-arm bandit over retrieval methods (arms = no-retrieval, Mallen adaptive-retrieval, Self-RAG, DRAGIN, SeaKR, Adaptive-RAG in the comparison); epsilon-greedy action selection.
- Reward: r_a = A(y, ŷ_a) − λ·C(a) — accuracy minus cost-scaled retrieval steps; λ tunes the efficiency pressure.
- Router model: DistilBERT (66M), ~10× smaller than Adaptive-RAG's T5-large (770M).
- Result (MuSiQue, FLAN-T5-XL): EM 38.80 / F1 48.61 / Acc 43.57 at 1.80 average steps vs Adaptive-RAG 37.17/46.94/42.10 at 2.17 steps; reduced retrieval costs across single/multi-hop datasets.
- Venue: COLING 2025 (pages 3248-3254); code open at github.com/FUTUREEEEEE/MBA (Apache-2.0).

**Cross-check:** second-generation Adaptive-RAG M-269 (bandit over the router idea); explicit accuracy-vs-cost definition of necessity pairs with Toolformer M-260's perplexity-reduction filter and Mallen M-270's cost-minimizing rule.

**M-272** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: learned retrieval-strategy selection with an explicit accuracy-minus-cost definition of a worthwhile lookup.