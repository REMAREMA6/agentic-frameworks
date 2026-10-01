# Judge verdict — S17

- judge: judge-traceability
- verdict: PASS
- reason: Every clause of the strategy resolves to a specific line of P96 (p96.txt) lines 759-769 — "do not commit to any particular meta-ontology" (759), "let the careful consideration of the concepts and their interrelationships determine the requirements for the meta-ontology" (762-763), "use words and phrases in a consistent manner where appropriate" (763-764), "The meta-ontology must be determined before coding begins" (767-768), "it can be constrained by the representation language chosen" (768-769) — and the apply-condition resolves to 759-761 with the phase limit at 767 ("applies only to the informal capture phase").
- evidence used: p96.txt lines 757-843 (fence 2); uschold-gruninger-1996-method.md lines 69-96 (fence 1); the extracted row S17 text as given.
- basis: uschold-gruninger-1996-method (1996), "Ontologies: principles, methods and applications", as recorded in the two cited source pointers.

## Quote-to-line check (primary pointer, p96.txt)

| Item phrase | Line | Source text | Verdict |
|---|---|---|---|
| "Defer the meta-ontology" | 759 | "Initially, do not commit to any particular meta-ontology." | traced |
| "during capture" | 767 | "this guideline applies only to the informal capture phase" | traced |
| "let the concepts and their interrelationships determine its requirements" | 762-763 | "Instead, let the careful consideration of the concepts and their interrelationships determine the requirements for the meta-ontology." | traced (near-verbatim) |
| "keep word usage consistent meanwhile" | 763-764 | "use words and phrases in a consistent manner where appropriate (e.g. role, entity, relationship, type, instance)." | traced; source qualifier "where appropriate" is dropped in the item, "meanwhile" supplied by the surrounding deferral clause — paraphrase, not invention |
| "but settle it before coding begins" | 767-768 | "The meta-ontology must be determined before coding begins" | traced (near-verbatim) |
| "constrained by the representation language" | 768-769 | "also, it can be constrained by the representation language chosen." | traced (near-verbatim) |
| Applies when: "Pressure to fix the vocabulary early." | 759-761, 767 | "Doing so may constrain thinking and potentially lead to inadequate or incomplete definitions. Also, if it ends up being wrong, many definitions may have to be re-done." + "applies only to the informal capture phase" | traced; condition is the inducement the guideline answers |

No clause of the item rests on a line absent from the fence.

## Notes on the second pointer (not grounds for FAIL)

- Extract file lines 77-81 (§5.2.1) carry only the "Initially, do not commit to any particular meta-ontology ... constrain thinking ... inadequate or incomplete definitions" clause. The concepts/interrelationships, consistent-word-usage, before-coding, and representation-language-constrained clauses are absent from that extract and resolve solely to the primary pointer P96 lines 762-769. The item's cited pointer set therefore does cover the full claim, but it is the primary source, not the extract, that carries the strategy's operative content.
- Section label mismatch observed, not scored here: the item cites "§5.2.1" while the paper's heading at p96.txt line 757 reads "5.2.7 Deciding what to do next"; the guideline text nonetheless sits at lines 757-769 inside the cited fence. Whether the label is accurate is a veracity question, not a traceability one.
- Extract line 81 renders the paper's "many definitions may have to be re-done" as "[terms would have to be re-worked]" — a lossy variant in the extract, again a veracity matter, not a traceability failure.
