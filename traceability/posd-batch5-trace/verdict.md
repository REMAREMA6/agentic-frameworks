# Traceability verdict — posd-batch5 (46 items)

- judge: judge-traceability
- basis: batch `posd-batch5-46items.md` (46 items from `12-a-philosophy-of-software-design-2e/02-extract-chunk5.md`); each item's declared source range in `intent/knowledge-base/12-a-philosophy-of-software-design-2e-2021.txt` and its verbatim quote.
- question: does each item's judgment clause stay inside what its verbatim quote supports (drawn from its declared source range)?
- standard applied: every distinct factual component of the judgment must be stated or directly entailed by the verbatim quote. Thematic re-statements of a section label are accepted when the quote's body states the same thing; a concrete example / specific characterisation that the quote does not contain — and that is drawn from source lines outside the declared range — fails.

| id | verdict | reason |
|---|---|---|
| E-001 | PASS | Every component (write comments first, at the beginning; delaying produces poor docs; comments-first = design process; better docs/designs/enjoyment) is in the quote. |
| E-002 | PASS | Delayed-comments components (still changing, drudge work, never written, poor comments, checked out, comments repeat code, miss important things) are all in the quote's body. |
| E-003 | PASS | The whole comments-first procedure and the "never a backlog" conclusion are in the quote. |
| E-004 | PASS | Components (comments capture abstractions, review/tune before implementation, long comment = red flag, judge complexity from comments, shallow method, evaluate design early) are all in the quote; the heading labels it. |
| E-005 | PASS | Red-flag title and both sentences match the quote. |
| E-006 | PASS | 10% / 5% calculation, delay saves only a fraction, comments-first stabilises abstractions, code-first requires more revisions, may be faster overall — all in the quote. |
| E-007 | PASS | Constantly evolving, mature design determined more by changes than initial conception, cannot conceive the right design outset, keep complexity from creeping in — all in the quote (line 2481). |
| E-008 | PASS | Messy design, applies to modifying code, "working" not a high enough standard, smallest-change mindset, each change adds complexity, design gets worse each step — all in the quote. |
| E-009 | PASS | Strategic approach, end structure as if designed from start, resist quick fix, refactor if not best, design improves with every modification — all in the quote. |
| E-010 | PASS | Investment mindset, invest a little, cleaner system speeds development / recoups effort, lookout for imperfections, not better = worse — all in the quote. |
| E-011 | PASS | Keep comments near code, farther = less likely updated, method interface comment next to body, changes make developer see/update — all in the quote. |
| E-012 | FAIL | Judgment adds the specific parenthetical example "(e.g., 'We proceed in three phases')". The quote ends at "…describes the overall strategy, like this:" and does not contain the example; it is drawn from source line 2506, outside the declared range 2504–2505. Distinct factual component not supported by the quote. |
| E-013 | PASS | Belong in code not commit log, ask if developers need it, subtle problem must be in code or bug recreated, place docs where seen — all in the quote. |
| E-014 | PASS | Avoid duplication, harder to find/update copies, document each decision once, don't repeat at each point, find single obvious place — all in the quote. |
| E-015 | PASS | Consistency reduces complexity, similar/similar & dissimilar/different, cognitive leverage, learning each situation separately takes time — all in the quote. |
| E-016 | PASS | Invariant definition and "reduce special cases / easier to reason about behaviour" are in the quote; "reduce complexity" is a supported paraphrase. |
| E-017 | PASS | Document conventions in conspicuous place/Wiki, document localised invariants in code, unwritten conventions unlikely followed, enforce with checker blocking commits — all in the quote. |
| E-018 | PASS | When-in-Rome rule, look at structure, public-before-private, alphabetical, camel/snake case, follow conventions, look for similar prior decisions — all in the quote. |
| E-019 | PASS | Don't change conventions, "better idea" not sufficient, consistency value greater, two questions, others may reintroduce, rarely a good use of time — all in the quote. |
| E-020 | PASS | Obscurity one of two causes, definition, write obvious code, first guesses correct / little time needed, nonobvious costs time and bugs, fewer comments needed — all in the quote. |
| E-021 | PASS | Obviousness in reader's mind, others' code easier to spot, code reviews, "if someone says it's not obvious it's not obvious", learn to write better — all in the quote. |
| E-022 | PASS | Hard to see where parameter docs end/begin, count/names not obvious, whitespace makes structure clear/easier to scan — all in the quote. |
| E-023 | PASS | Never invoked directly, indirect via event module with function pointer/interface, can't tell which function (runtime registration), hard to reason/convince yourself — all in the quote. |
| E-024 | PASS | Red-flag title, quick-reading test, important information not immediately clear — all in the quote. |
| E-025 | PASS | Generic names obscure meaning, result.getKey()/getValue() give no clue, define specialised class with meaningful names/docs, ease of reading not writing, spend extra minutes — all in the quote. |
| E-026 | PASS | Declaration/allocation mismatch misleads, actual type impacts use (performance/thread-safety), better to match — all in the quote. The quote itself names `ArrayLists` and `List`, so the "List holding an ArrayList" example is supported. |
| E-027 | PASS | Apps exit when main returns, RaftClient constructor creates threads continuing after main, document in interface comment and short comment at use, conform to conventions or document — all in the quote. |
| E-028 | PASS | Reuse interface for multiple purposes, I/O disk-files vs network-socket knowledge transfer, more implementations = deeper interface, capture essential features / avoid differing details = abstraction — all in the quote. |
| E-029 | PASS | Reduces change amplification, inherit/override defaults, avoids duplicated method, reduces code modified, creates parent/subclass dependencies, parent instance variables accessed by both / information leakage, complete-knowledge worst case, high complexity — all in the quote. |
| E-030 | PASS | Risk = tactical programming, focus on features not abstractions, put off design decisions, minimal special-purpose then refactor later, argues against investment, rapid complexity accumulation — all in the quote. |
| E-031 | PASS | Increments = abstractions not features, may defer an abstraction until needed, then invest to design cleanly, follow Chapter 6, make it general-purpose — all in the quote. |
| E-032 | PASS | TDD is tactical programming, focuses on features not best design, too incremental, hack next feature to pass test, no obvious time to design, easy to end with a mess — all in the quote. |
| E-033 | PASS | Patterns fit only when they fit, greatest risk over-application, don't force a problem into a pattern, doesn't automatically improve system, more patterns not better — all in the quote. |
| E-034 | PASS | Expose-vs-avoid instance variables, implementation visible externally violates information hiding / increases interface complexity, getters/setters shallow (single line) add clutter, risk of assumed-good patterns led to Java overusage — all in the quote. |
| E-035 | PASS | "Most important idea is still simplicity", improves design and makes systems faster, hence performance without sacrificing clean design — stated/directly entailed by the quote's sentence; the added framing is on the declared line 2817. |
| E-036 | FAIL | Judgment opens "between optimizing every statement and ignoring performance…". The quote says only "something between these extremes" and does not identify the extremes; those are drawn from source line 2819, outside the declared range 2820–2829. Distinct factual component not supported by the quote. |
| E-037 | PASS | Intuitions unreliable even for experienced, acting on intuition wastes time/complicates, measure existing behaviour first, identify few hot places + baseline, re-measure after, back out if no measurable difference unless simpler, no point retaining complexity without speedup — all in the quote. |
| E-038 | PASS | Fundamental change first (cache/different algorithm), else redesign around critical path, smallest code in common case, imagine the "ideal", find closest clean design, remove special cases / single initial test branching off-path for simplicity — all within the quote/declared range 2841–2848. |
| E-039 | PASS | Two problems, special cases checked repeatedly, 6 distinct conditions, too many shallow layers, three identical signatures / same abstraction red flag, allocateAppend nearly pass-through, slows and complicates — all in the quote. |
| E-040 | PASS | Centered on performance-critical paths, smallest code per path, rest of class around them, eliminated shallow layers / deeper internal abstractions / fewer special cases, 20% smaller, single method + single test, availableAppendBytes zeroing three cases — all in the quote. |
| E-041 | PASS | Separate what matters, structure around it, minimise impact of what doesn't, emphasise/make obvious, hide the rest — exactly the quote. |
| E-042 | PASS | Look for leverage, solve many problems with one solution, general-purpose insert/delete interface vs backspace, interface-level irrelevance of invocation, invariant as leverage — all in the quote. |
| E-043 | PASS | Make as little matter as possible, minimise constructor parameters/defaults, minimise places where things matter, hidden info/exception handled low-level/auto-computed config — all in the quote. |
| E-044 | PASS | Emphasise with prominence/repetition/centrality, important things where seen (docs/names/parameters), key ideas repeated, most important at heart, device-driver interface central — all in the quote. |
| E-045 | PASS | Two mistakes, treating too many as important clutters/increases cognitive load, irrelevant method arguments/shallow classes, failing to recognise importance hides info or functionality, continual recreation, impedes productivity, unknown unknowns — all in the quote. |
| E-046 | PASS | Complexity the central challenge, hard to build/maintain/slow, root causes dependencies/obscurity, red flags, deep and generic classes / errors out of existence / separating interface from implementation documentation / investment mindset, extra early work but pay-off, reuse / saved time / skills compound / no longer than quick-and-dirty, reward = more design time not chasing bugs — all within the quote/declared range 2963–2968. |

Summary: PASS 44/46, FAIL 2 — E-012, E-036.
