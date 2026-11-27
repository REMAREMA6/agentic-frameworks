# Judge verdict — batch2-49items
- judge: judge-domain-relevance
- verdict: FAIL
- reason: 10 of 49 items land off the declared scope — E-001 (documentation), E-007 (architect's KPI / a person's contribution), E-010 (budget-procurement processes and vendor sales pressure), E-018 (Agile as process), E-024 / E-027 / E-028 / E-029 (people, operators, org structure), E-043 (test/deploy process and org skills), E-047 (IT org run-vs-change structure).
- evidence used: the declaration supplied by the caller — the expert is a software architect, actual task is designing and evolving software systems (judging trade-offs, choosing structures, reasoning about systems); declared scope — judgments that land on a software system, not on a social system, a person, a process, a representation, or an event. Work record: 49 items in /tmp/opencode/judge_inputs/batch2-49items.md, each with id, declared type, source pointer, and a verbatim quote from 13-the-software-architect-elevator-2020.txt. No explicit check-id was supplied; the id `batch2-49items` is taken from the supplied input file name.
- basis: the declared scope, goal, and reason above — one question only: does the item's judgment land on a software system?

## Per-item verdicts

PASS — the judgment lands on a software system (its structure, behavior, design options, or evolution).

| id | declared type | why on-task |
| --- | --- | --- |
| E-002 | JudgmentCriterion | judge whether a design constitutes architecture (nontrivial decisions made in context) — lands on the system |
| E-003 | Heuristic | design choices driven by system context; decisions and their rationale in the design |
| E-004 | JudgmentCriterion | architecture is fit/unfit for purpose — a property of the system |
| E-005 | JudgmentCriterion | assessing implicit constraints/nonrequirements in proposed designs; a design can be fit for purpose |
| E-006 | JudgmentCriterion | meaning of a design decision; meaningful choices carry downsides (service layer, multi-cloud) |
| E-008 | JudgmentCriterion | irreversibility in software designs and eliminating it — system structure |
| E-009 | Strategy | minimize early irreversible decisions via flexible/modular design |
| E-011 | Tradeoff | horizontal scaling bought with complexity and vendor lock-in |
| E-012 | Strategy | abstraction as a hedge against vendor risk — a system structure choice |
| E-013 | Tradeoff | strike price for switching providers; a range of design options at different costs |
| E-014 | JudgmentCriterion | uncertainty raises the value of a scalability/deferral option in the design |
| E-015 | JudgmentCriterion | time-to-maturity governs the value of a deferred design option |
| E-016 | Pattern | real-option categories mapped onto architecture (defer/abandon/expand/contract) |
| E-017 | Strategy | find low-cost architectural options (arbitrage); e.g. open-source ORM |
| E-019 | Strategy | evolutionary architecture driven by a fitness function |
| E-020 | JudgmentCriterion | reason about behavior of complex systems; structure as a means to behavior |
| E-021 | Heuristic | negative feedback loops and a system's limited self-stabilizing range |
| E-022 | Heuristic | positive feedback loops are explosive and hard to counteract — property of system behavior |
| E-023 | JudgmentCriterion | organized complexity as the domain of systems and systems architecture |
| E-025 | JudgmentCriterion | structure is a means to desired behavior (redundancy for availability, etc.) |
| E-026 | Cue | emergent behavior from component interrelationships; reasoning about it is the architect's work |
| E-030 | JudgmentCriterion | complex configuration is really programming in a poorly designed constrained language — design judgment |
| E-031 | Tradeoff | buy-over-build/COTS: reuse and offloaded maintenance vs. vendor abstraction downsides |
| E-032 | JudgmentCriterion | how much an abstraction should remove — abstraction design in the system |
| E-033 | JudgmentCriterion | GUI packaging does not remove the weight of the underlying workflow model |
| E-034 | Strategy | tests for whether a tool's visual model is real abstraction or a veneer |
| E-035 | JudgmentCriterion | executable vs. data as the criterion for configuration; configuration is safer, not foolproof |
| E-036 | JudgmentCriterion | design-time vs. runtime configuration; microservices and tooling overturn the assumption |
| E-037 | JudgmentCriterion | distributed-systems "configuration" is really high-level programming of the composition layer |
| E-038 | JudgmentCriterion | where configuration belongs; the label does not remove complexity — apply full delivery practices |
| E-039 | Cue | what legacy systems are and why they persist — a property of systems |
| E-040 | Constraint | technology outruns the business; regulations and security block "never touch a running system" |
| E-041 | Heuristic | systems become legacy by not evolving; fear of change freezes the system |
| E-042 | JudgmentCriterion | managed evolution requires an agile, changeable system; immobility is a liability |
| E-044 | JudgmentCriterion | MTTR matters as much as MTBF — how the system recovers |
| E-045 | Constraint | version-upgrade coupling cascades across the software stack |
| E-046 | Tradeoff | short-term optimization vs. long-term velocity; customization creates an un-upgradable system |
| E-048 | JudgmentCriterion | planned obsolescence: replaceability, data export, business-logic extraction, lock-in |
| E-049 | Heuristic | frequent change and upgrades force automation; keep change routine so the system can evolve |

FAIL — the judgment lands on something other than a software system.

| id | declared type | lands on | why |
| --- | --- | --- | --- |
| E-001 | JudgmentCriterion | representation | the test is applied to architecture documentation — whether the document contains nontrivial decisions and rationale; the judged object is the artifact |
| E-007 | Cue | person | the claim is about an architect's KPI — decision count as a measure of a person's contribution (like lines of code) |
| E-010 | Cue | social system | early decision pressure is attributed to budget-approval/procurement processes and vendors selling tooling; no claim about a system |
| E-018 | Heuristic | process | the claim is that Agile methods and architecture are both ways to handle uncertainty, "friend not foe" — a judgment about a development process |
| E-024 | Heuristic | person | bounded rationality: people act rationally only within the context they observe (apartment heating, wallets) — a claim about people's behavior |
| E-027 | Cue | person | operators' mental model diverges from the real system and they act on the events they observe; the judgment lands on operators and their actions |
| E-028 | Heuristic | person | humans are bad at steering slow-feedback systems (beer game, credit-card overuse) — a claim about people |
| E-029 | Strategy | social system | fix causes not symptoms of full calendars, misaligned organizational structure, visibility of the electricity meter; the targeted system is an organization/social setting, not a software system |
| E-043 | Tradeoff | process | organizations lacking tooling and skills, testing all scenarios up front and deploying "blind" to maximize MTBF; the trade-off is about the delivery/testing process and organizational risk attitude |
| E-047 | JudgmentCriterion | social system | separating "run" from "change" in IT organizations guarantees system aging and skews budget; the judged object is the organizational structure and its spending |
