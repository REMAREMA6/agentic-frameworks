# Judge verdict — batch3-102items
- judge: judge-domain-relevance
- verdict: FAIL
- reason: 46 of 102 items land off the declared scope — E-003, E-017, E-029, E-034, E-055, E-088, E-092, E-097, E-099 land on processes; E-004, E-018, E-021, E-022, E-037, E-060, E-062, E-075, E-077, E-078, E-080 land on persons; E-019, E-035, E-036, E-039, E-053, E-054, E-057, E-059, E-076, E-081 land on social systems; E-014, E-016, E-058, E-061, E-063, E-064, E-065, E-066, E-068, E-069, E-070, E-072, E-073, E-074, E-079, E-082 land on representations.
- evidence used: the declaration supplied by the caller — the expert is a software architect whose actual task is designing and evolving software systems (judging trade-offs, choosing structures, reasoning about systems); the caller's instruction that the declared scope for this build is judgments that land on a software system — not on a social system, a person, a process, a representation, or an event; the work record — 102 items in /tmp/opencode/judge_inputs/batch3-102items.md, each with id, declared type, source pointer, and a verbatim quote from 13-the-software-architect-elevator-2020.txt. No explicit check-id was supplied; the id batch3-102items is taken from the supplied input file name, matching the batch1-35items and batch2-49items folders. Surrounding source context around the quoted lines was read to fix what each judgment lands on. Traceability and whether the content is real cognition were not judged.
- basis: the declared scope, goal, and reason above — one question only: does the item's judgment land on a software system (its structure, behavior, qualities, trade-offs, or evolution)?

## Per-item verdicts

PASS — the judgment lands on a software system.

