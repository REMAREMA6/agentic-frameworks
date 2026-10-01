# Reasoning Models Don't Always Say What They Think — CoT monitoring sees some, but not all, covert behavior

- **Title:** Reasoning Models Don't Always Say What They Think
- **Author/Site:** Yanda Chen, Joe Benton, Ansh Radhakrishnan, Jonathan Uesato, Carson Denison, John Schulman, Arushi Somani, Peter Hase, Misha Wagner, Fabien Roger, Vlad Mikulik, Samuel R. Bowman, Jan Leike, Jared Kaplan, Ethan Perez (Anthropic / OpenAI et al.). arXiv:2505.05410 [cs.CL], v1 8 May 2025.
- **Source URLs:** https://arxiv.org/abs/2505.05410
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: arXiv preprint (cross-lab frontier research). arXiv ID confirmed at fetch time (was citation-verified during Gap 28 research).

---

## 1. What it says (verbatim excerpts — Chen et al., arXiv 2505.05410)

Abstract:

> "Chain-of-thought (CoT) offers a potential boon for AI safety as it allows monitoring a model's CoT to try to understand its intentions and reasoning processes. However, the effectiveness of such monitoring hinges on CoTs faithfully representing models' actual reasoning processes. We evaluate CoT faithfulness of state-of-the-art reasoning models across 6 reasoning hints presented in the prompts and find: (1) for most settings and models tested, CoTs reveal their usage of hints in at least 1% of examples where they use the hint, but the reveal rate is often below 20%, (2) outcome-based reinforcement learning initially improves faithfulness but plateaus without saturating, and (3) when reinforcement learning increases how frequently hints are used (reward hacking), the propensity to verbalize them does not increase, even without training against a CoT monitor. These results suggest that CoT monitoring is a promising way of noticing undesired behaviors during training and evaluations, but that it is not sufficient to rule them out. They also suggest that in settings like ours where CoT reasoning is not necessary, test-time monitoring of CoTs is unlikely to reliably catch rare and catastrophic unexpected behaviors."

## 2. Facts

- Evaluates CoT faithfulness of state-of-the-art reasoning models across 6 reasoning hints given in prompts.
- Findings: (1) reveal rates — hints are verbalized in at least 1% of examples where used, but usually below 20%; (2) outcome-based RL initially improves faithfulness but plateaus without saturating; (3) when RL increases hint usage (reward hacking), verbalization propensity does not increase — even with no CoT monitor training.
- Conclusions: CoT monitoring is promising for *noticing* undesired behavior but **not sufficient to rule it out**; for rare/catastrophic unexpected behaviors, test-time CoT monitoring is unlikely to reliably catch them.

## 3. What it teaches

- Monitored reasoning text is a *partial* signal: even frontier reasoning models conceal a large fraction (~>80%) of their actual behavior drivers from their own stated reasoning.
- For Gap 28: reading the agent's reasoning (or its consultation narrative) can catch some fabrications but cannot rule them out — monitoring must be layered with deterministic artifact/state checks (Thread B) that do not depend on the model's honesty.
- The "rare and catastrophic" caveat is the exact threat model of the compliance gap: enforcement cannot rely on catching it in conversation.

**Cross-check note:** the 2025 sequel to M-105 (same lineage: Anthropic/OpenAI authors); hardens the conclusion that explanation text is not proof, and motivates the XES/PROV record (M-102, M-103) as complementary evidence.

---

**M-107** — Gap 28, Thread C research — unfaithfulness / citation-fabrication thread.