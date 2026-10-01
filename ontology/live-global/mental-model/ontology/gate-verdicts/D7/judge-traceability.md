# Judge verdict — D7 traceability

- judge: judge-traceability
- verdict: FAIL
- reason: The two-part test, the three supporting tests and the standing limit each trace to a specific fenced line, but the decision point's own question ("does this ontology do its job?") and its option set ("pass / revise / not yet") rest on no line in any cited pointer — and the only evaluation line in the fence states a different criterion (extension required vs. already answerable), not a graded pass/revise/not-yet scheme.
- evidence used: the decision point as presented; fenced pointer 1 (uschold-gruninger-1996-method.md L138–167); fenced pointer 2 (uschold-gruninger-1996-method.md L182–201); fenced pointer 3 (p96.txt L1091–1146). No other file, line, artifact or verdict read.
- basis: U96 §6/§6.4/§6.8 as transcribed in the cited pointers (P96 §6.4, Fig. 6) — the only permitted source of truth for this check.

## Quote-to-line check

TRACEABLE:

1. Two-part test — "can it represent the question in its terminology, and can it characterise the answers with its axioms and definitions."
   Pointer 1 L144–145: "An ontology must be able to represent these questions using its terminology, and be able to characterise the answers to these questions using the axioms and definitions."
   Corroborated verbatim at pointer 3 L1094–1095. Exact.

2. Supporting test — "the question set is stratified, not all lookups."
   Pointer 1 L160–163: "Ideally, the competency questions should be defined in a stratified manner, with higher level questions requiring the solution of lower level questions. It is not a well-designed ontology if all competency questions have the form of simple lookup queries".
   Corroborated at pointer 3 L1107–1110. Exact.

3. Supporting test — "each question carries a rationale and/or a decomposition."
   Pointer 3 L1113 ("specify the rationale for the question") + L1131 label "(Decomposition)" + L1136–1138 ("specify the rationale for the question ... and/or specify the decomposition of the question").
   Condensed at pointer 1 L165–167 (Figure 6: "(Rationale)" and "What do we need to know in order to answer the question?"). The "and/or" is literal only at pointer 3. Traceable.

4. Supporting test — "the answer is determined — all models of the axioms plus ground instances agree on the extension of a predicate."
   Pointer 2 L186–189: "we must define the conditions under which the solutions to the questions are complete ... T_ontology is the set of axioms in the ontology, T_ground is a set of ground literals (instances)"; L196–197: "All models of T_ontology ∪ T_ground agree on the extension of some predicate P."
   Note of record: that sentence sits inside a transcriber's note about an unreliable glyph layer, so the printed theorem forms themselves are not in the fence. "Determined" is the judge's gloss for the completeness theorem, not a quoted term. Still traceable to L186–197.

5. Standing limit — "a set of competency questions constrains the design space without determining a design; there is no single ontology for a set of questions."
   Pointer 3 L1139–1142: "The competency questions ... are the mechanism for characterising the ontology design search space. The questions serve as constraints on what the ontology can be, rather than determining a particular design with its corresponding ontological commitments. There is no single ontology associated with a set of competency questions." Exact.

6. Gloss — "'Adequate' is not 'the one right answer.'" Not a quote from the source; a restatement of pointer 3 L1142. Acceptable as a gloss, not counted as a cited line.

NOT TRACEABLE:

7. Options — "pass / revise / not yet."
   No occurrence of "pass", "revise", or "not yet" as an outcome scheme in any fenced line. The only adequacy evaluations in the fence are:
   - pointer 1 L151–153 / pointer 3 L1100–1102: "This also provides an initial evaluation of the new or extended ontology; the evaluation must determine whether the proposed extension is required or whether the competency questions can already be answered by existing ontologies."
   - pointer 2 L199–201: "Completeness theorems can also provide a means of determining the extendibility of an ontology ... Any extension to the ontology must be able to preserve the completeness theorems."
   Both are required/not-required and extendibility/preservation tests. Neither is a three-way graded scheme, and neither licenses "revise" as an outcome. Pointer 3 L1143–1144 ("used to evaluate the ontological commitments that have been made to see whether the ontology meets the requirements") is likewise a meets/does-not-meet criterion.
   The option set is the operative content of a decision point, and it rests on no fenced line — and it departs from the criterion the source does state.

8. Question — "does this ontology do its job?"
   The phrase appears in no fenced line. The nearest support is pointer 1 L151 / pointer 3 L1100 ("provides an initial evaluation of the new or extended ontology") and pointer 3 L1143–1144 ("meets the requirements") — an evaluation step, but not this framing, and not a basis for the graded options at item 7.

## Scope of the FAIL

Narrow and specific: items 1–6 (the two-part test, the three supporting tests, the standing limit) trace exactly to cited lines. The FAIL is carried by items 7–8 only — the untraceable option set and the untraceable question framing. A revision that re-grounds the options on pointer 1 L151–153 / pointer 3 L1100–1102 and pointer 2 L199–201 (a required/not-required + extendibility-preserved criterion) would make this item traceable.
