# semantic-entropy-uncertainty — Semantic Uncertainty: semantic entropy over meaning-equivalent answers as the signal for "can we trust this answer" (retrieval-trigger decisions — Gap 27)

- **Source:** Kuhn, Gal, Farquhar — "Semantic Uncertainty: Linguistic Invariances for Uncertainty Estimation in Natural Language Generation", arXiv:2302.09664 (ICLR 2023, Spotlight). https://arxiv.org/abs/2302.09664
- **Captured from:** Direct fetch of the arXiv abs/HTML and the ICLR poster page (verbatim abstract) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — peer-reviewed (ICLR 2023 Spotlight); verbatim abstract and mechanism verified from primary sources.

**Capture note:** The most-cited measurable "should I trust my own answer?" signal — the threshold signal family's strongest candidate for the framework.

---

## 1. What it says (verbatim excerpts)

> "We introduce a method to measure uncertainty in large language models. For tasks like question answering, it is essential to know when we can trust the natural language outputs of foundation models."

> "We show that measuring uncertainty in natural language is challenging because of 'semantic equivalence' – different sentences can mean the same thing. To overcome these challenges we introduce semantic entropy – an entropy which incorporates linguistic invariances created by shared meanings."

> "Our method is unsupervised, uses only a single model, and requires no modifications to off-the-shelf language models."

> "we evaluate uncertainty by treating uncertainty estimation as the problem of predicting whether to rely on a model generation for a given context—whether to trust an answer to a question."

> "For semantic entropy, we introduce a novel bidirectional entailment clustering algorithm which uses a smaller natural language inference model."

## 2. What it teaches

- **"Trust the answer" is measurable per question:** sample several answers, cluster by meaning (bidirectional entailment via an NLI model), and compute the entropy of the distribution over *meanings*. High semantic entropy = don't trust the answer = the moment a KB lookup becomes necessary.
- **Token-level or sequence-level confidence fails on NLG** because distinct sentences share meaning — the framework's trigger should compare on meaning, not string, or it will over-trigger on paraphrases.
- **Unsupervised and model-agnostic:** no retraining, no extra models (only a small NLI helper) — a practical, adoptable signal for the framework's validator ("do we trust this claim?").
- **Directly framed as a reliance decision:** the paper defines the task as *predicting whether to rely on a generation* — which is precisely Gap 27's "necessary vs skippable" decision at the answer level.

## 3. Facts

- Semantic entropy: entropy of the probability distribution over meaning-equivalence classes of sampled answers; constructed via semantic likelihoods over cluster probabilities (Eq. 2 in the paper).
- Clustering: bidirectional entailment using a smaller NLI model.
- More predictive of model accuracy on QA datasets than comparable baselines (per abstract and ablations).
- Evaluation framing: uncertainty estimation as "should we rely on this answer?" (trust-prediction).
- Related: graph semantic parsing downstream use mentioned in the paper.

**Cross-check:** the trust-the-answer signal that can gate a KB lookup (ask 1); threshold family alongside FLARE M-256; its calibration limits are exactly what Kalai & Vempala M-278 address theoretically; semantic-equivalence caution applies to any string-matching trigger.

**M-261** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: a measurable, meaning-aware "can we trust this answer" signal to gate lookups.