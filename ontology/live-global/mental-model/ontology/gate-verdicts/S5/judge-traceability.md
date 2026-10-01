# Gate verdict — S5 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: Every clause of the strategy maps to a numbered step of the "Handling ambiguous terms" procedure in the fence — "Suspend the term" to 854, "as few technical terms as possible or only agreed ones / dictionaries, thesauri and glossaries" to 855-857, "label them neutrally (x1, x2, x3) … referred to neutrally" to 858-859, "which, if any, is important enough (usually one)" to 860-861, "choose a term for it, ideally avoiding the original ambiguous word" to 862-863 — and the trigger C2 "a term hiding several concepts" traces to 850-851; the pointer label is exact (line 844 heading "5.2.2 Reaching agreement").

## Quote-to-line check (fence = lines 844-901 only)

| Extracted phrase | Fence line | Verdict |
|---|---|---|
| "Suspend the term" | 854: "Suspend use of the term; it is too ambiguous." | traced |
| "define each candidate concept using as few technical terms as possible or only agreed ones" | 855-856: "Clarify the ideas by carefully defining each concept using as few technical terms as possible, or only those whose meaning is agreed" | traced |
| "consulting dictionaries, thesauri and glossaries" | 856-857: "consult the dictionary, thesauri, and/or other technical glossaries." | traced |
| "label them neutrally (x1, x2, x3) so they can be referred to neutrally" | 858-859: "give these definitions meaningless labels such as x1, x2, x3, etc. so they can be conveniently referred to in a neutral way." | traced (label gloss "neutral" compresses 858-859; the x1/x2/x3 tokens and the neutral-reference purpose are both in the fence) |
| "decide which, if any, is important enough (usually one)" | 860-861: "Determine which, if any of the concepts are important enough to be in the ontology (usually one)." | traced |
| "then choose a term for it, ideally avoiding the original ambiguous word" | 862-863: "Choose a term for the concept, ideally avoiding the original ambiguous term (e.g. 'thing' rather than entity or object)." | traced |
| "**Strip the ambiguous word.**" (strategy label) | 850-851: "the term itself gets in the way of a shared understanding" | traced as a coined label for the procedure named at 852-853; not a quotation |
| "Applies when: C2 — a term hiding several concepts." | 850-851: "some highly ambiguous terms are identified as corresponding with several closely related, but different concepts"; 852-853: "In the above special case where a term has many possibly meanings" | traced ("C2" is the extractor's condition code, not a source token) |

## Caveats (do not overturn the verdict, but the record must carry them)

1. Two elements are the extractor's own words, not source wording: the strategy label "**Strip the ambiguous word.**" and the condition code "C2". Both are naming devices for content the fence states in its own words (850-853), so neither adds an unsourced instruction. No clause of the strategy rests on a line the fence does not contain.
2. The extract's step order matches the source's steps 1-5 exactly, so the sequence is likewise traced. The worked example (864-878, Enterprise Ontology) and the Guidelines (880-893) are in the fence but unused by the extract; the extract drops no step.
3. "usually one" is a parenthetical the source itself supplies at 861 — it is not the extractor's inference.

## If this row is reused

Usable as written. If a reader could mistake the label for quoted source text, it can be marked as the extractor's, e.g. Strategy: "**Strip the ambiguous word** (extractor's label): suspend the term, define each concept with fewest/agreed technical terms, label x1/x2/x3 neutrally, keep the important one, then rename avoiding the original term (lines 854-863)."

- evidence used: /tmp/opencode/mma-gate/p96.txt lines 844-901 (read only this range; no other file consulted; the artifact under review was not used as evidence)
- basis: P96 §5.2.2 "Reaching agreement" — the declared source pointer for this row; the mental model is the cited source's own guidance on handling ambiguous terms
