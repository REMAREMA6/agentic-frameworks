# Judge verdict — S6
- judge: judge-traceability
- verdict: FAIL
- reason: Two of the three strategy clauses trace to exact lines (U96 line 64, U98 lines 41–43) and "Applies when: Scoping" traces to U96 line 44, but the bolded load-bearing clause "score importance **separately** from admissibility" rests on no line in either fence — U98 line 41 defines the priority as "the importance of including them in the ontology" (importance expressly measured by inclusion, i.e. coupled to admissibility), and U96 lines 44–68 contain no importance/priority scoring at all; the cited lines give only sequence, not independence of the two judgements.
- evidence used: /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md lines 44-68 (U96 §2 / paper §5.1 "Scoping"); /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-king-moralee-zorgios-1998-enterprise.md lines 31-60 (U98 §2 / paper §1.5.1). The artifact under review (cue-strategy-model.md row S6) was not treated as evidence. No file, line, or verdict outside the fence was read.
- basis: the cited source pointers themselves — the item is judged only against whether each quoted phrase maps to a specific line in the fenced extracts; the cue-strategy model is the artifact under review, not the yardstick.

## Quote-to-line check (fence only)

| Item phrase | Source line | Verdict |
|---|---|---|
| "Group potential synonyms together" | U96 L64: "group similar terms and potential synonyms together for further consideration" | traces |
| "drop near-synonymous duplicates" | U98 L42–43: "many terms were discarded and duplicates (i.e. nearly synonymous terms) were removed" | traces |
| "score importance" (partial) | U98 L41: "the terms were assigned priorities indicating the importance of including them in the ontology" | traces (importance only; no separateness) |
| "**separately** from admissibility" | no line in U96 L44–68 or U98 L31–60 states the two judgements are made separately, independently, or are to be kept apart | does NOT trace |
| "Applies when: Scoping" | U96 L44: "## 2. Scoping — brainstorming, and when the group is not enough" | traces |

## Why "separately" fails the traceability test

1. U98 L41–43 reads: "the terms were assigned priorities indicating the importance of **including** them in the ontology. At this point many terms were discarded and duplicates … were removed." The priority measure is *defined* by reference to inclusion, so the line couples importance to admissibility rather than separating them. "Separately" is the opposite of what this line says.
2. U96's fence range carries the admissibility work only: L61–62 "provisionally categorise it for inclusion or exclusion, or note it as a borderline case. This was determined mainly by reference to a previously agreed requirements document." There is no importance or priority scoring anywhere in U96 L44–68, so no U96 line can supply the importance-side, let alone its independence.
3. The strongest available support is **ordering** (assign priorities → then discard duplicates), not criterion independence. Sequential steps do not establish that the importance score is made separately from the admissibility judgement. Converting a temporal sequence into a methodological separation is the agent's inference, not a cited line.
4. The word "separately"/"separate" appears nowhere in either fenced range.

Because the emphasised word is the distinctive, non-obvious part of the strategy and cannot be traced to a specific line, the item as written departs from its cited source pointers.

Remedy (for the acting agent, not a ruling): drop the "separately" clause, or re-cite a source that states the two criteria are independent. The remaining two clauses and the "Scoping" trigger are supported as checked above.
