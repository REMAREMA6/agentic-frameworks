# Judge verdict — posd-batch5-dom

- judge: judge-domain-relevance
- verdict: FAIL
- reason: 45 of 46 items are about the declared task — the software-design cognition of *A Philosophy of Software Design 2e* (ch15–22), with judgment landing on the software system or on documentation as a software artifact (interface comments, comments-first, comment placement/duplication, consistency, invariants, obscurity/obviousness, inheritance, performance, "what matters", complexity). One item (E-030) lands on a development *process* — a critique of agile development as a methodology — which the software-only ruling and the map's agile-process exclusion put out of scope. E-031, from the same section, is kept because its judgment lands on the software abstraction (design increments as abstractions, general-purpose design), not on the process.
- evidence used: the declaration and the two owner rulings supplied by the caller; the work record `/tmp/opencode/judge_inputs/posd-batch5-46items.md` (46 items, E-001..E-046, with source pointers and verbatim quotes); the workspace map `openspec-architect/mental-models/architect/12-a-philosophy-of-software-design-2e/01-map.md` (read in full, including exclusions); the source book `openspec-architect/intent/knowledge-base/12-a-philosophy-of-software-design-2e-2021.txt` (ch19/19.2 L2760–2771 and ch21–22 L2940–2968 read to confirm the map's out-of-scope bands).
- basis: Declared task — build the Architect's expert mental model of software design from *A Philosophy of Software Design 2e*, chunk 5 = ch15 Write The Comments First, ch16 Modifying Existing Code, ch17 Consistency, ch18 Code Should be Obvious, ch19 Software Trends, ch20 Designing for Performance, ch21 Decide What Matters, ch22 Conclusion (L2437–2968). Bound by owner ruling 2026-10-06 (software-only cognition: a judgment counts only if it lands on a SOFTWARE SYSTEM, not a person/process/representation/event), owner ruling 2026-10-09 (documentation artifacts IN — docs, their structure, what makes them good/bad as software artifacts; documentation craft / people-roles-training / meeting-and-communication practice OUT), and the workspace map (WINS on a clash), which excludes the ch19 agile-process discussion (L2761) and the ch21 "life philosophy"/"technical writing" paragraphs (L2956–2957).

## Per-item verdicts
| id | verdict | reason |
|---|---|---|
| E-001 | PASS | Comments-first as design process; lands on the documentation/abstraction artifact (map: ch15 comments-first in scope). |
| E-002 | PASS | Delayed comments produce poor comments; lands on comment-artifact quality, not people or craft mechanics. |
| E-003 | PASS | Class-level comments-first procedure; lands on the class's interface/abstraction and its comments. |
| E-004 | PASS | Comments capture abstractions and act as a complexity canary; lands on system design. |
| E-005 | PASS | Red flag "Hard to Describe"; lands on the design of the method/variable described. |
| E-006 | PASS | Cost argument defending comments-first; lands on the comments-as-design practice (map ch15 in scope). |
| E-007 | PASS | A system's design evolves; mature design set by evolution; complexity creep; lands on system design. |
| E-008 | PASS | Tactical programming (incl. editing existing code) messes the system design; lands on the system. |
| E-009 | PASS | Strategic approach when modifying existing code; lands on system design. |
| E-010 | PASS | Investment mindset / leave the design better when modifying code; lands on the system. |
| E-011 | PASS | Keep comments near code; documentation placement affects maintainability; lands on the comment artifact. |
| E-012 | PASS | Push implementation comments to the narrowest scope; lands on the documentation artifact's structure. |
| E-013 | PASS | Comments belong in the code, not the commit log; documentation placement; lands on the artifact. |
| E-014 | PASS | Avoid duplication in comments; document each decision once; lands on the documentation artifact. |
| E-015 | PASS | Consistency reduces complexity; lands on the software system. |
| E-016 | PASS | Invariants reduce special cases and ease reasoning; lands on the system. |
| E-017 | PASS | Document and enforce conventions for consistency; lands on system conventions/tooling. |
| E-018 | PASS | "When in Rome" follow code conventions; lands on the code/system's structure. |
| E-019 | PASS | Don't change existing conventions; lands on system consistency (organisation clause incidental). |
| E-020 | PASS | Obscurity as a main cause of complexity; lands on the system and its code. |
| E-021 | PASS | Obviousness is judged by the reader / via code review; lands on code obviousness (review is the method). |
| E-022 | PASS | Whitespace reveals parameter-documentation structure; lands on the documentation artifact's structure (2026-10-09 in scope). |
| E-023 | PASS | Event-driven programming is inherently nonobvious; lands on software structure. |
| E-024 | PASS | Red flag "Nonobvious Code"; lands on code. |
| E-025 | PASS | Generic containers obscure meaning; use specialized containers; lands on the system. |
| E-026 | PASS | Declaration type must match allocation; misleads readers; lands on code. |
| E-027 | PASS | Document behavior that violates reader expectations; lands on system behavior/conventions. |
| E-028 | PASS | Interface inheritance gives leverage against complexity; lands on system structure. |
| E-029 | PASS | Implementation inheritance cuts change amplification but leaks information; lands on the system. |
| E-030 | FAIL | Judgment lands on a development process — "agile development can lead to tactical programming" — a critique of the agile methodology; out per 2026-10-06 (processes) and the map's excluded agile-process discussion (L2761 band). |
| E-031 | PASS | Design increments should be abstractions, designed cleanly and general-purpose; lands on the software abstraction, not the process. |
| E-032 | PASS | TDD judged by its design outcome ("finds features, not the best design… ends in a mess"); lands on the system's design (map names TDD system-landing). |
| E-033 | PASS | Design patterns help only when they fit; over-application harms the system; lands on software design. |
| E-034 | PASS | Getters/setters are shallow, expose implementation, raise interface complexity; lands on the system. |
| E-035 | PASS | Performance: simplicity is still the most important idea; lands on system design. |
| E-036 | PASS | Choose "naturally efficient" designs; know expensive operations; micro-benchmarks; lands on design/tooling. |
| E-037 | PASS | Measure before and after performance changes; back out changes that don't help; lands on the system. |
| E-038 | PASS | Redesign around the critical path / fundamental fixes; lands on system design. |
| E-039 | PASS | Buffer critical-path problems: repeated special cases, shallow layers; lands on the software system. |
| E-040 | PASS | Buffer refactor around critical paths, fewer special cases; lands on the software system. |
| E-041 | PASS | Separate what matters from what doesn't; structure systems accordingly; lands on the system. |
| E-042 | PASS | Look for leverage points (general-purpose interfaces, invariants); lands on the system. |
| E-043 | PASS | Minimize what matters; defaults, hiding, auto-computed config; lands on the system. |
| E-044 | PASS | Emphasize what matters via prominence/repetition/centrality; lands on the system. |
| E-045 | PASS | Two mistakes in deciding what matters; clutter vs missing importance; lands on the system. |
| E-046 | PASS | Complexity is the central challenge; root causes and remedies; lands on software design. |

## Summary
PASS 45/46, FAIL 1 — FAIL id: E-030. The single failure is the agile-development critique, whose judgment lands on a development process (a methodology) rather than on a software system; every other item's cognition lands on the software system or on documentation-as-a-software-artifact, within the declared scope and the map's exclusions.

## Borderline calls recorded (all still PASS)
- E-002, E-006, E-003 describe when/how developers write comments and the time cost, but their judgments land on the comment artifact's quality and on comments-as-design — ch15 comments-first, which the map explicitly puts in scope — not on people or prose craft.
- E-021 names code reviews, but its judgment lands on code obviousness being a reader-side property, not on the review process.
- E-022 is near the "documentation craft" line, but it is about the documentation artifact's structural clarity (which the 2026-10-09 ruling puts in scope), not prose-style mechanics.
- E-031 sits in the map's agile section, but unlike E-030 its judgment lands on the software abstraction (design increments as abstractions), so it is kept in scope.
