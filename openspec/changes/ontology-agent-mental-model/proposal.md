## Why

The ontology framework exists (Uschold & King methodology, `ontology/` folder with ontology.yaml and permanent-rules) but it has no standalone agent and no mental model. Per the plan, the ontology framework becomes a one-engine reusable agent (global engine, per-workspace data, mode: all — sub-agent + primary) and gets its own mental model — built by the Mental Model Agent from a knowledge base, following the iron rules (KB first, mental model second).

## What Changes

- The **ontology framework becomes a standalone one-engine agent**: a global ontology agent definition, per-workspace ontology data, mode: all — usable as a sub-agent and as a primary agent in any workspace.
- The **ontology framework gets its own mental model** — built by the Mental Model Agent from an ontology knowledge base, so the ontology agent knows how to make decisions (concept/relation decisions, constraint judgments) instead of guessing.
- The mental model is built **after** the knowledge base exists (iron rule), and **before** the ontology agent is operational.

## Capabilities

### New Capabilities
- `ontology-agent-one-engine`: the ontology framework as a standalone reusable agent — global engine file, per-workspace ontology data, mode: all (sub-agent + primary), own mental model built from its knowledge base.

### Modified Capabilities
- (none at the overseer level — the existing ontology spec stays whole; this change adds the agent-and-mental-model capability)

## Impact

- New global agent file `~/.config/opencode/agent/ontology-agent.md` (or equivalent), with mirror discipline.
- New ontology knowledge base (source material for the ontology method) then a new mental model under `mental-models/<subject>/`.
- Existing `ontology/` data (ontology.yaml, permanent-rules.md) is not rewritten by this change.
- The ontology agent gains decision support (its mental model) without replacing the ontology framework's methodology.