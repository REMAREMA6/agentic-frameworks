## Context

See proposal.md — Why. The Mental Model Agent already runs CTA as a framework (global definition, `mental-models/` outputs, three-judge gates, material-traceability iron rule). This change formalizes its one-engine status and the family iron rules — it does not redesign CTA. It is the first of the 6 agents in the plan.

## Goals / Non-Goals

**Goals:**
- One global definition + per-workspace `mental-models/<subject>/` data, formalized.
- Explicit capabilities: only builder, never has one, KB-first.
- Mode: all (primary + spawnable sub-agent) for the build function.

**Non-Goals:**
- Changing the CTA phases, judge gates, model kinds, or traceability rule.
- Building a mental model of the agent itself.

## Decisions

1. **Status quo, formalized.** The agent already behaves this way; the change records it as spec so the family rules are enforceable and other agent changes can reference them.
2. **No design change to the framework.** CTA stays exactly as specified; the change is about the engine's place in the family and its iron rules.
3. **KB-first is enforced by the existing material-traceability rule.** The rule already stops and asks when material runs out; extending "no material → no build start" is the same discipline applied earlier.

## Risks / Trade-offs

- **Formalization could be seen as scope creep** → it is one spec capability; the CTA spec is untouched.
- **"No mental model of itself" could be challenged later** → it is now a spec requirement with a refusal scenario; the agent's definition will carry it.

## Migration Plan

1. Update the global `mental-model-agent.md` definition to state the engine status and iron rules (mirror discipline: project copy byte-identical).
2. No CTA change; no data change.
3. Verify the refusal scenario (a request to build a mental model of the agent is refused with a gap report).

## Open Questions

- None.