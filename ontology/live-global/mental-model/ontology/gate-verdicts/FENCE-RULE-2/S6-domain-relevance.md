# Judge verdict — S6 (cue/strategy model) — domain relevance

- judge: judge-domain-relevance
- verdict: PASS
- reason: The cue's three moves — grouping potential synonyms, removing near-synonymous duplicates, and scoring importance — are the two sources' own scope-stage inclusion decisions (working-area grouping + "group similar terms and potential synonyms"; "terms were assigned priorities indicating the importance of including them in the ontology… duplicates (i.e. nearly synonymous terms) were removed"), so every action serves the declared task of deciding what goes into an ontology.
- evidence used: the cue ("Group potential synonyms together, drop near-synonymous duplicates, and score importance"; Type: Scoping); uschold-gruninger-1996-method.md lines 58-64 (§5.1 Scoping — Grouping bullet list, inside the "2. Scoping — brainstorming, and when the group is not enough" paragraph); uschold-king-moralee-zorgios-1998-enterprise.md lines 35-43 (§1.5.1 Scope, inside the "2. Scope — the inclusion criterion" paragraph). No other file, sibling artifact, section, or verdict was read.
- basis: framework mental model for ontology building — deciding what goes into an ontology, what the terms mean, what the concepts are, and whether the resulting ontology is adequate.

## Reasoning

1. Both cited ranges are the scope/ scoping stage of ontology construction, and both make the same class of decision: which candidate terms become ontology concepts. Grüninger 1996 (58-64) is the per-term inclusion/exclusion step — "provisionally categorise it for inclusion or exclusion, or note it as a borderline case" against a requirements document — followed by "group similar terms and potential synonyms together for further consideration." Uschold/King/Moralee/Zorgios 1998 (35-43) is the same step on their Enterprise Ontology: brainstorm terms, group them into work areas, then "Within each work area, the terms were assigned priorities indicating the importance of including them in the ontology. At this point many terms were discarded and duplicates (i.e. nearly synonymous terms) were removed."

2. Mapping cue → source, clause by clause. "Group potential synonyms together" is verbatim-close to line 64's grouping of "similar terms and potential synonyms." "Drop near-synonymous duplicates" is verbatim-close to lines 42-43's removal of "duplicates (i.e. nearly synonymous terms)." "Score importance" is the priorities step at line 41. All three are inclusion decisions about terms/concepts, not about anything else in the project.

3. No scope creep. The cue introduces no action the sources do not support, and drops nothing that would leave it a different task. The one compression is that the cue's "score importance" drops the source's qualifier "of including them in the ontology" — the importance being scored is inclusion importance. That is a paraphrase compression inside the same task, not a departure from it; a reader following the cue is still deciding what belongs in the ontology.

4. No off-task drift. Nothing in the cue turns toward definitions/uniqueness (the neighbouring "producing definitions" phase), meta-ontology selection, ontology evaluation, or non-ontology work such as requirements engineering, document layout, or process modelling. Its Type: Scoping matches the sources' own phase naming ("Scoping", "Scope — the inclusion criterion").

5. Not unclear, so the "unclear → FAIL" rule does not apply: the work is squarely the declared ontology-building task.
