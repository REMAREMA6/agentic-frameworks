# Gate verdict — D8 traceability

- judge: judge-traceability
- question: does the extracted item trace back to a specific line in its cited source pointer?
- verdict: PASS
- reason: Every load-bearing part of the item is quote-to-line traceable in the fence — the requiredness test to L152-153, the completeness-preservation test to L199-201, the core/extension-characterisation test to L176-178, and the "forms are not reproducible" note to the transcriber's note at L194-197; the question itself is a faithful paraphrase of L132-133 ("Any proposal for a new ontology or extension to an ontology...") plus L199-200 ("a means of determining the extendibility of an ontology").

## Quote-to-line check

| Item phrase | Fence line | Status |
|---|---|---|
| "may this addition go into the existing ontology?" | L132-133 (proposal for a new ontology or extension), L199-200 (determining the extendibility of an ontology), L200-201 (Any extension ... must be able to preserve) | paraphrase, traced |
| test (1) "is it required — can existing ontologies already answer these questions" | L152-153: "the evaluation must determine whether the proposed extension is required or whether the competency questions can already be answered by existing ontologies" | near-verbatim, traced |
| test (2) "does it preserve the completeness theorems" | L199-201: "Completeness theorems can also provide a means of determining the extendibility of an ontology ... Any extension to the ontology must be able to preserve the completeness theorems" | near-verbatim, traced |
| test (3) "core/extension relationships explicitly characterised where a shared core and extensions coexist" | L176-178: "there may be a common core ontology that is shared, while different groups use extensions specific to their applications. If this is the case, it is necessary to explicitly characterise the relationships between the core and the different extensions" | near-verbatim, traced |
| order of the three tests | L152-153 (requiredness, as the initial evaluation of a new or extended ontology) precedes L176-178 (core/extensions) which is invoked by L199-201 as the setting for extendibility; the order is consistent with the source's own sequencing §6.4 -> §6.7 -> §6.8 | consistent, traced |
| "completeness-theorem forms are not reproducible from the material" | L194-197 transcriber's note: "the four theorem forms ... are not reproduced here because the glyph layer is unreliable" | traced |

## Flagged gap (recorded, not disqualifying)

- "characterisation theorems are named but never explained" rests on no line in the fence. The phrase "characterisation theorems" does not occur in U96 §6/§6.7/§6.8, and L189-192 in fact *do* explain the symbols (T_ontology, T_ground, Q, $). The nearest fence support for a truncation reading is the section label at L171 ("§6.7 Specification of formal axioms" **(closing)**), which shows that section is excerpted as a closing fragment. I record this as an unsupported sub-clause of the note; it is a caveat about the extract's own fidelity, not part of the decision point's test order, which traces line-by-line.

- basis: the cited source pointer only — /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md L138-167, L169-180, L182-201. No other file, artifact, or judge verdict was read.
