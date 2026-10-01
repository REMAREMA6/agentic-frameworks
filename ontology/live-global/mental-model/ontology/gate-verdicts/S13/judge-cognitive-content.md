# Judge verdict — S13
- judge: judge-cognitive-content
- verdict: PASS
- reason: The basis is a strategy that resolves a live trade-off — code-specification precision vs. non-technical accessibility — by committing to a two-layer definition architecture with a maintained equivalence constraint, not a declarative fact any reader could restate.
- evidence used: /tmp/opencode/mma-gate/p96.txt lines 844-901 (P96 §5.2.2 "Reaching agreement", "Wording" at 894-901); the extracted item (cue-strategy-model.md row S13); the source pointer's "Applies when" condition ("Any definition that also feeds code").
- basis: Ontology-manager domain brain — the cue-strategy-model distinction between a real expert strategy (a decision/judgment carrying trade-off and precedence reasoning) and a restated fact. Judged on the fenced source only, per the fence; brain material was not opened.

## What I checked

The discriminating test: could anyone reading P96 state this without exercising judgment?

- **A trade-off is named and resolved, not just a rule stated.** Lines 895-901: "Although the text version of the ontology served as the specification for producing code, there was a requirement that it be accessible to non-technical readers. To achieve an appropriate balance between technical precision and clarity, we: ..." Two competing constraints (formal precision as a code specifier; legibility for non-technical readers) are in tension, and the response is a structural resolution rather than a compromise on either axis.
- **A commitment with a maintained invariant, not a preference.** "Equivalent, but more technically precise definitions" (899) imposes a hard constraint on the strategy: the two layers must stay semantically equivalent while differing in precision. "Equivalent" is the load-bearing word — it is what makes the dual-layer approach safe to adopt, and it is not something a fact-statement could carry.
- **A placement decision with a mechanism.** "cast using the primitives in the meta-ontology ... in documentation directly accompanying the code" (899-900) chooses *where* the precise form lives (co-located with the code artifact) and *how* it is expressed (meta-ontology primitives, not ad-hoc prose). Both are choices between available alternatives.
- **The trigger is a judgment rule, not a topic.** "Any definition that also feeds code" states the condition under which the strategy applies — it generalizes a resolution reached in one context into a reusable decision procedure.

## Why this is not a restatement

A restatement would be declarative content such as "the ontology was used as the specification for producing code" or "definitions should be as precise as possible" — true statements that require no judgment to utter. The item instead carries the *conflict*, the *chosen resolution*, the *constraint that makes the resolution sound*, and the *boundary condition under which it fires*. Someone reproducing this would have to understand why precision and accessibility are in tension for a code-bearing definition, and would have to reason about the failure mode (a single register either alienates non-technical readers or under-specifies the code) to arrive at it. That is strategy.

## Scope note

Confined to the cognitive-content question. I make no judgment on whether the work traces to a source line (another judge's question) or on task relevance. My sole finding is that the basis is real expert cognition.
