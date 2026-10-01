# Separation of judge and jury — the producer must never be the sole evaluator (Medium essay)

- **Title:** AI Agent Workflow Orchestration: A Complete Production Implementation Guide
- **Author/Site:** Douglas Liles — Medium (personal essay / practitioner guide)
- **Source URLs:** https://medium.com/@dougliles/ai-agent-workflow-orchestration-d49715b8b5e3
- **Date accessed:** 2026-09-10

**Capture note:** captured via method-4 CDP attach after a Google reCAPTCHA Enterprise wall was cleared by the user in the shared Chrome window; full page saved to `/tmp/opencode/gap28-medium.html` (227,649 bytes, 94 `.pw-post-body-paragraph` blocks, article text ≈23.6k chars). Excerpts below are verbatim. Legitimacy flag: **personal Medium essay / practitioner guide — not peer-reviewed.** Reliability: the *principle* (separation of judge and jury) is ancient and industry-established; the *article's numbers* are self-cited survey/benchmark claims (e.g., "60–80% reduction", "15–30% incorrect") with no verifiable citations — treat figures as illustrative, the principle as sound.

---

## 1. What it says (verbatim excerpts — Douglas Liles, Medium)

The core principle (asked for by the user):

> "The critical principle is separation of judge and jury: the agent that produces output should never be the sole evaluator of that output. A Coder agent writes code; a separate Reviewer agent evaluates it. A Planner agent designs approaches; a separate Executor agent implements them. This separation catches errors that self-review misses."

Why single-shot prompting fails:

> "Single-shot prompting — sending one request and hoping for correct output — fails at scale because it provides no verification, no decomposition, and no recovery from errors."

> "The failure modes compound: without clarification steps, agents misunderstand requirements but proceed confidently. Without planning phases, agents make architectural decisions implicitly rather than explicitly. Without testing gates, errors propagate through subsequent steps."

The plan-execute-test-fix structure:

> "The plan-execute-test-fix pattern structures AI tasks into six sequential phases: clarify (agent restates goal and surfaces assumptions), plan (agent outlines steps and identifies risks for review), execute (implement small, isolated changes), test (run automated tests after each change), fix (iterate with explicit reasoning about failures), and summarize (document what changed and why)."

> "Testing gates prevent error propagation: no subsequent step executes until current tests pass."

Evaluation harnesses:

> "Evaluation harnesses transform subjective quality assessment into measurable, reproducible metrics — without them, teams operate on intuition, believing outputs 'feel better' after prompt changes rather than knowing performance improved. Systematic evaluation is the difference between engineering and hoping."

Permissions enforced at the tool level:

> "Implement permission enforcement at the tool level, not the prompt level. Agents will sometimes attempt unauthorized operations — your tooling must reject these attempts regardless of how the agent justifies them."

Instrumentation:

> "Each agent run should produce a trace log enabling post-hoc debugging. When systems fail — and they will — you need to identify whether failure occurred in the prompt (ambiguous instructions), the model (hallucination, reasoning error), the tools (API failure, permission denied), or the workflow (wrong sequencing, missing validation)."

## 2. Facts

- Six-component framework: structured workflow patterns, subagent delegation, evaluation harnesses, tool permission models, IDE integration, operational instrumentation.
- The "separation of judge and jury" is stated as *the critical principle* of subagent delegation: producer ≠ sole evaluator; Reviewer evaluates Coder; Executor evaluates Planner's design.
- plan-execute-test-fix = clarify → plan → execute → test → fix → summarize; testing gates block the next step until current tests pass.
- Evaluation = golden tasks (20–200 real tasks), acceptance criteria, scoring (pass/fail → rubrics); run on every change to prompts/tools/workflow.
- Permissions: least privilege, tiered (Tier 1 unrestricted read / Tier 2 supervised write / Tier 3 prohibited), enforced at tool level not prompt level.
- Instrumentation: seven logging categories (prompt versions, tool calls, intermediate plans, outputs, validation results, latency, cost); trace log per run; failure taxonomy.

## 3. What it teaches

- The framework's three-agent design (Architect decides, Orchestrator converts/validates, Builder builds, deterministic Validator judges) is the *separation of judge and jury* made structural — the creator is never the sole judge of its own work. This paper says it explicitly as the critical principle.
- It lands the same conclusions as the Gap 28 research: self-review misses errors (matches LLMs-can't-self-correct, M-104; unfaithful explanations, M-106/M-107); evaluation must be measurable and external (matches τ-bench, M-99); enforcement belongs at the tool/machinery level, not in the prompt/craft (matches the user's framework design).
- Numbers are illustrative, not authoritative — a second-order lesson: treat self-cited vendor/practitioner statistics as claims to verify, not facts (aligns with the KB's reliability-flag policy).

**Cross-check note:** the "never the sole evaluator" principle generalizes the Fresh Eyes pattern (M-117) and the deterministic-validator stance of the framework; the external-check stance matches τ-bench (M-99), conformance checking (M-113), and verifier-based checking (M-01/M-02 series). Enforcement-tier reference for Gap 28 — not methodology.

---

**M-116** — Gap 28, enforcement prior-art — separation of judge and jury (producer never sole evaluator).