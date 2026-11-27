# V-33 — `agents/reversa/references/state-schema.md` (state schema)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa/references/state-schema.md` (read in full).
- **What it is:** the contract for `.reversa/state.json`, the file that persists the complete analysis state between sessions. The orchestrator reads and writes it.
- **The full structure:** `version`, `project`, `user_name`, `chat_language`, `doc_language`, `answer_mode`, `doc_level`, `output_folder`, `phase`, `completed[]`, `pending[]`, `checkpoints{}`, `engines[]`, `agents[]`, `created_files[]`.
- **Field semantics that matter:**
  - `answer_mode`: `chat` or `file` — how the user answers gaps. This is the same switch the Reviewer uses to choose between interactive questions and a file to fill in.
  - `doc_level`: `essencial`, `completo` or `detalhado`; starts `null` and is **mandatory to fill by user choice after the Scout**. It is a deliberate forced decision point, not a default.
  - `phase` and `completed`/`pending`: the current phase and the phase tracker. Valid phases are `reconhecimento → escavacao → interpretacao → geracao → revisao`.
  - `checkpoints`: one object per agent, with `completed_at`, a list of `files`, and agent-specific fields such as `modules_analyzed`. The example shows `scout` and `archaeologist`.
  - `created_files`: every file Reversa created, explicitly for safe uninstall.
  - `engines` and `agents`: installed engines and agents.
- **The write rule:** **never remove existing fields; only add or update.** This preserves backward compatibility across versions and across partial runs.
- **The boundary with config:** the specs-organization decision (granularity, custom folders, the Scout's original suggestion, the choice timestamp) **does not go in `state.json`**. It belongs in `.reversa/config.toml [specs]`. The schema states the reason plainly: **`state.json` is runtime state; `config.toml` is a long-term decision.**
- **What this establishes:** a **session-persistent progress record** with a per-agent checkpoint registry, a created-files registry for safe removal, a chat-vs-file answer mode, and a clean separation between runtime state and long-term configuration.
- **Inputs / outputs:** written by the orchestrator and roles; read by every role at start. It is the shared memory of a run.
- **Assumptions and dependencies:** one project per state file; the phase names are fixed; every agent writes only its own checkpoint; the file is valid JSON. The template version (V-10) is a starting point; this schema is the fuller contract.
- **Failure handling:** the write rule forbids field removal, but there is no schema validation rule here; V-06 showed the installer treats a corrupt state as absent, silently. The checkpoint is a **claim of completion**, not proof that the listed files exist — V-08's `status` command does not verify artifacts.
- **Real mechanism or prompt/doc:** **schema/doc.** E2 for the contract; the actual enforcement depends on the code that reads and writes it.
- **Relevance to our method:** **medium.** Three parts transfer: (1) the **per-agent checkpoint object** with timestamp, files and role-specific counts; (2) the **created-files registry** for safe cleanup; (3) the **runtime-state vs long-term-config split**. The rest is Reversa-specific.
- **Fit and conflict:** partial fit. Four gaps our engagement record must fill:
  1. **No engagement identity.** `project` is a name only: no target path/URL, no scope statement, no ownership case, no authorization reference, no isolation mode. Our RE agent needs all of these at the top.
  2. **No evidence ledger.** The checkpoints list files, not claims with evidence levels and sources. Our survey's evidence discipline has no home in this schema.
  3. **A checkpoint can lie.** `completed_at` and a file list do not prove the files exist or contain what they claim. The checkpoint should be validated against the artifacts, or labelled as self-reported.
  4. **`created_files` is only for uninstall.** It is not a manifest of what the analysis covered. Coverage needs its own structure — a surface inventory with covered/uncovered entries.
