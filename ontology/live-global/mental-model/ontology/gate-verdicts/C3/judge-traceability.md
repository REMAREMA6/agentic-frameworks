# Judge verdict — C3 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: Both quoted phrases trace to specific lines inside the fence — p96.txt:825-826 ("the primary concepts are the legal entities ... Buyer and seller are secondary concepts; they are roles defined in terms of the sale agreement"), p96.txt:822 ("the same entity can be both a buyer and a seller"), p96.txt:827-828 ("The IT systems based on viewing roles as primary typically can not recognise that multiple roles may correspond to the same underlying legal entity"), and p96.txt:829 ("banks lend money to companies already in debt to them").
- evidence used: /tmp/opencode/mma-gate/p96.txt lines 757-843 (fence only). Quote-to-line mapping:
  - Cue "a proposed 'concept' is really a **role** (buyer, seller) rather than a primary concept" -> line 825-826: primary concepts are legal entities; "Buyer and seller are secondary concepts; they are roles"; reinforced by line 826-827 and line 832 ("The idea of a role as a secondary notion is also discussed in Sowa (1995)").
  - "What the expert does": "Treat it as primary" -> line 827 "based on viewing roles as primary".
  - "the model will deny that one entity can hold two roles" -> line 828 "can not recognise that multiple roles may correspond to the same underlying legal entity"; equivalently line 822 "failure to recognise that the same entity can be both a buyer and a seller".
  - "the documented cause of a bank lending to a company already in debt to it" -> line 829 "Consequently, banks lend money to companies already in debt to them".
  - No phrase in the item rests on a line outside the fence. Only wording notes: "deny" is a paraphrase of "can not recognise", and the item drops the source's "(a different department!)" aside — neither departs from a cited line.
  - Minor citation-label discrepancy noted but not decisive: the item's pointer labels the section "§5.2.1" while the fence line 757 reads "5.2.7 Deciding what to do next"; the title and the fence range (757-843) match, so the item is still traceable to a specific line of the cited source.
- basis: cited source pointer only — P96 §"Deciding what to do next" (p96.txt lines 757-843); the artifact under review was not used as evidence.
