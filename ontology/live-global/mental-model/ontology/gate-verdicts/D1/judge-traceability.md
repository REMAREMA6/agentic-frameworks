# Judge verdict — D1 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: The decision point's load-bearing claims each trace to a specific line of the cited pointers — the three options to U96 extract line 61 ("provisionally categorise it for inclusion or exclusion, or note it as a borderline case"), the bounded refusal to U98 extract lines 56-60 ("This does not mean they cannot be used in the project. It does mean that the meaning of such words in the context of their use will have to be related to the terms in the ontology all of whose meanings are shared"), and the recorded gap to U96 line 61 plus the absence of any procedure for the borderline case through line 68.

## Quote-to-line check (fence only)

| Extracted element | Quoted phrase | Line in fence | Result |
|---|---|---|---|
| Options | "include / exclude / **borderline**" | uschold-gruninger-1996-method.md:61 — "provisionally categorise it for inclusion or exclusion, or note it as a borderline case" | EXACT |
| Outcome (bounded refusal) | "the word may still be used in the project provided its local sense is related to the ontology's shared terms" | uschold-king-moralee-zorgios-1998-enterprise.md:56-60 | NEAR-VERBATIM |
| Question | "does this candidate belong in the ontology?" | uschold-king-moralee-zorgios-1998-enterprise.md:41 ("assigned priorities indicating the importance of including them in the ontology") and :54-56 ("The ultimate criterion is the judgement of what concepts are likely to be sufficiently important … to be included in the ontology") | faithful paraphrase of a cited line |
| Trigger | "from brainstorming" | uschold-gruninger-1996-method.md:48-50; uschold-king-moralee-zorgios-1998-enterprise.md:36-37 | EXACT |
| Trigger | "from another model's artefacts" | uschold-gruninger-1996-method.md:52-54 — "another corpus of knowledge may need to be consulted to ensure adequate coverage" | ONE-STEP INSTANTIATION — no line says "another model's artefacts" |
| Trigger | "or from a request" | uschold-gruninger-1996-method.md:62 — "determined mainly by reference to a previously agreed requirements document" | ONE-STEP INSTANTIATION — no line says "a request" |
| Outcome | "admitted, refused, or parked" | uschold-gruninger-1996-method.md:61 and :63 ("keep notes to record such decisions for future reference") | restatement of cited lines |
| Gap | "The source names 'borderline case' and stops." | uschold-gruninger-1996-method.md:61 names it; lines 62-68 give no procedure for it | VERIFIED BY FENCE + ABSENCE |
| Gap | "to record it" | uschold-gruninger-1996-method.md:63 | EXACT |
| Gap | "and escalate" | uschold-gruninger-1996-method.md:62 + :63 (decided by reference to an agreed requirements document, noted for future reference) | ONE-STEP INSTANTIATION — "escalate" is not a word in the fence |
| Gap | "not to invent a threshold" | No threshold appears anywhere in the fence; the stated criteria are judgement (uschold-king-moralee-zorgios-1998-enterprise.md:55) and the requirements document (uschold-gruninger-1996-method.md:62) | consistent with fence (negative claim) |

## Named rests-on-no-line

Three phrases rest on no line verbatim: "from another model's artefacts", "from a request", and "escalate". Each is a one-step workspace-vocabulary instantiation of an adjacent cited line (U96:52-54, U96:62, U96:62-63 respectively) rather than an unattributed invention, and none of the three carries load — the decision point stands unchanged with only "from brainstorming", which is exact. Recorded here so the instantiation is visible, not because it breaks traceability.

## Pointers that bear nothing on this decision point

Pointers 4 and 5 (mobmas-tran-2005 §6.2.4 and pm.txt §6.2.4) are about Application ontology taxonomy, MAS vs Resource ontology kinds, semantic correspondences and ontology notation. Neither says anything about an in-scope decision, so D1 does not rest on them. Their presence is surplus, not error.

- evidence used: the five fence ranges only (uschold-gruninger-1996-method.md:44-68 and :138-167; uschold-king-moralee-zorgios-1998-enterprise.md:31-60; mobmas-tran-2005-ontology-model.md:41-71; pm.txt:9406-9760)
- basis: the mental model governing D1 — the ontology-method extracts themselves (Uchold & Grüninger 1996, Uchold/King/Moralee/Zorgios 1998, MOBMAS 2005), as cited by the decision point. The artifact under review was not used as evidence.
