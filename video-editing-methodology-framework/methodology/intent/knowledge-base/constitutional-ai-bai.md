# Constitutional AI: Harmlessness from AI Feedback — the separate critique/review pass

- **Title:** Constitutional AI: Harmlessness from AI Feedback
- **Author/Site:** Yuntao Bai et al. (51 authors, Anthropic). arXiv:2212.08073 [cs.CL], submitted 15 Dec 2022. License: CC BY 4.0.
- **Source URLs:** https://arxiv.org/abs/2212.08073
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: arXiv preprint by Anthropic (widely cited).

---

## 1. What it says (verbatim excerpts — Constitutional AI, arXiv 2212.08073)

Abstract:

> "As AI systems become more capable, we would like to enlist their help to supervise other AIs. We experiment with methods for training a harmless AI assistant through self-improvement, without any human labels identifying harmful outputs. The only human oversight is provided through a list of rules or principles, and so we refer to the method as 'Constitutional AI'. The process involves both a supervised learning and a reinforcement learning phase. In the supervised phase we sample from an initial model, then generate self-critiques and revisions, and then finetune the original model on revised responses. In the RL phase, we sample from the finetuned model, use a model to evaluate which of the two samples is better, and then train a preference model from this dataset of AI preferences. We then train with RL using the preference model as the reward signal, i.e. we use 'RL from AI Feedback' (RLAIF). As a result we are able to train a harmless but non-evasive AI assistant that engages with harmful queries by explaining its objections to them. Both the SL and RL methods can leverage chain-of-thought style reasoning to improve the human-judged performance and transparency of AI decision making. These methods make it possible to control AI behavior more precisely and with far fewer human labels."

## 2. Facts

- Supervised phase: sample from an initial model → **generate self-critiques and revisions** → finetune the original model on revised responses; human oversight is only a list of rules/principles ("constitution").
- RL phase: sample from the finetuned model → a model evaluates which of two samples is better → train a preference model from AI preferences → train with RL using the preference model as reward ("RL from AI Feedback", RLAIF).
- Chain-of-thought-style reasoning improves human-judged performance and transparency of AI decision making.
- Goal: control AI behavior more precisely with far fewer human labels.

## 3. What it teaches

- The **critique-and-revise pass is itself a distinct, verifiable stage**: a model evaluates its own output against explicit criteria, and that critique is a concrete artifact (the "self-critique") that later passes/judges can be checked against.
- Independent review exists as a design element: the preference model evaluates candidates — a separate "reviewer" model, not the producing model's word alone.
- For Gap 28: an explicit-principles review of a claim ("does this edit decision conform to the mental model's rules?") produces a checkable artifact, and a separate reviewer model can be the gate.

**Cross-check note:** the separate-reviewer pattern parallels verifier training (M-87, M-92); RLAIF's model-judge connects to LLM-as-a-judge (M-94) and to the judge-model role for a consultant gate.

---

**M-91** — Gap 28, Thread A research — verification research thread.