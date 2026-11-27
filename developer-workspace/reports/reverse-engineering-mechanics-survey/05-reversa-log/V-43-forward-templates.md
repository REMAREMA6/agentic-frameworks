# V-43 — `templates/forward/` (body templates, hooks, setup, PS/SH helpers)

## `templates/forward/body/requirements-template.md`
- **What it is:** the template for `<feature-dir>/requirements.md`, filled by `/reversa-requirements` and updated by `/reversa-clarify`. It enforces a strict section order, keeps mandatory sections even when empty (“n/a”), uses the 🟢/🟡/🔴 confidence scale, and caps initial `[DÚVIDA]` markers at three. Sections: executive summary, legacy context citations, personas, business rules (new/changed/removed with MoSCoW), functional requirements with verifiable acceptance criteria, non-functional requirements with evidence, Gherkin acceptance criteria, MoSCoW table, clarifications (filled by clarify), gaps, and change history. **Every assertion carries a confidence mark and a legacy source citation.**

## `templates/forward/body/roadmap-template.md`
- **What it is:** the template for `<feature-dir>/roadmap.md`, filled by `/reversa-plan`. Rules: write as a **delta over the legacy**, never redescribe the whole architecture; cite `_reversa_sdd/` components by literal name; mark decisions with confidence; assumptions from `[DÚVIDA]` are 🟡 and listed in a Premissas table. Sections: approach summary, principles applied (from `.reversa/principles.md`), technical decisions with discarded alternatives, assumptions, architectural delta (table per component with change type: rule-changed, new component, extinct component, new/changed/removed contract), data model delta (summary, detail in `data-delta.md`), external contract delta (each contract gets its own `interfaces/<name>.md`), migration plan, risks/mitigations, **Definition of Done** (checkboxes: all actions `[X]`, cross-check clean, regression-watch generated, re-extraction without red regressions recommended). Change history at the end.

## `templates/forward/body/actions-template.md`
- **What it is:** the template for `<feature-dir>/actions.md`, filled by `/reversa-to-do` and updated by `/reversa-coding` and `/reversa-add`. Rules: stable zero-padded IDs (T001…), `[//]` prefix marks parallelizable tasks, dependencies column, atomic tasks (one agent turn), initial status `[ ]` → `[X]` by coding, `/reversa-add` appends an “Emendas” section with E001… IDs. Five phases: Preparation, Tests, Core, Integration, Polish — each a table with ID, description, dependencies, parallelism, target file, confidence, status. Execution notes and change history at the end.

## `templates/forward/body/quality-template.md`
- **What it is:** the template for `requirements-audit.md`, filled by `/reversa-quality`. Rules: 10–30 items, stable Q-NNN IDs, eight categories (Clarity, Completeness, Consistency, Coverage, EdgeCases, Jargon, ImplicitSolution, Principles). Each item is a checkbox; failed items get a “motivo:” and “sugestão:” line. The verdict is one of: **Approved** (0 failures), **Approved with reservations** (≤3 failures, none CRITICAL), **Failed** (>3 failures or any CRITICAL). CRITICAL = missing coverage, violated principle, internal contradiction. The template **explicitly forbids implementation tests** (“verificar se o botão funciona”).

## `templates/forward/body/principles-template.md`
- **What it is:** the template for `.reversa/principles.md`, filled by `/reversa-principles`. Rules: Roman numeral numbering (stable, never recycled); retired principles are **not deleted**, marked with retirement date and moved to the bottom. Each principle has a short title, a 1–3 sentence description, **one concrete application example**, and an “Impact on templates” table showing how it shapes requirements, roadmap and actions. Change history tracks create/add/alter/retire.

## `templates/forward/hooks.yml`
- **What it is:** optional hooks before/after each forward skill. Schema: `command` (suggested or required), `description`, `enabled` (default true), `optional` (true = clickable link, false = auto-run and wait). Invalid YAML is tolerated — the skill just runs without hooks. All arrays empty by default; the project adds only the hooks it needs.

## `templates/forward/setup.json`
- **What it is:** the forward-pipeline configuration, templated at install (`{{VERSION}}`, `{{INSTALLED_AT}}`, `{{PROJECT_NAME}}`). Keys:
  - `prefix-format`: `sequencial` (feature IDs)
  - `language`: `pt-BR`
  - `watch`: `archive-after: 3` (archive regression-watch item after 3 greens), `block-on-red: false` (alert only)
  - `paths`: `sdd-dir`, `forward-dir`, `config-dir`
  - `principles`: `enabled`, `auto-load-into-plan`
  - `telemetry`: `enabled: false`
- **What this establishes:** a **declarative configuration** for the forward pipeline with the regression-watch thresholds, path constants and principle integration.

## `templates/forward/scripts/ps/` (3 PowerShell helpers)
- **What they are:** exact functional equivalents of the three SH helpers (`bind-to-extraction.ps1`, `prepare-roadmap.ps1`, `verify-prerequisites.ps1`), using PowerShell idioms (`ConvertFrom-Json`, `ConvertTo-Json`, `Test-Path`, `New-Item`). The mapping from command to required artifacts, the feature-dir extraction from `active-requirements.json`, the prerequisite fields, and the JSON output structure are identical. Exit codes match. They exist for Windows hosts where Bash is not available.

## Combined assessment
- **Inputs / outputs:** the templates are filled by their respective skills and produce the feature artifacts; hooks and setup are read by skills at runtime.
- **Assumptions and dependencies:** the reverse extraction (`_reversa_sdd/`) exists and is the source of truth; the feature folder structure is created by the helpers; confidence marks are inherited from the SDD sources.
- **Failure handling:** template comments guide the filler; hooks YAML errors are tolerated; setup values are injected at install.
- **Real mechanism or prompt/doc:** **templates/doc.** E1 for the templates; the PS/SH helpers are **real executable code (E2)**.
- **Relevance to our method:** **medium-high for the forward pipeline mechanics.** The **delta-over-legacy rule**, the **confidence inheritance**, the **atomic task discipline**, the **quality checklist that is not an implementation test**, the **principle stability with retirement not deletion**, and the **regression-watch config** are all transferable to any feature-forward-on-legacy workflow.
- **Fit and conflict:** medium fit, four cautions:
  1. **This is a forward feature pipeline.** Our RE agent is not building features; it is analyzing. The delta-over-legacy and confidence inheritance apply to our reconstruction tasks, not to the templates themselves.
  2. **The three `[DÚVIDA]` cap** is a policy choice; our agent should make the cap explicit if it uses a similar mechanism.
  3. **The quality template forbids implementation tests.** This is a correct separation (quality of writing vs quality of code), but our testing task must cover both.
  4. **The PowerShell/Bash duplication** means two codebases to keep in sync. Our agent should prefer a single implementation or a code generator.