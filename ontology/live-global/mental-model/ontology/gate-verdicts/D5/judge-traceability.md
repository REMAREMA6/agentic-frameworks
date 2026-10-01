# Judge verdict — D5 (judge-traceability)

- judge: judge-traceability
- verdict: PASS
- reason: Every clause of the decision point traces to specific lines inside the two cited ranges — the work-area question, the middle-out-within-the-area default, the most-overlapped-first / any-order-if-little-overlap rule and the re-work cost all sit at p96 lines 770-778, and the three priced options (bottom-up / top-down / middle-out) with their stated effects sit at p96 lines 790-817; no clause rests on no line in the fence.
- evidence used: the two fenced source pointers only — /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md lines 44-68 (U96 §2, §5.1) and /tmp/opencode/mma-gate/p96.txt lines 757-843 (read 750-849, i.e. the cited range plus 7 lines of margin each side). No other file, artifact or judge verdict consulted.
- basis: U96 §5.2.7 "Deciding what to do next" — the "Work areas" / "Terms" / "Benefits of a middle-out approach" passages (p96 absolute lines 770-817), read as the authority for where to start and in what order; corroborated for the work-area and re-work half by the extract file's lines 58-68.

## Quote-to-line check (every clause of the extracted item)

Question — "which work area, and within it which term?"
- TRACED, both halves. p96 770-771: heading "Work areas" and "Address each work area in turn." p96 774-777: heading "Terms" and "define the most fundamental terms in each work area before moving on to more abstract and more specific terms within a work area." The two-level nesting (work area, then term inside it) is the source's own structure, not an addition. Corroborated at extract 58: "Structure the terms loosely into work areas".

Options — "bottom-up / top-down / middle-out, each with a stated price."
- TRACED. The three-way choice is named at p96 790: "The choice of whether to go top-down, middle-out or bottom-up has a number of effects (see Figure 4)", and again in the Figure 4 caption at 810: "Why middle out? Various issues are affected by the choice of whether to go bottom-up, top-down or middle out." "Each with a stated price" is carried by the three effect passages: bottom-up 791-793, top-down 794-798, middle-out 799-801 and 815-817.

Default — "the most-overlapped area first, middle-out within it. If overlap is slight, any order."
- TRACED, near-verbatim. p96 771-773: "Start with work areas that have the most semantic overlap with other work areas. These are the most important to get right in the first place, because mistakes lead to more re-work. If there is little overlap between work areas, work on them in any order." p96 775-776: "Proceed in a middle-out fashion rather than top-down or bottom up ... within a work area."

Why — "re-work is the standing cost."
- TRACED. Re-work is named as the recurring cost in the same passage at p96 761 ("many definitions may have to be re-done"), 772 ("mistakes lead to more re-work"), 778 ("likely to reduce potential for re-work"), 793, 796, 812, 816, and at extract 68 ("identify which work area to tackle first to minimise likelihood of re-work"). The standing cost is the one consequence the source attributes to all three orderings.

Why — "Bottom-up inflates effort"
- TRACED. p96 791-792: "A bottom-up approach results in a very high level of detail. This, in turn (1) increases overall effort".

Why — "hides commonality" (bottom-up)
- TRACED. p96 792: "(2) makes it difficult to spot commonality between related concepts".

Why — "invites inconsistency" (bottom-up)
- TRACED. p96 792-793: "(3) increases risk of inconsistencies, which leads in turn to (4) re-work and yet more effort".

Why — "top-down imposes arbitrary high-level categories"
- TRACED, near-verbatim. p96 795: "starting at the top can result in choosing and imposing arbitrary high-level categories".

Why — "destabilises the model" (top-down)
- TRACED. p96 795-796: "Because these are not naturally arising, there is a risk of less stability in the model which in turn leads to re-work and greater effort."

Why — "hides commonality too" (top-down)
- TRACED. p96 797-798: "The emphasis on dividing up rather than putting together also results, for a different reason, in missing the commonality inherent in the complex web of inter-connected concepts." The word "too" is the item's own acknowledgement that this repeats the bottom-up effect at 792; the repetition is the source's, not the item's.

## Disclosure (does not affect the verdict)

The second pointer is labelled "P96 §5.2.1", but the content at the cited lines is §5.2.7 "Deciding what to do next" (p96 757); §5.2.7 is where the Work areas / Terms / middle-out material actually sits. The same slip appears in the extract file at line 77, which heads the meta-ontology block "§5.2.1 Deciding what to do next — Determining meta-ontology". The cited line range 757-843 is correct and contains every supporting line, so traceability holds at line level; only the section label is wrong. Also noted: the extract file (44-68) supports the work-area half and the re-work rationale but contains no bottom-up/top-down/middle-out text at all — that half rests entirely on pointer 2, and does.

## Scope of the verdict

Traceability only: the item traces line-by-line to the cited ranges. No judgement is offered on whether the ordering advice is correct, important, or well-applied, and no holistic rating is given.
