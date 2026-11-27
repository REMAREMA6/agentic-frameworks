# Cognitive-content verdicts — peaa-batch5 (79 items)
# judge: judge-cognitive-content

E-001 FAIL: chapter-summary restatement in the source's own terms; no decision, criterion or weighing
E-002 FAIL: descriptive restatement of the design-review scene; no judgment exercised
E-003 PASS: gloss separating location-transparency from call-cost transparency, with the design consequence
E-004 PASS: heuristic distilled from the call-cost gradient — a remote interface must differ from the local one
E-005 PASS: criterion for local interface granularity with its rationale (fine-grained for extensibility)
E-006 PASS: trade-off — coarse-grained remote interface, accepting awkwardness to minimize calls
E-007 PASS: decision criterion (granularity set by possible process separation) plus the goal of minimizing collaborations
E-008 PASS: judgment/conclusion that distribution cannot be retrofitted by bolting middleware onto single-process classes
E-009 PASS: the operative strategy (First Law) — a prescriptive decision rule, not a fact
E-010 PASS: clustering strategy for using multiple processors while keeping local calls
E-011 PASS: heuristic with prioritization — minimize boundaries, fight to remove forced splits but accept some remain
E-012 FAIL: verbatim enumeration of the source's bullet list of forced boundaries; no weighing or decision
E-013 PASS: overriding parsimony principle — a standing heuristic for when to distribute
E-014 PASS: expectation/heuristic about how the design reshapes around kept boundaries ("the expected price")
E-015 PASS: strategy — fine-grained inside, coarse-grained delegating facades only at distribution boundaries
E-016 PASS: judgment on what Remote Facade buys (cost made visible) plus the transparency principle
E-017 PASS: rationale for the facade strategy — preserves in-process fine-grained use and makes distribution policy explicit
E-018 PASS: pattern with its causal rationale (domain objects cannot cross the wire because of fine-grained references)
E-019 FAIL: terminology/naming fact about "value object" vs "Data Transfer Object"; declarative, no judgment
E-020 PASS: design constraint with its reason (it crosses the wire, so reference only DTOs and fundamentals)
E-021 PASS: option evaluated with the key risk (remote-call proliferation), evidence status, and tooling caveat
E-022 PASS: multi-criterion rationale for choosing XML over HTTP (bulk roundtrip, portability, inspectability, firewalls)
E-023 PASS: clear criterion — binary platform mechanism for same platform, Web services only when unavoidable
E-024 PASS: trade-off with a condition (double machinery only when both APIs are needed or OO facilities help)
E-025 PASS: stated preference/strategy shift toward asynchronous message-based approaches
E-026 PASS: judgment on how to weigh advice — use it to prod thinking, own the decision yourself
E-027 PASS: strategy for keeping decisions reversible — CI/TDD/refactoring make changing your mind cheaper
E-028 PASS: names the driving criterion (domain-logic complexity), its unquantifiability, and the DB-connection factor
E-029 PASS: evaluation of Transaction Script with applicability condition and its failure mode as logic grows
E-030 PASS: comparative assessment — nothing better for really complex domain logic; simple cases stay easy
E-031 PASS: trade-off — Domain Model's costs (skill requirement, messy O/R mapping) weighed against it
E-032 PASS: comparative evaluation placing Table Module as the middle ground with its fitting conditions
E-033 PASS: criterion — in practice match architecture to tools; Table Module gains most, strong for .NET
E-034 PASS: precedence reasoning — the domain-layer choice is the central decision shaping all later ones
E-035 FAIL: restates how the chapter's sections are organized ("split by that choice") — structure/TOC paraphrase
E-036 PASS: decision rule — separate database logic even in the simplest scripts, with the two pattern options
E-037 PASS: criterion comparing Row vs Table Data Gateway on explicitness, code volume, platform and future direction
E-038 PASS: criterion — a record-set-rich platform tilts decisively toward Table Data Gateway
E-039 PASS: sufficiency judgment on which O/R patterns to skip, with reasons (mapping, change tracking, transactions)
E-040 PASS: choice for the edit/save split with three supporting reasons (ease, user expectation, no dangling locks)
E-041 PASS: reasoning chain from the Table Module driver to the Table Data Gateway consequence
E-042 PASS: sufficiency decision — no more data-source patterns needed; record-set concurrency doubles as Unit of Work
E-043 PASS: evaluative assessment naming where Domain Model's cost concentrates and how it scales with complexity
E-044 PASS: criterion (simple model ~ a couple dozen classes → Active Record) plus an explicit indifference judgment on the gateway
E-045 PASS: strategy with conditions — Data Mapper when complex; buy a tool unless team or mapping simplifies
E-046 PASS: consequence of a choice plus a recommendation (Unit of Work as concurrency focal point)
E-047 PASS: preference with a condition (HTML if you can, rich client if not) and a causal explanation of the cost
E-048 PASS: recommendation (MVC as underpinning) and what it reduces the remaining decisions to
E-049 PASS: judgment that tooling often decides the choice, with tool-to-pattern consequences
E-050 PASS: explicit choice criteria — Page Controller for document-oriented sites, Front Controller for complex navigation/UI
E-051 PASS: view-selection criteria tied to team skills, with a trade-off and the multiple-looks condition
E-052 PASS: layered strategy — one process preferred, else Remote Facade plus Data Transfer Object
E-053 PASS: criterion for weighing the material — discount platform-specific recommendations by age (written early 2002)
E-054 PASS: stance against vendor hype — EJB is not required; POJOs and JDBC suffice
E-055 PASS: conditional assessment of the beany architecture (reasonable when domain logic is modest)
E-056 PASS: lock-in/cost trade-off of the beany route plus the alternative POJO gateway strategy
E-057 PASS: strategy mapping a simple EJB Domain Model onto Active Record, session facades, and CMP-as-Data-Mapper
E-058 PASS: strategy with rationale — keep a complex Domain Model independent of the EJB container for testability
E-059 PASS: non-EJB strategy (single web-server process, no remote presentation/domain calls, POJO mappers)
E-060 PASS: hard rule with reasoning (entity beans need fine-grained, remote must be coarse) and a named exception
E-061 PASS: conditional viability assessment for Table Module in Java (tooling-dependent) with deployment options
E-062 PASS: evaluative assessment of Table Module's standing and value in the Microsoft world
E-063 PASS: threshold criterion — tolerate more complexity before shifting to a Domain Model when tools don't back it
E-064 PASS: placement rule — Web services between applications, not inside; hence Remote Facade less useful in .NET
E-065 PASS: trade-off — stored procedures are fast in-process vs poor structuring and vendor lock-in
E-066 PASS: decision rule with condition — avoid business logic in stored procedures unless clear performance gain, as optimization only
E-067 PASS: stance plus an invariance rule — isolate database access with the same patterns either way
E-068 PASS: strategy — integration, not construction; build whole, expose parts as facades, recall the First Law
E-069 PASS: preference/judgment favoring asynchronous message-based Web services over the synchronous norm
E-070 FAIL: descriptive restatement of Brown's five-layer scheme and what its layers do; no decision or weighing
E-071 FAIL: descriptive pattern mapping plus a book-organization note (which chapter each pattern sits in)
E-072 PASS: sequencing heuristic — start from the three base layers, add a mediating layer only when one gets too complex
E-073 FAIL: descriptive restatement of CoreJ2EE's five layers; the "useful but not always" tail is verbatim with no added weighing
E-074 FAIL: descriptive restatement of Microsoft DNA's mechanics and its coupling; no judgment about what to do with it
E-075 PASS: interpretive gloss (record set read as a Data Transfer Object) with an explicit unwieldy-but-useful trade-off
E-076 FAIL: descriptive restatement of Marinescu's layer scheme; enumerates splits rather than exercising judgment
E-077 PASS: stance on a contested design choice — services/domain split occasionally useful, not mandatory, experts disagree
E-078 PASS: evaluation of another scheme's stance — uncomfortable (maintainability cost), valuable only as an occasional optimization
E-079 PASS: applicability judgment — a Domain Model is less worthwhile for smaller systems, aligned with Nilsson's suggestion

total: 69 pass / 10 fail
