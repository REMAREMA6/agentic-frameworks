## Context

See proposal.md — Why. Current state: the Architect decides what should exist with no mental model behind it, and it is the only real agent in that position. The house pattern for a real agent's model is already proven twice — documentation (MemP, built and tested under TASK-005) and CBR (27 patterns, moving into its own folder under TASK-006). The KB-first iron rule and the three hidden judges are established machinery. The standing rule (blueprint §4.2, restated in §9) is that no agent consults its own framework directly: the Decision sub-agent consults and hands the decision over.

## Goals / Non-Goals

**Goals:**

- The Architect has a mental model built from real material, with the judges demonstrably run
- The model lives in the Architect's own **workspace**, mirroring the documentation shape
- The real/helper classification is written into a spec where it can be checked, not only into prose

**Non-Goals:**

- No change to the Architect's agent file, permissions or tools — this change produces the model, not new behavior
- No redesign of OpenSpec, the task registry, or the three moments
- Not building the other pending mental models — ontology, software assurance and product management are separate changes
- No tools, gates or enforcement layer for the Architect
- No product or architecture decisions made while building this

## Decisions

- **The model lives at `<workspace>/mental-model/`, not in the top-level `mental-models/`.** The ruling is that every agent has its own workspace holding everything about it, so an agent's mental model belongs in that agent's workspace, and documentation already proved the shape and the confinement. The alternative — the top-level `mental-models/<subject>/` output area — is the Mental Model Agent's build output, not an owner's home, and leaving the owner without a workspace is what made this question hard in the first place.
- **The model is consulted through the Decision sub-agent, not read directly.** This follows the rule stated twice in the blueprint (§4.2 and §9 answer 5). The alternative is direct consultation, which is what the unbuilt ontology change (TASK-007) currently specifies. Two recorded decisions outweigh one draft, so this change follows the recorded rule; the conflict is recorded under Risks for the user to settle.
- **Knowledge base first, no exceptions.** A model elicited from the Architect's own head, or from the repository it already reads, would only restate what it already believes. The material has to be external to the agent.
- **The real/helper rule is asserted here rather than given its own capability.** The rule spans all seven real agents and all five helper files; a capability for it belongs to whichever change codifies it first, and this one asserts it for the agents it touches. Recorded as a risk, not silently dropped.
- **The model is built by the Mental Model Agent, not by hand.** The three judges are what make the output trustworthy: traceability catches invented patterns, cognitive-content catches restated facts, domain-relevance catches off-topic items.

## Risks / Trade-offs

- **The unbuilt ontology spec contradicted the consultation rule — now resolved.** This design originally recorded that `openspec/changes/ontology-agent-mental-model/specs/ontology-agent-one-engine/spec.md` said the ontology agent "consults its own mental model instead of guessing", and deferred the fix pending a ruling. The spec has since been reworded and is correct: the ontology agent asks the Decision agent, which consults the model on its behalf. Ruling 7 and the `roles-boundaries` requirement are now the single citation both changes obey, and the `mental-model-agent` source rule was added on 2026-09-26 so a new instance cannot appear quietly.
- **A model nobody consults is a model that changes nothing.** The spec makes the Decision path mandatory, but nothing forces a real consultation to happen. The first live check must be an actual decision handed over, not a file listing.
- **A model built from thin material looks complete.** The traceability gate is the only control; a build that produced many patterns with few citations would pass a count check and fail the point.
- **The real/helper rule has no home spec of its own yet.** It lives in the blueprint and the registry header. The first change that touches a helper agent should give the rule a capability, or the classification stays prose that nothing validates.
- **Consultation through another agent costs a spawn per decision.** Accepted: the rule exists so no agent reasons from its own framework unchecked, and a decision that needs the model is not the hot path.
