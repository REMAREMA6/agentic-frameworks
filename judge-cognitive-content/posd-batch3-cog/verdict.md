# Judge verdict — posd-batch3-cog

- judge: judge-cognitive-content
- verdict: FAIL
- reason: 39 of the 46 items are genuine expert cognition (evaluative judgments, trade-off judgments, strategic preferences, and prescriptions). Seven items FAIL as restatements of the material rather than cognition: E-001 is the chapter-opening framing/roadmap (it states the thesis and announces what the chapter discusses); E-002 is a restated definition ("exception" = any uncommon condition that alters normal flow); E-003 is a premise/description of why exception handling is harder; E-004 is a description-plus-illustration whose upshot is a mechanical consequence (handling spawns more exceptions); E-005 is a premise/description of exception-support drawbacks with no design stance; E-006 is a premise/description that exception code is hard to verify; E-007 is a reported study fact (90% of catastrophic failures). None of the seven tells the designer how to decide or act; they establish the problem for the strategies that follow. The remaining 39 (E-008..E-046) state a design position, rank/choose between alternatives, weigh a trade-off (e.g. E-015, E-017, E-024), or prescribe an action (e.g. E-012, E-016, E-020, E-026, E-032, E-041).
- evidence used: work record /tmp/opencode/judge_inputs/posd-batch3-46items.md (46 items E-001..E-046, each with declared type, source pointer, extractor judgment, and verbatim quote)
- basis: the cognitive-content standard established in prior batches of this build (PASS = real expert cognition: evaluative/trade-off judgments, strategic preferences, prescriptions for how the designer should act; FAIL = restated fact, definition, premise, consequence, illustration, or chapter-opening framing)

| id | verdict | reason |
|---|---|---|
| E-001 | FAIL | Chapter-opening framing/roadmap: states the thesis and what the chapter discusses. |
| E-002 | FAIL | Restated definition of "exception" (uncommon condition altering normal flow). |
| E-003 | FAIL | Premise/description of why exception handling is harder than normal-case code; no decision. |
| E-004 | FAIL | Description + illustration whose upshot is a mechanical consequence (handling spawns more exceptions). |
| E-005 | FAIL | Premise/description of exception-support drawbacks; no design stance taken. |
| E-006 | FAIL | Premise/description that exception handling is hard to verify; no decision. |
| E-007 | FAIL | Reported study fact (90% of catastrophic failures caused by error handling). |
| E-008 | PASS | Evaluative judgment against an over-defensive practice (defining unnecessary exceptions). |
| E-009 | PASS | Retrospective design judgment on the unset decision with rationale (a real mistake). |
| E-010 | PASS | Prescription: do not punt hard situations to callers via exceptions. |
| E-011 | PASS | Judgment: exceptions are part of the interface; more exceptions => shallower; reduce handling sites. |
| E-012 | PASS | Strategy: define errors out of existence. |
| E-013 | PASS | Comparative judgment: Unix deletion more elegant, defines away two errors. |
| E-014 | PASS | Evaluative judgment: substring exception unnecessary; a better API makes the method deeper. |
| E-015 | PASS | Trade-off judgment: error-ful approach vs defining errors away (bugs/complexity). |
| E-016 | PASS | Strategy: exception masking (handle low-level, TCP example). |
| E-017 | PASS | Trade-off judgment: NFS masking/hanging is the best alternative. |
| E-018 | PASS | Judgment: masking yields deeper classes where it works; pulling complexity downward. |
| E-019 | PASS | Strategy: exception aggregation (single handler vs many). |
| E-020 | PASS | Strategy: aggregate exceptions at a single top-level handler. |
| E-021 | PASS | Judgment on encapsulation/information-hiding properties of aggregation. |
| E-022 | PASS | Strategy: define an abort-current-request exception caught near the loop top. |
| E-023 | PASS | Judgment: aggregation vs masking handler placement; where to position handlers. |
| E-024 | PASS | Trade-off judgment: RAMCloud error promotion (fewer mechanisms vs higher recovery cost). |
| E-025 | PASS | Judgment: aggregation replaces special-purpose with a general-purpose mechanism. |
| E-026 | PASS | Strategy: just crash; use a ckalloc wrapper that aborts. |
| E-027 | PASS | Judgment: better to crash on memory exhaustion than catch. |
| E-028 | PASS | Judgment: whether crashing is acceptable depends on the application. |
| E-029 | PASS | Judgment/prescription: expose important exceptions, hide unimportant ones. |
| E-030 | PASS | Prescriptive summary of the exception-handling strategy. |
| E-031 | PASS | Judgment: design it twice — consider multiple options. |
| E-032 | PASS | Strategy: sketch several radically different class interfaces. |
| E-033 | PASS | Judgment: comparison criteria (ease of use, simplicity, generality, efficiency). |
| E-034 | PASS | Judgment: identify best/combined design; red-flag reasoning to a new design. |
| E-035 | PASS | Strategy: apply design-it-twice at many levels; pay-off reasoning. |
| E-036 | PASS | Judgment: no one gets it right first try; the practice improves design skills. |
| E-037 | PASS | Evaluative thesis: documentation is crucial and writing it improves design. |
| E-038 | PASS | Judgment: "good code is self-documenting" is a myth. |
| E-039 | PASS | Judgment: "just read the code" fails; it produces many shallow methods. |
| E-040 | PASS | Judgment/argument: comments are fundamental to abstractions. |
| E-041 | PASS | Strategy: the no-time excuse fails; investment mindset, write abstraction comments at design. |
| E-042 | PASS | Judgment: stale comments need not be a major problem; organize and review. |
| E-043 | PASS | Evaluative ranking: which of the four excuses has the most merit. |
| E-044 | PASS | Judgment: comments capture un-codable designer knowledge; valuable even to the author. |
| E-045 | PASS | Analytical judgment: good documentation attacks complexity (load, unknowns, dependencies). |
| E-046 | PASS | Counter-judgment to Martin: comments are not failures. |

## Disagreements
