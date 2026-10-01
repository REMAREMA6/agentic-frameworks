# Judge verdict — C4 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: Every quoted phrase of the C4 cue and expert action maps to a specific line inside the fence — "semantic overlap ... with other work areas" to p96.txt:771; "go first" to p96.txt:771 and uschold-gruninger-1996-method.md:67-68 ("identify which work area to tackle first"); "mistakes ... propagate" to p96.txt:772-773 ("mistakes lead to more re-work"); "order set by re-work exposure, not apparent importance" to p96.txt:773 ("If there is little overlap between work areas, work on them in any order") with uschold-gruninger-1996-method.md:68 ("to minimise likelihood of re-work").
- evidence used: the two fenced source ranges only — /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md lines 44-68 (U96 §2 / paper §5.1 "Scoping") and /tmp/opencode/mma-gate/p96.txt lines 757-843 (P96 §5.2.1 "Deciding what to do next"). No other file, artifact, or verdict was read.
- basis: Uschold & Gruninger 1996 method paper as recorded in the two cited fence ranges (U96 extract §2 Scoping; P96 §5.2.x "Deciding what to do next", "Work areas" paragraph).

## Quote-to-line check

Cue — "Work areas have semantic overlap with one another."
- p96.txt:770-773 ("Work areas / Address each work area in turn. Start with work areas that have the most semantic overlap with other work areas.") — direct support.
- uschold-gruninger-1996-method.md:66-67 ("identify semantic cross-references between the areas; i.e. concepts that are likely to refer to or be referred to by concepts in other areas") — second, independent support in the same fence.

Expert action — "These areas go first;"
- p96.txt:771 "Start with work areas that have the most semantic overlap with other work areas."
- uschold-gruninger-1996-method.md:67-68 "This information can be used to help identify which work area to tackle first to minimise likelihood of re-work."

Expert action — "mistakes there propagate."
- p96.txt:772-773 "These are the most important to get right in the first place, because mistakes lead to more re-work." — "propagate" is the re-work chain stated in the line itself; not an added claim.

Expert action — "Order is set by re-work exposure, not by apparent importance."
- p96.txt:773 "If there is little overlap between work areas, work on them in any order." — the ordering criterion is overlap/re-work exposure, and explicitly arbitrary otherwise; "not by apparent importance" is the negation this line carries.
- uschold-gruninger-1996-method.md:68 "to minimise likelihood of re-work" — re-work as the ordering objective.

No phrase in the extracted item rests on a line outside the two fenced ranges; no untraceable claim found.
