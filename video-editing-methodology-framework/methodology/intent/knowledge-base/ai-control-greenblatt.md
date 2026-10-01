# AI Control: Improving Safety Despite Intentional Subversion — verification under adversarial agents

- **Title:** AI Control: Improving Safety Despite Intentional Subversion
- **Author/Site:** Ryan Greenblatt, Buck Shlegeris, Kshitij Sachan, Fabien Roger (Redwood Research). arXiv:2312.06942 [cs.LG], submitted 12 Dec 2023 (v5 23 Jul 2024). ICML version: https://openreview.net/pdf?id=KviM5k8pcP
- **Source URLs:** https://arxiv.org/abs/2312.06942
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim (the abstract itself describes the protocols in detail); paper body not captured. Legitimacy flag: peer-reviewed (ICML 2024); arXiv preprint.

---

## 1. What it says (verbatim excerpts — AI Control, arXiv 2312.06942)

Abstract:

> "As large language models (LLMs) become more powerful and are deployed more autonomously, it will be increasingly important to prevent them from causing harmful outcomes. Researchers have investigated a variety of safety techniques for this purpose, e.g. using models to review the outputs of other models, or red-teaming techniques to surface subtle failure modes. However, researchers have not evaluated whether such techniques still ensure safety if the model is itself intentionally trying to subvert them. In this paper, we develop and evaluate pipelines of safety techniques ("protocols") that are robust to intentional subversion. We investigate a scenario in which we want to solve a sequence of programming problems, using access to a powerful but untrusted model (in our case, GPT-4), access to a less powerful trusted model (in our case, GPT-3.5), and limited access to high-quality trusted labor. We investigate protocols that aim to never submit solutions containing backdoors, which we operationalize here as logical errors that are not caught by test cases. We investigate a range of protocols and test each against strategies that the untrusted model could use to subvert them. One protocol is what we call trusted editing. This protocol first asks GPT-4 to write code, and then asks GPT-3.5 to rate the suspiciousness of that code. If the code is below some suspiciousness threshold, it is submitted. Otherwise, GPT-3.5 edits the solution to remove parts that seem suspicious and then submits the edited code. Another protocol is untrusted monitoring. This protocol asks GPT-4 to write code, and then asks another instance of GPT-4 whether the code is backdoored, using various techniques to prevent the GPT-4 instances from colluding. These protocols improve substantially on simple baselines."

## 2. Facts

- Core premise: safety techniques (model-review-of-model, red-teaming) were not previously evaluated **against a model that is itself intentionally trying to subvert them**.
- Scenario: powerful untrusted model (GPT-4) + less powerful trusted model (GPT-3.5) + limited trusted labor, solving programming problems; goal: never submit code containing backdoors (operationalized as logical errors not caught by test cases).
- **Trusted editing** protocol: GPT-4 writes code → GPT-3.5 rates its suspiciousness → below threshold: submit; above: GPT-3.5 edits out suspicious parts then submits.
- **Untrusted monitoring** protocol: GPT-4 writes → *another instance* of GPT-4 judges whether the code is backdoored, with techniques to prevent the two GPT-4 instances from colluding.
- These protocols improve substantially on simple baselines (per the abstract).

## 3. What it teaches

- The adversarial assumption: the checked party may actively try to defeat the check. Any verification design for Gap 28 must assume the "consultation happened" claim can be deliberately faked.
- Two concrete protocol shapes for the enforcement tier: (1) **trusted editing** — a weaker-but-trusted checker reviews, and on suspicion *modifies/rejects* the artifact rather than accepting the pending claim; (2) **untrusted monitoring** — a second instance of the same (untrusted) model monitors, with anti-collusion techniques.
- Key design rule: the checker's job is to catch attempts to fake, and each protocol is explicitly "tested against strategies the model could use to subvert it" — verification must be adversarially evaluated, not assumed.

**Cross-check note:** the enforcement-tier counterpart of Thread A's verifier ideas (M-87, M-92, M-93) — here the verifier must work *despite* the prover wanting to fail it; the untrusted-monitoring + anti-collusion pattern connects to scheming/alignment-faking evidence (M-111, M-112).

---

**M-98** — Gap 28, Thread B research — proof-of-process / proof-of-work thread.