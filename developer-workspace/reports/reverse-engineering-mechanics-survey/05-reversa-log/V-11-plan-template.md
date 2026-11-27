# V-11 — `templates/plan.md`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/templates/plan.md` (65 lines, read in full).
- **What it is:** the human-facing exploration plan, written into `.reversa/plan.md` at install. It is explicitly **editable by the user**: add, remove or reorder tasks before starting.
- **The five phases and their tasks:**
  - **Phase 1 — Reconnaissance (Scout):** folder structure and technologies; dependencies and package managers; entry points, CI/CD and configuration.
  - **Specs organization decision (between Scout and Archaeologist):** Reversa asks how to organize specs — by module, use case, endpoint, hybrid, feature, or custom. The choice is persisted in `.reversa/config.toml` under `[specs]` and is **not asked again**; removing the section re-presents the menu.
  - **Phase 2 — Excavation (Archaeologist):** analyze the modules the Scout identified. The section is filled with the real module list after reconnaissance.
  - **Phase 3 — Interpretation:** Detective — git archaeology and retroactive ADRs, implicit business rules and state machines, RBAC/ACL permission matrix. Architect — C4 diagrams (context, containers, components), full ERD and external integrations, Spec Impact Matrix.
  - **Phase 4 — Generation (Writer):** SDD specs per component, OpenAPI if applicable, user stories if applicable, Code/Spec Matrix.
  - **Phase 5 — Review (Reviewer):** cross-review of specs, gap resolution with the user, final confidence report.
- **Independent agents:** Visor (UI analysis via screenshots), Data Master (complete database analysis), Design System (design-token extraction), **Tracer (dynamic analysis — requires an accessible system)**. These can run in any phase when resources are available.
- **Next steps:** `/reversa-migrate` runs the migration team (Paradigm Advisor → Curator → Strategist → Designer → Screen Translator → Inspector), writing to `_reversa_sdd/migration/` and `_reversa_sdd/screens/`; `/reversa-reconstructor` produces a bottom-up reimplementation plan, one task per session.
- **What this establishes:** the work is organized **by role and phase**, with a persisted specs-organization choice and a user-editable checklist. The only nod to execution safety is the Tracer note: dynamic analysis requires an accessible system.
- **Inputs / outputs:** project name and date are substituted; the user edits the checklist; the skills mark tasks complete.
- **Assumptions and dependencies:** the phase names match `state.json`; the role skills exist and follow the plan.
- **Failure handling:** none; it is a checklist.
- **Real mechanism or prompt/doc:** prompt/doc (the plan template), E2 as a document. Its importance is that it defines the **division of labor** the role skills assume.
- **Relevance to our method:** medium-high. It is a clean statement of the discovery pipeline our brief describes: UI, data, business logic, functionality, system. It also shows how to persist a user choice (spec organization) so it is not re-asked. The Tracer note is the seed of the isolation rule, but it is not a gate.
- **Fit and conflict:** conflict with our method's build order: Reversa's discovery order is UI/data/business/functionality, which matches the survey/brief study order, but its plan does not separate "what exists" from "what to build next" the way our Blueprint build order does. The plan is a discovery plan, not a reconstruction plan.
