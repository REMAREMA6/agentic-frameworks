# TrustGate / PolicyCheckpoint — trust-gated checkpoint nodes for LangGraph (PyPI `langgraph_agentmesh`)

- **Title:** langgraph-trust — Trust-gated checkpoint nodes for LangGraph (project on PyPI: `langgraph_agentmesh`)
- **Author/Site:** Microsoft Corporation (self-reported maintainer) — PyPI project page
- **Source URLs:** https://pypi.org/project/langgraph_agentmesh/
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the PyPI project page; excerpts verbatim below (code blocks trimmed to signatures). Legitimacy flag: **beta, unproven package — concept reference only, never a dependency.** Evidence: PyPI classifiers "Development Status :: 4 - Beta"; first release 3.2.2 on Apr 29, 2026, latest 3.6.0 on May 12, 2026 (weeks of release history); ~11 kB source/wheel; **project/classifier mismatch** — project is `langgraph_agentmesh` but the docs say `pip install langgraph-trust` and import `langgraph_trust`; files uploaded via RestSharp 106.13 (non-Python client); "microsoft" maintainer account is self-reported, not verifiable from PyPI alone. Reliability: the *pattern* (a gate node on a graph edge) is sound and common; the *package* is too young and too rough-edged to rely on.

---

## 1. What it says (verbatim excerpts — PyPI `langgraph_agentmesh` 3.6.0)

One-line description:

> "Trust-gated checkpoint nodes for LangGraph — cryptographic identity, policy enforcement, and trust-aware routing for multi-agent graphs"

Install (note the mismatch with the project name):

> "pip install langgraph-trust"

Components:

> "**TrustGate** — Conditional checkpoint node that evaluates an agent's trust score before allowing graph transitions."

> "**PolicyCheckpoint** — Governance policy enforcement at graph transitions."

> "**Trust-Aware Edges** — Simple pass/fail routing … graph.add_conditional_edges('gate', trust_edge(pass_node='execute', fail_node='quarantine', review_node='human_review'))"

How it works (the verdict is written into recorded state):

> "All components write their verdict to `state['trust_result']`: {'verdict': 'pass' | 'fail' | 'review', 'score': 0.85, 'threshold': 0.7, 'agent_did': 'did:langgraph:abc...', 'reason': 'Trust gate passed', 'capabilities_checked': [...], 'policy_violations': [], 'timestamp': '2026-02-17T...'}"

> "The `trust_edge` and `trust_router` functions read this verdict to route the graph."

Identity:

> "**Cryptographic Identity** … idm.create_identity('alice', capabilities=['summarize', 'translate']) … alice.sign(b'important data')" — Ed25519 DIDs.

## 2. Facts

- TrustGate: a **node on the graph edge** that evaluates a trust score against `min_score` (review threshold optional) before the graph may transition; low scores route to quarantine/human review.
- PolicyCheckpoint: governance policy at transitions — `max_tokens`, `max_tool_calls`, `blocked_tools`, `blocked_patterns`, `require_human_approval`.
- TrustScoreTracker: dynamic per-agent scores, `record_success` (+), `record_failure` (−), auto-block below min score.
- AgentIdentityManager: Ed25519 identity/capabilities; verdict includes agent DID + timestamps + policy violations in `state['trust_result']`.
- PyPI metadata: beta classifier; MIT; Python >=3.10; released May 12, 2026 (3.6.0), May 8 (3.5.0), May 5 (3.4.0), Apr 30 (3.3.0), Apr 29 (3.2.2); 11.4 kB sdist / 11.3 kB wheel; uploaded via RestSharp; authored by "Microsoft Corporation" (agentgovtoolkit@microsoft.com) — unverified employer association.

## 3. What it teaches

- The exact enforcement shape for Gap 28, in simplest terms: **put a gate node on the edge that must be crossed before the edit step; the gate's verdict is written into the recorded state, and the failure route is human review — not "believe the agent".**
- The gate weighs *recorded* signals (score history, violations, capabilities) and writes an auditable verdict (score, threshold, reason, DID, timestamp) into the same state that is checkpointed — the verdict is part of the record, so conformance checking (M-113) can verify later that the gate actually ran.
- The pattern is portable: a `TrustGate(min_score=…)` / `PolicyCheckpoint(policy=…)` is just a required node — the same thing as "mental-model consultation is a required step before editing" with a recorded verdict.
- Do not copy the package or its beta API — copy the *routing shape*: pass → continue, fail → quarantine, review → human.

**Cross-check note:** runs on the checkpointed-state machinery of LangGraph checkpointers (M-114) — a gate needs a checkpointed record to write its verdict into; the deviation-detection stance matches conformance checking (M-113) and τ-bench state comparison (M-99). Enforcement-tier reference for Gap 28 — not methodology.

---

**M-115** — Gap 28, enforcement prior-art — verdict-writing gate nodes on graph edges (package itself: beta/unproven).