# TASK-024 Testing Report — Domain-brain declared block, group 3: the global decision sub-agent

Date: 2026-09-19. Tester: separate tester session (independent verification, no
code written or fixed). Verdict: **PASS** (all C1–C7).

Methodology: `TASK-024-prescribed-verification` 1.0.0 (prescribed-checklist,
checklist C1–C7 in `openspec/tasks/TASK-024/testing.md`). Every check was
verified from primary evidence on disk / executed output; this report does not
rely on the implementation report's word alone.

---

## C1 — The global agent file exists at the right place — **PASS**

- Evidence: `test -f /home/lordwhitefire/.config/opencode/agent/decision-subagent.md`
  → exists; `stat -c %F` → "regular file".
- `ls -la ~/.config/opencode/agent/` lists `decision-subagent.md` (5536 bytes,
  `rw-rw-r--`) alongside the siblings `video-editing-agent.md`,
  `judge-*-agent.md` equivalents, `alpha-mini.md`, etc.

## C2 — Byte-identical to the project copy (B1, B3) — **PASS**

- `diff ~/.config/opencode/agent/decision-subagent.md
  .opencode/agent/decision-subagent.md` → EMPTY, exit 0.
- `sha256sum` both files →
  `fb5605defca26a8142260d4510fc7bb502bc0184bf3aa5d64c4db6eec4b4913c` (identical).
- `diff <(head -8 global) <(head -8 project)` → EMPTY; first 8 lines of the
  global file read:
  ```
  ---
  description: The decision sub-agent. … Read-only: edit/bash/write all deny …
  mode: subagent
  permission:
    edit: deny
    bash: deny
    write: deny
  ---
  ```
  `mode: subagent` + `edit/bash/write: deny` present byte-for-byte as in the
  project copy.

## C3 — The project copy and plugin are untouched (B4) — **PASS**

- `git status --porcelain .opencode/agent/decision-subagent.md` → EMPTY (the
  project copy is tracked and unmodified — it is the canonical source this task
  copies FROM).
- `git status --porcelain .opencode/` → only `?? .opencode/domain-brain.json`
  (pre-existing TASK-023 artifact). No agent, skill, working-procedure, spec,
  judge-file, or `.opencode/*.json` change from this task.
