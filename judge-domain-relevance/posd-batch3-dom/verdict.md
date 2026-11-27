# Judge verdict — posd-batch3-dom

- judge: judge-domain-relevance
- verdict: FAIL
- reason: 45 of 46 items are about the declared task — the software architect's mental model of A Philosophy of Software Design 2e, with cognition landing on a software system (exception handling and its complexity, define-errors-out-of-existence, masking/aggregation, design-it-twice for module and interface structure, and comments in their artifact/interface/complexity role). One item FAILS: E-036, whose cognition lands on the psychology and skill development of "really smart people" (their childhood work habits, career promotion, ego, and being "frustrating to work with") rather than on a software system; it crosses the owner's people/training boundary ("not on a person", documentation/people craft and training out of scope), notwithstanding its passing mention that large software systems need design-it-twice.
- evidence used: work record /tmp/opencode/judge_inputs/posd-batch3-46items.md; subject map 01-map.md; owner rulings 2026-10-06 and 2026-10-09
- basis: the declared task and the binding owner scope rulings

| id | verdict | reason |
|---|---|---|
| E-001 | PASS | Exception handling as a source of software-system complexity; reduce handler sites. |
| E-002 | PASS | Definition of an exception; all its forms contribute to code complexity. |
| E-003 | PASS | Exception-handling code complexity and restoring inconsistent system state. |
| E-004 | PASS | Exception-handling code spawns further exceptions in the software. |
| E-005 | PASS | Verbose try-catch boilerplate complicates code structure and readability. |
| E-006 | PASS | Exception-handling code hard to test/verify; latent bugs in the software. |
| E-007 | PASS | Incorrect error handling causes catastrophic failures in software systems. |
| E-008 | PASS | Unnecessary exceptions proliferate and raise system complexity. |
| E-009 | PASS | Tcl unset API-design mistake; cleanup awkward for the code. |
| E-010 | PASS | Punting exceptions to callers adds to system complexity. |
| E-011 | PASS | Exceptions are part of a class's interface; classes become shallower. |
| E-012 | PASS | Define-errors-out-of-existence API strategy (Tcl unset semantics). |
| E-013 | PASS | Unix file-deletion semantics defines errors out of existence. |
| E-014 | PASS | Java substring should define IndexOutOfBoundsException away; deeper method. |
| E-015 | PASS | Error-ful approach increases system complexity and downstream bugs. |
| E-016 | PASS | Exception masking at a low level (TCP packet loss). |
| E-017 | PASS | NFS trade-off of masking vs propagating errors — system behavior. |
| E-018 | PASS | Masking deepens classes by shrinking the interface; pulls complexity down. |
| E-019 | PASS | Exception aggregation in a Web server; single handler. |
| E-020 | PASS | Aggregate exceptions to a top-level dispatch handler. |
| E-021 | PASS | Aggregation's encapsulation and information-hiding properties. |
| E-022 | PASS | Request-abort exception caught in the request-handling loop; state cleanup. |
| E-023 | PASS | Aggregation vs masking: where the handler sits in the stack. |
| E-024 | PASS | RAMCloud promotes errors to reuse the crash-recovery mechanism. |
| E-025 | PASS | Aggregation replaces special-purpose with general-purpose mechanisms. |
| E-026 | PASS | "Just crash" strategy; malloc/ckalloc wrapper design. |
| E-027 | PASS | Uncatchable out-of-memory exception; crash on detection. |
| E-028 | PASS | Crash acceptability per application; replicated-storage recovery. |
| E-029 | PASS | Define-away/mask only if info is not needed outside the module; expose important exceptions. |
| E-030 | PASS | Special cases complicate code; redefine/mask/aggregate to cut system complexity. |
| E-031 | PASS | Software design is hard; design it twice. |
| E-032 | PASS | Consider several class-interface alternatives for the text module. |
| E-033 | PASS | Compare alternative interface designs on ease of use and performance. |
| E-034 | PASS | Derive the best design (range-oriented text API) from the comparison. |
| E-035 | PASS | Apply design-it-twice at interface, implementation, and module levels. |
| E-036 | FAIL | Cognition lands on the psychology/skills of "really smart people" (work habits, promotion, ego, "frustrating to work with"), not on a software system — people/training boundary crossed. |
| E-037 | PASS | In-code documentation's role in abstraction and hiding complexity. |
| E-038 | PASS | Comments carry informal interface/design information code cannot. |
| E-039 | PASS | "Just read the code" fails; comments for interface vs implementation; shallow methods. |
| E-040 | PASS | Comments complete the abstraction's simplified view. |
| E-041 | PASS | Comments as a design tool and maintainability investment; lands on system design. |
| E-042 | PASS | Organizing documentation to keep it updated and avoid duplication; artifact maintainability. |
| E-043 | PASS | Value/quality of the documentation artifact; the excuse is refuted — lands on artifact role, not writing mechanics. |
| E-044 | PASS | Comments capture design knowledge not representable in code; reduces bug risk. |
| E-045 | PASS | Good documentation reduces cognitive load, unknown unknowns, dependencies, obscurity. |
| E-046 | PASS | Comments vs code in defining abstractions and managing system complexity. |

## Disagreements
