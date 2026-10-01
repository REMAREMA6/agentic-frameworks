# Judge verdict — S11 (judge-domain-relevance)

- judge: judge-domain-relevance
- verdict: PASS
- reason: The cue ("where divergence cannot be resolved, note it against the definition and move on; do not argue it to a false conclusion") is a rule for handling unresolvable disagreement over ontology terms and their definitions — squarely ontology content work (definition review/agreement), not workspace, tooling, extract, log or report activity.
- evidence used: P96 §5.2.2 "Reaching agreement", /tmp/opencode/mma-gate/p96.txt lines 844-849 — "There was considerable variation in the degree of effort required to agree on definitions and terms for underlying concepts … several cases where commonly used terms had significantly different informal usage, but no useful different definitions could be agreed. This was recorded in notes against the definition." (same section, lines 852-893, further confirms the passage is about agreeing on/qualifying term definitions and per-definition notes; the ambiguous-term procedure at 852-863 is about which concept belongs in the ontology.)
- basis: Ontology Manager mental model — the expert owns the ontology's content (which concepts, terms, definitions and relations belong; adequacy, completeness, scope; reviewing and revising definitions) and its management in a MAS. The cue governs how a definition is finalized when concept agreement stalls: the resolution is a note attached to the definition, i.e. a decision about the definition's adequacy and a review record, which is definition work. The prohibition on arguing to a false conclusion is a content-accuracy constraint on the definition, and touches no MAS layer, role, inheritance or per-project-role question, so nothing here is off-task either.

## Checked and found on-task
1. The action prescribed — record the disagreement as a note against the definition and move on — is a definition-level content action, verified verbatim in source at line 849.
2. The "do not argue it to a false conclusion" constraint serves the same declared task: preventing a definition from being settled for consensus's sake rather than accuracy.
3. Condition "C1 with no achievable agreement" maps directly onto the source case (lines 847-849: divergent informal usage of a term, no useful different definitions agreeable) — the cue is a faithful reading of the cited range, not an extrapolation to another concern.
4. No off-task content: the cue prescribes no change to workspace layout, tooling, extraction, logging, or reporting behaviour, and makes no claim about warranted MAS roles, layer assignment, or inheritance.

## Scope note
Judged only against the expert's declared task (ontology content and ontology management). Whether the cue generalises beyond the cited range, and whether it is well-formed as a cue-strategy row, are outside this judge's question.
