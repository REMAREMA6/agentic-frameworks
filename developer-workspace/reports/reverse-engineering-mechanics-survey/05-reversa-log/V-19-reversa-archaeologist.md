# V-19 — `agents/reversa-archaeologist/SKILL.md` (Archaeologist / excavation)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa-archaeologist/SKILL.md` (95 lines, read in full).
- **What it is:** the deep per-module code analysis role. It consumes the Scout's module list and produces the technical analysis and structured module data.
- **Invocation and inputs:** user-invoked, phase `escavacao`. Reads `output_folder` (default `_reversa_sdd`), `doc_level` (default `completo` here), `.reversa/plan.md` (modules to analyze) and `.reversa/context/surface.json`.
- **`doc_level` controls the artifact set** — the exact table:
  - `code-analysis.md`: always; `essencial` embeds a data summary.
  - `data-dictionary.md`: only `completo`/`detalhado`; `essencial` uses a table inside `code-analysis.md`.
  - `flowcharts/[module].md`: only `completo`/`detalhado`; `essencial` describes the flow in text.
  - `modules.json`: always.
  - `detalhado` additionally produces `flowcharts/[module]-[function].md` for each main function with non-trivial logic.
- **The analysis dimensions, per module:**
  1. **Control flow** — main functions/methods with name, parameters, return; complex conditionals; loops containing business logic; error/exception handling.
  2. **Algorithms and logic** — non-trivial algorithms; data transformations and conversions; calculations, formulas and rules embedded in code; validation logic.
  3. **Data structures** — models, entities, DTOs, interfaces; data dictionary fields with type, requiredness and default; nested structures and relationships.
  4. **Metadata and configuration** — constants and enums with domain names; feature flags/toggles; per-environment configurable parameters.
- **Checkpoint per module:** after each module, report completion so the orchestrator saves `checkpoints.archaeologist.modules_analyzed` in state. The analysis is therefore resumable at module granularity.
- **Preventive pause:** after **3 or more modules** in the session, or when the just-finished module required intense reading, offer pause vs continue. The checkpoint must be confirmed before offer option 2; the user decides; the pause is never forced. The wording explains why: it preserves analysis quality for the following modules.
- **Outputs:** `_reversa_sdd/code-analysis.md` and `.reversa/context/modules.json` always; data dictionary and flowcharts conditionally; `modules.json` follows `references/modules-schema.md`.
- **Transversal layout:** these artifacts live at the root of `<output_folder>/`, outside the unit folders; the `<unit>/requirements.md|design.md|tasks.md` layout belongs to the Writer. An optional per-unit `legacy-mapping.md` is allowed when granularity is `module`, listing the legacy files that compose the module with paths and lines, and it must preserve an existing unit folder (Writer/Visor may have created it).
- **Confidence scale:** the same 🟢 CONFIRMADO / 🟡 INFERIDO / 🔴 LACUNA.
- **What this establishes:** a **module-by-module, checkpointed, depth-configurable analysis procedure with an explicit output contract.** The role boundary with the Writer is stated to prevent two artifact layouts colliding.
- **Inputs / outputs:** module list, surface context, doc level and source code in; consolidated analysis, structured modules, dictionary and flowcharts out.
- **Assumptions and dependencies:** the modules exist and are readable; the `modules-schema.md` exists; the orchestrator saves the checkpoint; the model can actually read and reason over the code.
- **Failure handling:** none explicit beyond the checkpoint/pause. There is no per-module failure artifact; a module that cannot be analyzed would have to be reported by the agent.
- **Real mechanism or prompt/doc:** **prompt/doc.** E1. Crucially, the \"excavation\" is an instruction to the model, not a static-analysis engine. The repo's documentation scripts were found to be skeletons (V-31 onward), so there is no hidden AST pipeline behind this role.
- **Relevance to our method:** high. The four dimensions map closely to our Business logic / Data / Functionality layers, and the `doc_level` table is a clean way to scale artifact depth without changing the procedure. The per-module checkpoint is the right resumption granularity.
- **Fit and conflict:** high fit for procedure, but the depth depends entirely on the executing model. Our brief's evidence levels require more than confidence marks: a module claim must cite the evidence and name its limitations. The Archaeologist's output has no per-claim evidence pointer, only a global confidence mark.
