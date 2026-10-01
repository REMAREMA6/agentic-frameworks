# Fresh Eyes pattern — a separate agent in its own context reviews the work (Claude Code Handbook)

- **Title:** Fresh Eyes Pattern (Claude Code Handbook — Tips & Tricks)
- **Author/Site:** nikiforovall.blog — community handbook for Claude Code
- **Source URLs:** https://nikiforovall.blog/claude-code-rules/tips-and-tricks/fresh-eyes-pattern
- **Date accessed:** 2026-09-10

**Capture note:** captured via method-4 CDP attach (same session as the Medium capture — ran automatically right after it); full page saved to `/tmp/opencode/gap28-fresh-eyes.html` (31,792 bytes; 118 text lines). Excerpts below are verbatim. Legitimacy flag: **personal blog / community handbook — practitioner pattern, not peer-reviewed.** Reliability: a real, named 2025-era pattern with concrete mechanics (separate context window + dedicated system prompt), but no long track record or published validation; the underlying idea (independent review catches what the author missed) is ancient and proven, the named packaging is new.

---

## 1. What it says (verbatim excerpts — "Fresh Eyes Pattern")

The pattern:

> "After AI-assisted development, use a separate agent with its own context window and system prompt to review your work. This 'fresh eyes' approach helps catch hallucinations, improves quality, and provides focused analysis from an unbiased perspective."

The two-stage shape:

> "**Creation Stage**: Primary agent focuses on implementation. **Review Stage**: Separate agent with fresh context reviews the output."

> "This separation creates a **double-check mechanism** where a new perspective can identify issues that might be missed during creation."

Why it works:

> "**Separate Context Window**: The review agent starts with a clean slate, without the assumptions and decisions from the creation phase."

> "**Dedicated System Prompt**: A specialized prompt focuses the agent on specific quality dimensions (security, standards, architecture) rather than building solutions."

> "**Reduces Hallucinations**: A fresh agent with separate context is less likely to inherit or reinforce errors from the creation phase."

> "**Unbiased Analysis**: The review agent isn't anchored by implementation decisions made during creation."

Examples (review prompts): Security Review, Architecture Review, Breaking Change Detection, Code Quality Review, Standards Compliance.

Reference implementation: `@code-reviewer` — an agent that reviews code changes in a separate context.

## 2. Facts

- Two stages: creation (build) and review (separate agent, fresh context, focused prompt). The review is a *mandatory separate step*, not the same agent re-reading its own output.
- Four stated mechanisms: separate context window (clean slate), dedicated system prompt (focused quality dimension), reduced hallucination inheritance, unbiased analysis (not anchored by creation decisions).
- Concrete review categories: security, architecture, breaking changes, code quality, standards compliance.
- Reference implementation exists in Claude Code (`@code-reviewer`) — pattern is actually built-in, not hypothetical.

## 3. What it teaches

- The minimal operational form of "judge vs jury" (M-116): even without a full role architecture, you get most of the benefit from the *context separation* alone — a reviewer that starts from the artifact rather than the conversation that produced it cannot inherit the creator's blind spots and rationalizations.
- For Gap 28 enforcement design: the reviewer must not share the creator's context — the human "fresh eyes" tester (testing.md handed to a separate session, per the Architect workflow) and the deterministic validator *are* the Fresh Eyes mechanism.
- The "reviewer isn't anchored by implementation decisions" property is exactly why validation must be an external, deterministic comparator (conformance check, M-113) rather than "the same agent double-checking itself" — self-check is anchored by construction.

**Cross-check note:** operational sibling of the separation-of-judge-and-jury principle (M-116); its anti-anchoring rationale matches "LLMs cannot self-correct" (M-104) and the unfaithful-explanation results (M-105–M-108); reference implementations verify conformance checking is cheap to build (M-113). Enforcement-tier reference for Gap 28 — not methodology.

---

**M-117** — Gap 28, enforcement prior-art — Fresh Eyes pattern (separate context + dedicated prompt reviewer).