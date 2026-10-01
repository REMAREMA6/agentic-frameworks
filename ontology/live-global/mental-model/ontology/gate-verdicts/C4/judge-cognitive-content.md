# Judge verdict — C4

- judge: judge-cognitive-content
- verdict: PASS
- reason: The "What the expert does" half is a prioritization decision rule, not a restatement — it overrides the naive heuristic ("Order is set by re-work exposure, not by apparent importance") and carries a conditional branch (when overlap is low, order is immaterial), which is the sequence/judgment the expert actually exercises rather than a fact anyone could state from the material.
- evidence used:
  - /home/lordwhitefire/agentic-frameworks/ontology/intent/knowledge-base/extracts/uschold-gruninger-1996-method.md lines 44-68 (U96 §2 / paper §5.1 "Scoping") — semantic cross-references between work areas are identified "to help identify which work area to tackle first to minimise likelihood of re-work" (lines 66-68)
  - /tmp/opencode/mma-gate/p96.txt lines 757-843 (P96 §5.2.7 "Deciding what to do next", sub-heading "Work areas", lines 770-773) — "Start with work areas that have the most semantic overlap with other work areas. These are the most important to get right in the first place, because mistakes lead to more re-work. If there is little overlap between work areas, work on them in any order."
  - work report: not consulted (not required for this question)
- basis: Mental model of cue-strategy extraction — a row passes when the "What the expert does" cell encodes a decision, a judgment, or a strategy (how the expert orders, prioritises, or resolves a choice), judged against the two permitted source ranges, which are the governing mental-model material here. Checked: does the basis state an ordering decision with a rationale and a boundary condition, or merely restate a domain fact? It states the ordering decision (overlap-first sequencing), its rationale (mistakes propagate into re-work), its counter-default (not apparent importance), and its boundary (any order when overlap is low). Only the "Cue" half is declarative; the basis proper is not a restatement.