| id | declared type | why on-task |
| --- | --- | --- |
| E-001 | Strategy | build automation and self-service capability into IT — a strategy about what the system does |
| E-002 | JudgmentCriterion | judge automation by repeatability and resilience (system qualities), not just efficiency |
| E-005 | JudgmentCriterion | disaster/outage recovery depends on the systems being fully automated to return to a running state |
| E-006 | Heuristic | make scripts idempotent so repeated runs cause no harm — a property of the software |
| E-007 | JudgmentCriterion | self-service, a system capability, yields better control, accuracy and traceability than semi-manual handling |
| E-008 | Constraint | the self-service change path still runs validations and approvals inside the workflow |
| E-009 | Strategy | an approved request is pushed to production by the workflow without human intervention |
| E-010 | Strategy | config lives in the source repo, changes flow through PR/merge, deploy is triggered automatically — toolchain/system structure |
| E-011 | Tradeoff | manual UI entry vs. APIs for configuring fleets of servers — a system-interface trade-off |
| E-012 | Strategy | the system should anticipate needs and answer before the question is asked |
| E-013 | Constraint | control requires two-way communication referencing current system state |
| E-015 | Tradeoff | immutable, fully automated infrastructure lets reality match the configuration scripts |
| E-020 | JudgmentCriterion | virtualized and programmable infrastructure is required for the scalability and evolution of digital applications |
| E-023 | Strategy | reversibility: revert quickly to a known stable state when a new configuration misbehaves |
| E-024 | Strategy | reset version control to the last good version, rebuild and republish rather than undo — system state management |
| E-025 | JudgmentCriterion | software and infrastructure become ephemeral and cheap to re-create — a system property |
| E-026 | Pattern | red build leads to rollback; configuration automation regains a known stable state |
| E-027 | JudgmentCriterion | a long-unchanged "pet" server is a risk; replaceable server design |
| E-028 | JudgmentCriterion | servers and components are reconfigurable and re-creatable automatically in minutes |
| E-030 | Strategy | automatic checks in the code submit pipeline detect syntax errors and conflicting regular expressions |
| E-031 | Strategy | generate per-instance configurations with a purpose-built language instead of hand-maintained files |
| E-032 | Strategy | solve configuration testing and debugging problems by writing more software tools |
| E-033 | JudgmentCriterion | ban GUI configuration tooling: doesn't integrate, isn't testable, error prone — tooling design |
| E-038 | Strategy | standardize the base IT components and leave developers a blank sheet above it — platform structure |
| E-040 | JudgmentCriterion | interface/compatibility standards let components combine and evolve independently (HTTP) |
| E-041 | Strategy | platform standards split IT into a standardized lower layer and a differentiated upper layer |
| E-042 | Heuristic | reuse heavy, less-visible components across models; differentiate the visible ones |
| E-043 | JudgmentCriterion | networking and hardware make the best standardized base layer — low business value, low rate of change |
| E-044 | Strategy | platforms expose services to upper layers through portals or APIs |
| E-045 | Cue | cloud and serverless shift the boundary between infrastructure and application layers |
| E-046 | JudgmentCriterion | platforms include delivery tool chains, monitoring and service meshes — an ecosystem offered to applications |
| E-047 | JudgmentCriterion | well-done lower-layer standardization does not constrain the functionality delivered |
| E-048 | JudgmentCriterion | strict platform standards (one deploy path, one OS, one monitoring framework) enable innovation |
| E-049 | JudgmentCriterion | platforms fail by deprecating components, inconsistent interfaces, poor integration — platform quality |
| E-050 | Heuristic | choose an abstraction level that shields complexity yet is usable by many tools — platform design |
| E-051 | JudgmentCriterion | standards and platforms must evolve with technology or become a road block — lifecycle of the platform |
| E-052 | JudgmentCriterion | stability must not mean outdated or insecure: keep product versions patched and current |
| E-056 | JudgmentCriterion | de facto technical standards such as Docker fuel the creation of platforms |
| E-067 | JudgmentCriterion | architecture is about how pieces are put together — boxes and lines are component relationships |
| E-071 | JudgmentCriterion | pick the product that fits the systems already in place rather than the nominally "best" one |
| E-083 | JudgmentCriterion | a good programming language plus a disciplined SDLC beats "easy" configuration — a tooling/structure choice |
| E-084 | Cue | detect rebranded old products; judge the product's actual technical state under the marketing |
| E-085 | Strategy | use the real world as an additional source of design guidance for complex systems |
| E-086 | JudgmentCriterion | throughput optimization yields a concurrent, asynchronous, decoupled, competing-consumer processing model |
| E-087 | Pattern | a correlation problem is solved by a correlation identifier, the pattern used in messaging architectures |
| E-089 | JudgmentCriterion | distributed systems cannot rely on two-phase commit and need alternative error-handling strategies |
| E-090 | Strategy | simplest error handling: ignore the error and continue, or discard partial work |
| E-091 | JudgmentCriterion | tolerating an error can beat building correction when the loss is small and handling adds complexity |
| E-093 | JudgmentCriterion | retry when a renewed attempt can succeed (transient glitch, restarted system); not for business-rule violations |
| E-094 | Strategy | idempotent components let you reissue operations; receivers absorb duplicate detection |
| E-095 | JudgmentCriterion | a basic retry succeeds surprisingly often in built systems |
| E-096 | Strategy | compensating actions put the system back into a consistent state after a failed operation |
| E-098 | Tradeoff | two-phase commit simplifies error handling but costs throughput and scalability via stateful transaction resources |
| E-100 | Pattern | conversation pattern: a short synchronous interaction plus a longer asynchronous interaction between participants |
| E-101 | Strategy | defining your own language establishes a canonical data model that optimizes downstream processing |
| E-102 | Strategy | the real world is asynchronous, so an asynchronous messaging architecture models such interactions naturally |

FAIL — the judgment lands on something other than a software system.

