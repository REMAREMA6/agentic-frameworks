# TASK-029 — Non-editing chore machine + owner-gated entry-file creation skill

## What and why

The video editing agent's decision gate governs **editing** decisions only. Its
validate step (the PDP) requires brain-resolved citations (`informed_by`) and a
recorded domain/mental-model consultation, and a non-editing job — registry
upkeep, syncing a plugin mirror, writing a file — has no honest citation to give.
So non-editing work either cannot be declared at all, or rides the editing
machine with citations it does not really have. Separately, the owner has no
single place to leave the important things an agent must know about a workspace
(for example, "I changed X here"), so it has to be re-explained every session.

This task builds the two mechanisms the owner decided this session, planned and
validated as the change `openspec/changes/non-editing-chore-and-entry-file/`
(proposal, two delta specs, design, tasks; `openspec validate --all` 10/10 PASS):

1. **Non-editing chore machine** — a second track on the SAME gate plugin.
   Two working states: `chore_declared` (declaring is how the agent gets access
   to the work) and `chore_working` (where the work is done, and **edit-capable
   tools ARE allowed**). When the work is done, the **three judges check it**
   against the declaration and the work log with **no mental model**; all three
   must pass, a pass reaches `closed`. **Without the close, no new declare can
   be done — editing or non-editing.** `closed` is the single shared lock.
2. **Owner-gated entry-file creation skill** — a skill file held by the video
   editing agent that teaches how to create and update a workspace entry file
   (`ENTRY.md`). The agent **must ask the owner first**; no repo gets an entry
   file automatically.

Owner rules that constrain everything below:

- Both mechanisms belong to the **video editing agent only**. The chore track is
  the video agent's; it affects the video agent and nothing else.
- **Touch no existing artifact except the one unavoidable plugin change.** No
  manifest, no agent file, no judge file, no existing spec, no workspace.
- **No new mechanism is invented.** Same plugin, same hook, same record/work-log
  machinery, same three judges.
- The chore track and the editing track **never share a phase value** — changing
  one leaves the other's state unchanged.

## Scope

