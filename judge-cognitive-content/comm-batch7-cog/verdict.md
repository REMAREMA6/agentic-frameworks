# Judge verdict — comm-batch7-cog

- judge: judge-cognitive-content
- verdict: 26/30 PASS (failed: E-002, E-006, E-012, E-018)
- reason: Checked each declared judgment line for genuine expert cognition (imperative/decision rule, "when choosing X consider Y", "don't do X", or explicit evaluative recommendation) versus a restated definition, neutral description, or capability/limitation fact.
- evidence used: the 30 items as supplied; the declaration fields per item (type, source pointer, judgment, quote); the workspace model `14-communication-patterns/01-map.md`; the full extraction `14-communication-patterns/08-extract-chunk7.md` for source context.
- basis: The 30 judgment lines and quotes exactly as the caller supplied them in `comm-batch7-30items.md`.

## Per-item table

| id | declared type | verdict | reason |
|---|---|---|---|
| E-001 | Strategy | PASS | Directive: "use one to record…", "supersede the original ADR with a new one". |
| E-002 | Judgment | FAIL | Restates the standard definition of "documentation as code" (term definition), no decision rule or stance. |
| E-003 | Strategy | PASS | Imperative: "Make documentation easy and part of the standard workflow". |
| E-004 | Strategy | PASS | Imperative: "Subject documentation to the same quality control processes as code". |
| E-005 | Judgment | PASS | Contains a decision rule ("don't add too much red tape, such as over-the-top approvals"). |
| E-006 | Judgment | FAIL | Neutral capability statement: formats "can be… converted"; no prescription or stance. |
| E-007 | Strategy | PASS | Imperative: "Store documentation in the same place as the code, or in a known repository". |
| E-008 | Strategy | PASS | Imperative: "Store documentation in version control". |
| E-009 | Strategy | PASS | Decision rule: "Consider whether you need to draft a version… the choice depends on…". |
| E-010 | Strategy | PASS | Directive: "Put documentation as code into practice with these principles…". |
| E-011 | Strategy | PASS | Imperative: "Automate… handle reviews the same way as a code review". |
| E-012 | Strategy | FAIL | Describes "the simplest form" and its properties; no imperative or evaluative recommendation. |
| E-013 | Strategy | PASS | Imperative: "Treat documentation as code so you can write tests…"; names useful tests. |
| E-014 | Strategy | PASS | Imperative: "use a text-based diagram tool, such as Mermaid or PlantUML". |
| E-015 | Judgment | PASS | "When deciding which diagram tool to use, bear in mind…" (consideration in a choice). |
| E-016 | Judgment | PASS | Decision rule: "consider the automation you need… Find the balance for your situation". |
| E-017 | Judgment | PASS | Evaluative recommendation: automatic generation "is the best way to handle the documentation". |
| E-018 | Judgment | FAIL | Neutral description of a tool's scope/limits ("can tell you only about the code"); no decision rule or stance. |
| E-019 | Strategy | PASS | Directive: "prefer one that… doesn't require you to add anything"; adds review/fitness checks. |
| E-020 | Judgment | PASS | "When choosing a tool, keep your audience in mind… consider another way". |
| E-021 | Judgment | PASS | Directive: "When using AI to generate documentation, check the output carefully". |
| E-022 | Strategy | PASS | Imperative: "Apply… without forcing nondevelopers into the developer world". |
| E-023 | Judgment | PASS | "Don't treat all documentation the same… don't make the documentation process harder". |
| E-024 | Strategy | PASS | Evaluative recommendation: "Markdown is an excellent option for nontechnical writers". |
| E-025 | Strategy | PASS | Imperative: "Apply version control to all documentation using the appropriate tools". |
| E-026 | Strategy | PASS | Imperative: "apply the principle of building and publishing documentation…". |
| E-027 | Strategy | PASS | Decision rule: text diagrams "likely a step too far" for nontechnical writers — "instead, include the original diagram files". |
| E-028 | Judgment | PASS | "When setting up automatic alerts…, take both the time zone and the urgency… into account"; scheduling rules. |
| E-029 | Judgment | PASS | Prescriptive best practice: "best practice to include the time zone when storing time and date". |
| E-030 | Judgment | PASS | "Don't use email as a storage system… move important information to a wiki or personal notes". |

## Note on the four failures

- **E-002** — states what documentation-as-code *is* (the book's own "standard definition"), not how to decide.
- **E-006** — states what a format conversion capability *can do*; neutral, no stance.
- **E-012** — describes the simplest form and its affordances; descriptive, not a decision rule.
- **E-018** — states a documentation generator's scope/limitation as fact; no prescription or evaluative recommendation.

These are the items whose judgment line merely restates a definition, a neutral description, or a capability/limitation fact from the material, rather than capturing a strategy, decision rule, or evaluative stance an expert would act on.
