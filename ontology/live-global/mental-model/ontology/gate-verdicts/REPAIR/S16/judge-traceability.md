# Judge verdict — S16 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- question: does the extracted item trace back to a specific line in its cited source pointer?
- source pointer (fence): /tmp/opencode/mma-gate/p96.txt lines 757-843
- item under review: repaired row S16 of ontology/mental-models/ontology-manager/cue-strategy-model.md

## reason
Every element of the item rests on a specific fenced line. Line 825 — "The root of the problem is the failure to recognise that the primary concepts are the legal entities and the relationships between them (i.e. sale agreement)" — supplies the "primary concept" side of the strategy's contrast. Line 826 — "Buyer and seller are secondary concepts; they are roles defined in terms of the sale agreement" — supplies, verbatim in substance, both the parenthetical "role (buyer, seller)" of the trigger and the rule that such a candidate is a role rather than a primary concept. Line 827 — "The IT systems based on viewing roles as primary typically can not recognise that multiple roles may correspond to the same underlying legal entity" — supplies the "test" sense: the fence itself frames the role/primary distinction as a discriminating check, since mistaking a role for a primary is named as the failure mode it detects (825-828). No element of the Strategy or Trigger text rests on anything outside lines 825-828. One factual observation, recorded because it is visible inside the fence and bears on the citation label only, not on the traced content: the fenced range opens at line 757 with the heading "5.2.7 Deciding what to do next" (and the buyer/seller passage falls under its sub-heading "Benefits of a middle-out approach", line 789), so the row's Source-column label "§5.2.1" does not match the heading of the range it points into; the content the row carries is nonetheless present and exact at 825-827.

- evidence used: /tmp/opencode/mma-gate/p96.txt lines 757-843 only — specifically lines 757, 789, 821-832
- basis: the fence (p96.txt lines 757-843) and the statement that nothing outside it was consulted — no other file, no artifact containing the item, and no other judge's verdict was read
