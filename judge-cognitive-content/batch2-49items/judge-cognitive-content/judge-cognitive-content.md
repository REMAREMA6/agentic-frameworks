# Judge verdict — batch2-49items
- judge: judge-cognitive-content
- verdict: FAIL
- reason: 40 of 49 items capture real expert judgment/strategy; 9 items (E-016, E-021, E-022, E-023, E-024, E-028, E-039, E-040, E-045) are restated definitions, taxonomies, or descriptive/empirical facts with no practitioner judgment
- evidence used: the 49 items in /tmp/opencode/judge_inputs/batch2-49items.md (id, declared type, source pointer, verbatim quote), grounded against 13-the-software-architect-elevator-2020.txt where context was needed
- basis: the verbatim quotes supplied per item

## Per-item verdicts

- E-001: PASS — states the author's own test for architecture docs (nontrivial decisions + rationale), not a bare fact.
- E-002: PASS — applies the "meaningful decisions" test to a case and reaches a judgment ("I wouldn't consider this architecture").
- E-003: PASS — heuristic judgment: nontrivial decisions driven by system context (climate) are what make it architecture.
- E-004: PASS — criterion that architecture is fit/unfit for purpose, judged against context rather than good/bad in the abstract.
- E-005: PASS — judgment of the architect's responsibility and fit-for-purpose, justifying even a Big Ball of Mud in a given context.
- E-006: PASS — gives a decision test ("do you use a service layer and why?") and the downsides criterion for meaningful decisions.
- E-007: PASS — judges a proposed KPI (number of decisions) as wrong, reasoning by analogy; a genuine evaluative call.
- E-008: PASS — trade-off reasoning about early irreversible decisions vs. highest ignorance, resolving toward minimizing irreversibility.
- E-009: PASS — strategy: minimize early irreversible decisions; use modular design to localize later change.
- E-010: PASS — diagnostic cue: up-front decision pressure often comes from organizational/process drivers, not technical need.
- E-011: PASS — explicit trade-off: horizontal scaling paid for with complexity and lock-in; one option bought by giving up another.
- E-012: PASS — strategy: hedge with abstractions over vendor-specific interfaces to limit downside.
- E-013: PASS — trade-off and judgment: near-zero-cost migration may not be worth its cost; offer options at different strike prices.
- E-014: PASS — judgment criterion: uncertainty raises the value of deferring a decision.
- E-015: PASS — criterion for valuing an option: longer maturity raises value because uncertainty grows with time.
- E-016: FAIL — a taxonomy/definition of the four real-option categories; restates what they are, with no decision or judgment.
- E-017: PASS — strategy: architects should look for arbitrage, buying useful options at very low cost.
- E-018: PASS — reframing/argument that Agile and architecture are complementary ways of handling uncertainty.
- E-019: PASS — strategy: choose a fitness function for evolutionary architecture instead of fixing the architecture up front.
- E-020: PASS — normative judgment: view structure as a means to a desired behavior, not the end.
- E-021: FAIL — explains what negative feedback loops are with a thermostat example; conceptual description, no decision or action.
- E-022: FAIL — explains positive feedback loops and their effects; conceptual/empirical description, no practitioner judgment.
- E-023: FAIL — Weinberg's three-area taxonomy (organized simplicity / unorganized complexity / organized complexity); a definition, no judgment.
- E-024: FAIL — explains the concept of bounded rationality with a heating example; a restated concept, not a decision.
- E-025: PASS — judgment/criterion: document and reason about system behavior since structure is only a means to an end.
- E-026: PASS — experience-based cue: component-level understanding is insufficient; diagnose the complex system behavior.
- E-027: PASS — cue: users act on events without changing the system; a mental model deviating from the real system drives bad decisions.
- E-028: FAIL — empirical observation that humans steer slow-feedback systems poorly (beer game, credit cards); a reported fact, no judgment.
- E-029: PASS — strategy: fix root causes not symptoms; transparency widens bounded rationality.
- E-030: PASS — warning/cue: beware vendors selling "only require configuration"; argues complex config is really programming.
- E-031: PASS — trade-off analysis: buy-over-build is good, but configuration assumes vendor foresight and vendor abstractions carry downsides.
- E-032: PASS — judgment criterion for abstractions: encapsulate the hard part while leaving the right flexibility.
- E-033: PASS — judgment: visual packaging changes representation, not the underlying model's conceptual weight.
- E-034: PASS — concrete strategy/procedure for testing whether visual tools are a thin veneer (typo test, leave-the-room test).
- E-035: PASS — offers a better decision criterion (executable vs. data) for whether something is truly configuration.
- E-036: PASS — challenges the design-time/runtime assumption with modern delivery; recommends investing in the toolchain over anticipating config.
- E-037: PASS — judgment + recommendation: channel composition is programming, so treat config as first-class with validation and version control.
- E-038: PASS — strategy/judgment: decide whether "configuration" is really higher-level programming and apply full delivery best practices.
- E-039: FAIL — defines what legacy systems are (outdated, poorly documented, revenue-generating); a definition, not a decision.
- E-040: FAIL — causal explanation of why systems become legacy and why "let it run" fails; a declarative constraint, no action/judgment.
- E-041: PASS — argument/judgment that the "no business case for updating" logic is unsound, via the motor-oil analogy.
- E-042: PASS — judgment of value: maintaining agility is the driver; inability to change is a major liability today.
- E-043: PASS — trade-off: maximizing MTBF alone slows delivery and produces "this wasn't supposed to happen" responses.
- E-044: PASS — judgment: modern teams balance MTBF and MTTR ("prepare for the worst"), not just hope for the best.
- E-045: FAIL — describes how version-upgrade fear and cascade dependencies trap IT; a descriptive constraint, no judgment or action.
- E-046: PASS — trade-off judgment: short-term browser-feature optimization vs. long-term velocity; the wrong choice grows a zombie.
- E-047: PASS — analysis/judgment: separating run from change guarantees ageing and raises, not lowers, cost.
- E-048: PASS — decision criterion: consider planned obsolescence/exit (data export, logic reuse) when selecting products.
- E-049: PASS — strategy: "if it hurts, do it more often" — frequent painful tasks force automation and build resilience.

## Summary
The batch is predominantly real expert cognition: tests, trade-off reasoning, strategies, and diagnostic cues.
The nine fails are items whose quoted basis is a definition, taxonomy, or empirical/conceptual description — it tells you what something is or that something happens, without an expert deciding, judging, or acting.