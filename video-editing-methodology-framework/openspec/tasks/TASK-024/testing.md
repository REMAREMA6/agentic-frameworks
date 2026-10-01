# TASK-024 — Testing task: DOMAIN-BRAIN DECLARED BLOCK (global decision sub-agent, group 3)

You are a **separate tester session**. You did NOT build this work. Your job is
to verify, from the files and evidence, that the change was actually made and
matches the task (read `openspec/tasks/TASK-024/task.md` first, and its
benchmarks B1–B5). Mark each check PASS/FAIL with the evidence you used — the
file, the line, the observed text. Do not rely on the implementation report's
word alone; verify each item yourself. Never build or fix anything here — you
only verify and report.

**The loaded plugin is the GLOBAL copy**: `~/.config/opencode/plugins/decision-gate.ts`.
The repo `plugins/decision-gate.ts` is a mirror. The plugin must NOT be changed
by this task — the global-copy deployment is an agent-file operation, not a
plugin change.

## The central rule you are testing

The decision sub-agent — the only brain reader — is now **registered in every
workspace**: its agent definition is deployed byte-identical to the user-global
agent directory `~/.config/opencode/agent/`, so `task` with
`subagent_type: "decision-subagent"` resolves in workspaces that have no local
`.opencode/agent/`. Nothing about the plugin, the decider's content, the agents,
the skill, or the procedures changes. One global file is added, nothing else.

## C1 — The global agent file exists at the right place

- `~/.config/opencode/agent/decision-subagent.md` exists (NOT somewhere else,
  NOT only in the framework repo).
- `/home/lordwhitefire/.config/opencode/agent/decision-subagent.md` resolves and
  is a regular file.
- **How you'll know it passed if it's true**: `ls -la ~/.config/opencode/agent/`
  lists `decision-subagent.md` alongside the other global agents
  (`video-editing-agent.md`, the judges, etc.).

## C2 — Byte-identical to the project copy (B1, B3)

- `diff ~/.config/opencode/agent/decision-subagent.md
  .opencode/agent/decision-subagent.md` (run from the framework root) is EMPTY
  (exit 0, no output).
- `sha256sum` of both files is identical.
- The frontmatter is present and byte-for-byte the same: `mode: subagent`,
  `permission:` with `edit: deny`, `bash: deny`, `write: deny`.
- **How you'll know it passed if it's true**: the diff prints nothing and
  exits 0; the two hash lines are equal; your own read of the first 8 lines of
  the global file shows the same frontmatter as the project copy.

## C3 — The project copy and plugin are untouched (B4)

- `git status --porcelain` (framework repo) shows NO repo change introduced by
  this task: the project copy `.opencode/agent/decision-subagent.md` is not
  modified (it is the canonical source this task copies FROM); no agent file,
  skill, working procedure, spec, judge file, or registry entry changed.
- The loaded plugin `~/.config/opencode/plugins/decision-gate.ts` is unchanged
  from its TASK-022/023 state (its mtime predates this task's work; `git diff
  HEAD -- plugins/decision-gate.ts` shows no new delta).
- **How you'll know it passed if it's true**: status shows no new/modified repo
  files attributable to this task (the only allowed additions are the TASK-024
  task/testing/evidence files under `openspec/tasks/TASK-024/` and, if the
  tester preserved it, `.saa/evidence/` — everything else predates the task);
  plugin mtimes precede the task's work.

## C4 — The decider is spawnable from a workspace with no local agent dir — executed proof (B1, B5)

- Under `/tmp/opencode/task024/` there is a deterministic check (e.g.
  `global-decider-check-runtime.ts`) whose `agentPermissionEditCapable` bodies
  (and its helper, e.g. `readPermissionProfile`) match the loaded plugin's
  **verbatim** (diff the copied bodies against the plugin — only the import
  line and fixture constants may differ), run against the real global path
  (`/home/lordwhitefire/.config/opencode/agent/decision-subagent.md`), the
  framework root, and a scratch workspace
  (e.g. `/tmp/opencode/task024/scratch-workspace/` with NO local
  `.opencode/agent/` and NO `.opencode/agents/`).
- Run it. It prints `ALL PASS` for:
  (a) the global file exists and is byte-identical to the project copy
  (sha256 match);
  (b) the scratch workspace has no local copy that could shadow the type, and
  the global file resolves it with parseable `mode: subagent` + read-only
  permissions (edit/bash/write deny);
  (c) `agentPermissionEditCapable("decision-subagent")` returns false
  (read-only, non-edit-capable) from the framework root AND from the scratch
  cwd — with the global copy present, the classification is unchanged;
  (d) regressions — an agent with no file anywhere defaults to edit-capable
  (deny-by-default, safe direction), and a built-in read-only agent (`explore`)
  still classifies read-only.
- **How you'll know it passed if it's true**: the files exist, the copied
  bodies match the plugin, the run prints ALL PASS, and you spot-check that
  the proof runs against the real global path / framework root / a scratch
  workspace (not a hand-made fixture) — this is what makes B1 and B2 real.

## C5 — Registration facts, no shadow (B1)

- The scratch workspace has NO `.opencode/agent/decision-subagent.md` or
  `.opencode/agents/decision-subagent.md` (nothing local that could shadow the
  global registration).
- The global file is the only resolution source in a scratch workspace, and it
  is parseable (frontmatter `mode: subagent`).
- **How you'll know it passed if it's true**: your own `ls`/`glob` of the
  scratch workspace's `.opencode/` shows no agent files; reading the global
  file's frontmatter shows `mode: subagent` with the read-only permissions.

## C6 — Scope held (B4)

- `git status --porcelain` (framework repo) shows changes only to TASK-024's
  own files (`openspec/tasks/TASK-024/`), plus pre-existing entries already
  there before this task (TASK-022/023 state, `.saa/` testing-side files).
  Nothing else changed — no agent file, no skill, no working procedure, no
  spec, no judge file, no plugin, no other `.opencode/*.json`.
- The registry entry `TASK-024` in `openspec/tasks-registry.md` is still
  **UNCHECKED** (moment three ticks it); the change's own `tasks.md` (3.1) has
  no tick; the parent `DOMAIN-BRAIN DECLARED BLOCK` entry stays UNCHECKED.
- No consumer workspace name appears in any created content.
- **How you'll know it passed if it's true**: status shows only the scoped
  paths; registry/change boxes have no tick; grep for a consumer workspace
  name returns zero matches in the task's artifacts.

## C7 — Plain language

- The task's rationale and the registration semantics are described in plain
  words somewhere in the task file: one global file added, the type becomes
  resolvable in every workspace, the plugin and the decider's content are
  unchanged, the scout step is deliberately NOT part of this task (that is
  group 4).
- **How you'll know it passed if it's true**: you can read the task's
  "What and why" and "Why this design" sections aloud and paraphrase them
  without decoding.

## Verdict

- All C1–C7 PASS → the change matches the task; record the verdict and the
  evidence in `openspec/tasks/TASK-024/testing-report.md` and
  `.saa/evidence/TASK-024-testing-evidence.md` (preserve the executed proof
  output there too, so a later `/tmp` reboot loss cannot destroy it).
- Any FAIL → write exactly what failed and where (file + what you observed),
  and mark the task NOT done.
- You do not build or fix anything. You only verify and report.