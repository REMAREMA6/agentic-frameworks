# Judge verdict — C7

- judge: judge-cognitive-content
- verdict: FAIL
- reason: The "What the expert does" column is a restated fact, not a judgment: "In scope for the ontology, wrongly placed for this agent" simply re-labels the check condition that the cited range already states, and "Membership and holding are separate faults" is a taxonomy gloss read straight off the range's own two-part structure (states/actions parameters must be conceptualised; each agent class' Belief Conceptualisation must then contain those ontologies) — no precedence reasoning, no conflict resolution, no trade-off, and no strategy for the case where the two fault kinds are entangled or where a concept fails both.
- evidence used:
  - decision item under review: ontology/mental-models/ontology-manager/cue-strategy-model.md row C7 (cue + "What the expert does" text) — the object of judgment, not evidence
  - source pointer: /tmp/opencode/mma-gate/pm.txt lines 11783-11792 (PM §6.4.4.4, "Verify Agent Behaviour Model against Agent Class Model") — the only evidence read
  - declaration fields / Domain consulted: none supplied for this item
  - work report: none supplied for this item
- basis: Mental model — ontology-manager cue-strategy model (row C7's "What the expert does" slot, which must record how the expert decides/judges/strategises). The cited range is itself declarative ("the developer should check each agent class' Belief Conceptualisation to confirm that it contains all those ontologies..."), so the item's basis restates that instruction as a fault label rather than exercising discrimination a non-expert could not perform: any reader of §6.4.4.4 who has the cue in hand would classify the case the same way, with no residual ambiguity requiring expert judgment.

## What I checked
1. Whether the basis contains precedence reasoning (which fault outranks which, what to do when both apply). It does not — "separate faults" is stated as a labelling distinction, with no rule for the collision case.
2. Whether the basis contains conflict resolution or a trade-off. It does not — no competing readings, no weighing of evidence, no decision about remediation priority.
3. Whether the basis contains a strategy or a discriminating test. It does not — "in scope for the ontology, wrongly placed for this agent" is the same proposition as the cue, re-expressed in the vocabulary of faults.
4. Whether the nuance added beyond the source is expert-only. It is not — the two-fault distinction is derivable from the cited range's own structure without any domain knowledge beyond what the paragraph states.

## Note on scope discipline
I did not rule on whether the work traces to the cited lines, nor on relevance to the task, nor on the cycle as a whole. I judged only whether the basis is real expert cognition or a restated fact.
