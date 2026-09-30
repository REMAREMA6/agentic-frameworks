## Why

The Mental Model Agent already behaves like a standalone engine (global definition, per-workspace `mental-models/` outputs) but its one-engine pattern is not formalized: it is not yet declared reusable in any workspace with mode: all, and its standing as "the builder that never gets a mental model" is not captured as a capability. The plan formalizes it as agent #1 of the 6-agent one-engine family.

## What Changes

- **Formalizes the Mental Model Agent as one engine + reusable everywhere**: global definition, per-workspace `mental-models/<subject>/` data, mode: all — usable as a primary agent in any workspace and spawnable as a sub-agent mid-session.
- **Codifies the iron rules as capabilities**: the Mental Model Agent is the only builder of mental models; **it itself cannot have a mental model**; and a **knowledge base must exist before any mental model is built**.
- No change to the CTA framework itself — this change records its engine status and rules, it does not redesign the method.

## Capabilities

### New Capabilities
- `mental-model-agent-one-engine`: the Mental Model Agent as a formalized one-engine reusable agent — global definition, per-workspace data, mode: all (primary + spawnable sub-agent), the only builder, never has a mental model itself, KB-first iron rule.

### Modified Capabilities
- (none — the mental-model-agent spec governs the CTA framework; this change adds the engine-status capability)

## Impact

- Global definition `~/.config/opencode/agent/mental-model-agent.md` gets the one-engine/roles wording formalized (mirror discipline already exists).
- The iron rules (builder-only, no mental model for itself, KB-first) become explicit spec-level capabilities.
- No change to the CTA phases, the judge gates, or the model kinds.