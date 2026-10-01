# Judge verdict — S28 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: Both load-bearing claims map to specific lines in the fence — the "three named kinds" of relation are the three bullets under pm.txt:9710 ("UML allows for the representation of the following types of relationships between concepts") at 9712 "Specialisation", 9715 "Aggregation", 9722 "Association" (Composition at 9719-9721 is named inside the Aggregation bullet as "a stronger type of aggregation", not a fourth top-level kind), and the cardinality requirement is pm.txt:9731-9733 "Each relationship between concepts should be annotated with 'cardinality indicators', which indicate the number of potential instances of each concept that can be involved in the relationship."
- evidence used: /tmp/opencode/mma-gate/pm.txt lines 9406-9760 (the only evidence read). Quoted phrases checked: "cardinality indicators" (9731, 9732, and the 1 / 1..n figure annotation 9734-9736); "three" kinds (9710 + exactly three top-level bullets 9712/9715/9722). Not evidence and not consulted: the artifact under review, any other file, any other judge verdict.
- basis: pm.txt §6.2.4 "Step 4 – Develop Ontology Model" as fenced; the substantive content sits in 6.2.4.2 "Language for Ontology Model Kind" (9690-9760).

## Caveats recorded, non-blocking
1. Modality tightening: the source says "Each relationship between concepts **should** be annotated" (9731) and that UML "**allows for** the representation of the following types" (9710) — a permissive, recommended repertoire. The item's verb "**require**" is the extractor's own strengthening; the two named elements (three kinds, cardinality indicators) are nonetheless on the cited lines, so the item is traceable in substance.
2. Pointer label: the item cites §6.2.4 as "What should an ontology contain". No such heading string occurs in the fence; the actual heading at 9406 is "6.2.4. Step 4 – Develop Ontology Model". The section number is correct and the cited range does contain the ontology-content material, so the label reads as a paraphrase rather than a mis-pointed citation.
3. "Applies when: C10" is a condition identifier internal to the extraction artifact, not a claim carried by the source; no line in the fence corresponds to it, and none is required to.
