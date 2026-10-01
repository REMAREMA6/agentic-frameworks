# Judge verdict — CD7 (cognitive demand row 7 of 11)
- judge: judge-traceability
- verdict: PASS
- reason: Every claim in the demand cell traces to a specific fenced line — two-part adequacy to U96 extract lines 144-145 / P96 1094-1095; the "are we done" evaluation framing to extract 151-153 / P96 1139-1144; stratification and anti-lookup to extract 160-163 / P96 1107-1110; rationale-and/or-decomposition to P96 1113 and 1136-1138 (extract 165-167); completeness as model-agreement on a predicate's extension to extract 186-192 and 197.
- evidence used: /home/lordwhitefire/agentic-frameworks/ontology/mental-models/ontology-manager/gate-verdicts/CD7/judge-traceability.md (this artifact); the fenced source pointers listed below only. The artifact under review was not used as evidence.
- basis: U96 (Uschold & Gruninger 1996, *An Integrated Approach to Formal Ontology Methodology*) as transcribed in ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md and in /tmp/opencode/mma-gate/p96.txt; the workspace ontology-manager mental model is the governing brain, judged only for traceability to these cited lines.

## Quote-to-line check (fence only)

Fence pointer 1 — extract lines 138-167 (§6, §6.4):
- 144-145: "An ontology must be able to represent these questions using its terminology, and be able to characterise the answers to these questions using the axioms and definitions." → supports verbatim the two-part adequacy claim ("represent the question in its terminology", "characterise the answer with its axioms").
- 151-153: "This also provides an initial evaluation of the new or extended ontology; the evaluation must determine whether the proposed extension is required or whether the competency questions can already be answered by existing ontologies." → supports the "Are we done — is this ontology adequate?" demand framing.
- 160-163: "Ideally, the competency questions should be defined in a stratified manner, with higher level questions requiring the solution of lower level questions. It is not a well-designed ontology if all competency questions have the form of simple lookup queries; there should be questions that use the solutions to such simple queries." → supports "the question set must be stratified rather than nothing but lookups".
- 165-167 (Figure 6 description): "How do we use the solution to the question? (Rationale) ... What do we need to know in order to answer the question?" → supports "each question carrying a rationale and/or a decomposition".

Fence pointer 2 — extract lines 169-180 (§7, §6.7):
- 173-174: axiomatisations that "can represent a competency question and characterise its solutions ... are equivalent with respect to the question". Cited in the row's pointer set; the demand cell makes no separate claim resting on it, and no demand-cell claim departs from it. No untraced claim arises from this pointer.

Fence pointer 3 — extract lines 182-201 (§8, §6.8):
- 186-192: "we must define the conditions under which the solutions to the questions are complete ... the four theorem forms are set-theoretic entailment statements ... T_ontology is the set of axioms in the ontology, T_ground is a set of ground literals (instances), Q is a first-order sentence specifying the query in the competency question".
- 197: "All models of T_ontology ∪ T_ground agree on the extension of some predicate P." → supports "completeness means the answer is determined — all models agree on the extension of a predicate". The row's contrast "not that it is true" is the direct entailment-vs-truth reading of line 197's all-models-agree formulation; it is a paraphrase of that line, not an unsourced addition.
- 199-201 (extendibility) is not asserted in the demand cell; no untraced claim.

Fence pointer 4 — /tmp/opencode/mma-gate/p96.txt lines 1091-1146:
- 1094-1095: same two-part adequacy sentence as extract 144-145, confirming the transcription.
- 1107-1110: same stratification / anti-lookup rule as extract 160-163.
- 1113 and 1136-1138: "we want to specify the rationale for the question (which states how the answer to the question is used to answer more complex questions) and/or specify the decomposition of the question (in which we pose additional simpler questions which we must answer in order to answer the given question)." → supports "each question carrying a rationale and/or a decomposition" verbatim, including the "and/or" conjunction.
- 1133 (Figure 6 caption) and 1114-1130 (figure glyph block) corroborate the rationale/decomposition structure.
- 1139-1144: "The competency questions are used to evaluate the ontological commitments that have been made to see whether the ontology meets the requirements. There is no single ontology associated with a set of competency questions." → supports the adequacy-evaluation demand; the demand cell does not over-read "There is no single ontology" into a claim of unique solution.

## Claims resting on no fenced line
None. Each clause of the demand cell maps to at least one specific line inside pointers 1-4; no clause cites outside the fence or attributes a claim the fence does not make.
