# Judge verdict — posd-batch2-cog
- judge: judge-cognitive-content
- verdict: FAIL
- reason: 81 of 84 lines carry genuine expert cognition (design decisions, strategies, preference rules, trade-off stances, evaluative criteria, red-flag cues); E-022 and E-023 only describe the extracted History-class solution (its functionality, then its three-category split) and E-061 only states the chapter's opening framing question — restatements anyone could write from the material without exercising judgment.
- evidence used: work record /tmp/opencode/judge_inputs/posd-batch2-84items.md (84 items E-001..E-084: id, declared type, source pointer, one-line judgment, verbatim quote; Ousterhout, A Philosophy of Software Design 2e, chunk 2 — ch6 General-Purpose Modules are Deeper through ch9 Better Together Or Better Apart); the declared task (extract the software-architecture-relevant expert cognition — general-purpose APIs, information hiding, pushing specialization up/down, different layer/different abstraction, pass-through methods and variables, decorators, pulling complexity down, configuration parameters, split-vs-join); no workspace brain model was supplied.
- basis: the 84 extracted items as supplied in the work record, each judgment line judged on whether it carries real expert cognition (decision, preference rule, strategy, trade-off, evaluative criterion, directive-with-reason, red-flag cue) or merely restates a premise/definition/causal-or-consequence fact/illustration/duplicate from the material. Batch-1 threshold applied: directive-with-reason PASS, trade-off stance PASS, red-flag criteria PASS; bare definitions and consequence narratives FAIL.

