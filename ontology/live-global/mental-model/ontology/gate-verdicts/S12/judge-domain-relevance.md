# Judge verdict — S12
- judge: judge-domain-relevance
- verdict: PASS
- reason: The item states the standard for drafting any ontology definition (precision, necessary-and-sufficiency, non-circularity, relationship to similar terms, clarification as separate notes, examples, reuse of existing vocabulary and avoidance of new terms) — that is ontology *content* craft, i.e. which terms/definitions belong and how each is worded, squarely the Ontology Manager's task, not workspace/tooling/extract/log/report activity.
- evidence used: the fenced source range /tmp/opencode/mma-gate/p96.txt lines 844-901 (P96 §5.2.2 "Reaching agreement"); the extracted item from ontology/mental-models/ontology-manager/cue-strategy-model.md row S12 (quoted in the prompt, not opened).
- basis: Ontology Manager's declared domain — the ontology's content (concepts, terms, definitions, relations; adequacy, completeness, scope; reviewing and revising definitions). No workspace domain brain was consulted beyond this expert definition; the FENCE barred all other files.

## Clause-level mapping checked (on-task)
- "as precise as possible" -> p96 L881 ("Produce a natural language text definition, being as precise a possible")
- "necessary-and-sufficient as far as natural language allows" -> L890-891
- "clarification carried as separate notes" -> L891-892
- "examples given" -> L893
- "existing vocabulary reused and new terms avoided" -> L882-884 (consistency with terms already in use; ample use of dictionaries/thesauri; avoid introducing new terms)
- "non-circular" -> L888-889
- "relationship to similar terms indicated" -> L885-887
- "applies when: writing any definition" -> the whole subsection is about agreeing on definitions of underlying concepts (L845-851) and the Enterprise Ontology case (L877-878)

## Off-task check (none found)
- No content in S12 concerns tooling, file layout, extraction, logging, reporting, or the MAS role/layer/management questions that belong to other tracks. Everything it prescribes governs the wording and discipline of a definition inside the ontology.
- The surrounding source also carries MAS-relevant material (warranted role/layer selection, L894-901 wording for non-technical accessibility); S12 does NOT import any of that, so no scope bleed in either direction.

## Note
- This judge answers only domain relevance. Whether the row's phrasing is faithful to its source, and whether the row is genuinely useful, are other judges' questions and are not ruled on here.
