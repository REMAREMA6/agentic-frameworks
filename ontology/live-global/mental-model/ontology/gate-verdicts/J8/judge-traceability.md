# Judge verdict — J8 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: Every quoted/claimed element in J8 maps to a specific line in the fence — "commonality ... in the complex web of inter-connected concepts" at p96.txt:798, bottom-up's failure to spot commonality at :792, middle-out keeping/spotting commonality at :810-812 and :833-834, and the buyer/seller and multi-statement errors at :821-824 and :830-831.
- evidence used: /tmp/opencode/mma-gate/p96.txt lines 757-843 only (P96 §5.2.1 "Benefits of a middle-out approach" region); the extracted item J8 as given. No other file, artifact, or verdict read as evidence.
- basis: the cited source pointer only — P96 §5.2.1 "Benefits of a middle-out approach" as it appears in the fenced range.

## Quote-to-line check

| Claim in the extracted item | Fence line(s) | Text in fence | Result |
|---|---|---|---|
| "Commonality in the inter-connected web" | 798 | "missing the commonality inherent in the complex web of inter-connected concepts" | supported — "commonality", "web", "inter-connected" are the fence's own words |
| "Both bottom-up ... fail partly by missing it" | 791-793 | "A bottom-up approach results in a very high level of detail. This, in turn ... (2) makes it difficult to spot commonality between related concepts" | supported |
| "... and top-down ..." | 797-798 | "The emphasis on dividing up rather than putting together also results, for a different reason, in missing the commonality inherent in the complex web of inter-connected concepts." (under the top-down paragraph, 794-798) | supported |
| "middle-out is chosen to keep it" | 799-800, 810-812, 818, 833-834 | "A middle-out approach, by contrast, strikes a balance"; "The latter makes it easier to spot commonality, results in stable models, and keeps the level of detail in control"; "Stability and spotting commonality ... are extremely important"; "the problems noted above are largely avoided" | supported |
| "internally tidy" (gloss) | 794, 810-812 | "A top-down approach results in better control of the level of detail"; "keeps the level of detail in control" | supported as a gloss — the fence states better-controlled/stabler, more stable models; the word "tidy" is the judge's compression of "control of the level of detail" |
| "factually wrong about how things connect" | 812, 828-829 | "This reduces inaccuracies which in turn leads to less re-work"; "The IT systems based on viewing roles as primary typically can not recognise that multiple roles may correspond to the same underlying legal entity" | supported |
| "the buyer/seller ... errors" | 821-824 | "top-down analysis, which typically leads to a failure to recognise that the same entity can be both a buyer and a seller ... company A complains to company B that B owes A money, to which A responds that company B owes it even more money" | supported |
| "... and multi-statement errors" | 830-831 | "most people get multiple statements from the samefinancialinstitution, one for each account, rather than a single statement summarising all accounts" | supported |
| Guard-function framing ("the failure that produced ...") | 818-820, 833-834 | "Stability and spotting commonality and are extremely important, as is illustrated in the following real examples"; middle-out "problems noted above are largely avoided" | supported — the fence frames these as the real examples of the failure middle-out avoids |

## Notes
- The only non-verbatim elements are "internally tidy" and "factually wrong", both glosses resting on in-range lines (794/810-812 and 812/828-829 respectively). No claim in J8 rests on no line of the fence.
- Pointer label check: the pointer header cites "P96 §5.2.1", but the fenced range opens at "5.2.7 Deciding what to do next" (line 757) and reaches the cited content at lines 789-832 ("Benefits of a middle-out approach", the commonality discussion, and the buyer/seller + multi-statement example). The line range and the prose descriptors of the pointer both land on that material; only the section number in the pointer header appears mislabelled. This does not affect quote-to-line traceability.
