# Judge verdict — S29 (domain relevance)

- judge: judge-domain-relevance
- verdict: PASS
- reason: The cue states an admission test for "anything structural" — i.e. what concepts and relations belong in the ontology and on what grounds — which is the Ontology Manager's own content responsibility (which concepts/terms/relations belong, adequacy, completeness, scope, reviewing and revising definitions), not tooling, extraction, logging or reporting activity.
- evidence used:
  - The extracted item (cue-strategy-model.md row S29): "Test what the agents need to know and share — that, not a concept-kind list, is the operative admission test for anything structural." / "Applies when: Any structural admission."
  - Source pointer 1 — mobmas-tran-2005-ontology-model.md lines 49-71 (M §3 / paper §6.2.4): MAS Application ontologies "define all the concepts and relations that the agents need to know and share about the MAS application (e.g. about the target domains and tasks)", and agents are equipped with the same conceptual knowledge "thereby being able to operate and communicate with each other"; Resource Application ontologies "are only necessary for heterogeneous MASs" and "only agents that directly interface with the resources will need to hold knowledge" of them.
  - Source pointer 2 — pm.txt lines 9406-9760 (PM §6.2.4): the same MAS/Resource Application ontology split (9440-9463); concept selection/specialisation as the content decision (9485-9493, 9516-9548); which layer serves what per agent role ("only role-tasks that require knowledge semantically mismatched from domain knowledge will need to be investigated", 9568-9579); iterative refinement as knowledge requirements emerge (9582-9584); the relation set the Ontology Manager must decide — equivalent / subsumes / intersects (9629-9646); specialisation, aggregation, association, cardinality (9710-9733); and that ontologies capture "the structure of concepts, not their behaviour" (9706-9707).
  - No other file, artifact or judge verdict was read (fence respected).
- basis: The gate's stated expert — the Ontology Manager: owner of the ontology's content (which concepts, terms, definitions and relations belong; adequacy, completeness, scope; reviewing and revising definitions) and of ontology management in a MAS (warranted role, duties, which layer serves what, inheritance, per-project roles). Judged against that remit only; not against workspace, tooling, extract, log or report activity.

## Reasoning

1. **What the cue actually prescribes.** It is a *content admission rule*: the test for whether something structural enters the ontology is the agents' need to know and share it, and it explicitly demotes a concept-kind list (a taxonomy of admissible concept categories) as the operative test. Deciding what belongs in the ontology, and on what ground, is definitionally the Ontology Manager's content responsibility.

2. **The "applies when" scope is the ontology's own structural content.** "Any structural admission" reaches the substance the manager owns: concepts, the concept-to-concept relations (the source's equivalent / subsumes / intersects, specialisation, aggregation, association, cardinality), and the layer split (MAS vs Resource Application ontologies). Nothing in the cue points at workspace structure, file layout, tooling, or process/log mechanics.

3. **The layer question is also in remit.** The source's central contrast is which ontology layer serves which agents — MAS Application ontologies for the agents operating the MAS, Resource Application ontologies only for agents interfacing with non-agent resources, and the observation that only agents interfacing with resources need to hold them. Deciding "which layer serves what, per project/role" is named in the manager's remit, so the cue's grounding in that contrast strengthens rather than dilutes relevance.

4. **It is a content/adequacy rule, not a workflow rule.** The source uses it to drive which concepts are selected, specialised, or rejected (e.g. role-tasks that need no task ontology need no task concepts; knowledge requirements may only surface during internal design, prompting refinement). That is adequacy and scope reasoning over the ontology's contents — the manager's judgement, not a procedural step belonging to another role.

5. **No off-task content.** Nothing in the cue concerns document extraction mechanics, work logging, report generation, gate tooling, or the agentic-framework workspace as a product. The reasoning and the source both stay inside ontology content and MAS ontology management.

Conclusion: the item is squarely within the Ontology Manager's declared task — on-task, so PASS.
