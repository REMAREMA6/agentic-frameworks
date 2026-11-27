# Judge verdict — batch4-51items

- judge: judge-cognitive-content
- verdict: FAIL (41 pass, 10 fail of 51)
- reason: 41 items capture how an experienced practitioner judges or acts; 10 items are restated facts — a definition, a description of what something does, or a report of an outcome — with no decision, criterion, trade-off, or diagnostic reading inside the quote.
- evidence used: the basis handed to me (51 verbatim quotes in /tmp/opencode/judge_inputs/batch4-51items.md, each with id, declared type and source pointer), the declaration fields that came with each item (id, declared type, source), and the work report (the input file itself; no separate report supplied). For grounding I read the underlying text at /home/lordwhitefire/agentic-frameworks/openspec-architect/intent/knowledge-base/13-the-software-architect-elevator-2020.txt lines 7260-7759 and 8020-8239, which covers every cited range.
- basis: as supplied — the 51 quotes listed in /tmp/opencode/judge_inputs/batch4-51items.md, source ranges lines 7275-8220 of the same file.

## Model consulted

Both models were consulted; no clash arose. The model handed to me (decision/judgment/strategy versus restated fact, PASS or FAIL with a one-line reason per fail) governs, and the working workspace's model — no `.opencode/domain-brain.json` is declared in this workspace — adds nothing to contradict it. No third model was supplied and none was invented.

## Test applied

PASS if the quote contains at least one of: an evaluative criterion, a prescription, a weighed trade-off, a prioritisation or stated preference, a diagnostic reading of evidence, or a rationale showing why a practice is chosen. FAIL if the quote only defines a term, describes what something is or does, or reports an occurrence, with no call made inside it.

## Per-item rulings

| id | declared type | verdict |
|---|---|---|
| E-001 | JudgmentCriterion | pass |
| **E-002** | Constraint | **fail** |
| **E-003** | Strategy | **fail** |
| E-004 | JudgmentCriterion | pass |
| **E-005** | Pattern | **fail** |
| E-006 | Strategy | pass |
| E-007 | JudgmentCriterion | pass |
| E-008 | Heuristic | pass |
| E-009 | JudgmentCriterion | pass |
| E-010 | Strategy | pass |
| E-011 | JudgmentCriterion | pass |
| E-012 | Strategy | pass |
| E-013 | JudgmentCriterion | pass |
| E-014 | JudgmentCriterion | pass |
| **E-015** | Strategy | **fail** |
| E-016 | Strategy | pass |
| E-017 | JudgmentCriterion | pass |
| E-018 | Heuristic | pass |
| E-019 | JudgmentCriterion | pass |
| E-020 | JudgmentCriterion | pass |
| E-021 | JudgmentCriterion | pass |
| E-022 | Strategy | pass |
| E-023 | JudgmentCriterion | pass |
| E-024 | Tradeoff | pass |
| E-025 | JudgmentCriterion | pass |
| E-026 | JudgmentCriterion | pass |
| E-027 | Tradeoff | pass |
| E-028 | JudgmentCriterion | pass |
| E-029 | JudgmentCriterion | pass |
| E-030 | JudgmentCriterion | pass |
| E-031 | Cue | pass |
| E-032 | JudgmentCriterion | pass |
| E-033 | JudgmentCriterion | pass |
| E-034 | Heuristic | pass |
| E-035 | JudgmentCriterion | pass |
| E-036 | Cue | pass |
| E-037 | JudgmentCriterion | pass |
| E-038 | Cue | pass |
| E-039 | JudgmentCriterion | pass |
| **E-040** | JudgmentCriterion | **fail** |
| E-041 | JudgmentCriterion | pass |
| **E-042** | Strategy | **fail** |
| E-043 | Strategy | pass |
| **E-044** | Pattern | **fail** |
| E-045 | Strategy | pass |
| **E-046** | Tradeoff | **fail** |
| E-047 | Strategy | pass |
| **E-048** | JudgmentCriterion | **fail** |
| E-049 | JudgmentCriterion | pass |
| E-050 | JudgmentCriterion | pass |
| **E-051** | Cue | **fail** |

## Fail reasons (one line each)

