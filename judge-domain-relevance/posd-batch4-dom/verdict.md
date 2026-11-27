# Judge verdict — posd-batch4-dom

- judge: judge-domain-relevance
- verdict: PASS
- reason: 49 of 49 items are about the declared task — the software architect's mental model of A Philosophy of Software Design 2e, with cognition landing on the software system and on documentation as an artifact of the design (abstraction, interface-vs-implementation documentation, complexity, and bugs in code). No item drifts off the declared subject. Every ch13 item lands on the comment artifact and its design consequences, and every ch14 item lands on naming as documentation/abstraction and its consequences for complexity and bugs. Where people appear they are only actors inside a software-design decision (E-011, E-012, E-028, E-046, E-047, E-049), not the subject of the judgment — as in chunk 3, E-036 failed only because its cognition landed on the psychology/skills of people with software merely mentioned. No item crosses the 2026-10-06 software-only or 2026-10-09 documentation boundary as the landing point of its judgment.
- evidence used: the declaration and scope rulings supplied by the caller; the work record /tmp/opencode/judge_inputs/posd-batch4-49items.md (49 items, E-001..E-049, with verbatim quotes); the subject map openspec-architect/mental-models/architect/12-a-philosophy-of-software-design-2e/01-map.md; brain-precedence rule /tmp/opencode/pref-judge-domain-relevance.txt
- basis: Declared task — extract the software-architecture-relevant expert cognition from A Philosophy of Software Design 2e (2021), chunk 4 = ch13 "Comments Should Describe Things that Aren't Obvious from the Code" (L1684–2208) and ch14 "Choosing Names" (L2210–2435), into the architect mental model; bound by the owner's software-only ruling of 2026-10-06 and the 2026-10-09 documentation ruling (documentation artifacts IN; documentation craft, people/roles/training, meeting/communication people-practice OUT).

