# Judge verdict — D3 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: Every quoted phrase and every load-bearing step in the extracted item resolves to a specific in-range line of the cited pointers — PM 9703-9707 (structure, not behaviour), PM 9710-9733 (specialisation/aggregation/composition/association + cardinality indicators), PM 9440-9445 (M 56-61: "need to know and share ... operate and communicate"), U96 125-130 ("intended semantics for the objects and relations"), P96 909-910 (Enterprise Meta-Ontology main terms incl. Relationship), K 125 ("Ours is concepts-only after TASK-013 | divergence, deliberate, unresolved"), K 117 ("Recorded, not fixed"), K 128-130 ("does not read MOBMAS's endorsement of relations as endorsement of *our* relations").

## Quote-to-line check (every quoted phrase, all inside the fence)

Step 1 — "The ontology's scope line is structure, not behaviour. A behavioural claim is out on the source's own account."
- PM 9703-9707: "relations between concepts are represented as relationships between classes ... Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour". DIRECT. Step 1 is settled by the source and the item does not overclaim it as unsettled.

Step 2 — "specialisation, aggregation (composition), association ... each carrying cardinality indicators."
- PM 9710-9713 (Specialisation), 9715-9721 (Aggregation, "Composition can be used to model a stronger type of aggregation"), 9722-9728 (Association), 9731-9733 ("Each relationship between concepts should be annotated with 'cardinality indicators'"). DIRECT, including the composition sub-clause.
- "A relation that is none of these, or has no cardinality, is not yet a candidate" is a marked inference drawn from those lines, not a quotation — flagged as inference, and it is licensed by the "should be annotated" requirement at 9731.

Step 3 — "whether the agents need to know and share it in order to operate and communicate."
- PM 9440-9445 (= M 56-61): "define all the concepts and relations that the agents need to know and share ... thereby being able to operate and communicate with each other". DIRECT.
- "Is it demanded" / "whether a question requires it": demand traces to U96 125-128 ("development of ontologies is motivated by scenarios that arise in the applications ... not adequately addressed by existing ontologies"), in range. CAVEAT, non-blocking: the literal word "question" belongs to U96 §6.4, which sits at U96 line 140 — OUTSIDE the cited 122-137 range. The concept is in range; the word is the item's paraphrase.

Step 4 — "A mapping *between ontologies* is a different question, with a different representation."
- "between ontologies", distinct question: PM 9611-9617 ("ontological mappings between these ontologies ... an ontological mapping is a semantic correspondence between two concepts of two different ontologies"), 9744-9752 (mapping relationships extended from UML's "dependency relationship", marked equivalent/subsumes/intersects) — the different representation. DIRECT, in range.
- NOTE: the same mapping-vs-relation point is also visible at M 73-79, but that is outside the cited 49-71; the item does not need it, because PM carries the point in range.

Not-settled clause, claim by claim:
- "MOBMAS says 'concepts and relations'": M 57 and K 125, both exact. DIRECT.
- "the 1996 lineage provides intended semantics for 'objects and relations'": U96 130, verbatim ("provide an informal intended semantics for the objects and relations that will later be included in the ontology"). DIRECT.
- "its Enterprise Meta-Ontology included Relationship": P96 909-910 ("The main terms defined in the the Enterprise Meta-Ontology were Entity, Relationship, Role, State of Affairs and Actor"). DIRECT.
- "our system is concepts-only by deliberate decision, recorded as an **unresolved** divergence": K 125 status cell, verbatim ("divergence, deliberate, unresolved"; "Ours is concepts-only after TASK-013"). DIRECT.

Therefore clause:
- "surface the divergence" / "Do not admit on the strength of MOBMAS's endorsement": K 128-130, near-verbatim ("a real, deliberate divergence from the source, not an error to be quietly carried as agreement. The KB records it so a later reader does not read MOBMAS's endorsement of relations as endorsement of *our* relations"). DIRECT.
- "Do not refuse on the strength of our own convention without saying so": K 117 ("Recorded, not fixed. The ontology is not touched by this task") and K 122 (the house pattern of reporting "the source's own" wording rather than a secondary rendering). DIRECT in substance.
- "Resolving it by fiat is the failure this decision exists to prevent": K 128-130. DIRECT in substance.

Framing question — "is a proposed relation within the ontology's scope?" — rests on the concepts-only scope of K 125 and the scope-of-application framing of PM 9412-9418. Traceable; the phrasing is the item's own, which is what a decision point is allowed to be.

## Fence discipline
Only the five listed files/ranges were read. Some lines immediately outside the named ranges came back in the tool output (M 40-48 and 73-79; U96 115-121 and 138-144; PM 9761-9765; P96 900-906 and 912-919; K 110-114 and 131-134). NONE of the finding rests on any out-of-range line; every load-bearing citation above is in range.

- evidence used: /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/mobmas-tran-2005-ontology-model.md 49-71; /tmp/opencode/mma-gate/pm.txt 9406-9760; /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md 122-137; /tmp/opencode/mma-gate/p96.txt 907-911; /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/SOURCES.md 115-130
- basis: source pointers 1-5 as cited by the decision model section D3 (M §3/§6.2.4, PM §6.2.4 incl. §6.2.4.1.b and §6.2.4.2, U96 §6.3, P96 §5.4, K §4 discrepancy D5)
