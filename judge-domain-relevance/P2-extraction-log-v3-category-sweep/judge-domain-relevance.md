# Judge verdict — P2-extraction-log-v3-category-sweep
- judge: judge-domain-relevance
- verdict: FAIL
- reason: 9 of the 16 borderline items are off-task — 5 are lifecycle/release-process rigour and 4 are people/staff/schedule management (E0246, E0287, E0291, E0301, E0305, E0868, E0883, E0884, E0902); the prior gate's single E0883 finding is confirmed and the category is eight times larger than one item.
- evidence used: the declaration handed to me — build a mental model of how an architect reasons while designing/maintaining a software system, with the owner's explicit out-of-scope list (writing task: task files/specs/markdown; OpenSpec itself; agent configuration; other agents and handovers; process and workflow rules) and the caller's stated test (RELEVANT when the judgment is about a property of the system, its structure, its operation, its deployment environment, or a decision the architect makes about the system; OFF-TASK when the judgment is about managing people, process, schedule, or tooling for its own sake); the work record — /tmp/opencode/borderline_packet.md, 16 items from openspec-architect/mental-models/architect/extraction-log-v3.md, each verified against its own entry in that log and against the cited line ranges in sources-text/01-fundamentals-of-software-architecture-1e-full.txt, 04-building-evolutionary-architectures-2e-2023.txt, 06-software-systems-architecture-2005.txt
- basis: declared scope = architect cognition for software system design; declared reason = use by the Architect agent deciding within a system design

## Counts
- RELEVANT: 7
- OFF-TASK: 9
- IRRELEVANT: 0 (every item fell on one side or the other; none was off both axes)

| id | verdict | what the judgment is actually about |
|---|---|---|
| E0016 | RELEVANT | Verifying a property of the running system — monitors in production assess technical and business health; verification extended into production, not a testing-process rule. |
| E0099 | RELEVANT | Architectural agility is a system-level property measured by test/release cycle time; corrects the false "we are agile" claim about the system itself. |
| E0103 | RELEVANT | The chosen architectural style has preconditions (automated provisioning, automated test and deploy); an antiquated operating model creates friction. Object is the style and its fit. |
| E0184 | RELEVANT | Process maturity converted into a style-selection constraint: a style depending on Agile practices fails in a non-Agile organisation. Object is which architecture can be built and survive delivery. |
| E0225 | RELEVANT (borderline, RELEVANT) | How far an architectural decision's context extends — application vs integration vs enterprise — which fixes who must be able to read it and where it belongs. Object is the boundary of a decision, not document technique. |
| E0246 | OFF-TASK | Extending a two-dimension risk matrix to user stories inside an Agile iteration for grooming, tracking and prioritisation. Object is the backlog and the iteration plan. |
| E0287 | OFF-TASK | How much control the architect should exert over a team as a function of project duration — shorter project, less control; longer, more. Object is leadership of people against a schedule. |
| E0291 | OFF-TASK | Team size sized against three named pathologies (process loss, pluralistic ignorance, diffusion of responsibility). Object is team composition. |
| E0301 | OFF-TASK | Which three checklists to start from (code completion, unit/functional testing, release). Object is adoption of a development practice. |
| E0305 | OFF-TASK | Root-causing a failed build/deployment and converting it into a permanent release-checklist entry. Object is maintenance of a process artifact. |
| E0867 | RELEVANT | Build determinism — a given version must always yield the same result — as an obligation when change is expected. Object is a property of the system's realization; automation is the means, not the point. |
| E0868 | OFF-TASK | The payback argument for automated build and release: costs time and effort, but always cheaper than the alternative. Object is the cost of process tooling. |
| E0869 | RELEVANT | Environment parity — development and production toolchains and configuration version-controlled, because mismatched environments cause instability. Object is the deployment environment. |
| E0883 | OFF-TASK | Release-management process rigour, scaled by whether deployment is past the test environment. Object is the release process, not the system. Confirms the prior gate. |
| E0884 | OFF-TASK | Investing in an automated release process because it saves effort per release and removes human error. Object is the tooling investment and its effort saving. |
| E0902 | OFF-TASK | Staff overallocation arithmetic — five days nominal against roughly four days of realistic productive capacity. Object is staffing capacity on a plan. |