## Per-item verdicts
| id | verdict | reason |
|---|---|---|
| E-001 | PASS | Evaluative stance/ranking: over-specialization as the greatest cause of complexity; general-purpose simpler. |
| E-002 | PASS | Strategy/directive with reason: deep API via general-purpose; eliminate special cases. |
| E-003 | PASS | Trade-off stance: the case for general-purpose (investment mindset). |
| E-004 | PASS | Trade-off stance: the case for special-purpose, with stated reasons. |
| E-005 | PASS | Experience-based evaluative judgment: general-purpose better even without reuse. |
| E-006 | PASS | Strategy rule: the "somewhat general-purpose" sweet spot. |
| E-007 | PASS | Evaluative criterion: specializing an API to UI features gave little benefit, high cognitive load. |
| E-008 | PASS | Principle with reason: specialized class APIs create information leakage. |
| E-009 | PASS | Directive: define the API only in terms of basic text features. |
| E-010 | PASS | Evaluative criterion: general-purpose code more obvious, less code. |
| E-011 | PASS | Evaluative criterion: general-purpose interface is reusable elsewhere. |
| E-012 | PASS | Evaluative criterion: general-purpose gives cleaner separation, less cognitive load. |
| E-013 | PASS | Criterion + directive: false abstraction; make important details explicit and obvious. |
| E-014 | PASS | Strategy: simplest interface covering current needs, with an explicit caveat. |
| E-015 | PASS | Red-flag cue: method designed for one use may be too special-purpose. |
| E-016 | PASS | Red-flag cue: hard-to-use API signals missing functionality. |
| E-017 | PASS | Strategy: separate specialization by pushing it up or down the stack. |
| E-018 | PASS | Strategy: push specialization upwards. |
| E-019 | PASS | Strategy: push specialization downwards (device drivers). |
| E-020 | PASS | Design analysis with reasons: undo inside the text class was awkward (leakage, extra methods, ties classes). |
| E-021 | PASS | Strategy: extract the general-purpose undo core into a separate class. |
| E-022 | FAIL | Restated fact: only describes what the extracted History class does, no decision or criterion. |
| E-023 | FAIL | Restated fact: only enumerates the three-category decomposition; descriptive, no decision or criterion. |
| E-024 | PASS | Criterion/rationale: categories independently implementable = the information-hiding payoff. |
| E-025 | PASS | Names the key design decision and its payoff ("rest fell out naturally"). |
| E-026 | PASS | Trade-off: the separation rule is per-mechanism; cross-mechanism combining may be fine. |
| E-027 | PASS | Directive with reason: eliminate special cases; design the normal case to cover edges. |
| E-028 | PASS | Strategy: empty-selection representation removes special-case checks. |
| E-029 | PASS | Design rule: different layer, different abstraction. |
| E-030 | PASS | Red-flag criterion: adjacent layers with similar abstractions. |
| E-031 | PASS | Definition functionalized by a red flag: pass-through method signals poor responsibility split. |
| E-032 | PASS | Criterion: pass-through methods make classes shallower, create dependencies. |
| E-033 | PASS | Directive: interface belongs with implementation; check for overlapping responsibility. |
| E-034 | PASS | Strategy: refactor for distinct responsibilities (expose/redistribute/merge). |
| E-035 | PASS | Criterion: each method must contribute significant functionality. |
| E-036 | PASS | Criterion: a dispatcher legitimately shares a signature to add value. |
| E-037 | PASS | Criterion: same-signature methods fine if each is distinct and functional. |
| E-038 | PASS | Evaluative judgment: decorators encourage duplication, produce shallow classes. |
| E-039 | PASS | Strategy: weigh decorator alternatives before creating one. |
| E-040 | PASS | Trade-off stance: wrappers rarely right; usually a better alternative exists. |
| E-041 | PASS | Rule with reasoning: interface should differ from implementation. |
| E-042 | PASS | Strategy: character-oriented interface encapsulates complexity, deepens the class. |
| E-043 | PASS | Criterion: pass-through variables add complexity, force awareness. |
| E-044 | PASS | Strategy: eliminate pass-through variables, with an explicit caveat. |
| E-045 | PASS | Evaluative criterion: global variables create instance/test conflicts. |
| E-046 | PASS | Strategy: introduce a context object. |
| E-047 | PASS | Strategy: store the context reference in major objects to limit awareness. |
| E-048 | PASS | Rationale: context unifies global state and eases testing. |
| E-049 | PASS | Trade-off stance: contexts carry global-variable drawbacks but no better solution exists. |
| E-050 | PASS | Rule: a design element must yield a net complexity gain. |
| E-051 | PASS | Rule application: same-abstraction layers fail to justify their infrastructure. |
| E-052 | PASS | Directive with reason: absorb complexity in the module (more users than developers). |
| E-053 | PASS | Directive with reason: don't punt hard problems via exceptions/config — it amplifies complexity. |
| E-054 | PASS | Trade-off: line-oriented interface simplifies implementation but complicates callers. |
| E-055 | PASS | Directive: character-oriented interface pulls complexity downward. |
| E-056 | PASS | Evaluative categorization: configuration parameters move complexity upwards. |
| E-057 | PASS | Trade-off stance: config parameters can be good when users know their domain. |
| E-058 | PASS | Directive with reason: avoid config parameters; provide sensible defaults. |
| E-059 | PASS | Criteria: when pulling complexity down makes sense. |
| E-060 | PASS | Evaluative judgment: pulling UI knowledge down only produced information leakage. |
| E-061 | FAIL | Restated fact: opening framing question of the chapter; no judgment exercised. |
| E-062 | PASS | Trade-off reasoning: subdivision adds complexity; weigh against component simplicity. |
| E-063 | PASS | Criteria: the indications that two pieces of code are related. |
| E-064 | PASS | Rule with illustration: bring code together when information is shared. |
| E-065 | PASS | Rationale: combining modules can yield a simpler interface. |
| E-066 | PASS | Rationale: combining lets functions be automatic and hidden from most users. |
| E-067 | PASS | Strategy: eliminate repetition, with a trade-off on snippet size and signature. |
| E-068 | PASS | Strategy: goto a single cleanup point, with the stated trade-off. |
| E-069 | PASS | Principle: a module provides just one general-purpose mechanism. |
| E-070 | PASS | Red flag: repetition means the right abstractions haven't been found. |
| E-071 | PASS | Evaluative judgment: combined selection/cursor object awkward (relatedness insufficient). |
| E-072 | PASS | Design judgment: separating selection and cursor simplified usage and implementation. |
| E-073 | PASS | Red flag: special-general mixture. |
| E-074 | PASS | Design verdict with reasons: separating logging added complexity, no benefit. |
| E-075 | PASS | Criterion: length alone rarely justifies splitting. |
| E-076 | PASS | Criterion: long methods can be fine and deep. |
| E-077 | PASS | Criterion: clean abstractions and deep methods are the goal. |
| E-078 | PASS | Criteria: split by factoring out a cleanly separable subtask. |
| E-079 | PASS | Criteria: split caller-visible methods when each interface simplifies. |
| E-080 | PASS | Criterion: caller-visible splits rarely good; judge by caller simplicity. |
| E-081 | PASS | Rationale: the benefits of joining methods. |
| E-082 | PASS | Red flag: conjoined methods. |
| E-083 | PASS | Criterion: depth is more important than length. |
| E-084 | PASS | Criterion: split/join by complexity (information hiding, dependencies, depth). |
