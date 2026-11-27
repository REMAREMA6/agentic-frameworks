# Judge verdict — posd-batch2-dom
- judge: judge-domain-relevance
- verdict: PASS
- reason: All 84 items checked (E-001..E-084 from ch6–ch9) — every judgment lands on a software system or its design, modules, interfaces, abstractions, or complexity (general-purpose vs special-purpose modules, information hiding/leakage, layering, pass-through methods/variables, decorators, context objects, splitting/joining methods). None lands off the declared task on people, teaching, process, meetings, or social practice: where people appear (developers, users, system administrators in E-005, E-052, E-053, E-057) they are only actors inside a software-design decision, not the subject of the judgment.
- evidence used: the declaration and scope rulings supplied by the caller; the work record `/tmp/opencode/judge_inputs/posd-batch2-84items.md` (84 items with quotes); the architectural-map declaration `openspec-architect/mental-models/architect/12-a-philosophy-of-software-design-2e/01-map.md`; brain-precedence rule at `/tmp/opencode/pref-judge-domain-relevance.txt`.
- basis: Declared task — extract the software-architecture-relevant expert cognition (decisions, judgments, strategies, cues) from *A Philosophy of Software Design* 2e (2021) into the architect mental model; chunk 1 (Preface + ch1–ch5) already done, this chunk 2 = ch6 General-Purpose Modules are Deeper, ch7 Different Layer, Different Abstraction, ch8 Pull Complexity Downwards, ch9 Better Together Or Better Apart?; bound by the owner's software-only ruling of 2026-10-06 (judgment must land on a software system, not a social system, person, process, representation, or event) and the 2026-10-09 documentation ruling (managing documentation artifacts in scope, documentation writing craft and people/process out).

