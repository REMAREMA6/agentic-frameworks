# Judge verdict — S6 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- question: does the extracted item trace back to a specific line in its cited source pointer?
- source pointer (fence): `/home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md` lines 44-68 (U96) and `/home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-king-moralee-zorgios-1998-enterprise.md` lines 31-60 (U98)
- item under review: repaired row S6 of `ontology/mental-models/ontology-manager/cue-strategy-model.md`

## reason

Every clause of the item maps to a specific line inside the fences; nothing in the row rests on unquoted text.

- "Trigger: Scoping." — U96 line 44 is the section heading `## 2. Scoping — brainstorming, and when the group is not enough`; the same §2 block carries the sub-headings `**§5.1 Scoping — Brainstorming**` (line 46) and `**§5.1 Scoping — Grouping**` (line 56), which is exactly the `U96 §2 (§5.1)` pointer as cited. U98's §2 heading at line 31 reads `## 2. Scope — the inclusion criterion` and its sub-heading at line 33 reads `**§1.5.1 Scope**`, matching the `U98 §2 (§1.5.1)` pointer as cited.
- "Group potential synonyms together" — U96 line 64, verbatim: `group similar terms and potential synonyms together for further consideration`. This line alone supports the phrase.
- "drop near-synonymous duplicates" — U98 lines 42-43, verbatim: `At this point many terms were discarded and duplicates (i.e. nearly synonymous terms) were removed.` Both the dropping and the "near-synonymous" gloss are in the fenced text.
- "score importance" — U98 lines 41-42, verbatim: `Within each work area, the terms were assigned priorities indicating the importance of including them in the ontology.` The priority-assignment for importance is the scoring step.

The two cited pointers are also structurally correct against the fences: U96 lines 44-68 do contain the `§5.1` material the row cites (lines 46, 56), and U98 lines 31-60 do contain the `§1.5.1` material the row cites (line 33). Each of the three strategy clauses and the trigger has a named line; no clause needed inference beyond the quoted words.

- evidence used: U96 lines 40-71 (of which the fenced 44-68 was relied on) and U98 lines 28-62 (of which the fenced 31-60 was relied on); nothing else was read.
- basis: the two fenced ranges above, and the statement that nothing outside them was consulted — the containing table file, other extracts, and other judges' verdicts were not opened.