## Where the line falls, on the borderline calls

Six items sat on the seam and each is ruled explicitly.

**Ruled RELEVANT because a system property survives the process word.**

- **E0867 vs E0868** — the pair that fixes the line for the whole build/release neighbourhood. E0867's criterion is *a given version always yields the same result*; substitute any other means and the obligation is unchanged, so the object is the system's realization. E0868's criterion is *it is always cheaper than the alternative*; strip the automation and only the cost argument is left, so the object is the tooling investment. Same book, same paragraph, two different objects — the split is not a coin flip.
- **E0869** — environment parity, which the caller's own test names as in scope for an architect. The judgment is that mismatched environments cause instability; that is the deployment environment's property.
- **E0099** — the object is the architecture's agility, and cycle time is the measure of it. A slow release cadence means the system is not evolvable; that is a property of the system.
- **E0103 / E0184** — both read as process words but both land as constraints on a style choice: a style has preconditions, and picking one the organisation cannot execute fails on delivery. The architect is choosing an architecture, not running a process.
- **E0225** — nearest miss to the "writing task / markdown documents" exclusion. Kept in scope because the judgment being made is about the *reach* of an architectural decision (application, integration, or enterprise scope) and therefore who must be able to reach the record. That is a decision-boundary judgment wearing storage mechanics. If the build wants a stricter line, this is the one item that would move.

**Ruled OFF-TASK despite sounding operational, because the system is not the object.**

- **E0305** — the root-cause half is defensible, but the operative content is "add an entry to the software release checklist". The object is a process artifact, and it is the closest sibling in book 01 to E0883.
- **E0246** — risk is real, but the object is a user story inside an iteration. The architect's matrix is being borrowed for planning and prioritisation; the system never enters the judgment.
- **E0884** — "will save effort for every release" is the exact off-task shape the caller named. Reliability and repeatability are asserted as benefits of the automation, not argued as properties of the system.
- **E0287 / E0291 / E0902** — plain people-and-schedule management: how hard to lean on a team, how big to make it, how much real capacity a body has. Nothing about the system's structure, operation, or environment.

## Finding — the category ruling the build needs

**The category is real, and it is not a singleton.** "Lifecycle process and project-management discipline" is present in this extraction at **9 of 16 items (56%)** in a set that was deliberately enriched for it, against the prior gate's 1 in 43 (2.3%) on an unsampled basis. Constituent ids, in two shapes:

- **Lifecycle / release-process rigour (5):** E0883, E0884, E0868, E0305, E0301. The recurring tell is an instruction about what to do *around* the software — manage the release process, invest in release automation because it saves effort, root-cause into a checklist, adopt checklists.
- **People / staffing / schedule management (4):** E0287, E0291, E0902, E0246. The recurring tell is a judgment whose variables are people, team size, project duration, story completion, or nominal-versus-real capacity, with the system absent.

Two things the build should carry forward:

1. **The prior 1-in-43 density was a sampling artifact, not the rate.** The 43-item sample happened to contain one member. This run rules on the category rather than the sample, and the category does not stop at E0883.
2. **This 16-item set is not exhaustive.** While verifying sources I saw adjacent log entries in the same shape that the keyword sweep did not select — E0288 (re-score the level of control through the project life cycle) and E0292 (process loss as merge conflicts, push back on adding a team member). Both are the same shape as items I ruled off-task here. I did not rule on them — they were not given to me — but density in the full 1,330-item log cannot be derived from this packet, and the build should expect the category to be larger than 9.