## Per-item verdicts
| id | verdict | reason |
|---|---|---|
| E-001 | PASS | Lands on over-specialization as a cause of software complexity. |
| E-002 | PASS | Lands on producing a deep module API via general-purpose design and eliminating special cases. |
| E-003 | PASS | Lands on general-purpose mechanism design and its future reuse. |
| E-004 | PASS | Lands on the special-purpose alternative and refactoring tradeoff in module design. |
| E-005 | PASS | Lands on general-purpose classes being simpler/deeper with less implementation code. |
| E-006 | PASS | Lands on the "somewhat general-purpose" module interface guidance. |
| E-007 | PASS | Lands on specialized class APIs producing shallow methods and cognitive load. |
| E-008 | PASS | Lands on specialized class APIs causing information leakage between classes. |
| E-009 | PASS | Lands on defining a class API in terms of basic features. |
| E-010 | PASS | Lands on general-purpose code being more obvious with less code overall. |
| E-011 | PASS | Lands on a general-purpose interface making the class reusable. |
| E-012 | PASS | Lands on general-purpose interfaces giving cleaner separation and information hiding. |
| E-013 | PASS | Lands on false abstraction and determining who needs to know what in the design. |
| E-014 | PASS | Lands on designing the simplest interface covering current needs. |
| E-015 | PASS | Cue lands on whether a method is too special-purpose for the system. |
| E-016 | PASS | Cue lands on whether an API is easy to use for current needs. |
| E-017 | PASS | Lands on separating specialized from general-purpose code in the software stack. |
| E-018 | PASS | Lands on pushing specialization upwards in the system's layers. |
| E-019 | PASS | Lands on pushing specialization downwards into device-driver modules. |
| E-020 | PASS | Lands on locating the undo mechanism inside the text class awkwardly. |
| E-021 | PASS | Lands on extracting the general-purpose undo core into a separate class. |
| E-022 | PASS | Lands on the fully general History class and its undo/redo interface. |
| E-023 | PASS | Lands on dividing undo functionality into three implemented categories. |
| E-024 | PASS | Lands on the three undo categories being implementable independently. |
| E-025 | PASS | Lands on the key design decision separating general-purpose from special-purpose undo. |
| E-026 | PASS | Lands on scoping the general/special separation rule to a particular mechanism. |
| E-027 | PASS | Lands on eliminating special cases in method bodies to reduce complexity. |
| E-028 | PASS | Lands on eliminating the no-selection special case via an empty selection in code. |
| E-029 | PASS | Lands on each layer providing a different abstraction from its neighbours. |
| E-030 | PASS | Cue lands on adjacent layers with similar abstractions as a class-decomposition problem. |
| E-031 | PASS | Cue lands on pass-through methods indicating an unclean division of responsibility. |
| E-032 | PASS | Lands on pass-through methods making classes shallower and adding dependencies. |
| E-033 | PASS | Lands on pass-through methods revealing confused class responsibilities. |
| E-034 | PASS | Lands on refactoring classes toward distinct, coherent responsibilities. |
| E-035 | PASS | Lands on same-signature methods being acceptable when each adds functionality. |
| E-036 | PASS | Lands on the dispatcher as a legitimate same-signature method in the system. |
| E-037 | PASS | Lands on same-signature methods with distinct functionality reducing cognitive load. |
| E-038 | PASS | Lands on the decorator pattern causing API duplication and shallow classes. |
| E-039 | PASS | Lands on alternatives to consider before creating a decorator class. |
| E-040 | PASS | Lands on wrappers/adapters between class interfaces being rarely warranted. |
| E-041 | PASS | Lands on a class interface differing from its implementation/representation. |
| E-042 | PASS | Lands on a character-oriented interface making the text class deeper. |
| E-043 | PASS | Lands on pass-through variables adding complexity to method signatures. |
| E-044 | PASS | Lands on eliminating pass-through variables via a shared object. |
| E-045 | PASS | Lands on global variables' problems for multiple system instances. |
| E-046 | PASS | Lands on the context object storing a system's global state. |
| E-047 | PASS | Lands on a context becoming a pass-through variable and saving references. |
| E-048 | PASS | Lands on the context object unifying global state and easing testing. |
| E-049 | PASS | Lands on the downside of contexts (grab-bag dependencies, thread safety). |
| E-050 | PASS | Lands on every design element adding complexity unless it provides net gain. |
| E-051 | PASS | Lands on the different-layer/different-abstraction rule as a net-gain test. |
| E-052 | PASS | Lands on handling a module's complexity internally for a simple interface. |
| E-053 | PASS | Lands on punting hard problems via exceptions/configuration amplifying complexity. |
| E-054 | PASS | Lands on a line-oriented interface creating complexity for higher-level software. |
| E-055 | PASS | Lands on a character-oriented interface pulling complexity down into the class. |
| E-056 | PASS | Lands on configuration parameters moving complexity upwards. |
| E-057 | PASS | Lands on configuration parameters letting users tune the system. |
| E-058 | PASS | Lands on avoiding configuration parameters by pulling complexity down. |
| E-059 | PASS | Lands on the limits and criteria for pulling complexity down into a class. |
| E-060 | PASS | Lands on adding user-interface knowledge to the text class causing leakage. |
| E-061 | PASS | Lands on the fundamental combine-or-separate question for software functionality. |
| E-062 | PASS | Lands on subdividing a system creating components, interfaces, and dependencies. |
| E-063 | PASS | Lands on indications that two pieces of code are related. |
| E-064 | PASS | Lands on combining HTTP read and parse where information is shared. |
| E-065 | PASS | Lands on a combined module possibly having a simpler interface. |
| E-066 | PASS | Lands on combining classes so functions happen automatically. |
| E-067 | PASS | Lands on factoring repeated code into a separate method. |
| E-068 | PASS | Lands on eliminating duplication via a single cleanup point (goto). |
| E-069 | PASS | Lands on a module providing just one general-purpose mechanism. |
| E-070 | PASS | Cue lands on repetition as a red flag of wrong abstractions. |
| E-071 | PASS | Lands on a combined selection/cursor object being awkward in the code. |
| E-072 | PASS | Lands on separating selection and cursor simplifying usage and implementation. |
| E-073 | PASS | Cue lands on special-general mixture causing mechanism complexity and leakage. |
| E-074 | PASS | Lands on separating logging into its own class adding complexity with no benefit. |
| E-075 | PASS | Lands on method length not being a good reason to split a method. |
| E-076 | PASS | Lands on long methods with simple signatures being deep and acceptable. |
| E-077 | PASS | Lands on designing methods for clean, deep abstractions. |
| E-078 | PASS | Lands on splitting via a cleanly separable child method. |
| E-079 | PASS | Lands on splitting a method into two caller-visible methods. |
| E-080 | PASS | Lands on caller-visible method splits rarely simplifying the interface. |
| E-081 | PASS | Lands on joining methods to simplify the system. |
| E-082 | PASS | Cue lands on conjoined methods that cannot be understood independently. |
| E-083 | PASS | Lands on function length vs depth and interfaces to document in the system. |
| E-084 | PASS | Lands on deciding to split or join modules by complexity, hiding, dependencies, depth. |
