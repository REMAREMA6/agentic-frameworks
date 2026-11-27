# V-16 — `agents/reversa-autonomous/SKILL.md`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa-autonomous/SKILL.md` (139 lines, read in full).
- **What it is:** the autonomous override of the orchestrator. It is the same plan and sequence, with all routine decisions collected into **one initial interview** and a **closed list of legitimate stops**.
- **Inheritance rule:** read the `reversa` skill and all its references; follow everything there (checkpoints, confidence scale, post-Scout plan expansion, regression check, non-destructive rule). Apply this document's overrides on top; **in a conflict, this document wins.**
- **The execution-mode warning:** designed for auto-approval/YOLO sessions, so there is no human approving each action. Therefore:
  - The non-destructive rule applies with full force: write only in `.reversa/`, `<output_folder>/`, and the history section of `_reversa_forward/<feature>/regression-watch.md`; never modify, move or delete any other project file.
  - Never run destructive or external-effect commands on its own: delete files, `git push`, publish, install dependencies.
  - When in doubt outside Reversa folders, **do not act**; record the doubt in the final report.
- **The single interview, only for unanswered questions:**
  - **0. Migration in progress** (conditional): same four options as the normal resume flow; choosing resume ends the session and points to `/reversa-migrate`.
  - **1. Installation data** (conditional): user name, chat language, spec language, project name in one block.
  - **2. Documentation level**: Essencial (default) / Completo / Detalhado / Other; empty answer means Essencial; skipped if `doc_level` is set.
  - **3. Specs organization**: Automatic (accept the Scout's later suggestion), by module, use case, endpoint, hybrid, feature, custom (collect folder names now), Other; empty means Automatic. Stored first in `state.json` as `specs_choice` + `custom_folders`; definitive `config.toml` persistence happens after Scout.
  - **4. Gaps during analysis**: do not stop (write each doubt to `<output_folder>/questions.md`, mark 🔴 LACUNA in the spec, continue) / stop and ask / Other. Stored as `answer_mode` `file` or `chat`.
  - **5. Plan and one confirmation**: ensure `plan.md` exists, summarize the agents, ask for **INICIAR**. After that, save state, set `phase` to `reconhecimento`, begin.
- **Autonomous execution overrides:**
  1. No intermediate confirmations, no preventive `/clear` offer, no CONTINUAR between agents.
  2. Automatic handoff: if an agent skill asks for CONTINUAR, the orchestrator answers by proceeding.
  3. After Scout: expand the plan with one task per module; do **not** show the doc-level menu; persist specs organization atomically with `scout_suggestion` immutable and non-destructive writing. `specs_choice = auto` uses `surface.json`'s suggested granularity; if absent, use `module` and warn.
  4. Conflicts that the normal flow would ask about become **warnings**: divergent structure on disk (RF-11) and `config.user.toml` override (RF-18) → apply the safe behavior (create a new structure in parallel, preserve everything, keep the override active), accumulate the warning for the final report.
  5. Gaps: with `answer_mode = file`, no agent asks in chat; every doubt goes to `questions.md` with context and a 🔴 marker. With `chat`, pauses are allowed because the user chose them.
  6. Checkpoints remain mandatory after each agent; autonomy does not excuse resumability.
  7. At the end, run the semantic regression check normally.
- **The closed list of legitimate stops:** migration undecided; `answer_mode = chat`; unrecoverable error (IO, corrupt `state.json`/`config.toml`, output folder not writable); risk of violating the non-destructive rule; context exhaustion (save checkpoint, tell the user to resume with `/reversa-autonomous`). **Any other urge to ask is not a legitimate stop** — choose the safe default, record it in the final report, and continue.
- **Resume:** if `phase` is set, redo only section 0 and unanswered questions; show progress (✅ done, 🔄 current, ⏳ pending); resume the next pending task **without asking CONTINUAR**; do not offer `/clear`.
- **Final report:** phases/agents and generated artifacts; counts by confidence (🟢/🟡/🔴); pending questions in `questions.md`; accumulated warnings; next-step suggestions.
- **What it establishes:** a usable autonomy contract — **one interview, safe defaults, a closed stop list, mandatory checkpoints, and an absolute non-destructive limit.** This is the best model in either repo for "run without supervision without going off the rails."
- **Inputs / outputs:** state, plan, config and the interview answers in; artifacts, checkpoints, questions and a final report out.
- **Assumptions and dependencies:** the `reversa` skill and references; a state/config write mechanism; the role skills; an interactive menu or numbered fallback.
- **Failure handling:** the closed stop list is the failure policy; unrecoverable errors stop; ambiguities become warnings; context exhaustion checkpoints and pauses.
- **Real mechanism or prompt/doc:** **prompt/doc**, E1. The non-destructive limit is mechanically enforced only if the optional hook is wired; in an engine without a hook, autonomy relies on the instruction.
- **Relevance to our method:** **very high.** Our RE agent needs an autonomous mode for long engagements, and this supplies the exact structure: collect decisions once, define legitimate stops, default safely, checkpoint always, never touch outside the territory. For malware/CTF, the stop list would need additions (e.g. containment uncertainty), but the pattern holds.
- **Fit and conflict:** high fit. Conflict: it assumes the target is the user's own project. In malware/CTF, "do not act outside Reversa folders" is not enough — the agent must also not execute the target outside the declared sandbox. Our stop list must add isolation violations.
