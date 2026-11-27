# V-35 — `agents/reversa/references/step-01-first-run.md` (first run)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa/references/step-01-first-run.md` (read in full).
- **What it is:** the entry-point procedure when a user runs `reversa` for the first time (or resumes with a fresh state). It covers state reading, version check, user info collection, greeting, plan presentation, and the explicit go-ahead to start the Scout.
- **Step-by-step flow:**
  1. **Read initial state.** If `user_name` is already filled (installed via CLI), skip the info collection and go straight to the greeting.
  2. **Version check.** Compare `.reversa/version` with npm; if newer, show a discreet note suggesting `npx reversa update`.
  3. **Collect information (only if `user_name` is blank).** Ask one by one: name, chat language, documentation language, project name. Save to `state.json` per the schema.
  4. **Personalised greeting** with the name and project, stating the phased work and the resume instruction (`reversa` in a new session).
  5. **Plan check.** If `.reversa/plan.md` exists (created by the installer), read and summarise it, then ask for approval. If it does not exist (manual install), **scan the root folder structure** (excluding `node_modules`, `.git`, `.reversa`, `_reversa_sdd`, `dist`, `build`, `coverage`, `__pycache__`), identify the main modules and components, create `plan.md` from the template with phase 2 adapted to the real modules, and ask for approval.
  6. **Update state:** set `phase` to `reconhecimento` and save any collected info.
  7. **Explicit start:** ask “[Name], may we start with the **Scout** — project mapping?” On confirmation, read `reversa-scout/SKILL.md` and execute it.
- **What this establishes:** a **guarded first-run sequence** that never assumes defaults for language and project name, forces an explicit plan approval, and only then hands off to the first role. The root-folder scan is a lightweight surface reconnaissance that adapts the plan to the actual codebase.
- **Inputs / outputs:** `state.json` and `plan.md` read and written; user responses collected; the handoff to the Scout is a role read + execution in the same session.
- **Assumptions and dependencies:** the CLI installer creates a state file with `user_name` filled; the plan template exists; the Scout skill is in the sibling directory. The version check requires npm registry access.
- **Failure handling:** no state file → treated as blank (V-06); plan file missing → scan and create; user declines plan → the step stops and does not start the Scout; version check fails silently. There is no rule for a root scan that finds nothing recognisable.
- **Real mechanism or prompt/doc:** **procedure/doc.** E2 for the steps; the root scan and plan creation are model work.
- **Relevance to our method:** **low-medium.** The explicit approval gate before starting analysis, the language/project name collection, and the resume instruction transfer. The root scan is a lightweight `surface.json` precursor; our brief uses a more formal engagement record with ownership and scope fixed before any scan.
- **Fit and conflict:** low conflict. Two notes:
  1. **The plan is created by the orchestrator, not the Architect.** In our system the Architect writes the task registry; the orchestrator does not exist as a separate agent.
  2. **The version check is a polite note.** Our agent should record the tool version in the engagement record and flag if the tool version changes mid-engagement.