- Loaded plugin `~/.config/opencode/plugins/decision-gate.ts`: mtime
  2026-09-17 19:17:17, 769 lines — exactly the TASK-022/023 recorded baseline
  (`.saa/evidence/TASK-023-testing-evidence.md`: "mtimes: repo mirror … 19:18:10;
  loaded global … 19:17:17", same as TASK-022 evidence `wc global 769, mirror
  776`). Both mtimes precede this task's work (2026-09-19 04:0x).
- Repo mirror `plugins/decision-gate.ts`: mtime 2026-09-17 19:18:10, 776 lines;
  `git diff HEAD -- plugins/decision-gate.ts` → 128 insertions, 1 deletion —
  exactly the TASK-022/023 delta, no new delta.
- The `git status --porcelain` entries observed (see C6) are the pre-existing
  TASK-022/023 state + TASK-024's own task/testing/evidence files + `.saa/`
  testing-side files; nothing else.

## C4 — The decider is spawnable from a workspace with no local agent dir — executed proof (B1, B5) — **PASS**

- Files under `/tmp/opencode/task024/` exist:
  `global-decider-check-runtime.ts`, `extract.js`,
  `global-decider-check-runtime-output.txt`, sidecar extraction artifacts,
  `scratch-workspace/` (empty).
- The proof's `agentPermissionEditCapable` and `readPermissionProfile` bodies
  are byte-identical to the loaded plugin: independent interior diff of the
  proof's embedded bodies vs plugin interiors → exit 0 for both functions;
  the proof's own runtime COPY CHECK → both PASS ("only the import line and
  fixture constants differ").
- Proof runs against the REAL global path
  (`/home/lordwhitefire/.config/opencode/agent/decision-subagent.md`), the REAL
  framework root, and a REAL scratch workspace
  (`/tmp/opencode/task024/scratch-workspace/` with NO `.opencode/agent` and NO
  `.opencode/agents`).
- Tester re-executed
  `node global-decider-check-runtime.ts` from the framework root → output
  `GLOBAL DECIDER CHECK: ALL PASS`, exit code 0, covering:
  (a) global file exists + sha256 identical to project copy — PASS
  (b) scratch has no shadow; global resolves read-only `mode: subagent`;
      masked walk first existing resolution source is GLOBAL — PASS
  (c) `agentPermissionEditCapable("decision-subagent") === false` from framework
      root AND from scratch cwd — PASS
  (d) regressions: unknown agent → edit-capable (deny-by-default); built-in
      `explore` → read-only — PASS
- Full executed output preserved verbatim in
  `.saa/evidence/TASK-024-testing-evidence.md` (below).

## C5 — Registration facts, no shadow (B1) — **PASS**

- `ls -laR /tmp/opencode/task024/scratch-workspace/` → empty directory.
- Scratch workspace has NO `.opencode/agent/decision-subagent.md`, NO
  `.opencode/agents/decision-subagent.md` (checked directly: `.opencode` absent).
- Global file is the only resolution source in a scratch workspace (proof masked
  walk), and it parses `mode: subagent` + read-only permissions (C2 frontmatter
  evidence).

## C6 — Scope held (B4) — **PASS** (with note)

- `git status --porcelain` (framework repo) shows only: TASK-024's own file
  additions under `openspec/tasks/TASK-024/` (task/testing/reports), pre-existing
  TASK-022/023 entries (`openspec/tasks/TASK-022/`, `TASK-023/`,
  `.opencode/domain-brain.json`, `M plugins/decision-gate.ts` [TASK-022 delta],
  `M openspec/tasks-registry.md` [pre-existing], `framework-repomix-nokb.txt`,
  change dirs `checkpoint-50-plugin/`, `domain-brain-declared-block/`,
  `workspace-brain-and-entry/`), and `.saa/` testing-side files
  (evidence, plans, methodology decisions, profiles, tool-registry profiles,
  `M .saa/methodology-registry/registry.yaml`, `M .saa/tool-registry/tools.yaml`).
  No agent file, no skill, no working procedure, no spec, no judge file, no
  plugin, no other `.opencode/*.json` changed.
- Registry `openspec/tasks-registry.md` line 310: `- [ ] **TASK-024 …**`
  UNCHECKED (line 311 "IN DEVELOPMENT"); parent entry line 251
  `- [ ] **DOMAIN-BRAIN DECLARED BLOCK …**` UNCHECKED.
- Change's own `openspec/changes/domain-brain-declared-block/tasks.md` line 30:
  `- [ ] 3.1 Deploy …` — UNTICKED; whole file has zero `[x]` ticks.
- Consumer workspace name in created content: the deployed file and the proof
  output contain ZERO matches for `shorts-studio` (grep count 0 / exit 1).
  The string appears once in the implementation report (line 156) inside a
  NEGATION ("Neither `shorts-studio` nor any other consumer workspace name
  appears in the deployed file or the evidence."). **User ruling (2026-09-19):
  judge by intent reading** — created content carries no consumer name; the
  report's negation sentence is a compliance statement consistent with the
  TASK-022/023 precedent (both passed with the same pattern). Verdict: PASS.
- Note (not a failure): the deployed file contains the absolute framework path
  `/home/lordwhitefire/video-editing-methodology-framework/methodology/intent/`
  at line 44. This path is PRE-EXISTING canonical content of the project copy
  (present in `git show HEAD:.opencode/agent/decision-subagent.md`), which the
  task mandates be deployed byte-identical. No new path/content was introduced
  by this task; the deploy added exactly one new external file whose content is
  indistinguishable from the source.

## C7 — Plain language — **PASS**

- `openspec/tasks/TASK-024/task.md` "What and why" (lines 3–29) and "Why this
  design" (lines 119–131) read plainly: one global file added, the type becomes
  resolvable in every workspace, the plugin and the decider's content are
  unchanged, the scout step is deliberately NOT part of this task (group 4).
  Readable aloud without decoding.

---

## Verdict

**PASS** — all C1–C7 pass. The change matches the task: the decision sub-agent
is registered in the user-global agent directory, byte-identical to the project
copy, the project copy and plugin are untouched, the deterministic proof runs
ALL PASS against real paths, the scope held, and the rationale is plain.

Evidence preserved in `.saa/evidence/TASK-024-testing-evidence.md` (including
the full executed proof output, so a `/tmp` reboot loss cannot destroy it).

## Notes / observations for the owner

- The global agent file and plugin files require an opencode restart to take
  effect for live sessions (from the implementation report, re-affirmed here).
- Full live spawn of the decider from a foreign workspace is change-task 5.3
  (group 5 / TASK-026), not this audit's scope (C4 proves the registration and
  classification facts).
- `.saa/` files observed in `git status` are the tester/planning-side state
  (evidence, plans, methodology decisions, prescribed-verification profile,
  tool-registry profiles) from TASK-023/024 verification work.