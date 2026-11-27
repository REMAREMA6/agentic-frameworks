# Judge verdict — posd-batch4-cog

- judge: judge-cognitive-content
- verdict: FAIL
- reason: 45 of the 49 items are genuine expert cognition (evaluative judgments, trade-off judgments, strategic preferences, and prescriptions for how the designer should act). Four items FAIL as restatements rather than cognition: E-004 is a diagnostic premise/description (why comments are unhelpful — they repeat the code; the prescriptive self-test is separated out as E-005); E-024 is a premise/description (background that real systems end up with bug-prone cross-module decisions, closing on a claim of importance; the strategies are separated out as E-025/E-026); E-029 is the chapter-opening framing (the Chapter 14 opening paragraph stating that naming matters, with no in-item directive/criterion/trade-off); E-033 is a definition/description ("good names have two properties: precision and consistency" plus a prevalence claim; the directive red flag and guidance are separated out as E-034/E-039). None of the four tells the designer how to decide or act.
- evidence used: work record /tmp/opencode/judge_inputs/posd-batch4-49items.md (49 items E-001..E-049, each with declared type, source pointer, extractor judgment, and verbatim quote) — chunk 4: Chapter 13 "Comments Should Describe Things that Aren't Obvious from the Code" and Chapter 14 "Choosing Names" of Ousterhout, *A Philosophy of Software Design* 2e; grounded against the source /home/lordwhitefire/agentic-frameworks/openspec-architect/intent/knowledge-base/12-a-philosophy-of-software-design-2e-2021.txt. No workspace brain model was supplied; the handed model (pref-judge-cognitive-content.txt) was read.
- basis: the 49 extracted items as supplied in the work record, each judgment line judged on whether it carries real expert cognition (decision, preference rule, strategy, trade-off, evaluative criterion/ranking, directive-with-reason, red-flag cue) or merely restates a definition/premise/description/causal-or-consequence fact/illustration/chapter-opening framing. Batch-3 threshold applied: directive-with-reason PASS, trade-off stance PASS, comparative/evaluative judgment PASS, red-flag criterion PASS; bare definitions, premises/descriptions, and chapter-opening framing FAIL.

