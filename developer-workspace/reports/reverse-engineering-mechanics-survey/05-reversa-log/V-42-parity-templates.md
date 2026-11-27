# V-42 — `templates/migration/artifacts/parity_specs.md` & `parity_test.feature` (parity templates)

## `parity_specs.md`
- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/templates/migration/artifacts/parity_specs.md` (read in full).
- **What it is:** the template the Inspector fills to produce `_reversa_sdd/migration/parity_specs.md`. It has a front-matter with `schemaVersion`, `generatedAt`, `reversa.version`, `kind: parity_specs`, `producedBy: inspector`, and a SHA-256 hash of the body.
- **Sections:**
  - **General strategy:** checklist of validation modes — shadow mode, characterization tests, contract tests, data parity, other.
  - **Accepted parity criteria (mandatory):** primary metric (e.g., functional divergence < 0.01% over N days), observation window, cutover blocking criterion.
  - **Paradigm-adapted coverage:** a set of conditional sections keyed by the paradigm transition from `paradigm_decision.md`:
    - No change → standard functional equivalence.
    - Sync → event-driven → message ordering, idempotency, eventual consistency window, queue failure behaviour.
    - Procedural → OO → aggregate invariants, factory/constructor validation.
    - OO → functional → immutability points, absent side effects, compositional equivalence.
  - **Test types to apply:** functional, contract, load/performance, resilience (if applicable).
  - **Reuse of `characterization_specs`:** origin path and adaptations needed for the new system.
  - **Outputs:** reference to `parity_tests/*.feature`.
  - **Notes:** free text.
- **What this establishes:** a **structured parity specification** that forces the Inspector to choose validation modes, state the acceptance metric/window/blocker, and adapt the coverage to the paradigm transition. The template mirrors the Inspector skill's procedure exactly.

## `parity_test.feature`
- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/templates/migration/artifacts/parity_test.feature` (read in full).
- **What it is:** the Gherkin template for each critical flow's parity test, placed under `_reversa_sdd/migration/parity_tests/`. The file header carries structured comments:
  - `# language: pt`
  - `# spec-id: PT-001`
  - `# rastreabilidade:` with `process_flows`, `target_architecture`, `paradigma_alvo` references.
- **Required scenarios:**
  1. **Main parity scenario** (`@paridade @critico`): Given/When/Then with an optional propagation window for event-driven paradigms.
  2. **Idempotency scenario** (`@paridade @idempotencia`): retry re-delivery must produce identical effect.
  3. **Ordering scenario** (`@paridade @ordem`): events with the same partition key must reflect publication order.
- **What this establishes:** a **Gherkin contract with mandatory traceability headers and three paradigm-aware scenario types.** The tags (`@paridade`, `@critico`, `@idempotencia`, `@ordem`, `@regulatorio`) are the query interface for the test runner.

## Combined assessment
- **Inputs / outputs:** `paradigm_decision.md`, `migration_strategy.md`, `target_architecture.md`, `characterization_specs/` → `parity_specs.md` + `parity_tests/*.feature`.
- **Assumptions and dependencies:** a migration exists with a target paradigm; the Inspector has run; the coding agent will translate the `.feature` files to an executable test framework; the acceptance metric is measurable.
- **Failure handling:** the template has no validation logic; the Inspector must fill it. The `.feature` files are **specs, not executable tests** — they must be translated. Missing traceability refs are not caught by the template.
- **Real mechanism or prompt/doc:** **template/doc.** E1. The files are real templates; the Inspector fills them, the coder translates them.
- **Relevance to our method:** **very high for the verification phase.** The **parity specification template** with its mandatory acceptance metric, observation window and cutover blocker is directly reusable as the verification plan for any RE engagement that rebuilds or validates a system. The **Gherkin template with traceability headers and paradigm-specific scenario types** is the exact form our testing task should require.
- **Fit and conflict:** high fit, three cautions:
  1. **These are migration templates.** If the engagement is analysis-only (no rebuild, no cutover), the parity spec is not applicable — but the *structure* (metric, window, blocker, traceability) still is.
  2. **The Gherkin files are not runnable.** They must be translated. Our testing task must specify the target framework and the translation step.
  3. **The paradigm-adapted coverage sections are a starting set.** Other transitions (batch → streaming, monolith → microservices) need their own dimensions. The template should be extensible.