**In scope (the change's tasks 1–4):**

- `~/.config/opencode/plugins/decision-gate.ts` (the LOADED global plugin) — the
  chore track, the tool-permission OR-branch, and the chore tools.
- `plugins/decision-gate.ts` (the repo mirror) — kept byte-identical apart from
  its existing 7-line MIRROR header.
- `.opencode/skills/entry-file/SKILL.md` — the new creation/update skill.
- Optional: one added path in `~/.config/opencode/opencode.jsonc` `skills.paths`
  so the skill loads by itself (otherwise the agent reads it by absolute path
  when the owner asks).
- Verification artifacts under `/tmp/opencode/task029/` and
  `.saa/evidence/TASK-029-*`.

**Out of scope (explicitly NOT to be touched):**

- `methodology/manifest.md` — a different thing; untouched.
- The three judge files (`judge-*.md`) and the existing verdict schema — the
  chore basis is carried by the dispatch wording, no file change.
- `.opencode/agent/video-editing-agent.md`, `.opencode/agent/decision-subagent.md`,
  `.opencode/skills/video-editing/SKILL.md` — their entry-file first-read wiring
  already exists and is correct; leave them alone.
- `openspec/specs/*` main specs and the change's delta specs — lifecycle only
  (sync/archive happen at change confirmation at moment three).
- The editing lifecycle itself: `decide_declare` / `decide_validate` /
  `decide_amend` / `decide_close` / `decide_compare` / `decide_cycle` behavior
  for editing decisions must be unchanged.
- Any consumer workspace name (e.g. `shorts-studio`) must not appear in this
  task's files or artifacts.

## Breakdown

### 1. Chore track in the gate plugin (global first)

Read the live plugin `~/.config/opencode/plugins/decision-gate.ts` first and
follow its existing patterns exactly. The change's tasks 1.1–1.8 and design
Decisions 1–4 are authoritative:

- **1.1 — state (design D2).** Add a `chore` object to the per-project gate
  state (`<cwd>/.opencode/decision-gate/state.json`) with an `idle` default so
  **existing state files still load**. The chore track keeps its OWN state
  value; it never writes the editing `phase`.
- **1.2 — `chore_declare`.** Accepted **only when no cycle is open** (the
  editing phase is `idle`/`closed` AND the chore track is not open). It enters
  `chore_declared` and records the chore's declaration (goal, scope, scope_spec)
  in the chore's own record file. Declaring is the agent's access to the work —
  there is no PDP and no brain citation for a chore.
- **1.3 — tool permission OR-branch (design D4).** In the boundary hook
  (`tool.execute.before`), flip `chore_declared → chore_working` on the first
  edit-capable call, and allow an edit-capable call when EITHER the editing
  phase is `approved`/`acting` OR the chore track is `declared`/`working`. This
  is an additive OR to the existing condition — the existing editing behavior
  must be unchanged when no chore is open.
- **1.4 — the single lock (owner rule).** Refuse ANY declare — editing or chore
  — while an open cycle exists. A new declare is accepted only from the
  closed/idle state. This includes `decide_declare` still being idle-only AND
  `chore_declare` being refused while an editing cycle is open, and vice versa.
- **1.5 — `chore_close`.** Marks the chore submitted and blocks further chore
  tool use while judging runs. This is a marker, not a third chore state.
- **1.6 — `chore_cycle`.** Records the three judge verdicts into the chore's own
  record; all three PASS → the cycle reaches `closed`; disagreement or any
  failure → the owner rules continue / revise / discard, with revise returning
  to `chore_working`. Reuse the existing verdict shape (judge + verdict +
  evidence + basis).
- **1.7 — separate records and work logs (design D2/D3, owner rule).** The chore
  keeps its own record file and its own work log, tagged apart from the editing
  cycle's, so neither track writes into the other. Closing one track must not
  alter the other's state.
- **1.8 — typecheck.** `tsc --noEmit --strict --target es2022 --module esnext
  --moduleResolution bundler` over the plugin passes clean.

### 2. Entry-file creation skill

- **2.1** — create `.opencode/skills/entry-file/SKILL.md` with frontmatter
  `name: entry-file` (must match the directory) and a description covering
  create **and** update of a workspace entry file.
- **2.2** — body: what the entry file is — the **owner's important notes** plus
  enough identity to orient the agent; **not** a catalogue of mechanisms; it
  replaces nothing; `methodology/manifest.md` is a different thing.
- **2.3** — body rule: name the exact workspace and **ASK THE OWNER FIRST**;
  without approval, do nothing; never create one for the framework workspace or
  any unapproved workspace.
- **2.4** — body: how to create (a minimal template — identity line, dated owner
  notes) and how to update (add a dated note; keep it short); state that the
  write happens **inside a declared non-editing chore** (the mechanism above),
  which is why no separate gate carve-out is needed.
- **2.5 (optional)** — register the skill's path in
  `~/.config/opencode/opencode.jsonc` `skills.paths` so it loads by itself; if
  not registered, the agent reads the skill file by absolute path when the owner
  asks.

### 3. Mirror and parity

- **3.1** — mirror the changed global plugin into `plugins/decision-gate.ts`,
  keeping its existing MIRROR header.
- **3.2** — prove parity: the mirrored file with the MIRROR header stripped
  hashes equal to the global copy (the established check:
  `sed '4,10d' plugins/decision-gate.ts | sha256sum` equals the global file's
  `sha256sum`).

### 4. Verification artifacts

Full executed proof output goes into the implementation report AND is
independently reproduced in the tester's evidence file under `.saa/evidence/`
(non-/tmp, survives a reboot). The proof harness lives under
`/tmp/opencode/task029/`.

## Benchmarks (shaped as user-observable behavior)

- **B1 (chore declares and works):** After this change, when the video agent
  declares a non-editing chore, the chore track enters `chore_declared`, and on
  the first edit-capable call it enters `chore_working` and **that tool call is
  permitted** (write/edit/bash pass) rather than blocked.
- **B2 (the lock — owner's rule):** After this change, while ANY cycle is open
  (editing or chore), a new declare of either kind is **refused**; after the
  open cycle passes and reaches `closed`, the next declare is accepted.
- **B3 (judges, no mental model):** After this change, a completed chore is
  checked by the three judges against the declaration and the work log with
  **no mental model**; all three PASS → the cycle reaches `closed`; disagreement
  or failure goes to the owner.
- **B4 (no clash):** After this change, closing one track leaves the other
  track's state unchanged; each cycle's record and work log are its own.
- **B5 (entry-file skill exists and gates on the owner):** The skill
  `.opencode/skills/entry-file/SKILL.md` exists, teaches create and update, and
  states that the owner must approve (naming the workspace) before anything is
  created. No workspace gains an `ENTRY.md` automatically.
- **B6 (the entry-file write is governed):** An entry-file write is refused
  outside a declared chore and permitted inside one — the write runs through the
  chore path, not as an ungoverned edit.
- **B7 (editing lifecycle unchanged):** The existing editing decision flow
  (declare → validate → act → judge → close) behaves exactly as before when no
  chore is involved; `decide_validate`'s existing requirements for editing
  decisions are unchanged.
- **B8 (scope + tooling):** Only the plugin (global + mirror) and the new skill
  changed (plus optionally the global config for 2.5). `tsc` clean;
  `openspec validate --all` and `openspec doctor` pass; no consumer workspace
  name appears; `methodology/manifest.md`, the agent files, the judge files, and
  all existing specs are untouched.

## Proof protocol (deterministic)

1. Structure the chore logic so it is testable with a controllable feed (the
   plugin's session/agent constant, the state file path, and the phase/config
   values must be exportable or injectable enough for a harness). Follow the
   TASK-023/024/026/027 harness precedent: extract from the **LIVE loaded
   plugin** and re-extract at run time (COPY CHECK), so drift between source and
   deployed bytes is caught.
2. The harness drives, in order, and asserts: declare a chore → `chore_declared`;
   first edit-capable call → `chore_working` and the call is permitted; a second
   declare while the chore is open → refused (B2); `chore_close`; feed three
   judge verdicts (all PASS) → `closed`; a declare after close → accepted. Then
   the clash leg (B4): with an editing cycle open, a chore declare is refused;
   closing the editing cycle leaves the chore track's state unchanged (and vice
   versa). Then the editing-leg regression (B7): the editing flow still works
   unchanged with no chore open.
3. The harness also runs the byte-identity checks against the live global plugin
   and the repo mirror (parity with the MIRROR header stripped).
4. Live (optional): if a real chore can be run through a live video-editing
   session in this CLI, do so; the deterministic harness is the primary evidence,
   as TASK-026/027 established. If a live run is impractical, say so in the
   report — the deterministic proof stands.
5. Tooling: `tsc --noEmit --strict` clean; `openspec validate --all` +
   `openspec doctor` green at the end.

## Regeneration / reuse

No file is regenerated from another body. The chore track MUST follow the live
plugin's existing patterns (state shape, hooks, tool registration, record/work-log
writers) faithfully — read `~/.config/opencode/plugins/decision-gate.ts` and
mirror it. The verification harness pattern (extract-from-live + runtime COPY
CHECK + behavioral groups) is reused from TASK-023/024/026/027 — follow those.

## How to verify (implementer's own check before reporting)

Run the harness; every group PASSes. Run B8's tooling checks; `git status` shows
exactly: `plugins/decision-gate.ts` (mirror), the new skill, this task's
report/evidence files — and nothing else unexpected (the global plugin and the
global config live outside the repo). Confirm `methodology/manifest.md`, the
agent files, the judge files, and `openspec/specs/*` are untouched. Then write
the implementation report to `openspec/tasks/TASK-029/implementation-report.md`
and the compliance report to `.saa/evidence/TASK-029-compliance-report.md`.
Implement only — do not run or delegate testing; testing is not the builder's job.

If TASK-029 passes at moment three, the two registry entries (NON-EDITING CHORE
MACHINE and ENTRY-FILE CREATION MECHANISM) and the change
`non-editing-chore-and-entry-file` get confirmed, synced, and archived — matching
how TASK-026 + `domain-brain-declared-block` were closed.