## Per-item verdicts
| id | verdict | reason |
|---|---|---|
| E-001 | PASS | Interface comments as the mechanism that makes a module's abstraction usable; lands on abstraction/interface documentation. |
| E-002 | PASS | Commenting conventions chosen for consistency and to ensure comments exist; lands on the comment artifact's role, not prose craft or people. |
| E-003 | PASS | Which declaration categories must carry interface comments and the comment-everything tradeoff; lands on interface documentation. |
| E-004 | PASS | Comments that repeat the code add nothing; lands on comment-artifact quality and obscurity. |
| E-005 | PASS | Self-test for whether a comment makes code easier to understand; lands on the comment artifact. |
| E-006 | PASS | Red flag "Comment Repeats Code"; lands on comment-artifact quality. |
| E-007 | PASS | Use words different from the entity's name so the comment adds information; lands on comment content/artifact. |
| E-008 | PASS | Comments augment code at a different level of detail (lower precision / higher abstraction); lands on abstraction and the comment artifact. |
| E-009 | PASS | Precision comments for variable declarations (units, bounds, null, ownership, invariants); lands on interface documentation. |
| E-010 | PASS | Document a variable by what it represents (nouns not verbs); lands on the representation documented in the artifact. |
| E-011 | PASS | Three questions for higher-level comments (what the code does, simplest explanation, most important thing); lands on abstraction carried by comments. |
| E-012 | PASS | Stepping back to a higher level is the essence of abstraction and what higher-level comments express; lands on abstraction, designer framing incidental. |
| E-013 | PASS | "How we get here" comments describing when a method is invoked; lands on interface documentation. |
| E-014 | PASS | Comments are how abstractions are defined; code is too low-level to describe them; lands on abstraction/comments. |
| E-015 | PASS | Separate interface from implementation comments; interface comments define the abstraction; shallow-class clue; lands on interface/implementation documentation and design quality. |
| E-016 | PASS | Method interface comment combines higher-level behavior with precise args/return/side effects/exceptions/preconditions; lands on interface documentation. |
| E-017 | PASS | IndexLookup class comment leaks implementation detail and states the obvious; lands on interface-vs-implementation documentation. |
| E-018 | PASS | Revised IndexLookup class comment: examples of methods working together in a deep class; lands on class documentation/abstraction. |
| E-019 | PASS | Red flag "Implementation Documentation Contaminates Interface"; lands on interface-vs-implementation documentation. |
| E-020 | PASS | isReady documentation belongs in the implementation, not the interface; lands on interface-vs-implementation documentation. |
| E-021 | PASS | Goal of implementation comments is describing what the code does (not how); block comments for longer methods; lands on implementation documentation. |
| E-022 | PASS | Implementation comments explain why; bug-fix comments reference the bug report to avoid duplication; lands on implementation documentation and bugs. |
| E-023 | PASS | Comment important local variables used over a large span, describing what they represent; lands on code documentation. |
| E-024 | PASS | Cross-module design decisions (e.g. a network protocol affecting sender and receiver) account for many bugs and need documentation; lands on cross-module documentation and bugs. |
| E-025 | PASS | Finding a discoverable central place for cross-module documentation (RAMCloud Status enum); lands on the documentation-placement artifact. |
| E-026 | PASS | designNotes as a central cross-module documentation file with labelled sections; lands on the documentation artifact. |
| E-027 | PASS | designNotes trade-off: single copy vs distance from code and upkeep; lands on documentation-artifact maintainability. |
| E-028 | PASS | Goal of comments is making system structure/behavior obvious to first-time readers; "not obvious" is the reader's call; lands on comments and code obviousness (reviewer line is an application). |
| E-029 | PASS | Names are documentation/abstraction; good names ease understanding and error detection, poor names add complexity and bugs; lands on names, complexity, bugs. |
| E-030 | PASS | The block bug from one name covering two concepts; fileBlock/diskBlock and distinct types; lands on names and bugs in code. |
| E-031 | PASS | Do not settle for "reasonably close" names; choose precise, unambiguous, intuitive names; lands on naming. |
| E-032 | PASS | A name should create an image of the entity (what it is and is not); names are a form of abstraction; lands on naming/abstraction. |
| E-033 | PASS | Good names need precision and consistency; vague names cause misunderstanding; lands on naming and the block bug. |
| E-034 | PASS | Red flag "Vague Name"; lands on naming. |
| E-035 | PASS | cursorVisible over blinkStatus; boolean names should be predicates; lands on naming. |
| E-036 | PASS | Naming a variable result in a void method misleads; use mergedLine/totalChars; lands on naming and code clarity. |
| E-037 | PASS | Linux struct socket vs struct sock is a poor pair; prefer distinguishable names clarifying the relationship; lands on naming. |
| E-038 | PASS | A name can be too specific (delete(Range selection) to range); lands on naming. |
| E-039 | PASS | Difficulty choosing a precise name is a red flag that the object lacks a clean design; consider refactoring; lands on naming and design. |
| E-040 | PASS | Consistent naming and its three requirements; the file-system block bug; lands on naming and bugs. |
| E-041 | PASS | Distinguishing prefixes (srcFileBlock/dstFileBlock) for same-sort variables; lands on naming. |
| E-042 | PASS | Consistent loop-variable naming (i outermost, j nested); lands on naming. |
| E-043 | PASS | Every word in a name should add information; drop generic nouns such as Object; lands on naming. |
| E-044 | PASS | Type information in names (Hungarian notation) is not recommended; lands on naming. |
| E-045 | PASS | An instance variable repeating the class name is extraneous; lands on naming. |
| E-046 | PASS | Longer name count vs short n; readability of the code; lands on naming. |
| E-047 | PASS | Go culture reusing short names for different things is risky; readability determined by readers; lands on naming and bugs. |
| E-048 | PASS | Gerrand's rule: the greater the declaration-to-use distance, the longer the name; lands on naming. |
| E-049 | PASS | Well-chosen names make code obvious and reduce bugs; naming as an investment; lands on the naming artifact — the skill/experience clause is subordinate motivation, not the judgment's landing point. |

## Disagreements
None — I agree with the extractor's on-task framing for all 49 items; the extractor kept the cognition on the software artifact throughout.

Borderline calls recorded for transparency (all still PASS, none is off-task):
- E-002 (commenting conventions) is the closest to the "documentation craft" line, but its justification — consistency, readability, and ensuring comments exist — lands on the comment artifact's role in the software design (2026-10-09 in scope), not prose mechanics or a people practice.
- E-011 / E-012 reference the writer's thinking ("the detail-first habit of engineering"; "great software designers step back"), but the judgment lands on the abstraction the code must present and on higher-level comments, not the psychology of people.
- E-028 includes reviewer feedback ("don't argue with them"), but its judgment lands on the design principle that "obvious" is judged from the first-time reader's perspective and on comments/code obviousness, not meeting/communication people-practice.
- E-049 is the only item whose quote materially discusses skill development ("developing a skill for naming… as you get more experience"). It passes because its primary cognition lands on the naming artifact and its software-design consequences (code obviousness, fewer bugs), with the skill clause a subordinate motivational closing; cf. chunk-3 E-036, which failed only because its cognition landed on people's psychology/skills with software merely mentioned.
