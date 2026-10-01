# Judge verdict — S14 (judge-domain-relevance)

- judge: judge-domain-relevance
- verdict: PASS
- reason: The cue prescribes sequencing the ontology's own work areas (loosely grouped sets of terms/concepts to be turned into definitions) by semantic overlap so cross-referencing concepts get defined first and rework is minimised — an ordering decision inside the ontology's content/scoping-and-definition work, not workspace, tooling, extract, log, or report activity; the strategy row contains no action outside that task.
- evidence used: (1) `ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md` lines 44-68 (§5.1 Scoping — Grouping): "Structure the terms loosely into work areas … Finally, identify semantic cross-references between the areas … used to help identify which work area to tackle first to minimise likelihood of re-work." (2) `/tmp/opencode/mma-gate/p96.txt` lines 770-773 (Work areas): "Address each work area in turn. Start with work areas that have the most semantic overlap with other work areas … If there is little overlap between work areas, work on them in any order." Both cited ranges state the item's content verbatim-in-substance.
- basis: Ontology Manager's declared task — the ontology's content (which concepts/terms/definitions/relations belong, adequacy, completeness, scope) and the management of that content. The cue governs which body of ontology terms/definitions is produced and in what order, i.e. the Ontology Manager's own definition-production/scoping sequence; it touches no non-ontology surface.

Notes on the checks made:
- Scope check: the work areas in both sources are groups of *ontology terms/concepts*, not project tasks, files, or sessions — so the cue is not off-task project housekeeping.
- Creep check: the item is a single ordering strategy with a matching "applies when" condition; it asserts no ontology content claim, no tooling directive, and no unrelated edit.
- Fidelity check: the item is faithful to both permitted sources (U96 supplies the rationale via cross-references; P96 supplies the explicit "most semantic overlap first / any order if little overlap" rule).
