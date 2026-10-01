# TASK-023 — Testing task: DOMAIN-BRAIN DECLARED BLOCK (framework self-declaration, group 2)

You are a **separate tester session**. You did NOT build this work. Your job is
to verify, from the files and evidence, that the change was actually made and
matches the task (read `openspec/tasks/TASK-023/task.md` first, and its
benchmarks B1–B5). Mark each check PASS/FAIL with the evidence you used — the
file, the line, the observed text. Do not rely on the implementation report's
word alone; verify each item yourself. Never build or fix anything here — you
only verify and report.

**The loaded plugin is the GLOBAL copy**: `~/.config/opencode/plugins/decision-gate.ts`.
The repo `plugins/decision-gate.ts` is a mirror. The plugin must NOT be changed
by this task — it already contains the mechanism from TASK-022.

## The central rule you are testing

The framework's own brain (`methodology/intent/**`) is now **declared**, and
therefore **hard-blocked** from the video editing agent — through the same
dynamic, declaration-driven mechanism TASK-022 built, with **no hardcoding and
no special-casing of the framework**. Nothing about the plugin, the agents, the
skill, or the procedures changes in this task. Only one file is added.

## C1 — The declaration file exists at the framework root and is valid JSON

- `.opencode/domain-brain.json` exists at
  `/home/lordwhitefire/video-editing-methodology-framework/` (NOT inside
  `methodology/`, NOT anywhere else).
- It parses as JSON (e.g. `node -e "JSON.parse(require('fs').readFileSync('.opencode/domain-brain.json','utf8')); console.log('OK')"`
  from the framework root, or `python3 -m json.tool .opencode/domain-brain.json`).
- **How you'll know it passed if it's true**: the file exists at exactly that
  path, and a JSON parse of it succeeds with no output errors.

## C2 — Declares exactly the three brain parts, relative, pointing at real dirs

- The JSON object declares exactly the keys `mental_model`, `ontology`,
  `knowledge_base` (no `rules`, no `skills`, no extra keys).
- Each value is an array containing **one relative path** — relative (does not
  start with `/`), under `methodology/intent/`.
- Each target directory exists:
  `methodology/intent/mental-model`, `methodology/intent/ontology`,
  `methodology/intent/knowledge-base`.
- **How you'll know it passed if it's true**: you read the file; the keys and
  values match design D5 of the change exactly; the three directories exist;
  no absolute path appears.

## C3 — The plugin is unchanged by this task

- `git diff HEAD -- plugins/decision-gate.ts` shows NO change attributable to
  this task (the plugin is already at its TASK-022 state; the diff against HEAD
  is the same 128 insertions / 1 deletion from TASK-022, or already staged/clean
  — what matters: this task's own `git status` shows it did not touch the
  plugin).
- `loadDeclaredBrain` and `resolveIntoDeclaredBrain` still exist in the loaded
  plugin (the mechanism is intact from TASK-022).
- **How you'll know it passed if it's true**: the plugin files' mtimes precede
  this task's work, no plugin lines appear in this task's changed-file list,
  and grepping the loaded plugin still finds both functions.

## C4 — The framework brain is actually blocked — executed proof (B2, B5)

- Under `/tmp/opencode/task023/` there is a deterministic check (e.g.
  `framework-block-check-runtime.ts`) whose `loadDeclaredBrain` /
  `resolveIntoDeclaredBrain` bodies match the loaded plugin's **verbatim**
  (diff the copied bodies against the plugin — only the import line and
  fixture constants may differ), run against the framework root
  (`/home/lordwhitefire/video-editing-methodology-framework/`).
- Run it. It prints `ALL PASS` for:
  (a) the framework declaration resolves to exactly the three brain paths;
  (b) `methodology/intent/**` targets are blocked for `read` (absolute +
  cwd-relative `filePath`), `glob` / `grep` (`path` arg and pattern static
  prefix), `list`, `write`, `edit`, and a `bash` command string containing a
  declared path (absolute or cwd-relative form);
  (c) exactly `$cwd/.opencode/domain-brain.json` is exempt for read AND write
  — the T0 carve-out (B3);
  (d) regression — a workspace with no declaration has nothing blocked
  (`resolveIntoDeclaredBrain` returns false for every tool).
- **How you'll know it passed if it's true**: the files exist, the copied
  bodies match the plugin, the run prints ALL PASS, and you spot-check that the
  proof runs against the framework root (not a hand-made fixture) — this is
  what makes B2 real.

## C5 — No hardcoding, no consumer workspace (B3/B4 in the change)

- Reading the declaration: no absolute path constant, no concrete consumer
  workspace name (e.g. `shorts-studio`) anywhere in the file.
- The blocked set on the framework workspace comes solely from the declaration
  — the mechanism is the same `loadDeclaredBrain(process.cwd())` from TASK-022.
- **How you'll know it passed if it's true**: `grep` for a consumer workspace
  name in `.opencode/domain-brain.json` returns zero matches, and the file's
  only content is the three relative `methodology/intent/` paths.

## C6 — Scope held (B4)

- `git status` (framework repo) shows changes only to:
  `.opencode/domain-brain.json` (new), plus the pre-existing TASK-023
  task/testing files and other entries already known before this task. Nothing
  else changed — no agent files, no skill, no working procedure, no spec, no
  judge file, no other `.opencode/*.json`.
- The registry entry `TASK-023` in `openspec/tasks-registry.md` is still
  **UNCHECKED** (moment three ticks it); the change's own `tasks.md` checkboxes
  are untouched.
- **How you'll know it passed if it's true**: status shows only the scoped
  paths; the registry/change boxes have no tick.

## C7 — Plain language

- The task's rationale and the block semantics are described in plain words
  somewhere in the task file: one file added, the lock already exists, the
  framework declares its own brain like any workspace, no special-casing.
- **How you'll know it passed if it's true**: you can read the task's
  "What and why" and "Why this design" sections aloud and paraphrase them
  without decoding.

## Verdict

- All C1–C7 PASS → the change matches the task; record the verdict and the
  evidence in `openspec/tasks/TASK-023/testing-report.md` and
  `.saa/evidence/TASK-023-testing-evidence.md`.
- Any FAIL → write exactly what failed and where (file + what you observed),
  and mark the task NOT done.
- You do not build or fix anything. You only verify and report.