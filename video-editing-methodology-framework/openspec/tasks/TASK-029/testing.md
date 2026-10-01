# TASK-029 — Testing task (non-editing chore machine + entry-file skill)

## What this is

A separate testing session, independent of the implementer (you did not build
this work). You verify the finished work against the task
(`openspec/tasks/TASK-029/task.md`) and its benchmarks B1–B8, using the
implementer's report, the deterministic proof, and your own independent checks.
You record your verdict and full executed evidence.

## What was built (read this first, then verify — never trust prose)

Two mechanisms on the decision gate of the video editing agent, plus a skill:

1. A **non-editing chore machine** on the same gate plugin — states
   `chore_declared` → `chore_working` (edit-capable tools permitted) → judged by
   the three judges with **no mental model** against the declaration and work
   log → `closed`. Without a close, no new declare is accepted — editing or
   non-editing. It keeps its own record and work log, and never shares a phase
   value with the editing track.
2. A **new skill** `.opencode/skills/entry-file/SKILL.md` teaching how to create
   and update a workspace entry file (`ENTRY.md`), always asking the owner
   first; no workspace gets one automatically.

Files expected to change: `~/.config/opencode/plugins/decision-gate.ts` (loaded
global, outside the repo) ↔ `plugins/decision-gate.ts` (repo mirror, MIRROR
header stripped → byte-identical to global); `.opencode/skills/entry-file/SKILL.md`
(new); optionally `~/.config/opencode/opencode.jsonc` (skill path). Proof harness
under `/tmp/opencode/task029/`; evidence under `.saa/evidence/`.

## Checks

### C0 — Provenance / anti-drift (the harness must be valid evidence)

- The harness under `/tmp/opencode/task029/` must extract the chore scoping,
  state, tool-permission, and cycle logic from the **LIVE loaded plugin**
  (`~/.config/opencode/plugins/decision-gate.ts`) and at run time re-extract and
  byte-compare (COPY CHECK), following the TASK-023/024/026/027 pattern. If the
  harness instead tests a private reimplementation or a stale copy, it is NOT
  valid evidence.
- PASS requires: the header names the live plugin path; COPY CHECK passes for
  every extracted element; exit 0 with a final ALL-PASS line.
- Reproduce the harness run yourself from the framework root and confirm the
  output ends with the ALL-PASS line and `exit 0`.

### C1 — B1: a chore declares and its work is permitted

- Drive the harness: declare a chore → the chore track is `chore_declared`; the
  first edit-capable call moves it to `chore_working` AND that call is
  **permitted** (not blocked). Confirm the observable is produced by real logic,
  not a hardcoded constant.
- PASS requires: deterministic evidence that the chore track reaches both states
  and that the work call is allowed.

### C2 — B2: the single lock — no new declare while a cycle is open

- With a chore open, a new declare (chore or editing) is **refused**; with an
  editing cycle open, a chore declare is refused. After the open cycle is closed,
  a declare is accepted. Test both directions, not just one.
- PASS requires: refusal-while-open and acceptance-after-close demonstrated for
  both tracks.

### C3 — B3: judges run on a chore with no mental model

- The harness completes a chore (declare → work → `chore_close`), feeds the
  three judge verdicts, and shows all-PASS → `closed`; a failure/disagreement
  path goes to the owner rather than auto-closing.
- Read the plugin's dispatch/verdict handling yourself: the chore judges are
  invoked **without** brain citations / a mental-model basis (no `informed_by`
  requirement), and the verdict shape is the existing one.
- PASS requires: the cycle only closes on all three PASS, and the chore judge
  path requires no mental model.

### C4 — B4: the two tracks do not clash

- Prove: each cycle has its own record file and work log; closing one track
  leaves the other track's state unchanged. Show a case with an open editing
  cycle and a separate chore cycle and demonstrate the independence.
- PASS requires: separate records/work logs visible in the output, and one
  track's close leaving the other's state byte-unchanged.

### C5 — B5: the entry-file skill exists and is owner-gated

- `.opencode/skills/entry-file/SKILL.md` exists; frontmatter `name: entry-file`
  matches the directory. Read the body yourself: it teaches **create and
  update**, it requires asking the **owner first** and naming the workspace, and
  it says no entry file is created for an unapproved workspace (including the
  framework workspace).
- PASS requires: the owner-approval requirement is explicit and the skill
  defines the entry file as the owner's notes (not a mechanism catalogue, not
  replacing `methodology/manifest.md`).

### C6 — B6: the entry-file write is governed by a chore

- Show (harness or live) that an entry-file write outside a declared chore is
  **refused** by the gate, and inside a `chore_working` cycle is **permitted**.
- PASS requires: both the refusal and the permission demonstrated with output.

### C7 — B7: the editing lifecycle is unchanged

- The existing editing flow (declare → validate → act → judge → close) behaves
  as before when no chore is open; `decide_validate`'s existing requirements for
  editing decisions are untouched (it still requires citations/domain evidence
  for editing decisions).
- PASS requires: the regression leg shown in the harness and the editing
  decision functions not weakened — diff-read the relevant code and confirm the
  editing branch is unchanged, not merely "still present".

### C8 — B8: scope held + tooling

- Mirror parity: `sed '4,10d' plugins/decision-gate.ts | sha256sum` equals the
  global plugin's `sha256sum` (run it yourself); MIRROR header intact.
- `tsc --noEmit --strict --target es2022 --module esnext --moduleResolution
  bundler` on the plugin passes clean (run it yourself).
- `openspec validate --all` → all pass; `openspec doctor` → root ok (run them
  yourself in the framework repo).
- `git status` (framework repo): only `plugins/decision-gate.ts`, the new
  `.opencode/skills/entry-file/SKILL.md`, and this task's report/evidence files —
  plus pre-existing state. Confirm `methodology/manifest.md`, the agent files,
  the judge files, and `openspec/specs/*` are untouched.
- No consumer workspace name: `grep -rn shorts-studio` over
  `openspec/tasks/TASK-029/` and `/tmp/opencode/task029/` finds nothing in this
  task's created content.

### C9 — Minimal independent check (spot-execution)

- Reproduce at least one behavioral claim yourself without the harness: extract
  the relevant logic from the LIVE plugin into a fresh module and run a small
  case — e.g. the declare-refusal condition when a cycle is open, or the
  `chore_declared → chore_working` transition on the first permitted call.
  Record your command, output, and your extraction source's sha prefix. This
  mirrors the spot-execution precedent from TASK-026/027.

### C10 — Evidence preservation

- `.saa/evidence/TASK-029-testing-evidence.md` exists (non-/tmp; survives a
  reboot). Embed: your harness run output (full), the spot-execution output, the
  `diff`/sha of the two plugin copies, the skill file's relevant content, the
  tsc output, the `openspec validate --all` + `openspec doctor` output, and the
  relevant `git status` excerpt. If anything cannot be reproduced (e.g. /tmp was
  wiped), say so explicitly and rely on the embedded evidence.

## Verdict

Record: **PASS** if every check C0–C10 passes with evidence; otherwise **FAIL**
naming the failing checks and what is missing. Leave both registry checkboxes
(NON-EDITING CHORE MACHINE and ENTRY-FILE CREATION MECHANISM) UNCHECKED —
ticking is the owner's (Architect's) moment-three call after this report passes.

Then report the plain-language result back: which checks passed/failed, and the
evidence path.
