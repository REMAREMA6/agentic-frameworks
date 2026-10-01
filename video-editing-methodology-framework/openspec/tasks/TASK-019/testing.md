# TASK-019 — Testing task: DECISION SUB-AGENT

You are a **separate tester session**. You did NOT build this work. Your job is
to verify, from the files and evidence, that the change was actually made and
matches the task (read `openspec/tasks/TASK-019/task.md` first, and its
benchmarks B1–B5). Mark each check PASS/FAIL with the evidence you used — the
file, the line, the observed text. Do not rely on the implementation report's
word alone; verify each item yourself.

## C1 — The decision sub-agent exists and is read-only

- `.opencode/agent/decision-subagent.md` exists.
- Its frontmatter `permission:` block sets `edit: deny`, `bash: deny`,
  `write: deny` (all three, spelled exactly) so the decision gate classifies
  it read-only — spawnable before/during a decision, never edit-capable.
- Its body states its job: consult the intent brain (mental model → ontology →
  knowledge base), think, return a decision document; and states it never
  edits, writes, runs media tools, or declares decisions.
- **How you'll know it passed if it's true**: you read the file and see all
  three deny entries plus the job statement.

## C2 — The acting agent stops thinking itself

- `.opencode/agent/video-editing-agent.md` (the process section) tells the
  agent to consult the decision sub-agent for craft judgment — before
  declaring a decision and at Plan — and to use the returned decision's brain
  citations as the declaration's `informed_by`.
- It tells the agent to **execute** the returned decision, not re-derive it on
  its own.
- The lifecycle text (declare → PDP → act → evaluate → close) still exists as
  the governed process; the sub-agent feeds declarations, it does not replace
  the lifecycle.
- **How you'll know it passed if it's true**: you read the file and find the
  consult/execute language in the process section, and the lifecycle is still
  intact.

## C3 — The skill routes judgment through the sub-agent, process-only

- `.opencode/skills/video-editing/SKILL.md` mentions the decision sub-agent as
  the judgment source for craft decisions in the relevant operand steps
  (Plan / declare).
- **No new craft rules were added**: compare against the committed version
  (`git diff HEAD -- .opencode/skills/video-editing/SKILL.md`). The diff must
  be process wiring only — no "do X / do Y" edit-guiding content.
- **How you'll know it passed if it's true**: the diff shows only wiring
  language and the file names the sub-agent.

## C4 — The operational rules exist

- `openspec/working-procedures/decision-subagent.md` exists and contains, in
  plain words:
  1. **When to consult** (before every declaration, at Plan, and whenever the
     agent catches itself about to reason on craft).
  2. **What to send** (the observation and the question, nothing else).
  3. **What comes back** (the decision document — plain-words decision + cited
     brain elements for `informed_by`).
  4. **The executing-agent rule** (agent executes the returned decision; a
     disagreement is raised to the user, not silently overridden).
  5. **The worklog rationale** (why this fixes the bloated work log:
     verification life in the sub-agent's session, not the acting agent's).
- **How you'll know it passed if it's true**: you read the file and each of
  the five items is present.

## C5 — The executed proof is real, not fictional

- The implementation report names a real consult run on the shorts-studio
  dec-013 case, and the returned decision document is saved under
  `/tmp/opencode/task019/` (a directory created for this job's proof).
- Read the saved decision document and cross-check it against
  `/home/lordwhitefire/shorts-studio/out/decision-gate/dec-013.json` (or the
  record in the shorts-studio repository): the observation facts it reasons
  from must match the actual record — source 247.0–249.0, 3 faces at the
  scream, the rejected v6 (blended color + replay), lingering zoom, unnoticeable
  ramp — and the decision document must be *derivable from that observation*,
  not a generic essay.
- The decision document cites the brain elements that informed its decision
  (mental-model pattern names/links), so they could feed the acting agent's
  `informed_by`.
- **How you'll know it passed if it's true**: the file exists, its observation
  facts match dec-013's record exactly, and the decision follows from those
  facts with brain citations.

## C6 — Scope stayed where the task said

- `git status` shows changes only to the files the task scopes: the new agent
  file, `video-editing-agent.md`, `SKILL.md`, the new working procedure, the
  TASK-019 task/testing/report files, and this task's evidence. The decision
  gate plugin (`plugins/decision-gate.ts`, `~/.config/opencode/plugins/decision-gate.ts`)
  is untouched; no spec, ontology, mental model, tool, built artifact from
  earlier tasks, or other working procedure changed.
- The registry entry `DECISION SUB-AGENT` in `openspec/tasks-registry.md` is
  still **UNCHECKED** (moment three ticks it — this task does not).
- **How you'll know it passed if it's true**: `git status`/`git diff
  --stat HEAD` shows only those paths, the plugin is absent from the diff, and
  the registry entry has no tick.

## C7 — Plain language

- The new files are written the way you'd explain to a smart person who just
  joined: simple terms, no jargon loops. Framework terms are used correctly
  (declare / PDP / act / evaluate / close; mental model / ontology /
  knowledge base; informed_by).
- **How you'll know it passed if it's true**: you can read any section aloud
  and paraphrase it without decoding.

## Verdict

- All C1–C7 PASS → the change matches the task; record the verdict and the
  evidence in `openspec/tasks/TASK-019/testing-report.md` and
  `.saa/evidence/TASK-019-testing-evidence.md`.
- Any FAIL → write exactly what failed and where (file + what you observed),
  and mark the task NOT done.
- You do not build or fix anything. You only verify and report.