## Context

See proposal.md — Why. The ontology already exists as a framework (Uschold & King, `ontology/` folder, MOBMAS ontology model). The overseer has an ontology spec. This change adds the standalone agent (one engine) and its mental model — the same two additions every agent in the 6-agent plan gets. The mental-model agent is the builder of all mental models and never gets one itself.

## Goals / Non-Goals

**Goals:**
- Ontology = one global engine + per-workspace data + mode: all (sub-agent + primary).
- Ontology's own mental model, built by the Mental Model Agent, KB first.
- Agent operational only after the mental model exists.

**Non-Goals:**
- Changing the ontology methodology or the ontology data.
- Rewriting `ontology/ontology.yaml` or `permanent-rules.md`.

## Decisions

1. **The mental-model agent builds the ontology mental model.** The ontology agent must not build its own mental model — the Mental Model Agent is the only builder (and never has one itself). Input: an ontology knowledge base of **expert ontology-engineering literature** (Uschold & King method material, MOBMAS material). Per ruling 15 the knowledge base does **not** take this repository's own `ontology.yaml`, `permanent-rules.md`, or ontology spec as source material — those describe our own system, and a model built from them would only restate what the Ontology Manager already enforces deterministically.
2. **KB before mental model.** Gather the ontology knowledge base first; only then run the Mental Model Agent's CTA framework (Understand → Extract → Analyze → Represent, judge gates between phases).
3. **Global agent file with mirror discipline.** Same pattern as every other one-engine agent: global definition + byte-identical project copy.
4. **Mental model is decision support only.** The methodology stays authority for the steps; the mental model informs decisions (is this concept in scope? does this relation hold? does this constraint apply?).

## Risks / Trade-offs

- **Ontology mental model may drift into re-defining the ontology** → the spec and the gate discipline (traceability to the knowledge base, human sign-off on judge disagreements) keep it decision-support only.
- **The mental model could be redundant with the existing ontology spec** → the spec is the framework's record; the mental model is the agent's reasoning — different purposes, kept separate.

## Migration Plan

1. Build the ontology knowledge base.
2. Run the Mental Model Agent → ontology mental model (model kinds under `mental-models/<subject>/`).
3. Write the global ontology agent definition (one engine) + mirror copy.
4. Mark the agent operational; no changes to existing ontology data.

## Open Questions

- None.