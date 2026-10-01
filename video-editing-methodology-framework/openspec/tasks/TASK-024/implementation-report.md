# TASK-024 Implementation Report — Domain-brain declared block, group 3: the global decision sub-agent

Date: 2026-09-19. Implementer: primary agent (framework maintenance session).

## Status

Complete. The decision sub-agent — the only brain reader — is now registered in
**every workspace opencode runs in**: its existing project copy
`.opencode/agent/decision-sub-agent.md` was deployed **byte-identical**, with
its read-only frontmatter, to the user-global agent directory
`~/.config/opencode/agent/decision-subagent.md`. `task` with
`subagent_type: "decision-subagent"` now resolves in consumer workspaces that
have no local `.opencode/agent/`. No plugin change, no content change, no new
mechanism, no consumer workspace touched, no registry or change `tasks.md`
checkbox ticked.

## What changed — exactly one file (outside the repo)

Deployed `~/.config/opencode/agent/decision-subagent.md` as a byte-identical
copy of the canonical project copy (same keep-in-sync discipline as the
already-synced global `video-editing-agent.md`):

```
cp -p .opencode/agent/decision-subagent.md ~/.config/opencode/agent/decision-subagent.md
chmod 664 ~/.config/opencode/agent/decision-subagent.md   # matches sibling global agents (rw-rw-r--)
```

- Copy, never edit — the project copy is the source, untouched.
- Permissions `-rw-rw-r--` match the sibling global agent files (`alpha-mini.md`,
  `video-editing-agent.md`, the judges, … all `rw-rw-r--`).
- Byte-identity verified after deploy:

```
diff .opencode/agent/decision-subagent.md ~/.config/opencode/agent/decision-subagent.md
# (no output; exit 0)

sha256sum .opencode/agent/decision-subagent.md ~/.config/opencode/agent/decision-subagent.md
fb5605defca26a8142260d4510fc7bb502bc0184bf3aa5d64c4db6eec4b4913c  .opencode/agent/decision-subagent.md
fb5605defca26a8142260d4510fc7bb502bc0184bf3aa5d64c4db6eec4b4913c  /home/lordwhitefire/.config/opencode/agent/decision-subagent.md
```

- Frontmatter present in the deployed file exactly as in the project copy:
  `mode: subagent`, `permission: edit: deny / bash: deny / write: deny`
  (verified below).

## Benchmarks

- **B1 (registration facts)** — the global file exists at exactly
  `~/.config/opencode/agent/decision-subagent.md`, is byte-identical to the
  project copy (empty `diff`, equal `sha256sum`, `mode: subagent` frontmatter),
  and the executed proof's masked resolution walk (scratch cwd, framework
  candidate masked to simulate a machine without the framework checkout) shows
  the **global copy is the first existing resolution source**, so
  `decision-subagent` resolves as a valid subagent type where there is no local
  `.opencode/agent/`. Covered by proof cases (a) and (b); the full live spawn
  from a foreign workspace is change-task 5.3 (group 5 / TASK-026).
- **B2 (classification unchanged)** — with the global copy present,
  `agentPermissionEditCapable("decision-subagent")` is still **false**
  (non-edit-capable) from the framework root AND from the scratch workspace
  cwd. Covered by proof case (c).
- **B3 (read-only by construction)** — `diff` empty, hashes equal, and the
  deployed file carries the read-only `permission:` block (`edit: deny /
  bash: deny / write: deny`), so the decider is read-only by its own
  definition, independent of the gate. Verified by the shell diff/hash above
  and proof case (b).
- **B4 (scope held)** — this task introduced **no repo change from the
  deploy**: `git status --porcelain` baseline taken at task start is identical
  in kind to the end state for everything except TASK-024's own evidence, and
  only the `openspec/tasks/TASK-024/` artifacts (untracked task/testing +
  this report) belong to this task on the repo side. The project copy, the
  plugin (global `~/.config/opencode/plugins/decision-gate.ts` and its repo
  mirror), the skill, working procedures, judge files, specs, registries, and
  every consumer workspace are untouched. No consumer workspace name, no
  absolute framework path inside the deployed file. See "Scope held" below.
