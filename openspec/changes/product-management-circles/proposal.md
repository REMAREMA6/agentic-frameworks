## Why

Product management is **real agent #6** in the plan and nothing exists for it — no workspace, no knowledge base, no mental model, no agent file. It is the only real agent with no presence on disk at all. Every agent has its own workspace holding everything about it, and a real agent's workspace carries the mental model that guides its decisions — so the sequence is fixed: workspace and knowledge base first, mental model second, agent last, and no product decisions until then.

## What Changes

- Build the **`product-management/` workspace** alongside `documentation/`, with its own openspec register, the same shape as the documentation workspace: CIRCLES as the method, and the layers (skeleton, intent, tools).
- Build the **CIRCLES knowledge base first** (iron rule): real product-management papers and code, fetched as source material, before any mental model is attempted.
- Run the **Mental Model Agent** over that knowledge base to build the product-management mental model, gated by the three hidden judges, disagreements flagged to the user.
- Write the **global Product Management Agent** at `~/.config/opencode/agent/product-management-agent.md` — one engine, `mode: all` (sub-agent and primary), per-workspace product data, consulting its mental model through the Decision sub-agent, with a permission block and a byte-identical mirror in `agentic-frameworks/.opencode/agent/`.
- Operational check: the agent loads and reports its scope.
- **No product decisions get made.** The framework and the agent are the deliverable; the real product work comes later.

## Capabilities

### New Capabilities

- `product-management-framework`: the product-management framework itself — CIRCLES as the method (Comprehend, Identify, Report, Cut, List, Evaluate, Summarize), the knowledge base that must exist before the mental model, and the rules (procedural only, human sign-off, standalone wording, one small index).
- `product-management-agent`: the standalone Product Management Agent — one global engine file, per-workspace product data, mode: all, consults its mental model through the Decision sub-agent, and makes no product decision on its own authority.

### Modified Capabilities

- (none at the overseer level — product management has no existing capability; this change introduces both of its own)

## Impact

- **New folders**: `agentic-frameworks/product-management/` with its own openspec register, knowledge base and mental model.
- **New agent files**: the global Product Management Agent and its byte-identical mirror.
- **No product decisions, no product data, no roadmap** are created by this change.
- **Planning**: `openspec/tasks-registry.md` TASK-012 moves from planned to in-progress.
- **Not touched**: the Architect's mental model (its own change), ontology and software assurance mental models, and the existing documentation/CBR models.
