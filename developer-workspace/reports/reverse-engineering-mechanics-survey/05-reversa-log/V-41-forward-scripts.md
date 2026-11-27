# V-41 — `templates/forward/scripts/` (SH helpers) & `templates/engines/AGENTS.md`

## `templates/engines/AGENTS.md`
- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/templates/engines/AGENTS.md` (read in full).
- **What it is:** the entry-point reference file that the Reversa installer writes (as `AGENTS.md` or `.cursorrules` etc.) so the user knows the available commands. It lists the six top-level commands: `reversa`, `reversa-new`, `reversa-forward`, `reversa-migrate`, `reversa-docs`, `impeccable`, and `reversa-agents-help`. The non-negotiable rule is `{{REVERSA_POLICY}}` — a template placeholder that the installer fills with the actual policy text (the writable-folders / legacy-edit rule from `policy.js`).
- **What this establishes:** a **command registry** for the installed engine, with the policy injected at install time. It is a static file generated once.
- **Relevance:** low for our method; it is an installer artifact.

## `templates/forward/scripts/sh/bind-to-extraction.sh`
- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/templates/forward/scripts/sh/bind-to-extraction.sh` (read in full).
- **What it is:** a Bash helper that the forward skills call to discover **which SDD artifacts exist** and should be used as context for the current forward command. It takes `--for <command>` (requirements, plan, to-do, audit, coding) and returns a JSON (with `--json`) listing `present` and `absent` files for that command's required artifact set.
- **Key mechanics:**
  - The mapping from command to required artifacts is hardcoded in a `case` statement:
    - `requirements` → `architecture.md`, `domain.md`, `inventory.md`
    - `plan` → `architecture.md`, `c4-context.md`, `state-machines.md`, `dependencies.md`, `code-analysis.md`
    - `to-do` / `todo` → `architecture.md`, `code-analysis.md`
    - `audit` → `architecture.md`, `domain.md`
    - `coding` → `architecture.md`, `domain.md`, `code-analysis.md`
    - no `--for` → all known SDD files.
  - It checks file existence under `_reversa_sdd/` and emits JSON with absolute paths.
  - Exit codes: 0 success, 1 SDD missing, 2 invalid usage.
- **What this establishes:** a **context-binding contract** — the forward skills do not guess what to read; they call this script and get a deterministic list of present/absent artifacts. The comment says: “Diferencial REVERSA: skills forward jamais partem do zero, sempre amarram raciocínio nos artefatos da pipeline reversa.”
- **Inputs / outputs:** `_reversa_sdd/` file existence → JSON with `present[]`, `absent[]`.
- **Relevance to our method:** **medium.** The **explicit artifact dependency per forward phase** is a strong pattern: each forward task declares its required SDD inputs. Our RE agent's tasks could adopt a similar “read set” declaration.

## `templates/forward/scripts/sh/prepare-roadmap.sh`
- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/templates/forward/scripts/sh/prepare-roadmap.sh` (read in full).
- **What it is:** a helper for `/reversa-plan` that reads `.reversa/active-requirements.json`, extracts the `feature-dir`, creates the feature directory and an `interfaces/` subdirectory, and emits JSON with all the paths the Plan skill needs (`requirements.md`, `roadmap.md`, `investigation.md`, `data-delta.md`, `onboarding.md`, `interfaces/`, and the template path).
- **Key mechanics:**
  - Fails if `active-requirements.json` is missing or has no `feature-dir`.
  - Creates the feature folder and `interfaces/` with `mkdir -p`.
  - Reports whether `requirements.md` is present and whether `roadmap.md` already exists.
  - Exit codes: 0 success, 1 missing active-requirements or feature-dir, 2 could not create directory, 3 invalid usage.
- **What this establishes:** a **feature-folder bootstrap** that guarantees the directory structure exists before the Plan skill writes into it, and surfaces the template path.
- **Relevance:** low for our method; it is a forward-pipeline helper.

## `templates/forward/scripts/sh/verify-prerequisites.sh`
- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/templates/forward/scripts/sh/verify-prerequisites.sh` (read in full).
- **What it is:** a generic prerequisite checker used by forward skills. It takes `--require <field>` (can repeat) for: `active-requirements`, `feature-dir`, `requirements`, `roadmap`, `actions`, `sdd`, `principles`. It checks each and emits a single-line JSON with all paths and a `missing[]` array. Exit 0 if nothing missing, 1 if any missing.
- **Key mechanics:**
  - Parses `active-requirements.json` for `feature-dir` with `grep`/`sed`.
  - All checks are simple file/directory existence.
  - JSON output includes all relevant root paths for the caller.
- **What this establishes:** a **declarative prerequisite contract** — a skill says what it needs, the script checks and reports. The skill then decides whether to proceed or abort.
- **Relevance to our method:** **medium.** The **declarative prerequisite list with JSON output** is a reusable mechanic for any task that needs certain artifacts present before it runs. Our RE agent's tasks could declare their prerequisites this way.
- **Fit and conflict:** the Bash implementation and `grep`/`sed` parsing of JSON are fragile; a structured parser would be more robust. The idea of a prerequisite checker is sound.