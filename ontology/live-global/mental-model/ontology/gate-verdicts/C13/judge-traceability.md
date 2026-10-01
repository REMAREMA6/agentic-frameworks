# Gate verdict — C13
- judge: judge-traceability
- question: Does the extracted item trace back to a specific line in its cited source pointer?
- verdict: PASS
- cited source pointer: ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md lines 169-180 (U96 §7 / paper §6.7)
- lines checked: 169-180 (fence), quote-to-line check on every quoted phrase
- reason: Both halves of the item trace to one specific line, 174 (with 173 as its antecedent clause), which states "axiomatisations can represent a competency question and characterise its solutions, then they are equivalent with respect to the question, and any comparison must use other criteria."

## Phrase-by-phrase trace

| Item phrase | Source line | Verdict |
|---|---|---|
| "represent the question" | 173 — "axiomatisations can represent a competency question" | traceable (source specifies "competency question"; the item's generic "the question" is the same referent within §6.7) |
| "characterise its solutions" | 173 — "and characterise its solutions" | traceable, near-verbatim |
| "Two candidate axiomatisations" | 173-174 — plural "axiomatisations ... then they are equivalent with respect to the question" (the equivalence is a comparison between two axiomatisations); 171 header "Specification of formal axioms" | traceable to the plural subject and the pairwise comparison; "candidate" is a light restatement of axiomatisations under specification, not an added claim |
| "Equivalent with respect to the question" | 174 — "then they are equivalent with respect to the question" | traceable, verbatim |
| "that ground of comparison is exhausted" | 174 — "any comparison must use other criteria" (the question-based ground of comparison is no longer usable) | traceable, a faithful restatement, no added claim |
| "Change the grounds" | 174 — "any comparison must use other criteria" | traceable, the imperative form of the same sentence |

## Claims resting on no line in the fence
None. Every quoted phrase in the item maps to line 173 or 174. Lines 176-180 (core/extensions relationship) are inside the fence but not needed for this item; the item does not draw on them and does not misattribute them.

## Fence discipline
Only the fenced range of the cited extract was read. The artifact under review (cue-strategy-model.md row C13) was not used as evidence, and no other file, line, artifact, or judge verdict was consulted. I make no judgement about whether the cue is true, important, relevant, or good cognition.