- **E-002** — Glosses what the "UML as Sketch" camp means (a picture to aid comprehension, not a language or specification); a restated definition of a named position, with no decision or constraint exercised in the quote.
- **E-003** — Describes what another book provides (a pattern language in text and icons whose style lets it become a design tool); a reported property of a publication, no strategy.
- **E-005** — States how lines behave on a Marey train chart (they intersect where opposing trains pass); a factual description of a diagram with no judgment in it.
- **E-015** — States a general observation about code (what was done is visible, why is harder to recover); no criterion, choice, or course of action appears in the quote — the actual strategy (indicating degrees of uncertainty) sits outside it.
- **E-040** — Reports the observed outcome of adopting real-time shared editing ("fundamentally changed the way people worked", "no time was wasted on maintaining, mailing, finding, or merging"); a historical report, no judgment exercised.
- **E-042** — Defines trunk-based development as mandating all changes into one authoritative version and restates its obvious consequence (no drift); a description of an approach rather than a decision weighed.
- **E-044** — Describes what feature toggles do (integrate code without exposing it to users); a restated definition of a mechanism, no practitioner call.
- **E-046** — States that trunk code is not instantly released and that teams use separate release branches for review and testing; a reported practice with no trade-off weighed in the quote.
- **E-048** — Asserts that "always being ready to ship" highlights the iterative/incremental difference without stating or applying the distinction; no criterion or judgment present.
- **E-051** — Enumerates two obstacles to transparency (project managers massaging status messages, teams lacking data at hand); a reported list of obstacles with no cue read and no call made.

## What the passing items rest on

- **Criterion applied to an artifact** (E-004, E-011, E-014, E-019, E-020, E-026, E-028, E-029): usefulness tests the practitioner actually applies — diagrams must let you reason about behavior; correctness and detail alone do not earn a diagram its place; single-level completeness without emphasis is still useless; a picture that merely projects a tree a list already shows adds nothing.
- **Diagnostic reading of evidence** (E-009, E-013, E-021, E-022, E-025, E-031, E-036, E-038): mixed abstraction levels as the most frequent defect; failure to find balance in the drawing read as the system lacking structure; absent connecting lines as grounds for skepticism; box proximity read as layering at best and drawing order at worst; felt slowdown and 20 versioned copies on a file server read as symptoms of missing version control.
- **Trade-off and conflict resolution** (E-017, E-018, E-023, E-024, E-027, E-041): precision versus accuracy; layered topology buys easy replacement at the cost of latency and single points of failure while the messy alternative buys resilience at the cost of replaceability; UML 2 semantics bought at the cost of readability; the waste of merging and of work hidden in a branch.
- **Prescription with a reason** (E-006, E-007, E-010, E-012, E-016, E-032, E-034, E-037, E-039, E-043, E-045): consistent visual vocabulary chosen to fix the viewpoint; draw to force one abstraction level at a time; omit unimportant detail; sketch style signals "for discussion" and blueprint style signals "final"; visual variance must carry semantics or be eliminated; Word-into-Git rejected for laborious diffs; version control coordinated because parallel copies lose information; break big changes down; one-day branches are still trunk-safe.
- **Prioritisation and stated preference** (E-001, E-008, E-019, E-033, E-047, E-049): good design before a good picture, and diagramming fed back into design; message and storyline over polished boxes; audience fit over notation richness; a solid message over pretty pictures because the author is an architect, not an artist.

## Marginal calls and why

- E-009 passes and E-015 fails: E-009 makes an experience-based call about which defect to flag first ("the most frequent problem I encounter"), which is a review judgment; E-015 only states a condition of code, with no defect called, no rule, and no action.
- E-002 fails while E-028 passes: E-002 is a gloss defining a label ("camp, meaning …"), restating what a position holds; E-028 states the standard against which diagrams are then judged (understand the system, especially its behavior) and is applied immediately after in the source.
- E-040 fails while E-035 and E-050 pass: E-040 reports what happened when a tool arrived (a witnessed outcome); E-035 and E-050 state general rationales for keeping a practice (reversibility is what makes speed safe; visible status yields trust and motivation).
- E-046 fails despite its Tradeoff label: the quote separates trunk from release and describes what release branches do; it never weighs a conflict or names a cost against a benefit.
- I did not judge traceability, source fidelity, or task relevance — those belong to other judges.
