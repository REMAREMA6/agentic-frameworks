# Judge verdict — CD5 (cognitive demand row 5, K §4 (D5) = discrepancy D5, SOURCES.md:125)
- judge: judge-traceability
- verdict: FAIL
- reason: the cell's load-bearing clause "MOBMAS says 'concepts and relations' in all three of its cases" is supported by only one fenced line (mobmas extract:57-58 = pm.txt:9441-9442, the MAS case alone) — the two Resource cases are an extractor's elision at mobmas:64-65 and lie past the fence at pm.txt:9448 — and two of the four tests it prescribes ("is this claim structural at all", "is it demanded by a question") rest on no line inside the fence.
- evidence used: the extracted row text (demand cell, mental-model.md:24); source pointers 1-7 as fenced: mobmas-tran-2005-ontology-model.md:49-71; pm.txt:9437-9448; pm.txt:9710-9733; pm.txt:9737-9750; uschold-gruninger-1996-method.md:27-42; p96.txt:907-911; SOURCES.md:115-130.

## Claim-by-claim quote-to-line check

CLAIM-BY-CLAIM CHECK, ONLY FENCED LINES ARE EVIDENCE.

TRACEABLE:

1. "needed-and-shared by the agents" — mobmas:57-58 "they define all the concepts and relations that the agents need to know and share about the MAS application"; pm:9441-9442 same clause. Exact.
2. Test (b) "one of the small named kinds (specialisation, aggregation/composition, association) carrying cardinality" — pm:9710-9711 "the following types of relationships between concepts"; 9712-9713 Specialisation; 9715-9721 Aggregation / Composition; 9722-9728 Association; 9731-9733 "annotated with 'cardinality indicators'". Exact.
3. Test (d) "a relation between concepts or a mapping between ontologies" — pm:9710-9711 (relationships between concepts) vs pm:9744-9750 "With regard to the representation of ontological mappings, MOBMAS suggests extending the 'dependency relationship' of UML ... equivalent, subsumes or intersects". Exact.
4. "MOBMAS says 'concepts and relations'" — mobmas:57-58 and pm:9441-9442, for the MAS case only.
5. "this system is concepts-only by a deliberate decision recorded as unresolved" — SOURCES:125: "Ours is concepts-only after TASK-013 | **divergence, deliberate, unresolved**". Exact.
6. "admitting on the strength of MOBMAS's endorsement is the exact misreading the knowledge base warns against" — SOURCES:128-130: "so a later reader does not read MOBMAS's endorsement of relations as endorsement of *our* relations." Exact.

NOT TRACEABLE TO ANY FENCED LINE:

7. "in all three of its cases" — the fenced evidence contains the phrase "concepts and relations" ONCE. mobmas:63-65 renders the Resource case only as an extractor's bracket, "[two cases follow - processing application systems, and information sources]", with no quoted text; pm:9448 is the last fenced line and stops at "Resource Application ontologies: conceptualise the application provided by a resource in the MAS system. In particular:", before either Resource case. So the count of three cases is inferable from the bracket, but the assertion that the phrase appears in all three is asserted, not evidenced. The cited lines do not say it.
8. Test (a) "is this claim structural at all" — no fenced line distinguishes structural from non-structural claims. The only line that does, pm:9705-9707 "Operations/methods of classes are not modelled because ontologies only capture the structure of concepts, not their behaviour", sits one line ABOVE fence 3 (which begins at 9710) and is outside the fence.
9. Test (c) "is it demanded by a question" — no fenced line conditions a claim on being demanded by a question. uschold extract:31-39 speaks of "one approach which worked well in our particular circumstances", "very carefully defined terms", and the four phases (scoping, producing definitions, review, development of a meta-ontology) — not question-demand. p96:907-911 names the five main meta-ontology terms (Entity, Relationship, Role, State of Affairs, Actor) — also not question-demand.
10. "refusing by our own convention without saying so is the same error inverted" — a symmetric inference; SOURCES:128-130 warns against reading MOBMAS's endorsement as endorsement of ours, and says nothing about the converse refusal. Presented as the mirror of a KB warning rather than as its wording.

## Basis

judge-traceability only: does the work trace to a specific line of its cited source pointers. The mental model, the artifact under review, and other judges' questions were not consulted or judged.
