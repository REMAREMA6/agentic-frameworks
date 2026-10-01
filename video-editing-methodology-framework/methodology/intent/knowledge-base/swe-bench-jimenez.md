# SWE-bench — behavior-based checking: did the real artifact pass the real tests?

- **Title:** SWE-bench: Can Language Models Resolve Real-World GitHub Issues?
- **Author/Site:** Carlos E. Jimenez, John Yang, Alexander Wettig, Shunyu Yao, Kexin Pei, Ofir Press, Karthik Narasimhan (Princeton). arXiv:2310.06770 [cs.CL], submitted 10 Oct 2023 (v3 11 Nov 2024). ICLR 2024.
- **Source URLs:** https://arxiv.org/abs/2310.06770
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: peer-reviewed (ICLR 2024).

---

## 1. What it says (verbatim excerpts — SWE-bench, arXiv 2310.06770)

Abstract:

> "Language models have outpaced our ability to evaluate them effectively, but for their future development it is essential to study the frontier of their capabilities. We find real-world software engineering to be a rich, sustainable, and challenging testbed for evaluating the next generation of language models. To this end, we introduce SWE-bench, an evaluation framework consisting of 2,294 software engineering problems drawn from real GitHub issues and corresponding pull requests across 12 popular Python repositories. Given a codebase along with a description of an issue to be resolved, a language model is tasked with editing the codebase to address the issue. Resolving issues in SWE-bench frequently requires understanding and coordinating changes across multiple functions, classes, and even files simultaneously, calling for models to interact with execution environments, process extremely long contexts and perform complex reasoning that goes far beyond traditional code generation tasks. Our evaluations show that both state-of-the-art proprietary models and our fine-tuned model SWE-Llama can resolve only the simplest issues. The best-performing model, Claude 2, is able to solve a mere 1.96% of the issues. Advances on SWE-bench represent steps towards LMs that are more practical, intelligent, and autonomous."

## 2. Facts

- SWE-bench: 2,294 software engineering problems from real GitHub issues + corresponding pull requests, across 12 popular Python repositories.
- Task: given a codebase + issue description, the model must edit the codebase to address the issue — multi-file, coordination-heavy work.
- Success is judged by whether the model's produced patch/resolution actually works on the repository (execution + tests), not by its description of what it did.
- At release: best model (Claude 2) solved 1.96% of issues. (SWE-bench Verified subset is the human-validated filter later used across the field.)
- Data/code/leaderboard: swebench.com.

## 3. What it teaches

- **Behavior-based checking**: the proof is in the artifact's behavior — the changed code run against real tests — not in the agent's written account of its work.
- A claim ("I fixed the issue" / "I consulted the mental model") is only as strong as the independently re-runnable check on the thing it changed.
- Evaluation as execution: the "validator" is a deterministic re-ran of tests against the produced artifact — the same shape as re-validating an edit decision against the KB/ontology state.

**Cross-check note:** complements state-based evaluation (M-99) and metric-based evaluation (M-101); "tests pass" is the executable version of FActScore's supported-by-a-source check (M-96).

---

**M-100** — Gap 28, Thread B research — proof-of-process / proof-of-work thread.