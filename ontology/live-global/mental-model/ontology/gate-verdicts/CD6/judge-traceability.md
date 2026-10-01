# Judge verdict — CD6 (cognitive demand row 6 of 11)

- judge: judge-traceability
- verdict: PASS
- reason: Every claim in the demand cell quotes or paraphrases a specific line inside the fence: work-area ordering by semantic overlap (p96 L771-773, extract L66-68), mistakes lead to re-work (L772-773), middle-out / most fundamental terms first (L775-778), bottom-up increases effort + hides commonality + increases risk of inconsistencies (L791-793), top-down imposes arbitrary high-level categories and risks less stability and misses commonality (L794-798), stability is the goal (L815-818), and "Models which were not stable would be of limited use" (L840-842).
- evidence used: the decision document's cited source pointers only — /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md L44-68; /tmp/opencode/mma-gate/p96.txt L757-843 (work areas 770-773, terms/middle-out 774-790, benefits 789-843), L902-905 (§5.3 Review), L907-911 (§5.4 Meta-ontology). No other file, line, artifact or judge verdict was read.
- basis: Uschold & Gruninger 1996, "Ontologies: principles, methods and applications" (Knowledge Engineering Review 1(2), 1996) — the source the cited pointers resolve to.

## Claim-by-claim quote-to-line check

| Claim in the demand cell | Supporting line(s) in the fence | Quote |
|---|---|---|
| "how do we not pay for it twice" | p96 L793, L796, L816-817; extract L67-68 | "(4) re-work and yet more effort"; "which in turn leads to re-work and greater effort"; "This information can be used to help identify which work area to tackle first to minimise likelihood of re-work." |
| "Work areas are ordered by semantic overlap, most-overlapped first" | p96 L771-773; extract L66-68 | "Start with work areas that have the most semantic overlap with other work areas."; "identify semantic cross-references between the areas" |
| "because mistakes there propagate" | p96 L772-773 | "These are the most important to get right in the first place, because mistakes lead to more re-work." |
| "within an area the expert goes middle-out, fundamental terms first" | p96 L775-778 (expertise at L782-784; basic-term examples L780-788) | "Proceed in a middle-out fashion rather than top-down or bottom up. That is, define the most fundamental terms in each work area before moving on to more abstract and more specific terms within a work area."; "While differences arise for individuals of widely varying expertise in an area" |
| "He can price both alternatives" | p96 L790-791 | "The choice of whether to go top-down, middle-out or bottom-up has a number of effects (see Figure 4)." |
| "bottom-up inflates effort" | p96 L791-792 | "A bottom-up approach results in a very high level of detail. This, in turn (1) increases overall effort" |
| "hides commonality" (bottom-up) | p96 L792 | "(2) makes it difficult to spot commonality between related concepts" |
| "invites inconsistency" (bottom-up) | p96 L792-793 | "(3) increases risk of inconsistencies, which leads in turn to (4) re-work" |
| "top-down imposes arbitrary high-level categories" | p96 L794-796 | "starting at the top can result in choosing and imposing arbitrary high-level categories" |
| "destabilises the model" (top-down) | p96 L796 | "Because these are not naturally arising, there is a risk of less stability in the model" |
| "hides commonality too" (top-down) | p96 L797-798 | "The emphasis on dividing up rather than putting together also results, for a different reason, in missing the commonality inherent in the complex web of inter-connected concepts." |
| "he knows what he is steering for — stability" | p96 L815-818; L840-841 | "the higher level categories naturally arise and thus are more likely to be stable"; "Stability and spotting commonality and are extremely important"; "A major benefit of BSDM is stability" |
| "a model that is not stable is of limited use" | p96 L842 | "Models which were not stable would be of limited use." |

## Notes on scope of the trace

- "how do we not pay for it twice" is the rhetorical frame of the row; its substance (avoid re-work / greater effort) is stated at L793, L796, L816-817 and in the extract at L67-68.
- The bottom-up two-years aerospace example (L818-820) is inside the fence and corroborates the effort/re-work pricing; the demand cell does not rely on it, so no claim rests on it.
- Pointers 3 and 4 (§5.3 Review, §5.4 Meta-Ontology) are inside the fence but carry no claim in this row's demand cell. Their non-use is not a traceability failure: the row's claims rest on the other cited pointers, line by line.
- No claim in the demand cell rests on a line outside the fence, and none rests on a cited line that says something other than what is claimed.

Verdict: PASS — the work traces line by line to the cited source pointers.
