# Judge verdict — C10 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: Every cue element maps to a specific line inside the fence — "Specialisation" (pm.txt:9712-9713), "Aggregation" (9715-9716), "Composition ... a stronger type of aggregation" (9716, 9719-9721), "Association" (9722), and the cardinality limb to the near-verbatim line "Each relationship between concepts should be annotated with 'cardinality indicators', which indicate the number of potential instances of each concept that can be involved in the relationship" (9731-9733).

## Quote-to-line check (fence = pm.txt lines 9406-9760 only)

| Extracted phrase | Line(s) in fence | Holds? |
|---|---|---|
| "specialisation" | 9710-9713 "UML allows for the representation of the following types of relationships ... Specialisation: that is, when concept A is a type of concept B" | yes |
| "aggregation" | 9715-9716 "Aggregation: that is, when concept A is a part of concept B" | yes |
| "composition" | 9716 and 9719-9721 "Composition can be used to model a stronger type of aggregation" | yes |
| "association" | 9722-9728 "Association: that is, when concept A is related to concept B" | yes |
| "carries no cardinality" | 9731-9733 cardinality indicators required ("should be annotated") | yes |
| "The source's vocabulary for relations is a small named set" | 9710-9728 — the three relationship types are enumerated as a closed named set | yes (paraphrase of the enumeration, not a literal quote) |
| "each relationship annotated with cardinality indicators" | 9731-9733, near-verbatim | yes |
| "Not yet a candidate" | derived consequence of failing 9731-9733's stated "should be annotated" requirement | yes (consequence of a line, not a new claim) |

## Fence discipline

- No element of the item rests on anything outside 9406-9760. Notably the item did not pull in the ontological-mapping correspondence list (9629-9646: equivalent / subsumes / intersects), OCL constraints (9754-9756), or the language recommendation (9690-9697) — it stays inside the "types of relationships + cardinality" material the section supplies.
- The only non-literal element is the phrase "small named set" and the screening verdict "Not yet a candidate"; both are paraphrases of material present verbatim (9710-9728 enumerated types; 9731-9733 cardinality requirement), not additions of new substance.
- Nothing was checked outside the fence; the artifact under review was not read as evidence.

- evidence used: /tmp/opencode/mma-gate/pm.txt lines 9406-9760 (PM §6.2.4 "What should an ontology contain", read at lines 9690-9733 for the relation types and cardinality rule); extracted item as given, row C10
- basis: the cited source pointer itself (pm.txt §6.2.4, lines 9406-9760) — the work is traceable line-by-line to the declared pointer
