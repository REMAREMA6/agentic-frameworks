# Judge verdict — peaa-batch14-cog
- judge: judge-cognitive-content
- verdict: FAIL
- reason: 14 of the 84 items are restated facts — pattern-intent/definition lines, example-code structure walkthroughs, platform capability facts, and a terminology note — carrying no expert decision, preference, tradeoff, or rationale; the other 70 capture genuine cognition (first-person preferences, "use X when Y" rules, named mistakes, reasoned tradeoffs, constraints with their rationale).
- evidence used: the basis as handed to me (/tmp/opencode/judge_inputs/peaa-batch14-84items.md — 84 items with id, declared type, source pointer, extractor judgment, verbatim quote); the declaration fields accompanying each item (type, source, judgment); the work report (none supplied beyond the extraction pointer — no separate report was given).
- basis: the 84-item PEAA extraction supplied by the caller, each item = id + declared type (Pattern/Judgment/Strategy/Constraint) + source pointer (10-peaa-full-text-epub-2002.txt line ranges) + extractor one-line judgment + verbatim source quote, as presented in the input file; nothing else was supplied as basis.

## Per-item verdicts

E-001 FAIL
E-002 PASS
E-003 PASS
E-004 PASS
E-005 PASS
E-006 FAIL
E-007 PASS
E-008 PASS
E-009 PASS
E-010 PASS
E-011 PASS
E-012 PASS
E-013 PASS
E-014 PASS
E-015 PASS
E-016 PASS
E-017 PASS
E-018 PASS
E-019 PASS
E-020 PASS
E-021 PASS
E-022 PASS
E-023 FAIL
E-024 PASS
E-025 PASS
E-026 PASS
E-027 PASS
E-028 PASS
E-029 FAIL
E-030 FAIL
E-031 FAIL
E-032 PASS
E-033 PASS
E-034 PASS
E-035 FAIL
E-036 PASS
E-037 FAIL
E-038 PASS
E-039 PASS
E-040 FAIL
E-041 FAIL
E-042 PASS
E-043 PASS
E-044 FAIL
E-045 PASS
E-046 PASS
E-047 FAIL
E-048 PASS
E-049 PASS
E-050 PASS
E-051 PASS
E-052 PASS
E-053 PASS
E-054 PASS
E-055 PASS
E-056 PASS
E-057 PASS
E-058 PASS
E-059 PASS
E-060 PASS
E-061 PASS
E-062 PASS
E-063 PASS
E-064 PASS
E-065 PASS
E-066 PASS
E-067 PASS
E-068 PASS
E-069 PASS
E-070 PASS
E-071 PASS
E-072 PASS
E-073 PASS
E-074 PASS
E-075 PASS
E-076 FAIL
E-077 PASS
E-078 PASS
E-079 PASS
E-080 PASS
E-081 FAIL
E-082 PASS
E-083 PASS
E-084 PASS

## Summary

PASS count: 70
FAIL count: 14

## Reasons for FAILs

reason E-001: Pure pattern-intent definition ("Provides a coarse-grained facade on fine-grained objects to improve efficiency over a network") — states what Remote Facade is/does with no decision, preference, or tradeoff behind it.

reason E-006: Pattern definition paragraph — describes what the pattern is (structure, "contains no domain logic", "all it does is translate") without the reasoning or judgment that imposed those rules; definitional restatement, not cognition.

reason E-023: Descriptive observation of where the pattern is most commonly used (presentation and Domain Model on different processes) — reports a usage pattern; no rule, preference, tradeoff, or decision content.

reason E-029: Example-walkthrough fact — lists the example's domain objects (artist, album, tracks) and surrounding packages plus a capability note (session beans can also host Transaction Scripts); descriptive reporting, no expert stance or decision.

reason E-030: Factual description of the example's package contents (dto package holds self-serializing DTOs; remote package holds assemblers) — pure structure reporting with no decision content; the quote even defers elsewhere for the actual reasoning.

reason E-031: Factual description of EJB session-bean mechanics (one logical bean = three classes: two interfaces and an implementation; interface is "just a list of methods") — platform structure, no expert position.

reason E-035: Report of what a JUnit test demonstrated (instance created outside the container, faster turnaround) — a factual demonstration of the testing strategy already stated in E-034, no new decision or judgment.

reason E-037: Enumeration of the example's client-side classes (service, DTOs, domain objects, assembler) — factual description of example structure, no reasoning or choice.

reason E-040: Platform capability fact (.NET ships serializer classes so no custom code is needed) — declarative information about the framework; the actual preference ("always use the automatic mechanism") is a separate item (E-059).

reason E-041: Evaluative platitude about XML ("particularly verbose data structure definition, but it does the job") — a commonly known fact about XML with a throwaway acceptance; no decision made, no alternative weighed, no tradeoff reasoned.

reason E-044: Pure pattern-intent definition ("An object that carries data between processes in order to reduce the number of method calls") — defines what a Data Transfer Object is; restated definition, not cognition.

reason E-047: Terminological/naming fact — the Sun community calls this pattern "Value Object", Fowler reserves the term for something else; a name collision reported with no rationale or design reasoning in the item.

reason E-076: Descriptive observation that updating the model from a DTO is usually more involved than creating — states an asymmetry without any decision, rule, preference, or stance (contrast E-078, which gives the update-vs-replace criterion and is PASS).

reason E-081: Factual behavior claim about map-based serialization with an old client (new field not picked up, rest transfers) — describes what happens, with no expert position or decision in the item (the choice to use a map for tolerance is E-080, which is PASS).
