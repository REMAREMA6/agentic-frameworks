# Judge verdict — posd-batch1-cog
- judge: judge-cognitive-content
- verdict: FAIL
- reason: Most lines are genuine design judgment/strategy/evaluative criterion, but E-001, E-002, E-011, E-014, E-020, E-023, E-026, E-030, E-041, E-046 and E-047 only restate an opening premise, definitions, causal/consequence facts, an illustration, or duplicate an earlier clause — restatements anyone could write from the material without exercising judgment.
- evidence used: work record /tmp/opencode/judge_inputs/posd-batch1-70items.md (70 items: id, declared type, source pointer, one-line judgment, verbatim quote); the declared task (chunk 1: front matter + ch1 Introduction + ch2 Nature of Complexity + ch3 Working Code Isn't Enough + ch4 Deep Modules + ch5 Information Hiding, of Ousterhout, *A Philosophy of Software Design* 2e); no workspace brain model was supplied.
- basis: the 70 extracted items as supplied in the work record, each judgment line judged on whether it carries real expert cognition (decision, preference rule, strategy, trade-off, evaluative criterion, directive-with-reason) or merely restates a fact/definition/example from the material.

## Per-item verdicts
| id | verdict | reason |
|---|---|---|
| E-001 | FAIL | Opening thesis that decomposition is the central/fundamental task — a restated premise, no rule, criterion, trade-off or diagnostic call. |
| E-002 | FAIL | Diagnostic/consequence restatement (complexity accumulates, slows development, leads to bugs, increases inevitably); no decision, preference or directive. |
| E-003 | PASS | Directive with reason: tools have limits, so to build cheaper you must find ways to make the software simpler. |
| E-004 | PASS | Strategy: the two general approaches to fighting complexity (eliminate vs encapsulate). |
| E-005 | PASS | Evaluative judgment with reasoning: waterfall "rarely works well for software," and why. |
| E-006 | PASS | Strategy: incremental design-implement-evaluate loop, with the stated payoff. |
| E-007 | PASS | Directive/strategy: design is never done; always look for improvements; plan to spend time on redesign. |
| E-008 | PASS | Method/judgment: no recipe, but concepts to compare alternatives and guide design-space exploration. |
| E-009 | PASS | Directive: on seeing a red flag, stop, look for an alternate design, try several, don't give up. |
| E-010 | PASS | Trade-off stance/directive: moderation and discretion; every rule has exceptions; beauty = balance. |
| E-011 | FAIL | Restates the book's definition of complexity ("anything related to structure that makes it hard to understand and modify"); definition, not judgment. |
| E-012 | PASS | Evaluative criterion: complexity is cost/benefit and developer experience, not overall size/functionality. |
| E-013 | PASS | Evaluative criterion: complexity is weighted by the most common activities; isolation can substitute for elimination. |
| E-014 | FAIL | Verbatim duplicate of E-013's closing clause with no added judgment of its own. |
| E-015 | PASS | Criterion + directive: complexity is judged by the reader, not the writer; job is code others can also work with. |
| E-016 | PASS | Design goal: reduce the amount of code affected by each design decision. |
| E-017 | PASS | Evaluative criterion: lines of code are not a valid complexity measure; more lines can be simpler (cognitive load). |
| E-018 | PASS | Diagnostic ranking: unknown unknowns are the worst of the three symptoms — prioritises that failure mode. |
| E-019 | PASS | Design goal/criterion: one of the most important goals is an obvious system. |
| E-020 | FAIL | Bare causal definition ("Complexity is caused by two things: dependencies and obscurity") restated from the text; no judgment or directive. |
| E-021 | PASS | Design goal: dependencies can't be eliminated, so reduce their number and make those left simple and obvious. |
| E-022 | PASS | Trade-off judgment: prefer a simple, obvious, compiler-checked API dependency over page-to-page dependencies. |
| E-023 | FAIL | Definition + enumeration of obscurity's contributors (generic name, undocumented units, hidden table, inconsistency); descriptive, no judgment/directive. |
| E-024 | PASS | Directive + red flag: the best way to reduce obscurity is to simplify the design; needing extensive docs is a red flag. |
| E-025 | PASS | Causal model that concludes in a design criterion: minimise dependencies and obscurity to reduce complexity. |
| E-026 | FAIL | Descriptive diagnosis of incremental accumulation; the prescribed strategy appears separately (E-027). |
| E-027 | PASS | Strategy: adopt a "zero tolerance" philosophy; reject "a little complexity is no big deal." |
| E-028 | PASS | Evaluative stance: the mindset determines quality; strategic beats tactical and is cheaper long-run. |
| E-029 | PASS | Evaluative judgment: tactical programming is short-sighted and legitimises kludges — how systems become complicated. |
| E-030 | FAIL | Consequence narrative of how tactical programming accumulates into a mess; descriptive, no decision/directive. |
| E-031 | PASS | Directive: working code isn't enough; primary goal must be a great design that also works. |
| E-032 | PASS | Strategy: investment mindset with concrete proactive and reactive investments. |
| E-033 | PASS | Strategy with a trade-off: 10-20% continual investment, small enough for schedules, large enough for benefits. |
| E-034 | PASS | Evaluative framing: technical debt = borrowed time, repaid with interest, usually never fully repaid. |
| E-035 | PASS | Evaluative warning: once code turns to spaghetti it is nearly impossible to fix; you pay for the product's life. |
| E-036 | PASS | Strategy/directive: be consistent, invest today not tomorrow; delaying is a slippery slope. |
| E-037 | PASS | Evaluative ranking/technique: modular design is one of the most important techniques for managing complexity. |
| E-038 | PASS | Design goal/criterion: modules can't be fully independent, so the goal is to minimise dependencies. |
| E-039 | PASS | Directive/criterion: interface = what others must know; never need to understand others' implementations. |
| E-040 | PASS | Evaluative criterion: best modules have interfaces much simpler than their implementations; stated benefits. |
| E-041 | FAIL | Definitional account of the interface's formal vs informal parts; the closing proportion is descriptive, no rule or decision. |
| E-042 | PASS | Design rationale/goal: a clearly specified interface eliminates the unknown-unknowns problem. |
| E-043 | PASS | Directive/criterion: abstractions err two ways; key is to know what's important and minimise important information. |
| E-044 | PASS | Criterion/directive: implementation details important to users must be visible in the interface (file-system flush rules). |
| E-045 | PASS | Evaluative criterion + trade-off: deep modules; benefit = functionality, cost = interface complexity; more/larger interfaces not better. |
| E-046 | FAIL | Narrative of the Unix I/O example (five calls hide hundreds of thousands of lines; calls unchanged); illustration/fact, not a decision. |
| E-047 | FAIL | Narrative of the garbage-collector example (deep module with no interface; shrinks the overall interface); illustration/fact, not a judgment. |
| E-048 | PASS | Evaluative criterion + reason: shallow module adds an interface but no compensating benefit; docs longer than the code. |
| E-049 | PASS | Red-flag criterion: Shallow Module — benefit of not learning internals negated by interface cost. |
| E-050 | PASS | Evaluative judgment with reasoning: "classes should be small" is wrong; classitis inflates system-level complexity. |
| E-051 | PASS | Directive: design interfaces so the common case is as simple as possible; separate the rarely-used mechanism. |
| E-052 | PASS | Evaluative criterion: effective complexity of an interface = complexity of the commonly used features. |
| E-053 | PASS | Directive/technique: each module should encapsulate design knowledge hidden from its interface. |
| E-054 | PASS | Design rationale/criterion: information hiding reduces complexity two ways (simpler interface; easier evolution). |
| E-055 | PASS | Strategy: when designing a module, think what information can be hidden; hiding more lets you simplify the interface. |
| E-056 | PASS | Judgment/red flag: private is not information hiding; getters/setters re-expose the information. |
| E-057 | PASS | Evaluative criterion: total hiding is best, partial hiding still valuable when few users need the feature. |
| E-058 | PASS | Criterion (leakage is a top red flag) plus concrete reorganisation strategies, with a caveat. |
| E-059 | PASS | Red-flag directive: learn sensitivity to leakage; reorganise (merge, or extract a class with a simple interface). |
| E-060 | PASS | Evaluative judgment: temporal decomposition commonly causes leakage; order shouldn't drive module structure. |
| E-061 | PASS | Directive: order may matter in the app but not the module structure unless consistent with information hiding; focus on knowledge, not order. |
| E-062 | PASS | Leads with a general judgment (many shallow classes cause leakage, extra caller complexity) and derives the merge decision. |
| E-063 | PASS | Directive/theme: improve information hiding by making a class slightly larger, for two stated reasons; makes it deeper. |
| E-064 | PASS | Records reusable design decisions: hide where a parameter came from; hide URL encoding; simpler APIs are the payoff. |
| E-065 | PASS | Failure analysis + directive: exposing internal data structures turns representation changes into interface changes; avoid it. |
| E-066 | PASS | Design decision: deeper parameter API hides representation and does string-to-int conversion for the caller. |
| E-067 | PASS | Strategy/criterion: provide good defaults as partial information hiding; "the best features are the ones you get without knowing they exist." |
| E-068 | PASS | Red-flag criterion: Overexposure — a common feature forcing users to learn rarely-used features raises cognitive load. |
| E-069 | PASS | Strategy: apply information hiding within a class; minimise the number of places each instance variable is used. |
| E-070 | PASS | Directive + trade-off: don't hide information needed outside its module; minimise that need, but expose what is required. |
