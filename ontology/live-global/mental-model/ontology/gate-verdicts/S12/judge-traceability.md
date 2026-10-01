# Judge verdict — S12

- judge: judge-traceability
- verdict: PASS
- reason: every clause of the extracted strategy and its "applies when" condition maps to a specific line in P96 §5.2.2 "Guidelines" (L879–893, header line 880).
- evidence used: the source pointer only — /tmp/opencode/mma-gate/p96.txt L844–901. No other file, artifact or verdict was read.
- basis: P96 §5.2.2 "Reaching agreement" → "Guidelines" (L879–893), the natural-language definition-drafting standard stated there.

## Clause-by-clause quote-to-line check

| Extracted clause | Fence line | Fence text |
|---|---|---|
| "as precise as possible" | L881 | "Produce a natural language text definition, being as precise a possible" (source spelling) |
| "necessary-and-sufficient as far as natural language allows" | L890–891 | "The definition of each term is intended to be necessary and sufficient as far as this is possible in natural language." |
| "non-circular" | L888 | "Avoid circularity in defining terms; this makes for increased clarity in general, but is essential if they will be later formalised" |
| "relationship to similar terms indicated" | L885–887 | "Indicate the relationship with other commonly used terms that are similar to the one being defined (e.g. synonyms or variants …)" |
| "clarification carried as separate notes" | L891–892 | "Provide clarification or additional information essential to understanding the definition as separate notes following the definition" |
| "examples given" | L893 | "Give examples where appropriate." |
| "existing vocabulary reused" | L882 | "Ensure consistency with terms already in use" |
| "new terms avoided" | L884 | "avoid introducing new terms where possible" (under L882's "in particular:") |
| Applies when: "Writing any definition." | L880 + L881 | "In all cases the following guidelines were followed" + "Produce a natural language text definition" |

## Notes

- "examples given" drops the hedge "where appropriate" from L893; the claim as extracted is broader than the line it rests on, but it still traces to that line (no separate, untraceable claim is introduced).
- "existing vocabulary reused and new terms avoided" is correctly a compression of the two sub-bullets nested under L882 ("in particular: —make ample use of dictionaries, thesauri and other technical glossaries, —avoid introducing new terms where possible").
- No clause of the item rests on a line absent from the fence; nothing in the item rests on L844–878 (ambiguous-term handling) or L894–901 (wording/code duality), and nothing claims to.
