# Judge verdict — posd-batch5-cog

- judge: judge-cognitive-content
- verdict: FAIL
- reason: 42 of the 46 items are genuine expert cognition (prescriptions/procedures for how the designer acts, trade-off weighings, evaluative verdicts, red-flag criteria, and warnings). Four items FAIL as restatement rather than cognition: E-007 is a premise/description of how systems evolve (background for the chapter's argument, no decision/criterion/trade-off); E-016 is a definition of "invariant" plus an explanatory consequence (a design principle stated as declarative knowledge, no verdict/criterion/weighing); E-040 is a narrative description of the RAMCloud Buffer fix and its implementation details (a case report, not a general judgment or decision); E-046 is the book-conclusion framing that restates the thesis and the already-given remedies (chapter framing/summary, not a new judgment). None of the four tells the designer how to decide or act.
- evidence used: batch file /tmp/opencode/judge_inputs/posd-batch5-46items.md (46 items E-001..E-046, each with declared type, source pointer, extractor judgment, and verbatim quote) — chunk 5: Chapters 15–21 and the opening of Chapter 22 of Ousterhout, *A Philosophy of Software Design* 2e; grounded against the source-extract artifact `openspec-architect/mental-models/architect/12-a-philosophy-of-software-design-2e/02-extract-chunk5.md` and the workspace map `01-map.md`, read in full. Batch-3/4 threshold applied: directive-with-reason PASS, trade-off stance PASS, comparative/evaluative judgment PASS, red-flag criterion PASS; bare definitions, premises/descriptions, and chapter framing FAIL.
- basis: the 46 extracted items as supplied in the batch file, each judgment line judged on whether it carries real expert cognition (how the expert acts/decides, a verdict/criterion/weighing/warning, or a strategy/procedure/rule) or merely restates a fact/definition/premise/description/chapter framing.

| id | declared type | verdict | reason |
|---|---|---|---|
| E-001 | Strategy | PASS | Prescription with reason: write comments at the start, as you write the code; delaying produces poor documentation. |
| E-002 | Judgment | PASS | Evaluative warning: delayed comments never get written / are poor; names the consequences. |
| E-003 | Strategy | PASS | Step-by-step procedure for comments-first class design, through to no comment backlog. |
| E-004 | Judgment | PASS | Evaluative criterion: comments as a design tool; a long comment is a red flag of a weak abstraction. |
| E-005 | Judgment | PASS | Red-flag criterion: "Hard to Describe" signals a design problem. |
| E-006 | Judgment | PASS | Cost/benefit weighing: comments-first may be faster overall; delaying saves little. |
| E-007 | Judgment | FAIL | Premise/description of how systems evolve (design is constantly evolving); background, no verdict/criterion/decision. |
| E-008 | Judgment | PASS | Evaluative verdict on tactical programming: "working" isn't a high enough standard; complexity accumulates. |
| E-009 | Strategy | PASS | Course of action for modifying code: aim for the design you'd have had, refactor rather than quick-fix. |
| E-010 | Strategy | PASS | Rule: apply the investment mindset while in the code; always leave the design a little better. |
| E-011 | Strategy | PASS | Rule: position comments close to the code they describe so they get updated. |
| E-012 | Strategy | PASS | Procedure: push each implementation comment to the narrowest scope it refers to. |
| E-013 | Strategy | PASS | Rule: put change information in the code, not the commit log; place docs where developers look. |
| E-014 | Strategy | PASS | Rule: document each design decision exactly once; avoid duplicated documentation. |
| E-015 | Strategy | PASS | Guiding principle: keep systems consistent; consistency creates cognitive leverage and cuts complexity. |
| E-016 | Judgment | FAIL | Definition of "invariant" (a property always true) plus an explanatory consequence; declarative knowledge, no verdict/criterion/weighing. |
| E-017 | Strategy | PASS | Rule: document conventions conspicuously and enforce them with a committing checker. |
| E-018 | Strategy | PASS | Rule: the "When in Rome" convention — follow existing code conventions; reuse existing examples. |
| E-019 | Judgment | PASS | Verdict/criterion: don't change existing conventions; two questions to ask before introducing inconsistency. |
| E-020 | Judgment | PASS | Evaluative criterion + directive: obscurity is a cause of complexity; write code that is obvious; obvious code needs fewer comments. |
| E-021 | Judgment | PASS | Criterion: obviousness is judged by the reader, determined through code reviews. |
| E-022 | Judgment | PASS | Evaluative readability judgment: packing parameter documentation hides its structure; whitespace reveals it. |
| E-023 | Judgment | PASS | Evaluative verdict: event-driven programming is inherently nonobvious and hard to reason about. |
| E-024 | Judgment | PASS | Red-flag criterion: Nonobvious Code. |
| E-025 | Judgment | PASS | Verdict + general rule: generic containers mislead; design for ease of reading, not writing. |
| E-026 | Judgment | PASS | Verdict + rule: mismatching declaration and allocation misleads readers; match them. |
| E-027 | Judgment | PASS | Rule: document behavior that violates readers' expected conventions, at the interface and sometimes at use. |
| E-028 | Judgment | PASS | Evaluative claim: interface inheritance provides leverage; more implementations make the interface deeper. |
| E-029 | Judgment | PASS | Trade-off weighing: implementation inheritance reduces change amplification but creates dependencies and leakage. |
| E-030 | Judgment | PASS | Warning: agile development risks tactical programming and rapid complexity accumulation. |
| E-031 | Strategy | PASS | Rule: make the increments of development abstractions, designed cleanly and somewhat general-purpose. |
| E-032 | Judgment | PASS | Verdict: test-driven development is tactical programming; too incremental, easy to end up with a mess. |
| E-033 | Judgment | PASS | Warning: design patterns help only when they fit; the greatest risk is over-application. |
| E-034 | Judgment | PASS | Verdict: getters/setters expose implementation and add shallow clutter; avoid them. |
| E-035 | Judgment | PASS | Evaluative claim: for performance, simplicity is still the most important idea; it usually makes systems faster. |
| E-036 | Strategy | PASS | Rule: use knowledge of expensive operations and micro-benchmarks to choose "naturally efficient" designs. |
| E-037 | Strategy | PASS | Procedure: measure before and after performance changes; back out changes with no measurable gain. |
| E-038 | Strategy | PASS | Procedure: seek a fundamental fix first; otherwise redesign around the critical path, removing special cases. |
| E-039 | Judgment | PASS | Evaluative verdict on the original Buffer code (two problems, shallow layers, a red flag); applying design criteria. |
| E-040 | Judgment | FAIL | Narrative description of the case-study fix and its implementation details (availableAppendBytes, one test); a case report, not a general judgment/decision. |
| E-041 | Strategy | PASS | Rule: structure systems around what matters; minimize and hide what does not. |
| E-042 | Strategy | PASS | Guidance: to decide what matters, look for leverage (general-purpose interfaces, invariants). |
| E-043 | Strategy | PASS | Rule: minimize what matters (parameters/defaults) and the number of places it matters. |
| E-044 | Strategy | PASS | Rule: emphasize what matters via prominence, repetition, and centrality. |
| E-045 | Judgment | PASS | Warning: two mistakes in deciding what matters (over-importance and failing to recognize importance). |
| E-046 | Judgment | FAIL | Book-conclusion framing: restates the thesis and the already-given remedies; summary, not a new judgment. |

## Summary

42 PASS / 4 FAIL — FAIL: E-007, E-016, E-040, E-046.

## Disagreements

None recorded. The four failing items are restatements whose decision/judgment content is carried by neighbouring items (E-008/E-009 for E-007's premise; E-005/E-015 for E-016's principle; E-038 for E-040's approach; E-008/E-010/E-045 for E-046's thesis). They were judged only on their own extractor judgment as handed to me.