| id | verdict | reason |
|---|---|---|
| E-001 | PASS | Prescription with reason: understand the abstraction without reading code; comments are the only way. |
| E-002 | PASS | Strategy/directive: pick comment conventions; follow tool conventions; consistency and the reason for it. |
| E-003 | PASS | Directive: comment every class, class variable, and method; comment everything is easier than judging each. |
| E-004 | FAIL | Diagnostic premise/description of why comments are unhelpful (they repeat the code); the prescriptive self-test is separate (E-005). |
| E-005 | PASS | Strategy/self-test: ask whether a reader could write the comment from the code; if yes, improve or drop it. |
| E-006 | PASS | Red-flag criterion: Comment Repeats Code. |
| E-007 | PASS | Directive: use different words from the name and add information about the entity's meaning. |
| E-008 | PASS | Framework/criterion: comments add value only at a different level of detail; choosing the level is the lever for what to comment. |
| E-009 | PASS | Directive: precision comments for declarations (units, boundaries, null, ownership, invariants) so readers needn't trace all uses. |
| E-010 | PASS | Directive: document variables in nouns, not verbs — what they represent, not how they are manipulated. |
| E-011 | PASS | Strategy: the three questions for writing higher-level comments. |
| E-012 | PASS | Criterion/directive: step back to a higher level; a good higher-level comment gives one or a few simple ideas as a conceptual framework. |
| E-013 | PASS | Judgment/directive: "how we get here" comments are useful; document the conditions under which a method is invoked. |
| E-014 | PASS | Judgment + prescription: comments' key role is defining abstractions; code can't; must document abstractions with comments. |
| E-015 | PASS | Directive + design-quality insight: separate interface from implementation comments; if not separable, the class is shallow. |
| E-016 | PASS | Directive: what a method interface comment must contain (behavior, args, return, side effects, exceptions, preconditions). |
| E-017 | PASS | Evaluative critique with directives: omit implementation, obvious, and empty content from the class interface comment. |
| E-018 | PASS | Trade-off judgment: example paragraph not strictly necessary but helpful for nonobvious usage patterns. |
| E-019 | PASS | Red-flag criterion: Implementation Documentation Contaminates Interface. |
| E-020 | PASS | Evaluative critique + directive: implementation docs belong inside the method; a common interface error. |
| E-021 | PASS | Directive: implementation comments explain what (not how); short methods need none; longer methods get block comments. |
| E-022 | PASS | Directive: implementation comments explain why (tricky code, bug-fix rationale, refer to the bug report). |
| E-023 | PASS | Criterion/directive: comment important locals; skip well-named short-scope ones; describe representation. |
| E-024 | FAIL | Premise/description: background that cross-module decisions exist and are bug-prone ("in a perfect world…"); the closing "crucial" is a claim of importance, not a decision; strategies are separate (E-025/E-026). |
| E-025 | PASS | Strategy: put cross-module docs where they'll naturally be discovered (RAMCloud Status enum). |
| E-026 | PASS | Strategy: central designNotes file with clearly labelled sections. |
| E-027 | PASS | Trade-off judgment: designNotes single-copy findability vs hard to keep up-to-date. |
| E-028 | PASS | Directive: "obvious" is from the reader's view; on a reviewer's objection, clarify rather than argue. |
| E-029 | FAIL | Chapter-opening framing (Chapter 14 opening paragraph): states the thesis that naming matters; no in-item directive, criterion, or trade-off. |
| E-030 | PASS | Judgment + prescription: the block bug came from one name for two concepts; use distinct names and types. |
| E-031 | PASS | Directive: don't settle for "reasonably close"; spend extra time on precise, unambiguous, intuitive names. |
| E-032 | PASS | Directive/framework: the goal is to create an image in the reader's mind; names are a form of abstraction. |
| E-033 | FAIL | Definition/description: "good names have two properties: precision and consistency" plus a prevalence claim; no in-item directive (red flag and guidance are separate, E-034/E-039). |
| E-034 | PASS | Red-flag criterion: Vague Name. |
| E-035 | PASS | Comparative judgment + rule: cursorVisible beats blinkStatus; boolean names should be predicates; trade-off named. |
| E-036 | PASS | Evaluative judgment + nuance: "result" misleads in void methods; name what it is; reasonable in value-returning methods. |
| E-037 | PASS | Evaluative judgment: Linux struct socket/struct sock too similar; choose distinguishable names. |
| E-038 | PASS | Evaluative judgment: a name can be too specific (selection vs range). |
| E-039 | PASS | Red-flag + directive: hard-to-name signals a weak design; consider alternative factorings. |
| E-040 | PASS | Directive: use names consistently; three requirements; links to the file-system bug. |
| E-041 | PASS | Directive: common name + distinguishing prefix (srcFileBlock/dstFileBlock). |
| E-042 | PASS | Directive: consistent loop naming (i outermost, j nested). |
| E-043 | PASS | Directive: every word must inform; drop generic nouns like Object. |
| E-044 | PASS | Recommendation/judgment: don't put type information in names; Hungarian obsolete; IDEs make it unnecessary. |
| E-045 | PASS | Directive: don't repeat the class name in an instance variable. |
| E-046 | PASS | Nuanced judgment: count beats n, but a consistently used short name is probably clear. |
| E-047 | PASS | Evaluative judgment: Go's ambiguous short names are risky; readability is decided by readers, not writers. |
| E-048 | PASS | Strategic preference: endorses Gerrand's distance rule (longer names for greater declaration-use distance). |
| E-049 | PASS | Evaluative judgment/investment framing: good names make code obvious; naming is an investment that pays off. |

## Disagreements
None recorded. The four failing items (E-004, E-024, E-029, E-033) are restatements whose directive/strategy content is carried by neighbouring items (E-005; E-025/E-026; E-030; E-034/E-039 respectively); they were judged only on their own extractor judgment as handed to me.
