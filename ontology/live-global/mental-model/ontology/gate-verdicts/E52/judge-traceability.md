# Judge verdict — E52
- judge: judge-traceability
- verdict: PASS
- reason: every quoted phrase in the item matches a specific fenced line — "all of the application ontologies of the target MAS and the semantic mappings between these ontologies" = M §4 lines 78-79; "with a keyword stating the semantic correspondence, e.g. equivalent, subsumes or intersects" = PM lines 9746-9747; double-headed-when-bi-directional = PM lines 9748-9750; ch.7.2.3 item 14 "dependency relationship ... instead of ... association relationship" = M §6 lines 110-111; and the "different things / represented differently" distinction rests on PM line 9742 (association class in an ontology) vs lines 9744-9745 (dependency for ontological mappings).
- evidence used: mobmas-tran-2005-ontology-model.md lines 73-89; pm.txt lines 9737-9750; mobmas-tran-2005-ontology-model.md lines 106-123; the extracted item as quoted in the prompt.
- basis: FLEMA (Perceptual, Linguistic, Emotional, Mental, Agentic) — the workspace's own ontology for relation vs mapping; assessed only for traceability of the cited lines.

## Quote-to-line check

1. "all of the application ontologies of the target MAS and the semantic mappings between these ontologies" — verbatim at lines 78-79.
2. "with a keyword stating the semantic correspondence, e.g. equivalent, subsumes or intersects" — verbatim at lines 9746-9747.
3. "double-headed when bi-directional" — line 9748-9750: "If the semantic relationship is bi-directional (e.g. equivalent or synonym), the arrow can be double-headed." The item drops the permissive "can be"; the condition and the convention are accurate. Compression, not departure.
4. "chapter 7.2.3 item 14 directs that mappings be drawn with UML dependency, not association" — verbatim at lines 108-111.
5. "A relation between concepts and a mapping between ontologies are different things, and are represented differently." — traceable, not a free invention: the source itself separates the two representational means (line 9742 "Figure 6.12 – Association Class in an ontology" = association for intra-ontology concept relations; lines 9744-9745 "With regard to the representation of ontological mappings, MOBMAS suggests extending the 'dependency relationship' of UML" = dependency for inter-ontology mappings). The contrast asserted by the item is exactly the contrast these two lines draw.
6. "A question about mapping between ontologies is not a question about relation between concepts." — a negative-scoping guard derived from item 5's contrast; it introduces no new factual claim beyond lines 9742 vs 9744-9745.
7. "five-of-nine model kinds" appears in the pointer's citation label, not as a claim in the item; pointer 1 lines 83-89 does carry it ("integrates ontologies into five of its nine model kinds").

No claim in the item rests on a line outside the fence.
