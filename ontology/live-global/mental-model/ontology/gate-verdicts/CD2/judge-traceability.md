# Judge verdict — CD2 (cognitive demand row 2, Ontology Manager mental model)

- judge: judge-traceability
- verdict: PASS
- reason: every clause of the demand cell traces to a specific line inside the declared source pointers — U96 L61-62 (three-valued inclusion/exclusion/borderline call, determined "mainly by reference to a previously agreed requirements document") and L38-44/L44 (scoping is the first of the four phases, so "made early"); M L37-43 ("a taxonomy of ontology has been presented... four types of ontology based on their level of generality") with L45-47 ("only Application ontologies need to be defined and used") for "filtered first by level of generality"; U98 L41-42 ("the terms were assigned priorities indicating the importance of including them in the ontology") read against L54-56 ("The ultimate criterion is the judgement of what concepts are likely to be sufficiently important to the Enterprise Project AND be capable of a common agreement on their meaning") for the importance score on an axis separate from admissibility and for the two conjunctive halves; U98 L56-58 ("Many words in common use in enterprise management have been judged to have no sufficiently widely recognised or acceptable meaning to be included in the ontology") for the agreement half removing the ubiquitous words.
- evidence used: the extracted item's demand cell as given in the prompt; pointer 1 uschold-gruninger-1996-method.md L44-68 (read L35-79 for the cited §2/§5.1 Scoping block); pointer 2 uschold-king-moralee-zorgios-1998-enterprise.md L31-60; pointer 3 mobmas-tran-2005-ontology-model.md L33-71; pointer 4 pm.txt L9437-9448; pointer 5 pm.txt L11783-11792. No other file, line, artifact or judge verdict was read.

## Clause-by-clause trace

| Claim in the demand cell | Traced to | Verdict |
| --- | --- | --- |
| "Is this concept in scope?" | U98 L31 heading "Scope — the inclusion criterion"; U98 L41-42 "the importance of including them in the ontology"; U96 L61 "provisionally categorise it for inclusion or exclusion" | traced |
| "Inclusion is a three-valued call" | U96 L61-62 "provisionally categorise it for inclusion or exclusion, or note it as a borderline case" — exactly three values | traced (exact) |
| "made early" | U96 L38-39 "We consider the following four phases in turn: scoping, producing definitions, review and development of a meta-ontology"; L41-42; L44 "§2. Scoping" — scoping is phase one | traced |
| "against a requirements document" | U96 L62 "This was determined mainly by reference to a previously agreed requirements document" | traced (verbatim) |
| "filtered first by level of generality" | M L37-38 "a taxonomy of ontology has been presented. This taxonomy defines four types of ontology based on their level of generality"; M L45-47 "only Application ontologies need to be defined and used" (the filter on that axis) | traced; note "first" is the presentational order of M §2 (taxonomy, then only-Application), not an explicit temporal claim in the source |
| "scored for importance on an axis separate from admissibility" | U98 L41-42 "the terms were assigned priorities indicating the importance of including them" (a priority score inside each work area) vs U98 L54-56 "The ultimate criterion is..." (a different, jointly-framed test) — the source stages the two apart | traced; "separate" is a structural reading of that staging, carried by the lines rather than stated as a term |
| "The admission test has two conjunctive halves: sufficient importance, and capacity for common agreement on meaning" | U98 L54-56 "sufficiently important to the Enterprise Project **and** be capable of a common agreement on their meaning" | traced (exact) |
| "The agreement half is what removes the ubiquitous words" | U98 L56-58 "Many words in common use in enterprise management have been judged to have no sufficiently widely recognised or acceptable meaning to be included in the ontology" — the stated cause of exclusion is recognised/acceptable meaning, i.e. the agreement half of L55-56 | traced (exact) |

## Claims resting on no fence line

None. No clause of the demand cell required a line outside the declared pointers.

## Scope of this verdict

- Pointers 4 and 5 (pm.txt L9437-9448 MAS vs Resource Application ontologies; pm.txt L11783-11792 belief conceptualisation holding check) were read and carry no clause of this demand cell; the demand cell is carried by pointers 1-3. This is noted as a distribution fact, not a defect: the pointer set is a row-level pointer list and the other columns of the row (C1, C5, S6-S10, D1, J3, J10) are out of my question.
- The only two places where the cell compresses rather than quotes are "first" (order of M §2) and "separate" (staging across U98 L41-42 and L54-56). Both are readings the cited lines carry; neither departs from or contradicts any cited line.
- This verdict answers only traceability. It makes no claim about truth, importance, relevance, or whether the work is real cognition.

- basis: the workspace's declared domain brain for this model — the Ontology Manager mental model at /home/lordwhitefire/agentic-frameworks/ontology/mental-models/ontology-manager/mental-model.md, judged for traceability against the source pointers its row cites: the Uschold & Gruniger 1996 and Uschold, King, Moralee & Zorgios 1998 extracts and the MOBMAS 2005 methodology extract with the primary MOBMAS text, as held in /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/ and /tmp/opencode/mma-gate/pm.txt.
