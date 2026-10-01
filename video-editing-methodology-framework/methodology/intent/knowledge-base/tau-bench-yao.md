# τ-bench — evaluating agents by the final database state, not by their claims

- **Title:** τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains
- **Author/Site:** Shunyu Yao, Noah Shinn, Pedram Razavi, Karthik Narasimhan (Princeton). arXiv:2406.12045 [cs.AI], submitted 17 Jun 2024.
- **Source URLs:** https://arxiv.org/abs/2406.12045
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: arXiv preprint (widely cited agent benchmark).

---

## 1. What it says (verbatim excerpts — τ-bench, arXiv 2406.12045)

Abstract:

> "Existing benchmarks do not test language agents on their interaction with human users or ability to follow domain-specific rules, both of which are vital for deploying them in real world applications. We propose τ-bench, a benchmark emulating dynamic conversations between a user (simulated by language models) and a language agent provided with domain-specific API tools and policy guidelines. We employ an efficient and faithful evaluation process that compares the database state at the end of a conversation with the annotated goal state. We also propose a new metric (pass^k) to evaluate the reliability of agent behavior over multiple trials. Our experiments show that even state-of-the-art function calling agents (like gpt-4o) succeed on <50% of the tasks, and are quite inconsistent (pass^8 <25% in retail). Our findings point to the need for methods that can improve the ability of agents to act consistently and follow rules reliably."

## 2. Facts

- τ-bench: benchmark of dynamic conversations between a user (simulated by LMs) and a language agent with domain-specific API tools and policy guidelines (retail, airline domains).
- Evaluation: **compare the database state at the end of the conversation with the annotated goal state** — faithful to what actually happened, not to what the agent claims.
- New metric **pass^k**: reliability of agent behavior over k trials.
- State-of-the-art function-calling agents succeed on <50% of tasks; quite inconsistent (pass^8 <25% in retail).

## 3. What it teaches

- **"State as the proof"**: the ground truth of whether an agent did the job is the resulting system/database state compared against the annotated goal state — the agent's narrative of what it did is not the evidence.
- For Gap 28: a "consultation happened" record is weak evidence compared to *state* evidence — e.g., the event-gate state (what was recorded, when, by which step) checked against the required state, exactly the τ-bench comparison pattern.
- Reliability requires multiple trials: pass^k shows single-run success hides inconsistency — a consultation gate should hold across runs, not once.

**Cross-check note:** the state-comparison evaluation is the sibling of behavior-based checking in SWE-bench (M-100) and MLE-bench (M-101); the "follow domain-specific rules" failure mode connects to the enforcement-tier gaps of the framework (Gaps 24-28).

---

**M-99** — Gap 28, Thread B research — proof-of-process / proof-of-work thread.