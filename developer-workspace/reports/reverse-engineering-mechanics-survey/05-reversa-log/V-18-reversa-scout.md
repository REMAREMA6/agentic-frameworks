# V-18 — `agents/reversa-scout/SKILL.md` (Scout / reconnaissance)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa-scout/SKILL.md` (82 lines, read in full).
- **What it is:** the reconnaissance role. It maps the target's surface and produces the structured handoff the later roles consume.
- **Invocation and phase:** `disable-model-invocation: true`, phase `reconhecimento`. Reads `output_folder` (default `_reversa_sdd`) and `doc_level` (default `essencial`) from state.
- **The process, step by step:**
  1. **Directory tree**, excluding `node_modules`, `.git`, `.reversa`, `_reversa_sdd`, `dist`, `build`, `coverage`, `__pycache__`, `.cache`. The exclusion list is explicit, which keeps the inventory about the project rather than its dependencies.
  2. **Technologies and frameworks** from configuration files: languages by extension with counts; frameworks/libraries from `package.json`, `requirements.txt`, `pom.xml`, `go.mod`, `Gemfile`, `Cargo.toml`, `composer.json`; critical dependency versions; package managers.
  3. **Entry points:** application entries (`main`, `index`, `app`, `server`, `bootstrap`); configuration (`.env.example`, `config/`, `settings`); CI/CD (`.github/workflows/`, `Jenkinsfile`, `.gitlab-ci.yml`); `Dockerfile` and `docker-compose.yml`; `package.json` scripts (start, build, test, deploy).
  4. **Database schema — superficial only.** If DDL, migrations, schemas or ORM models exist, **list them**; the Data Master does the detailed analysis. This is an explicit role boundary.
  5. **Test coverage estimate:** test frameworks; count of `*.test.*` / `*.spec.*` files.
  6. **Specs-organization suggestion** in `surface.json.organization_suggestion`, using ordered heuristics and stopping at the first clearly dominant signal:
     - centralized routing (`routes.*`, `urls.py`, `*Controller.cs`, `@RestController`, `app.get/post/...`, `Router()`) → `endpoint`;
     - top-level folders named by domain (`src/<domain>/`, `app/<domain>/`, `internal/<domain>/`) → `module`;
     - Gherkin/BDD/E2E specs (`features/*.feature`, BDD `*.spec.*`, `cypress/e2e/*.cy.*`) → `use-case`;
     - two or more signals of similar weight → `hybrid`;
     - no clear signal → `feature` fallback, with feature names extracted from domain filenames, main classes or CLI commands in `organization_suggestion.features`.
     - Always fill `granularity` (one of the five, never `custom`), `rationale` (one sentence in the installation language), and `signals` with `type` and `evidence` (relative paths proving the signal).
- **Outputs:** `_reversa_sdd/inventory.md` and `dependencies.md`; `.reversa/context/surface.json`. The JSON is the structured handoff other roles read; the schema is in `references/surface-schema.md`.
- **Checkpoint:** the Scout reports generated files and a summary (languages, main framework, modules); the orchestrator saves the state checkpoint.
- **What it establishes:** a **bounded reconnaissance** — explicit exclusions, config-derived technology facts, entry-point inventory, a deliberate shallow DB pass, and a suggestion that always carries its evidence paths. The role boundary (Scout lists DB artifacts; Data Master analyzes them) prevents duplicate deep work.
- **Inputs / outputs:** project tree and config files in; two Markdown inventories plus `surface.json` out.
- **Assumptions and dependencies:** the project is readable; config files follow common names; the `surface.json` schema exists.
- **Failure handling:** none explicit. A project with no config files simply yields fewer facts; the heuristic falls back to `feature`.
- **Real mechanism or prompt/doc:** prompt/doc describing a real procedure, E1. The heuristics are precise enough to implement, but the skill is instructions.
- **Relevance to our method:** **very high.** This is the reconnaissance layer our brief calls "UI, Data, Business logic, Functionality, UX, System" — the Scout covers the system/technology surface and hands off data depth. The evidence-carrying suggestion is a pattern worth copying: never recommend an organization without naming the files that justify it.
- **Fit and conflict:** high fit. Conflict: the Scout's DB pass is intentionally shallow, and our brief's Data layer needs more; the division of labor is right, but our Data role must be mandatory, not optional.
