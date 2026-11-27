# Judge verdict — batch4-51items
- judge: judge-domain-relevance
- verdict: FAIL
- reason: 43 of 51 items land off the declared scope — E-008, E-010, E-015, E-035, E-036, E-037, E-038, E-040, E-041, E-042, E-043, E-045, E-046, E-048 land on processes; E-051 lands on a person; E-039, E-050 land on social systems; E-001, E-002, E-003, E-005, E-006, E-007, E-009, E-011, E-013, E-014, E-016, E-017, E-019, E-020, E-022, E-025, E-026, E-027, E-028, E-029, E-031, E-032, E-033, E-034, E-047, E-049 land on representations. Only E-004, E-012, E-018, E-021, E-023, E-024, E-030, E-044 land on a software system.
- evidence used: the declaration supplied by the caller — the expert is a software architect whose actual task is designing and evolving software systems (judging trade-offs, choosing structures, reasoning about systems); the caller's instruction that the declared scope for this build is judgments that land on a software system — not on a social system, a person, a process, a representation, or an event; the work record — 51 items in /tmp/opencode/judge_inputs/batch4-51items.md, each with id, declared type, source pointer, and a verbatim quote from 13-the-software-architect-elevator-2020.txt. No explicit check-id was supplied; the id batch4-51items is taken from the supplied input file name, matching the batch1-35items, batch2-49items and batch3-102items folders. Surrounding source context around the quoted lines (diagramming chapter ~7270-7760, version-control/collaboration chapter ~8030-8225) was read to fix what each judgment lands on. Traceability and whether the content is real cognition were not judged.
- basis: the declared scope, goal, and reason above — one question only: does the item's judgment land on a software system (its structure, behavior, qualities, trade-offs, or evolution)?

## Per-item verdicts

PASS — the judgment lands on a software system.

| id | declared type | why on-task |
| --- | --- | --- |
| E-004 | JudgmentCriterion | the operative rule is a design obligation for a messaging system: every splitting/distribution of messages must be aggregated back later — system behavior/structure, not merely the picture |
| E-012 | Strategy | for system design it is important to know what kind of thing the system is — defined by a system metaphor — a judgment about the system's own identity and design |
| E-018 | Heuristic | good design resolves conflicting forces into a functional, balanced solution — a trade-off judgment about the designed artifact |
| E-021 | JudgmentCriterion | defects arise at integration between well-tested pieces; coupling lives between components; well-structured architecture vs. Big Ball of Mud — system structure |
| E-023 | JudgmentCriterion | layered architecture gives clear dependencies and easy component replacement but can suffer long latency — properties of a system |
| E-024 | Tradeoff | messy interdependencies impede component replacement while shorter communication paths give resilience — a structural trade-off between two system designs |
| E-030 | JudgmentCriterion | a system's behavior depends solely on how elements are connected, not on the element list (op-amp, database as cache/ledger/queue) — system behavior |
| E-044 | Pattern | feature toggles gate a feature inside the system so code can be integrated but not yet available to users — a mechanism of the software |

FAIL — the judgment lands on something other than a software system.