| id | declared type | lands on | why |
| --- | --- | --- | --- |
| E-003 | Strategy | process | the argument for automation is that humans err and work is performed ad hoc without documentation — a claim about how work is done |
| E-004 | Cue | person | the error rate is attributed to operators lacking routine — a claim about the people performing the tasks |
| E-014 | JudgmentCriterion | representation | "full transparency on existing system structures and a clear vocabulary are paramount", plus weeks needed to understand state — the judged object is how systems are described and known |
| E-016 | Strategy | representation | encode tacit knowledge into artifacts so processes become visible and knowledge transfers — a knowledge-representation and transfer claim |
| E-017 | JudgmentCriterion | process | full automation makes processes well defined and explicit and removes variation from manual processes — the judged object is the work process |
| E-018 | Strategy | person | humans remain best at creative ideas; keep the separation of duty and let machines take the repeatable tasks — a judgment about people's roles and capabilities |
| E-019 | JudgmentCriterion | social system | corporate IT's uneasy relationship with code and unfamiliarity with the modern life cycle — a claim about an organization |
| E-021 | Cue | person | folks in infrastructure and operations are detached from contemporary development practice — about those people |
| E-022 | Heuristic | person | what "they" believe about Agile and have not had time to conclude about immutability — about people's beliefs |
| E-029 | JudgmentCriterion | process | software-defined infrastructure is defined as adopting a rigorous development life cycle (disciplined development, automated testing, CI) — a process judgment |
| E-034 | JudgmentCriterion | process | the directive is to make the SDLC fast but disciplined and automated but quality oriented — the judged object is the development process |
| E-035 | JudgmentCriterion | social system | harmonization is judged by economies of scale, vendor negotiating power, skills availability and company innovation — organizational economics, not a system's structure |
| E-036 | JudgmentCriterion | social system | benefits of the A4 paper-size standard (selection, stacking, sleeves, copiers) — a physical/social convention with no software system |
| E-037 | JudgmentCriterion | person | A4 paper increases creativity by letting users focus — a claim about users' creative behavior |
| E-039 | JudgmentCriterion | social system | product standards save money by bundling purchasing power and are unpopular with developers — procurement and people's preferences |
| E-053 | Strategy | social system | standards that exist only on paper will not be followed; make them the easy choice — adoption behavior |
| E-054 | Strategy | social system | reward adopters with lower prices, better service and shorter provisioning — an incentive and market arrangement |
| E-055 | Cue | process | requiring all application owners' agreement before a platform update would stale it — an approval/governance process |
| E-057 | Tradeoff | social system | establishing global standards is hard (letter size persists in the US) — a social and adoption phenomenon |
| E-058 | Tradeoff | representation | the trade-off is between map projections (Mercator angle fidelity vs. area distortion) — about representations, not systems |
| E-059 | JudgmentCriterion | social system | vendor information is skewed by the vendor's worldview and category definitions — about vendor organizations |
| E-060 | JudgmentCriterion | person | architects must develop their own balanced worldview and distortion stems from the context people grew up in — about people's framing |
| E-061 | Strategy | representation | build your own undistorted map of the IT landscape for product-neutral understanding — the deliverable is a map |
| E-062 | Cue | person | an architect whose title carries a product name carries the vendor's map — about a person |
| E-063 | Strategy | representation | draw the map piece by piece, starting where products change or differentiate — instructions for producing the map |
| E-064 | Strategy | representation | do not let a vendor draw your map (it will be distorted and outdated) — the judged object is the map |
| E-065 | JudgmentCriterion | representation | when placing countries on your map, focus on function and relationships over product names — map construction |
| E-066 | JudgmentCriterion | representation | criticizes how an architecture is described ("Microsoft SQL Server" vs. "Ytong") — a description, not a structure |
| E-068 | Strategy | representation | where to place the borders in your map, and a meaningful map and vocabulary — map and vocabulary artifacts |
| E-069 | Constraint | representation | define the continents and countries meaningful for the organization — defining regions of the map |
| E-070 | Strategy | representation | populate the map's countries with vendor products and read fit off the map — the map is both instrument and object |
| E-072 | Strategy | representation | use the world map to decide what standards to set at which level (the database continent) — a map-guided convention decision |
| E-073 | Cue | representation | the parties used different world maps and talked past each other — divergence of representations |
| E-074 | Strategy | representation | looking at the map resolves misunderstandings about what a concept includes — a conceptual model |
| E-075 | JudgmentCriterion | person | "I am paid to think and plan, not to play product lottery" — a claim about the architect's role |
| E-076 | Strategy | social system | understand where the vendor is headed and whether worldviews align — evaluating a vendor organization |
| E-077 | Strategy | person | meeting vendors' senior staff; many solution architects are glorified salespeople — about people |
| E-078 | Strategy | person | how to handle an account manager's opening gambit in a meeting — about people's behavior |
| E-079 | Strategy | representation | two questions posed to extract the vendor's world map (its assumptions, center and edge) — the object is their model |
| E-080 | Cue | person | identify the right person from the leadership page and their history — about people |
| E-081 | JudgmentCriterion | social system | in a "you build it, you run it" organization the vendor's operational intellectual property is less valuable — an operating model and a buying decision |
| E-082 | JudgmentCriterion | representation | comparing world maps is comparing worldviews rather than finding right from wrong — the object is the comparison of models |
| E-088 | Cue | process | stores correlate orders by writing the name on the cup or by drink type — a fulfillment practice in the shop |
| E-092 | Pattern | process | tolerate small revenue losses and periodically run reconciliation reports to close free accounts — a business operating practice |
| E-097 | Constraint | process | compensating actions take forms such as calling a customer or returning a package; sausage making is not reversible — real-world business actions |
| E-099 | Strategy | process | reassign a cashier to barista when the cup queue grows, backpressuring waiting customers — a staffing practice |

Totals: 56 PASS, 46 FAIL (11 person, 9 process, 10 social system, 16 representation). Overall: FAIL — the batch contains a substantial set of items whose judgments land on persons, processes, social systems, or representations rather than on a software system.
