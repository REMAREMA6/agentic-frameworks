# V-34 — `agents/reversa/references/checkpoint-guide.md` (checkpoint guide)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa/references/checkpoint-guide.md` (read in full).
- **What it is:** the discipline for writing `.reversa/state.json`. The orchestrator is the **only agent that writes**; other agents only read.
- **Four absolute rules:**
  1. Never remove existing fields — only add or update.
  2. **Always read the file before writing** — another agent may have updated `checkpoints`.
  3. Save after each completed phase, not just at the end.
  4. **On context overflow, save immediately before pausing.**
- **What to save at each point:**
  - Starting a phase: `{"phase": "..."}`.
  - Completing an agent: add/update its `checkpoints` object with `completed_at` and the `files` it produced.
  - Completing a whole phase: update `phase`, move the finished phase from `pending` to `completed`.
  - A partial Archaeologist run: `modules_analyzed` and `modules_pending` inside its checkpoint.
- **Phase sequence:** `null → reconhecimento → escavacao → interpretacao → geracao → revisao`.
- **The context-overflow message:** a scripted prompt telling the user to resume with `reversa` in a new session.
- **What this establishes:** a **checkpoint discipline** that pairs a persistent file with an explicit write sequence and an overflow strategy. The `modules_analyzed` / `modules_pending` pattern for a partial module-by-module run is a concrete partial-progress marker.
- **Inputs / outputs:** the orchestrator writes; every role reads at start.
- **Assumptions and dependencies:** the state file is the single source of progress truth; the orchestrator controls the phase machine; the file is small enough to read on every invocation.
- **Failure handling:** no schema validation; a corrupt file is treated as absent (V-06); the read-before-write rule prevents lost updates if the file is written atomically (not enforced here). The overflow message assumes the user will resume in a fresh session.
- **Real mechanism or prompt/doc:** **doc/procedure.** E2 for the discipline; the actual write is code, not guaranteed by the doc.
- **Relevance to our method:** **medium.** The partial-progress marker (`modules_analyzed` / `modules_pending`) and the overflow save are directly reusable. The single-writer rule aligns with our Architect-as-state-owner boundary. The phase machine is Reversa-specific; our brief uses a different stage model (engagement record → survey → selection → task → test → confirm).
- **Fit and conflict:** partial fit. Three conflicts:
  1. **Only the orchestrator writes.** Our RE agent is the Architect; it owns the engagement record and writes it directly. A single-writer discipline is fine, but the writer must be the authority, not a separate orchestrator.
  2. **No evidence ledger in checkpoints.** The checkpoint lists files; it does not record which claims were made, at what evidence level, from what source. Our survey's evidence discipline has no home here.
  3. **The overflow message is a social convention.** Nothing enforces that the user resumes with `reversa`. Our agent should pair the overflow save with a programmatic resume token or session ID.