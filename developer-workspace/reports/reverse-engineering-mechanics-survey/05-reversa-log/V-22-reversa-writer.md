# V-22 — `agents/reversa-writer/SKILL.md` (Writer / generation)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa-writer/SKILL.md` (212 lines, read in full).
- **What it is:** the specification-generation role. It turns the extracted knowledge into folder-per-unit specs — `requirements.md`, `design.md`, `tasks.md` — under the granularity chosen in `[specs]`.
- **Invocation and inputs:** user-invoked, phase `geracao`. Reads, in order: state (`output_folder`, `doc_level`, `doc_language`); `.reversa/config.toml [specs]` (`granularity`, `custom_folders`); `.reversa/config.user.toml [specs]` with **key-by-key precedence** over `config.toml`; `surface.json` (`modules`, `organization_suggestion.features`); and the prior artifacts. If `granularity` is empty, it stops and asks the orchestrator to run `references/step-03-specs-organization.md`.
- **What a “unit” is depends on granularity** — the exact table:
  - `module`: a legacy module, enumerated from `surface.json.modules`.
  - `endpoint`: an endpoint or HTTP/RPC contract, from the Scout's route/controller signals or inferred from code.
  - `use-case`: a behavioural use case, from Gherkin/E2E specs or flows extracted from code.
  - `hybrid`: module at the top, use cases nested inside it.
  - `feature`: a feature listed by the Scout, from `organization_suggestion.features`.
  - `custom`: a user-defined folder, from `[specs].custom_folders`.
- **Folder naming (RF-10):** names follow `doc_language`; a Portuguese installation gets `pedidos/`, an English one `orders/`. Spaces become hyphens and OS-forbidden characters are removed. The language is never asked again here.
- **Hybrid layout:** for each module `M`, `<output>/<M>/{requirements,design,tasks}.md` plus `<output>/<M>/<use-case>/{requirements,design,tasks}.md`.
- **Canonical and optional artifacts:** every unit gets the three canonical files. Optional per unit: `contracts.md` (complete/detailed and the unit exposes an external contract), `flows.md` (two or more distinct flows not covered in `design.md`), `edge-cases.md` (detailed, at least two extreme cases), `decisions.md` (explicit ADR-style decisions), `legacy-mapping.md` (useful for `module`, normally filled by the Archaeologist), `questions.md` (🔴 gaps needing human validation). `tests.md` when there is a significant legacy test body.
- **Globals outside the unit folders:** `traceability/code-spec-matrix.md`, `openapi/<api>.yaml`, `user-stories/<flow>.md` — only for `completo`/`detalhado`, except OpenAPI in `essencial` when the API is the main product.
- **The fundamental principle, stated plainly:** “Specs are operational contracts, not pretty text.” A spec must be detailed enough that an AI agent **without access to the original code** can reimplement the functionality faithfully.
- **The mandatory execution rule:** **never generate everything at once.** Large projects have many units; generating all at once consumes excessive context, reduces quality and prevents incremental review.
- **The generation flow:**
  1. **Build the plan** — resolve the unit list by granularity, list the three canonical files plus applicable optional files for each, add the applicable globals, present a checkbox plan with `X units, Y files`, and wait for `CONTINUAR` or an adjustment.
  2. **Generate one file at a time** — announce `N/total`; generate only that file from its template; create the unit folder if absent; if it exists (EC-05), **preserve existing content and add only the missing files**; never overwrite an existing file without confirmation; mark the item done; save `redator_progress` in state; announce completion and the next item; stop and wait.
  3. **Preventive pause between units** — after three or more units in the session, offer continue vs pause-and-resume; confirm `redator_progress` reflects the last finished file before offering the pause; the user decides.
  4. **Globals** — after all unit files, generate in order `openapi/`, `user-stories/`, then `traceability/code-spec-matrix.md` last.
  5. **Closing report** — units generated, total canonical plus optional files, globals, and the **estimated coverage percentage**: legacy files mapped to some unit.
- **The code-spec matrix:** per legacy file, which unit covers it, with coverage 🟢 / 🟡 / n/a. Files with no unit are `n/a` and are **candidates for additional analysis**. This is the mechanism that makes uncovered code visible instead of silently omitted.
- **Confidence rule:** every statement is marked 🟢 CONFIRMADO / 🟡 INFERIDO / 🔴 LACUNA, without exception.
- **Critical-section rules:**
  - **Non-functional requirements:** infer from code, never invent. Explicit timeouts → performance; auth middleware → security; cache/queues/workers → scalability; retries/circuit breakers → availability. **If there is no evidence, omit the line; never fill without traceability.**
  - **Acceptance criteria:** derive from flows and business rules; for each main flow at least one happy and one failure scenario; `Dado / Quando / Então` (Given/When/Then) without exception.
  - **MoSCoW:** Must = critical path or called by multiple components; Should = important but with an alternative/fallback; Could = rare or edge; Won't = commented code, disabled flags, deprecated. Base it on call frequency, dependency position and test presence.
  - **Tasks:** each task cites the legacy file the behaviour came from; the definition of done is always present; confidence is always present.
- **Output tree:** `<output>/<unit>/...`, plus the three global locations.
- **Non-destructive directive:** never delete, move or modify existing folders/files in `<output>`; in an existing unit folder add only missing files; for an existing canonical file, leave it as is and tell the user.
- **What this establishes:** **incremental, user-reviewed, non-destructive spec generation with an explicit coverage measure.** The two strongest rules are “never generate everything at once” and “omit rather than invent” for non-functional requirements.
- **Inputs / outputs:** state, config, surface and prior artifacts in; a plan, one file per step, unit specs, globals, a coverage matrix and a closing coverage estimate out.
- **Assumptions and dependencies:** `[specs]` is decided; the unit source exists in `surface.json` or code; the templates exist; the user is present to type `CONTINUAR`. The flow is **chat-bound** by design.
- **Failure handling:** undecided granularity → stop and route to step-03; existing unit folder → additive only; existing canonical file → leave and report; a 🔴 gap → `questions.md`. There is no rollback for a partially generated unit, but the one-file-at-a-time flow limits the damage.
- **Real mechanism or prompt/doc:** **prompt/doc.** E1. The templates are real files, but the generation is model work, and the “coverage percentage” is a file-mapping estimate, not behavioural coverage.
- **Relevance to our method:** **very high.** Our RE agent will produce reports or reconstruction specs, and this supplies four transferable mechanics: (1) a plan first, one artifact at a time; (2) never overwrite an existing artifact; (3) a coverage matrix that makes unmapped legacy files visible; (4) “omit rather than invent” when the evidence is absent.
- **Fit and conflict:** high fit. Three conflicts:
  1. **Chat-bound pacing.** One file per response assumes a supervising user; an autonomous engagement needs a batch policy with the same checkpoint granularity.
  2. **File coverage is not behaviour coverage.** A legacy file can be “mapped” to a unit while its branches remain unread. Our agent must distinguish the two and never report the mapping percentage as behavioural completeness.
  3. **MoSCoW is a judgment.** The heuristics are sensible, but call frequency and dependency position must be cited, or the priority belongs at 🟡.
