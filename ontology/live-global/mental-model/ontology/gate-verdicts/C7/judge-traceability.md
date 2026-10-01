# Judge verdict — C7 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: The cue and the expert action both resolve to specific lines of PM §6.4.4.4 (pm.txt 11783-11792) — L11785-11787 + L11790-11791 for "used in one agent's states and actions but is missing from that agent's Belief Conceptualisation", and L11788-11789 for the second, agent-level clause.
- evidence used: /tmp/opencode/mma-gate/pm.txt lines 11783-11792 (the only source read; fence respected). No other file, artifact or judge verdict was opened.
- basis: the cited source pointer, PM §6.4.4.4 "Verify Agent Behaviour Model against Agent Class Model" — the fence itself is the basis of the extracted row C7.

## Quote-to-line check

Cue — "A concept is used in one agent's states and actions but is missing from that agent's Belief Conceptualisation."
- "its Agent Plan Templates and Reflexive Rule Specifications" / "should have been defined in its Belief Conceptualisation" — L11785-11787: the conceptualisation "should have been defined in its Belief Conceptualisation". The words "Belief Conceptualisation" appear verbatim (L11787).
- "states and actions" — L11790-11791: "(namely those specified in the states and actions' parameters)". The phrase "states and actions" appears verbatim; the cue drops only "parameters".
- "missing from that agent's Belief Conceptualisation" — L11788-1189: "the developer should check each agent class' Belief Conceptualisation to confirm that it contains all those ontologies". A "confirm it contains" check presupposes the absence case; the missing-concept fault is what the check exists to catch.
- "one agent's" (per-agent, not global) — L11783-11784 heading "Verify Agent Behaviour Model against Agent Class Model" + L11788 "each agent class'". The fence's check is explicitly per agent class.
→ Cue traces. Every noun in it is a verbatim term of the fence.

What the expert does — "In scope for the ontology, wrongly placed for this agent."
- "In scope for the ontology" — L11789-11791: "all those ontologies which conceptualise the entities/concepts in the Agent Plan Templates and Reflexive Rule Specifications (namely those specified in the states and actions' parameters)". The ontology's membership of the concept is a positive, first-class part of the requirement, not a fault.
- "wrongly placed for this agent" — L11788-1189: the containment requirement is imposed on the individual agent class's Belief Conceptualisation. The failure is located in the agent's conceptualisation, not in the ontology.
- "Membership and holding are separate faults" — the fence states this as two distinct obligations in consecutive clauses: which ontologies conceptualise the entities/concepts in states and actions (L11789-11791, ontology-level membership) versus whether each agent class' Belief Conceptualisation contains them (L11788-1189, agent-level holding). The separation is the fence's own clause structure.
→ Action traces.

## One qualification, noted not fatal

The tokens "membership" and "holding" do not occur anywhere in the fence; they are the row's own labels for the two clauses at L11789-11791 and L11788-1189 respectively. Every substantive claim they carry is stated in the fence, so this is a naming layer over cited lines, not a claim resting on no line. No extracted phrase was found that the fence does not support.
