# Judge verdict — peaa-batch1-28items
- judge: judge-domain-relevance
- verdict: PASS
- reason: 26 of the 28 extracted judgments land on a software system (structure, data, quality attributes, tradeoffs, option-fit); only two land on development process — the Preface build-your-own-framework project-drift item (E-005) and the development-toolset fitness item (E-019).
- evidence used: the declaration handed to me — the scope table in openspec-architect/mental-models/architect/10-peaa/01-map.md ("Step 2 — Scope assessment", lines 100–126, incl. the Preface "IN, narrowly" row and the Patterns "IN on pattern-relationship and pattern-application claims / OUT on the literary device" row) and the "Scope ruling — owner, 2026-10-06" (lines 129–143); the caller's instruction (software-only operative test; name the landing-place for each FAIL; output shape and path); the work record — /tmp/opencode/judge_inputs/peaa-batch1-28items.md (28 items with declared type, source pointer, judgment and verbatim quote), read against the cited source openspec-architect/intent/knowledge-base/10-peaa-full-text-epub-2002.txt lines 435–674, which contains every cited line (441–643), so each judgment was read in its section — Preface L441–484, Introduction L546–584, Kinds L585–592, Performance L593–634, Patterns L635–672.
- basis: declared scope = "software only. A judgment counts only if it lands on a **software system** — not on a social system, a person, a process, a representation, or an event", with the operative test "it survives if a fact about the system, a quality attribute, a tradeoff, or whether an option meets a requirement still stands once people, process, and means are removed"; per-file carve-outs = Preface IN narrowly (no system claim falls out) and Patterns section IN on pattern-relationship/pattern-application claims landing on a system, OUT on pattern-as-literary-device; declared reason = the item belongs to a knowledge base for a software architect's judgment while designing and evolving software systems.

## Counts

| outcome | items | ids |
|---|---|---|
| PASS — lands on a software system | 26 | E-001 E-002 E-003 E-004 E-006 E-007 E-008 E-009 E-010 E-011 E-012 E-013 E-014 E-015 E-016 E-017 E-018 E-020 E-021 E-022 E-023 E-024 E-025 E-026 E-027 E-028 |
| FAIL — lands elsewhere | 2 | E-005 E-019 |
| overall | **28** | **PASS** |

Fails by landing-place: **person 0** (...) · **process 2** (E-005, E-019) · **social system 0** (...) · **representation 0** (...) · **event 0** (...)

## Per-item rows

| id | verdict | one-line reason |
|---|---|---|
| E-001 | PASS | Even inside the ThoughtWorks leasing anecdote, the predicate is the system: each negotiated special case "adds yet more complexity to the system" — domain-logic volatility the architecture must carry (Preface carve-in, system claim extracted from context). |
| E-002 | PASS | "The primary benefit of objects is in making complex logic tractable" — a claim about what a system structuring technique buys (the map names L442 as in-scope Preface content). |
| E-003 | PASS | Taxonomy claim about software systems: enterprise applications have their own challenges and differ from embedded, control, telecom and desktop systems — an applicability constraint on where the pattern set holds. |
| E-004 | PASS | Asynchronous message-based communication used *within* an application — an architectural/communication-structure choice for the system, not an integration-organization claim. |
| E-005 | FAIL — **process** | The predicate is project trajectory: "more than one project get sucked into a long exercise at building frameworks, which wasn't what the project was really about." Remove the project and the build practice and no fact about any system, quality or option-fit remains; it is advice about how the work is run (and the Preface carve-out drops exactly this no-system-claim kind of item). |
| E-006 | PASS | Definition of architecture as the system's highest-level decomposition plus decisions hard to change, and multiple architectures within one system — squarely about systems. |
| E-007 | PASS | Architectural status is a claim about change cost that is withdrawn when the cost proves lower — a fact about system decisions; the "shared understanding by expert developers" framing is context, the extracted judgment is the change-cost test. |
| E-008 | PASS | Layered architecture as the default structure for nontrivial enterprise applications, pipes-and-filters as the alternative — system structure. |
| E-009 | PASS | Data must outlive program, hardware, OS and compiler and migrate on application replacement — a persistence/data constraint on the system. |
| E-010 | PASS | Concurrency control cannot be fully hidden from application code; transaction tooling absorbs part of the burden — a constraint on the system's transaction behaviour. |
| E-011 | PASS | Systems carry substantial batch processing that interactive-use-case design misses — a fact about what the system contains, delivered as a design cue. |
| E-012 | PASS | Heterogeneous integration mechanisms coexist (COBOL files, CORBA, messaging) and unifying schemes are never finished — a constraint on the systems landscape a system must integrate with; the enterprise's attempt is the context, the coexisting schemes are the claim. |
| E-013 | PASS | Semantic divergence in the data ("conceptual dissonance with the data"): the same field means different things by origin, so reconciliation at record volume is a data-integration constraint on the system — divisions are the origin, the data is the landing-place. |
| E-014 | PASS | Business rules are arbitrary and the logic will keep changing, so it must be organized for change — a fact about the domain logic the software system embeds; the salesman/political story is context. |
| E-015 | PASS | "Cutting structure is the lever for cutting scale" — the claim's object is the system's architecture and its complexity leverage; the project size is the measure, the architecture is what the judgment is about (the source couples "architecture and process", but the extracted judgment attributes the lever to structure). |
| E-016 | PASS | A criterion over system-design options — no absolute design rule holds, judge one design alternative against another — which is the ruling's "tradeoff / whether an option meets a requirement" category, not an evaluation of a person or a way of running a process. |
| E-017 | PASS | Flexibility added now can raise complexity and make the system harder to evolve later — a classic design tradeoff on the system. |
| E-018 | PASS | No single architecture fits different systems; choose from this system's particular problems — a system-selection claim. |
| E-019 | FAIL — **process** | The object is the development toolset ("a small set of tools as you can to develop applications"): a tool mismatched to the application kind "may hinder more than help" — the hindrance is to the building work, and once means are removed no system fact, quality or option-of-the-system stands; it is tooling practice. |
| E-020 | PASS | Some architectural decisions fix performance in ways later optimization cannot repair — a system quality attribute decided at design time. |
| E-021 | PASS | Performance advice is not fact until measured on your configuration — measurement-before-trust lands on the system's measured behaviour (the map names this explicitly in scope); designs accepted/rejected on bogus performance reasoning is the context. |
| E-022 | PASS | Measure an optimization before and after, else the only certain effect is code harder to read — a claim about the effect of an optimization on the system's performance and readability (Performance section IN). |
| E-023 | PASS | A significant configuration change invalidates previously measured performance facts; an optimization can become a pessimization — a system quality claim. |
| E-024 | PASS | Latency is mostly wire time and is why remote calls must be minimized — a distribution/performance fact about the system. |
| E-025 | PASS | Capacity, efficiency and scalability are independent quality attributes; one performance number cannot rank systems — attribute reasoning about systems. |
| E-026 | PASS | Design for hardware scalability rather than capacity or efficiency, provided the system scales — a quality-attribute tradeoff on the system. |
| E-027 | PASS | Never apply a pattern as delivered; every use is adjusted to the system it lands in — a pattern-application claim that lands on the system, exactly the Patterns carve-in (the pattern-tools failure is the supporting aside). |
| E-028 | PASS | Patterns co-occur — Class Table Inheritance appears only with a Domain Model in the design — a pattern-relationship claim about system structure, the other half of the Patterns carve-in. |
