# Judge verdict — S28

- judge: judge-cognitive-content
- verdict: PASS
- reason: The basis is a gating decision rule, not a restated fact — it fuses two distinct source statements (UML permits only Specialisation / Aggregation / Association between ontology concepts, pm.txt:9710-9728; every relationship "should be annotated with cardinality indicators", pm.txt:9731-9733) into a single acceptance criterion: a relation is only admissible if it is pinned to one of the three named kinds AND carries cardinality indicators. That conversion is judgment — it constrains what counts as a properly modelled relation, discriminates among candidate kinds, and sets a verifiable condition on the developer's work; none of it is declaratively statable about the domain without exercising the expert's decision about how an ontology diagram may be authored and reviewed.
- evidence used: the extracted item (cue-strategy-model.md row S28: Strategy / Applies when C10); the sole permitted source range /tmp/opencode/mma-gate/pm.txt lines 9406-9760 (PM §6.2.4 "What should an ontology contain", esp. §6.2.4.2 lines 9710-9733). No other file, artifact, or verdict was read; the artifact under review was not used as evidence.
- basis: the framework mental model governing the decision — ontology modelling judgment (PM §6.2.4 / §6.2.4.2), since no workspace domain brain was declared for this item.
