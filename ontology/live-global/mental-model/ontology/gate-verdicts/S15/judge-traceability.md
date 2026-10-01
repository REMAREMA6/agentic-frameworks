# Judge verdict — S15
- judge: judge-traceability
- verdict: PASS
- reason: Every quoted phrase in the S15 item maps to a specific line in the fence — "middle-out" ordering to lines 775-777, bottom-up price to lines 790-793, top-down price to lines 794-798, and "within an area" scope to line 776.
- evidence used: the source pointer only — /tmp/opencode/mma-gate/p96.txt lines 757-843 (P96 §5.2.7 "Deciding what to do next"). No artifact, record, or other judge verdict was read.
- basis: Uschold & Gruninger, "Ontologies: principles, methods and applications" — the cited section's own text at lines 757-843. No workspace domain brain is in play; the cited framework source is the authority.

## Quote-to-line check

| Extracted claim | Fence line | Verdict |
|---|---|---|
| "Go middle-out within a work area" | 775 "Proceed in a middle-out fashion rather than top-down or bottom up"; 776 "in each work area" | traced |
| "fundamental terms first, then abstract, then specific" | 775-777 "define the most fundamental terms in each work area before moving on to more abstract and more specific terms within a work area" | traced |
| "knowing the price of bottom-up" | 790-793 "A bottom-up approach results in a very high level of detail. This, in turn (1) increases overall effort, (2) makes it difficult to spot commonality between related concepts, and (3) increases risk of inconsistencies, which leads in turn to (4) re-work" | traced |
| "effort" (bottom-up) | 791 "(1) increases overall effort" | traced |
| "lost commonality" (bottom-up) | 792 "(2) makes it difficult to spot commonality between related concepts" | traced |
| "inconsistency" (bottom-up) | 792-793 "(3) increases risk of inconsistencies" | traced |
| "knowing the price of top-down" | 794-798 "A top-down approach results in better control of the level of detail, however, starting at the top can result in choosing and imposing arbitrary high-level categories..." | traced |
| "arbitrary imposed categories" (top-down) | 794-795 "choosing and imposing arbitrary high-level categories" | traced |
| "instability" (top-down) | 795-796 "there is a risk of less stability in the model" | traced |
| "lost commonality" (top-down) | 797-798 "results... in missing the commonality inherent in the complex web of inter-connected concepts" | traced |
| Applies when: "Ordering within an area." | 776-777 "...more abstract and more specific terms within a work area" (the subsection headed "Terms" at 774, distinct from "Work areas" at 770) | traced |

No claim in the item rests outside the fence. Every element of the strategy string and the applies-when condition has a named line.

## One discrepancy noted (does not affect this verdict)

The pointer cites "P96 §5.2.1, 'Deciding what to do next'". The section inside the fence is numbered **5.2.7** (line 757), and the next section at line 844 is **5.2.2** "Reaching agreement". The section *title* matches and all supporting content lies inside the cited 757-843 range, so the substance traces; only the section number is wrong. That is a citation-numbering defect for the other judges to weigh, not a traceability failure of the item.
