# Judge verdict — E40
- judge: judge-traceability
- verdict: PASS
- reason: Every quoted phrase of the extracted item is present at a specific line inside the fence — the "How do we use the solution to the question? (Rationale)" node at p96 L1115–1116 (and U96 L165), the "(Decomposition)" node at p96 L1130–1131, the "input data / assumptions / constraints / query" list at p96 L1120–1123 (and U96 L165–167), the decomposition gloss "in which we pose additional simpler questions which we must answer in order to answer the given question" at p96 L1136–1138, and the "rationale ... and/or ... decomposition" connective at p96 L1113 + L1136 that the item's "Either half will serve" reading rests on.
- evidence used: the two cited source pointers only — ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md L138–167, and /tmp/opencode/mma-gate/p96.txt L1091–1146. Nothing else was read or cited.
- basis: cited source lines of U96 §6 "Informal competency questions" (extract) and P96 §6.4 "Informal competency questions" + Fig. 6 (paper text).

## Quote-to-line check

| # | Phrase in extracted item | Traced to | Verdict |
|---|---|---|---|
| 1 | "How do we use the solution to the question? (Rationale)" | p96 L1115 "How do we use the solution to the question?" + L1116 "(Rationale)"; corroborated U96 L165 "*How do we use the solution to the question? (Rationale)*" | traced |
| 2 | "given input data, assumptions, constraints and a query" | U96 L165–167 "given *input data*, *assumptions*, *constraints*, and a *query*"; corroborated p96 Fig. 6 L1120–1123 "* Given input data / * Assumptions / * Constraints / * Query" | traced |
| 3 | "What do we need to know in order to answer the question? (Decomposition)" | p96 L1130 "What do we need to know in order to ansxver the question?" + L1131 "(Decomposition)"; the un-typo'd "answer" form is at U96 L167 "*What do we need to know in order to answer the question?*" | traced (p96 L1130 carries an OCR artifact "ansxver"; the extract's "answer" is supported by U96 L167) |
| 4 | "we pose additional simpler questions which we must answer in order to answer the given question" | p96 L1136–1138 "specify the decomposition of the question (in which we pose additional simpler questions which we must answer in order to answer the given question)" — verbatim | traced (P96 only; U96 L167 stops at the question text) |
| 5 | rationale "and/or" decomposition | p96 L1113 "we want to specify the rationale for the question" + L1136 "and/or specify the decomposition of the question" | traced |
| 6 | "Either half will serve; the source accepts rationale and/or decomposition" | the literal connective "and/or" at p96 L1136 (item restates it as "rationale and/or decomposition"); the disjunction is the connective's own reading, not an added requirement | traced (interpretive gloss of a cited connective, self-flagged as such) |
| 7 | framing "A well-formed competency question carries its own rationale and/or its own decomposition" | the carrying of rationale/decomposition is p96 L1113 + L1136; the anti-lookup framing it opposes is p96 L1108–1109 / U96 L160–163 ("It is not a well-designed ontology if all competency questions have the form of simple lookup queries; there should be questions that use the solutions to such simple queries") | traced |

## Notes on what is NOT claimed beyond the fence
- No claim in the item rests on a line outside L138–167 (U96) or L1091–1146 (p96). The item cites no source line that does not say what is attributed to it.
- "well-formed" is the extract's own editorial adjective; the substantive requirement behind it (a CQ must do more than look up, and must carry rationale and/or decomposition) is at p96 L1108–1109 and L1113/L1136 respectively, so no unsupported content is smuggled in by the adjective.
- The extract's "Figure 6" attribution matches p96 L1110 ("Consider Figure 6, which illustrates the structure of a competency question") and L1133 ("Figure 6 Stratification of competency questions"), and U96 L165 ("**Figure 6** (as labelled in the source)").
- This verdict answers traceability only. It does not judge whether the item is true, important, or relevant.
