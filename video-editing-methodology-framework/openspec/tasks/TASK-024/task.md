# TASK-024 — Domain-brain declared block, group 3: global decision sub-agent

## What and why

The decided architecture makes the **decision sub-agent the only brain reader**:
it is consulted for every craft question, never the video agent itself. But the
decider currently exists in exactly one place — the framework repo's
`.opencode/agent/decision-subagent.md`. opencode registers agent types from the
**current project's** `.opencode/agent/` (and `.opencode/agents/`) plus the
**user-global** `~/.config/opencode/agent/`. So today:

- inside the framework repo, `task` with `subagent_type: "decision-subagent"`
  resolves (project copy);
- in ANY consumer workspace (e.g. shorts-studio), the type does **not** exist —
  the decider cannot be spawned there at all.

Group 1 (TASK-022) built the hard block and group 2 (TASK-023) declared the
framework's own brain; but the sanctioned reader is still not reachable from
consumer workspaces. This task is **group 3 of the `domain-brain-declared-block`
change** (`openspec/changes/domain-brain-declared-block/` — design D4; delta
spec "Decision sub-agent is global"; tasks.md 3.1). It is deliberately small,
like TASK-023: no new mechanism, no content change — it **deploys the existing
project copy as the global agent file**, byte-identical, registering the type
in every workspace opencode runs in.

**What this is NOT:** the scout step (the decider searching the current
workspace for brain parts at dispatch) is **tasks.md 4.2, group 4 (TASK-025)** —
do not add it here. This task only puts the current file in the global agent
directory, unchanged.

## What to change

**Exactly one new file outside the repo:**

`/home/lordwhitefire/.config/opencode/agent/decision-subagent.md`

created as a **byte-identical copy** of the project copy
`.opencode/agent/decision-subagent.md` (the canonical source — same keep-in-sync
discipline as `video-editing-agent.md`, whose global copy already exists).

Rules:

- Copy, never edit: `install -m 644 .opencode/agent/decision-subagent.md
  ~/.config/opencode/agent/decision-subagent.md` (or `cp` then chmod to match
  the sibling global files' permissions, `rw-rw-r--`).
- Byte-identical: `diff` between the two files must be empty, and
  `sha256sum` of both must be equal. The frontmatter counts — `mode: subagent`
  and `permission: edit: deny / bash: deny / write: deny` must be present in
  the deployed file exactly as in the project copy.
- The project copy stays **untouched**: deploying is copying FROM it, not
  editing it.
- No plugin change. `agentPermissionEditCapable` (the loaded plugin
  `~/.config/opencode/plugins/decision-gate.ts`, lines ~329–348) already lists
  `${process.env.HOME}/.config/opencode/agent/${agent}.md` as a resolution
  candidate, and its per-file `readPermissionProfile` check classifies the
  decider identically from any path — read-only (edit/bash/write all deny →
  non-edit-capable). Adding the global file cannot change that result.
- No consumer workspace name, no NEW absolute path, no new content in the
  deployed file. (The one absolute framework path the file legitimately carries —
  the decider's framework-brain fallback at line 44 — is pre-existing canonical
  content of the project copy, mandated to deploy byte-identical. "No absolute
  path" means no path that is not already in the source file.)

## Benchmarks

- **B1** — After this change, when a session starts in a workspace with **no
  local `.opencode/agent/`** (a consumer-like or scratch directory),
  `decision-subagent` is a valid `task` subagent type — the global registration
  file exists at exactly `~/.config/opencode/agent/decision-subagent.md` and is
  byte-identical to the project copy. (The full live spawn of the decider from
  a foreign workspace is change-task 5.3 in group 5 / TASK-026; this group
  proves the registration facts that 5.3 depends on.)
- **B2** — After this change, when the decision gate classifies the decider,
  the result is unchanged: `agentPermissionEditCapable("decision-subagent")` is
  still **false** (non-edit-capable, read-only) — from the framework root AND
  from a scratch workspace cwd, with the global copy present — so decider
  spawns remain un-gated in non-acting phases exactly as today.
- **B3** — After this change, when anyone diffs the deployed global file
  against the project copy, the output is empty and the hashes match —
  including the read-only frontmatter (`mode: subagent`, `edit: deny`,
  `bash: deny`, `write: deny`) — the decider stays permanently read-only **by
  construction** (its own permission block), not just by the gate's
  classification.
- **B4** — After this change, the framework repo has **no change from this
  task**: `git status` shows no new or modified repo file introduced by the
  deploy. The project copy, the plugin (global and mirror), the skill, working
  procedures, judge files, specs, registries, and every consumer workspace are
  untouched. The only artifacts are the global file (outside the repo) and
  TASK-024 evidence.
- **B5** — After this change, a deterministic proof under
  `/tmp/opencode/task024/` embeds the **actual** `agentPermissionEditCapable`
  bodies (and its helper, e.g. `readPermissionProfile`) from the loaded plugin,
  runs them against the real global path / framework root / a scratch
  workspace, and prints `ALL PASS` for: (a) the global file exists and is
  byte-identical to the project copy; (b) a scratch workspace with no local
  `.opencode/agent/` has no shadowing copy and the type resolves from the
  global dir with parseable `mode: subagent` + read-only permissions; (c) the
  classification is read-only (non-edit-capable) from the framework root AND
  from the scratch cwd; (d) regressions — a missing agent file still defaults
  to edit-capable and a built-in read-only agent (`explore`) still classifies
  read-only.

## Scope

- Change: ONLY `~/.config/opencode/agent/decision-subagent.md` (new global
  file) + TASK-024 evidence under `/tmp/opencode/task024/` (full run output
  also embedded in the implementation report, so a `/tmp` reboot loss cannot
  destroy the evidence).
- Do NOT touch: the project copy `.opencode/agent/decision-subagent.md`
  (canonical source — deployed FROM it, never modified), the plugin (global or
  mirror), any other global agent file, the skill, working procedures, judge
  files, specs, the change's own `tasks.md` checkboxes, or any consumer
  workspace.
- No consumer workspace name appears in any created content.
- Do NOT add the scout step — that is tasks.md 4.2 (group 4, TASK-025).
- The registry entry `TASK-024` stays UNCHECKED until moment three; the parent
  entry `DOMAIN-BRAIN DECLARED BLOCK` stays UNCHECKED until the whole change
  is confirmed.
- The tiny-chunk procedure and its 50% checkpoint (TASK-017) apply if this job
  is delegated in chunks, per their own rules.

## Why this design (one paragraph for the reader)

opencode resolves agent types from the project's local agent directories and
the user-global `~/.config/opencode/agent/`, so the one file that makes the
decider spawnable in every workspace is the global copy of its existing
definition — deployed byte-identical, frontmatter included, so its read-only
permission block travels with it and the gate's existing candidate path
(`$HOME/.config/opencode/agent/…`) classifies it exactly as before, no plugin
change. Group 1 built the lock, group 2 declared the framework's own brain,
and group 3 gives the sole key-holder a home in every workspace — same
keep-in-sync discipline already used for `video-editing-agent.md`, and rolled
back by simply removing the global file (the framework repo keeps its project
copy and its own access; consumer workspaces return to the pre-change state).