| id | declared type | lands on | why |
| --- | --- | --- | --- |
| E-001 | JudgmentCriterion | representation | the criterion is about drawing a good picture and whether diagramming practice helps design; the judged object is the depiction, not a system's structure |
| E-002 | Constraint | representation | what UML is to be taken as — a picture aiding comprehension, not a specification — a claim about a notation |
| E-003 | Strategy | representation | consistent visual style and a simple composition model make the visual language a design tool — the object is the icon/visual language |
| E-005 | Pattern | representation | how lines on a train schedule chart intersect where trains pass — a charting convention, and not a software system at all |
| E-006 | Strategy | representation | good diagrams use a consistent visual language: what a box, solid line and dashed line mean — diagram notation |
| E-007 | JudgmentCriterion | representation | picking the visual vocabulary to define an architectural viewpoint — the judged object is the chosen vocabulary of the drawing |
| E-008 | Heuristic | process | good design is tied to the ability to think in abstractions, with diagrams instrumental in that thinking — a claim about the cognition/diagramming activity |
| E-009 | JudgmentCriterion | representation | the frequent problem is a wild mix of abstraction levels in technical documents (the source-code remark is an aside); the judged object is document quality |
| E-010 | Strategy | process | drawing a diagram forces cleaner thinking, one abstraction level at a time — an effect on the author's reasoning process |
| E-011 | JudgmentCriterion | representation | billboard-sized schema posters are useless because they convey reality without emphasis — the judged object is the poster |
| E-013 | JudgmentCriterion | representation | the criterion is that good diagrams lay out entities so balance emerges; "your system may lack balance" is an aside about what a picture fails to show |
| E-014 | JudgmentCriterion | representation | what a well-balanced diagram will show (coupling, cohesion, high-level structure) — the object is the diagram, the system concepts only as depicted |
| E-015 | Strategy | process | code shows what was done but not why — a claim about the difficulty of recovering rationale, i.e. comprehension, not a system property |
| E-016 | Strategy | representation | a hand-drawn sketch vs. engineering-blueprint style conveys how firm the design is — drawing style as a communication device |
| E-017 | JudgmentCriterion | representation | precision versus accuracy when drawing; don't make precise-looking slides that aren't accurate — about slides and drawings |
| E-019 | JudgmentCriterion | representation | not all diagrams are useful as a design technique; a messy picture won't fix a poor design — the judged object is the diagram |
| E-020 | JudgmentCriterion | representation | the picture depicts locations but doesn't convey relationships or function — adequacy of a depiction, not of the system it shows |
| E-022 | Strategy | representation | skepticism about an architecture diagram without connecting lines as a meaningful depiction — judging the drawing |
| E-025 | JudgmentCriterion | representation | diagrams that limit relationships to containment are challenged because they hinder reasoning — the judged object is the diagram |
| E-026 | JudgmentCriterion | representation | list and picture are different projections of the same tree; equal richness of expression — comparing two representations |
| E-027 | Tradeoff | representation | sequence diagrams' weak semantics vs. UML 2's reduced readability — a trade-off inside a notation |
| E-028 | JudgmentCriterion | representation | the purpose of design diagrams and engineering drawings is to give viewers understanding — about drawings |
| E-029 | JudgmentCriterion | representation | without lines a diagram can't show behavior, like ingredients without a recipe — sufficiency of a depiction |
| E-031 | Cue | representation | whether proximity in a diagram carries semantics or just the order the author drew boxes — reading meaning off a drawing |
| E-032 | JudgmentCriterion | representation | prefer capability input as textual lists; wrapping text in boxes isn't architecture — about how requirements are rendered |
| E-033 | JudgmentCriterion | representation | UML relationship semantics are only appreciable by readers of UML Distilled, so such diagrams aren't useful to broad audiences — notation legibility |
| E-034 | Heuristic | representation | any visual variation in a diagram should carry meaning, else eliminate it to cut visual noise — a diagram-authoring rule |
| E-035 | JudgmentCriterion | process | version control is the safety net giving developers confidence to move fast and revert — a development practice/tooling claim |
| E-036 | Cue | process | hesitation over removing, rewriting or parking a paragraph and where the latest copy lives — a personal document-editing workflow |
| E-037 | JudgmentCriterion | process | checking Word files into Git/SharePoint and how laborious Word version comparison is — document version-management tooling |
| E-038 | Cue | process | 20 copies of a document with date/version/initial suffixes; right idea, poor implementation — an ad-hoc file-versioning practice |
| E-039 | JudgmentCriterion | social system | each person keeping their own source of truth causes friction and lost information; version control must be coordinated among team members — team coordination |
| E-040 | JudgmentCriterion | process | real-time collaboration changed how people worked; no time wasted maintaining, mailing, finding or merging document versions — a collaboration workflow |
| E-041 | JudgmentCriterion | process | merging branches is wasteful when others copied over your work and nobody benefits until merge — the branch/merge workflow |
| E-042 | Strategy | process | trunk-based development mandates all changes go into a single authoritative version to avoid drift — a change-management workflow |
| E-043 | Strategy | process | break big changes into a series of smaller tasks — how the work is sequenced |
| E-045 | Strategy | process | very short, single-day branches that merge before you leave work — branching practice |
| E-046 | Tradeoff | process | trunk code isn't instantly released; separate release branches undergo review and testing — release process |
| E-047 | Strategy | representation | for a slide deck, key messages and the storyline matter more than aligning boxes and corporate colors — about presentations |
| E-048 | JudgmentCriterion | process | always being ready to ship distinguishes working iteratively from incrementally — a way-of-working claim (applied here to slide decks) |
| E-049 | JudgmentCriterion | representation | choose a solid message over pretty pictures; a preference in presentation style — communication artifact over system |
| E-050 | JudgmentCriterion | social system | visible green/red builds make the project transparent, building trust outside and motivation within — an effect on the team and its stakeholders |
| E-051 | Cue | person | project managers prefer to massage their message in status meetings rather than share it widely (with teams lacking data at hand) — behavior of people |

Totals: 8 PASS, 43 FAIL (1 person, 14 process, 2 social system, 26 representation). Overall: FAIL — the batch contains a substantial set of items whose judgments land on persons, processes, social systems, or representations rather than on a software system.
