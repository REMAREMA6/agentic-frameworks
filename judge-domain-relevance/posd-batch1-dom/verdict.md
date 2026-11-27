# Judge verdict — posd-batch1-dom
- judge: judge-domain-relevance
- verdict: PASS
- reason: All 70 items checked — each judgment lands on a software system or its interface/abstraction (complexity, decomposition, modules, information hiding, interfaces), none lands on people, teaching, process, meetings, or social practice.
- evidence used: the declaration and scope rulings supplied by the caller; the work record `/tmp/opencode/judge_inputs/posd-batch1-70items.md` (70 items with quotes); the architectural-map declaration `openspec-architect/mental-models/architect/12-a-philosophy-of-software-design-2e/01-map.md`; brain-precedence rule at `/tmp/opencode/pref-judge-domain-relevance.txt`.
- basis: Declared task — extract the software-architecture-relevant expert cognition (decisions, judgments, strategies) from *A Philosophy of Software Design* 2e (2021), chunk 1 (Preface + ch1–ch5), into the architect mental model; bound by the owner's software-only ruling of 2026-10-06 (judgment must land on a software system, not a social system, person, process, representation, or event) and the 2026-10-09 documentation ruling (managing documentation artifacts in scope, writing craft out).

## Per-item verdicts
| id | verdict | reason |
|---|---|---|
| E-001 | PASS | Judgment lands on problem decomposition as the central software design task. |
| E-002 | PASS | Lands on software system complexity and understandability. |
| E-003 | PASS | Lands on simplifying software itself as the way to fight complexity. |
| E-004 | PASS | Lands on the two approaches to fighting software complexity (simplify, encapsulate). |
| E-005 | PASS | Lands on why waterfall fits software design poorly and produces complexity. |
| E-006 | PASS | Lands on incremental design of the software system (design-implement-evaluate). |
| E-007 | PASS | Lands on software design being continuous over a system's life. |
| E-008 | PASS | Lands on design concepts used to compare software design alternatives. |
| E-009 | PASS | Judgment lands on red flags of code complexity and seeking alternate designs (book/review framing is ancillary). |
| E-010 | PASS | Lands on moderation in applying design ideas to software design. |
| E-011 | PASS | Lands on the definition of complexity in a software system's structure. |
| E-012 | PASS | Lands on complexity as cost/benefit of modifying the software system. |
| E-013 | PASS | Lands on complexity determined by common activities in the system. |
| E-014 | PASS | Lands on isolating complexity within the system. |
| E-015 | PASS | Lands on code complexity judged by readers and creating workable code. |
| E-016 | PASS | Lands on change amplification and reducing code affected by design decisions. |
| E-017 | PASS | Lands on cognitive load of code/APIs and why lines of code is not a complexity measure. |
| E-018 | PASS | Lands on unknown unknowns in the code base. |
| E-019 | PASS | Lands on the goal of an obvious software system. |
| E-020 | PASS | Lands on dependencies and obscurity as causes of software complexity. |
| E-021 | PASS | Lands on dependencies between code pieces and modules/APIs. |
| E-022 | PASS | Lands on replacing a dependency with a simpler, more obvious API dependency. |
| E-023 | PASS | Lands on obscurity in code (naming, units, tables, inconsistency). |
| E-024 | PASS | Lands on obscurity as a design issue and simplifying the system design. |
| E-025 | PASS | Lands on how dependencies/obscurity produce the three complexity symptoms. |
| E-026 | PASS | Lands on incremental accumulation of complexity in the system. |
| E-027 | PASS | Lands on a zero-tolerance strategy toward complexity in the code. |
| E-028 | PASS | Lands on the tactical vs strategic mindset as it determines software design quality. |
| E-029 | PASS | Lands on tactical programming making good system design impossible. |
| E-030 | PASS | Lands on accumulation of small complexities in the code base. |
| E-031 | PASS | Lands on the long-term structure of the system over working code. |
| E-032 | PASS | Lands on strategic investments in software design and documentation. |
| E-033 | PASS | Lands on the amount of design investment in software development. |
| E-034 | PASS | Lands on technical debt as the design consequence of tactical programming. |
| E-035 | PASS | Judgment lands on the code base turning to spaghetti and being unfixable (company framing is consequence). |
| E-036 | PASS | Lands on consistent small investments in good software design. |
| E-037 | PASS | Lands on modular design to manage software complexity. |
| E-038 | PASS | Lands on decomposing a system into modules and minimizing dependencies. |
| E-039 | PASS | Lands on the interface/implementation split of a module. |
| E-040 | PASS | Lands on interfaces being simpler than implementations. |
| E-041 | PASS | Lands on formal and informal parts of a module's interface. |
| E-042 | PASS | Lands on a clearly specified interface eliminating unknown unknowns. |
| E-043 | PASS | Lands on abstraction as a simplified view of a module/entity. |
| E-044 | PASS | Lands on which implementation details belong in a file system's interface. |
| E-045 | PASS | Lands on deep modules and the cost/benefit of module interfaces. |
| E-046 | PASS | Lands on the Unix I/O interface as a deep module. |
| E-047 | PASS | Lands on the garbage collector as a deep module. |
| E-048 | PASS | Lands on shallow modules/passthrough methods adding interface cost. |
| E-049 | PASS | Lands on the shallow-module red flag in software design. |
| E-050 | PASS | Lands on classitis and how class size affects system-level complexity. |
| E-051 | PASS | Lands on designing interfaces so the common case is simple (Java I/O). |
| E-052 | PASS | Lands on Unix sequential I/O default and effective interface complexity. |
| E-053 | PASS | Lands on information hiding in modules as a technique for deep modules. |
| E-054 | PASS | Lands on how information hiding reduces complexity and eases system evolution. |
| E-055 | PASS | Lands on the strategy of hiding information when designing a module. |
| E-056 | PASS | Lands on private members vs true information hiding via getters/setters. |
| E-057 | PASS | Lands on total vs partial information hiding in module interfaces. |
| E-058 | PASS | Lands on information leakage and back-door leakage between modules. |
| E-059 | PASS | Lands on the information-leakage red flag and reorganizing classes. |
| E-060 | PASS | Lands on temporal decomposition as a cause of information leakage. |
| E-061 | PASS | Lands on module structure design vs task order. |
| E-062 | PASS | Lands on an HTTP example of too many classes causing leakage and caller complexity. |
| E-063 | PASS | Lands on enlarging a class to improve information hiding and interface level. |
| E-064 | PASS | Lands on HTTP parameter handling where hiding information simplified APIs. |
| E-065 | PASS | Lands on a shallow method exposing internal representation. |
| E-066 | PASS | Lands on a deeper parameter interface that hides internal representation. |
| E-067 | PASS | Lands on defaults as partial information hiding in interface design. |
| E-068 | PASS | Lands on the overexposure red flag and cognitive load from APIs. |
| E-069 | PASS | Lands on applying information hiding within a class to reduce intra-class dependencies. |
| E-070 | PASS | Lands on not hiding information needed outside a module (configuration parameters). |
