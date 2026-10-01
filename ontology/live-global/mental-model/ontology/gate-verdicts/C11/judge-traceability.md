# Judge verdict — C11
- judge: judge-traceability
- verdict: PASS
- reason: Every quoted phrase in the cue and the expert-move maps to a specific fenced line — "mapping between ontologies" to mobmas-tran-2005 §4 line 78-79 ("the semantic mappings between these ontologies") and PM §6.2.4.1.b line 9611-9612 ("Specify ontological mappings between MAS Application ontologies"); "not a relation between concepts" to PM line 9703-9705 ("relations between concepts are represented as relationships between classes") contrasted with line 9744 ("With regard to the representation of ontological mappings"); "marked with a semantic correspondence keyword" to PM line 9746-9747 ("Each mapping relationship should be marked with a keyword stating the semantic correspondence, e.g. equivalent, subsumes or intersects"); "drawn as UML dependency, not association" to mobmas-tran-2005 §6 item 14 line 110-111 ("Use UML \"dependency relationship\" to depict ontological mappings ... instead of UML \"association relationship\"") and to PM line 9744-9745 ("extending the \"dependency relationship\" of UML"). No claim rests on a line outside the fence.
- evidence used: extract cue-strategy-model.md row C11 (item under review); mobmas-tran-2005-ontology-model.md lines 73-89 (M §4, ch. 7) and lines 106-123 (M §6, item 14); /tmp/opencode/mma-gate/pm.txt lines 9406-9760 (PM §6.2.4 and subsections 6.2.4.1.b, 6.2.4.2)
- basis: MOBMAS/PM ontology-model knowledge base (workspace ontology mental model) as cited in the row's source pointers

## Quote-to-line check (fence-only)
1. Cue "mapping between ontologies" — SUPPORTED.
   - M line 78-79: "This step produces an Ontology Model to capture all of the application ontologies of the target MAS and the semantic mappings between these ontologies."
   - PM line 9614-9617: "the developer should pay particular attention to the specification of \"ontological mappings\" between these ontologies ... an ontological mapping is a semantic correspondence between two concepts of two different ontologies (Madhavan 2002)."
2. Cue "not a relation between concepts" — SUPPORTED.
   - PM line 9703-9705: "Ontological concepts are represented as UML classes or attributes of classes, while relations between concepts are represented as relationships between classes."
   - PM line 9710-9728 treats Specialisation / Aggregation / Association as the concept-relation types; line 9744 switches to "With regard to the representation of ontological mappings" as a separate concern. The distinction the cue draws is the sources' own.
3. Expert move "A different question" — SUPPORTED as framing, on the separate-step evidence:
   - PM line 9611-9612 is its own step ("6.2.4.1.b. Specify ontological mappings between MAS Application ontologies"), distinct from the concept-relationship types at 9710-9728. The word "question" is the row's interpretive phrasing, not a source quote; the underlying distinction is on the line.
4. Expert move "with a different representation" — SUPPORTED.
   - PM line 9744-9745: "With regard to the representation of ontological mappings, MOBMAS suggests extending the \"dependency relationship\" of UML (Figure 6.13)."
5. Expert move "mappings are marked with a semantic correspondence keyword" — SUPPORTED (near-verbatim).
   - PM line 9746-9747: "Each mapping relationship should be marked with a keyword stating the semantic correspondence, e.g. equivalent, subsumes or intersects (Parent and Spaccapietra 1998)." Keyword list corroborated at PM line 9626-9646 (equivalent / subsumes / intersects).
6. Expert move "drawn as UML dependency, not association" — SUPPORTED (near-verbatim).
   - M line 110-111: "Use UML \"dependency relationship\" to depict ontological mappings in the Ontology Diagram instead of UML \"association relationship\"."
   - PM line 9745: "extending the \"dependency relationship\" of UML"; figure caption line 9752: "Figure 6.13 – Notation for ontology mapping"; label line 9751: "semantic correspondence".

## Notes (within my question only)
- All cited ranges were read in full; no claim in the row needed a line outside the fence.
- I do not judge whether the cue is a good strategy heuristic or whether the modelling advice is correct — only that it traces to the cited lines.
