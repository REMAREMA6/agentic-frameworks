# Judge verdict — CD5 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- question: does the extracted item trace back to a specific line in its cited source pointer?
- source pointer (fence): the seven fenced files/ranges above
- item under review: repaired row CD5 (the relation demand cell) of ontology/mental-models/ontology-manager/mental-model.md

## reason

Every load-bearing element of the cell lands on a specific line inside the fences:

- "is it one of the small named kinds (specialisation, aggregation/composition, association) carrying cardinality" -> pm.txt 9712 (Specialisation), 9715-9716 (Aggregation), 9719-9721 (Composition as the stronger form of aggregation), 9722 (Association), 9731-9733 ("Each relationship between concepts should be annotated with 'cardinality indicators'"); the frame "types of relationships between concepts" is pm.txt 9710-9711.
- "is it needed-and-shared by the agents" -> mobmas-tran-2005-ontology-model.md 56-58 ("they define all the concepts and relations that the agents need to know and share"); pm.txt 9440-9442, the same clause in the primary.
- "is this a relation between concepts or a mapping between ontologies" -> pm.txt 9710-9711 ("relationships between concepts") against pm.txt 9744-9749 ("With regard to the representation of ontological mappings, MOBMAS suggests extending the 'dependency relationship' of UML... Each mapping relationship should be marked with a keyword stating the semantic correspondence"), i.e. a distinct, separately-notated object from a concept relationship.
- "MOBMAS says 'concepts and relations'" -> mobmas-tran-2005-ontology-model.md 57 and SOURCES.md 125, which quotes the same words ("all the concepts **and relations** that the agents need to know and share").
- "this system is concepts-only by a deliberate decision recorded as unresolved" -> SOURCES.md 125, verbatim: "Ours is concepts-only after TASK-013 | **divergence, deliberate, unresolved**".
- "What the sources do *not* settle is whether relations belong in this system" -> SOURCES.md 125 and 128 ("**D5 is the one that matters.** It is a real, deliberate divergence from the source").
- "admitting on the strength of MOBMAS's endorsement is the exact misreading the knowledge base warns against" -> SOURCES.md 130: "The KB records it so a later reader does not read MOBMAS's endorsement of relations as endorsement of *our* relations."
- "surfaces the divergence" / "without saying so" -> SOURCES.md 117 ("Recorded, not fixed.") and 128-130 (the divergence is recorded specifically so it is not silently carried as agreement); the "same error inverted" clause is the cell's symmetric prescriptive framing of that one recorded warning, not an independent claim about the sources.
- The remaining fences (uschold-gruninger-1996-method.md 27-42; p96.txt 907-911) are permitted reading the cell does not need to draw on; nothing in the cell rests on them, and nothing in the cell rests outside the fences.

- evidence used: mobmas-tran-2005-ontology-model.md 49-71 (read 40-79); pm.txt 9437-9448, 9710-9733, 9737-9750 (read 9430-9459, 9700-9755); uschold-gruninger-1996-method.md 27-42 (read 20-44); p96.txt 907-911 (read 898-917); SOURCES.md 115-130 (read 110-134). Line-by-line check of each quoted phrase against these ranges.
- basis: the seven fences listed in the prompt, and nothing else — the artifact containing the item, the other two judges' verdicts in this directory, and every other file were not consulted.
