# S10 — domain relevance: is this about the expert's actual task?

- judge: judge-domain-relevance
- item: S10
- cue: "Record the include / exclude / borderline call against the agreed requirements document, and keep notes to record such decisions for future reference."
- type: Scoping
- verdict: PASS

## Evidence used

SOURCE POINTER: /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md, lines 58-64 — the cited range sits inside the block paragraph "**§5.1 Scoping — Grouping**" (block opening line 56, bullets 58-64).

Cited text, verbatim:
- 58-60: "Structure the terms loosely into work areas corresponding to naturally arising sub-groups. In our case, groups arose such that terms were more related to other terms within the same group than they were to terms in other groups. Specifically, for each term:"
- 61-62: "provisionally categorise it for inclusion or exclusion, or note it as a borderline case. This was determined mainly by reference to a previously agreed requirements document;"
- 63: "keep notes to record such decisions for future reference;"

The cue is a near-verbatim restatement of lines 61-63. The item is on the ontology-method source, in its Scoping section, addressed to practitioners building an ontology.

## Reasoning

The expert's task is ontology building: deciding what goes into an ontology, what the terms mean, what the concepts are, and whether the result is adequate.

What S10 asks for is a per-term admission decision — include, exclude, or borderline — taken against a previously agreed requirements document, with the call recorded for later reference. That is the content-boundary question of ontology construction, not project administration around it:

- The unit being decided on is the term/candidate concept, and the decision is whether it belongs in the ontology. "What goes into an ontology" is the first clause of the expert's task, and this item is precisely that clause performed term by term.
- The "agreed requirements document" is the ontology's own scope specification (its purpose, domain coverage, intended use), so the include/exclude test is testing conformance of a term to the ontology's intended content — the source itself pairs the call with the scoping of terms into work areas, i.e. the ontology's own internal structure.
- "Borderline case" preserves an unresolved term for a later, more informed call; that is a term-admission question pending more knowledge of the domain, which is ontology work, not housekeeping.
- The notes serve the ontology build: they keep the scope rationale attached to the term decisions so the group boundaries and later cross-referencing (the same paragraph's follow-on, lines 66-68) rest on recorded judgements rather than memory.

Nothing in the cue drifts to an adjacent concern: it does not ask about tooling, process governance, timelines, stakeholders, or the general conduct of the project; it asks which terms enter the ontology and why. Scoping here is ontology scoping, and the type label "Scoping" is consistent with the expert's task rather than evidence of task-substitution.

Test applied — is there any reading under which this fails? The nearest candidate failure would be treating "record decisions and keep notes" as generic documentation practice divorced from the include/exclude content. The cue does not stand alone that way: the recording is explicitly of the include/exclude/borderline call, so the record-keeping is subordinate to and defined by the term-admission decision. On that reading the failure does not hold, so the verdict is PASS rather than an uncertain FAIL.

## Fence compliance

Read only the cited range (58-64) and the paragraph containing it (§5.1 Scoping — Grouping, block 56-64). No sibling artifact, no other verdict, no other section was consulted. No prior verdict was shown or relied upon; the item was judged afresh from the source text.

Verdict: PASS
