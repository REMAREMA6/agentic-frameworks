# Judge verdict — FENCE-RULE-2 / S10 (cue/strategy model)
- judge: judge-traceability
- verdict: PASS
- source pointer: /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md
- fence honored: read lines 58-64 only (the bullet list containing the cited 61-63); nothing else read

## Evidence used (verbatim, lines 58-64)
- 58: "> Structure the terms loosely into work areas corresponding to naturally arising sub-groups. In"
- 59: "> our case, groups arose such that terms were more related to other terms within the same group"
- 60: "> than they were to terms in other groups. Specifically, for each term:"
- 61: "> - provisionally categorise it for inclusion or exclusion, or note it as a borderline case."
- 62: ">   This was determined mainly by reference to a previously agreed requirements document;"
- 63: "> - keep notes to record such decisions for future reference;"
- 64: "> - group similar terms and potential synonyms together for further consideration."

## Traceability check
The cue is "Record the include / exclude / borderline call against the agreed requirements document,
and keep notes to record such decisions for future reference."

Each clause maps to a specific cited line, inside the fenced range:
- "include / exclude / borderline call" -> line 61 ("provisionally categorise it for inclusion or
  exclusion, or note it as a borderline case") — the call itself.
- "against the agreed requirements document" -> line 62 ("This was determined mainly by reference to a
  previously agreed requirements document") — the basis the call is made against.
- "keep notes to record such decisions for future reference" -> line 63 (verbatim match) — the recording.

Nothing in the cue reaches outside 61-63. Line 64 (grouping similar terms / synonyms) is inside the
fence and is not used by the cue; the fence permits reading the containing list, and a cue need not
consume every line of it.

## Reasoning
The cited range plus its paragraph settles the claim completely: the cue is a faithful condensation of
the three cited lines, with no clause lacking a source line and no clause extending past the fence. I did
not need to widen past the paragraph to find support, and I did not. The "Scoping" type label is outside
this judge's question and was not scored.