- **B5 (deterministic proof)** — under `/tmp/opencode/task024/`:
  - `extract.js` reads the **live loaded plugin**
    (`~/.config/opencode/plugins/decision-gate.ts`) and cuts the two
    classification bodies verbatim — `readPermissionProfile` and
    `agentPermissionEditCapable` — writing `global-decider-check-runtime.ts`.
  - The runtime embeds those bodies and first **proves them byte-identical to
    the loaded plugin** (copy check PASS — only the import line and fixture
    constants differ), then runs the copied classification against the **real**
    global path, the framework root, and `/tmp/opencode/task024/scratch-workspace/`
    (a workspace with **no** local `.opencode/agent/` and **no**
    `.opencode/agents/`).
  - Run: `node --experimental-strip-types --no-warnings global-decider-check-runtime.ts`
    ✓ prints `GLOBAL DECIDER CHECK: ALL PASS`, covering (a) byte-identity of
    the global file, (b) no shadowing copy in scratch + global file resolves
    read-only subagent, (c) non-edit-capable classification from both cwds,
    (d) regressions — unknown agent defaults to edit-capable (deny-by-default,
    safe direction) and built-in `explore` still classifies read-only.

  Full run output (embedded verbatim, so a `/tmp` reboot cannot destroy it):

  ```
  COPY CHECK — copied bodies used by this proof vs the loaded plugin
    readPermissionProfile body byte-identical to plugin: PASS
    agentPermissionEditCapable body byte-identical to plugin: PASS
    folded: only the import line and fixture constants differ from the loaded plugin

  (a) global file exists + byte-identical (sha256)
    exists /home/lordwhitefire/.config/opencode/agent/decision-subagent.md: PASS
    sha256 identical to project copy: PASS

  (b) scratch workspace — no local shadow, global file resolves it read-only
    scratch has no .opencode/agent/decision-subagent.md shadow: PASS
    scratch has no .opencode/agents/decision-subagent.md shadow: PASS
    global file parses frontmatter mode: subagent: PASS
    global file perms edit/bash/write all deny: PASS
    masked walk (simulating a consumer machine w/o framework checkout): first existing resolution source is GLOBAL: PASS
    masked walk: that source parses read-only subagent: PASS

  (c) agentPermissionEditCapable('decision-subagent') === false in both cwds
    from framework root: non-edit-capable: PASS
    from scratch cwd (with global copy present): non-edit-capable: PASS

  (d) regressions
    unknown agent (no file anywhere) -> edit-capable (deny-by-default, safe direction): PASS
    built-in 'explore' still classifies read-only: PASS

  GLOBAL DECIDER CHECK: ALL PASS
  ```

  (Raw output also preserved at
  `/tmp/opencode/task024/global-decider-check-runtime-output.txt`.)

## Why this design

The plugin's `agentPermissionEditCapable` already lists
`${process.env.HOME}/.config/opencode/agent/${agent}.md` as a resolution
candidate and its per-file `readPermissionProfile` check classifies the decider
from any path by its frontmatter — read-only (edit/bash/write all deny →
non-edit-capable). opencode resolves agent types from the current project's
agent directories plus the user-global `~/.config/opencode/agent/`. So the one
file that makes the decider spawnable in every workspace is the global copy of
its existing definition: deployed byte-identical, frontmatter included, so its
read-only permission block travels with it and the gate's existing candidate
path classifies it exactly as before — no plugin change and no change to the
decider's content. Same keep-in-sync discipline already used for
`video-editing-agent.md`; rolled back by simply removing the global file (the
framework repo keeps its project copy; consumer workspaces return to the
pre-change state). The scout step is deliberately NOT part of this task (that
is tasks.md 4.2, group 4 / TASK-025).

## Scope held

Repo side: this task adds only the evidence files under
`openspec/tasks/TASK-024/` (`implementation-report.md`; `task.md` and
`testing.md` predate this session). Everything else in `git status` is
pre-existing state from earlier tasks (TASK-022/023 artifacts,
`.opencode/domain-brain.json`, `.saa/` testing-side entries, modified
`plugins/decision-gate.ts` from TASK-022, etc.) — none of it touched by this
deploy. The change's own `tasks.md` box `- [ ] 3.1` is still unchecked; the
registry entry `TASK-024` in `openspec/tasks-registry.md` is still UNCHECKED
(moment three ticks it); the parent `DOMAIN-BRAIN DECLARED BLOCK` entry stays
UNCHECKED. Neither `shorts-studio` nor any other consumer workspace name
appears in the deployed file or the evidence.

## Open items for the owner

- Independent verification is the separate tester session
  (`openspec/tasks/TASK-024/testing.md`, C1–C7) — run it, then record verdict,
  executed proof output, and evidence in
  `.saa/evidence/TASK-024-testing-evidence.md` so a later `/tmp` reboot loss
  cannot destroy the executed-proof evidence.
- Moment three (ticking the change's `tasks.md` 3.1, the registry entry, and
  archiving) belongs to the change-confirmation step, not this group.
- The full live spawn of the decider (`task`, subagent_type
  `decision-subagent`) from a foreign workspace is change-task 5.3 in group 5
  (TASK-026); this group proves the registration facts 5.3 depends on. The
  user-global agent and plugin files require an opencode restart to take
  effect.