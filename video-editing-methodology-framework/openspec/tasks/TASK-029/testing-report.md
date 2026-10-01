# TASK-029 — Testing report

Task: **non-editing chore machine + owner-gated entry-file creation skill**
(`openspec/tasks/TASK-029/task.md` + `openspec/tasks/TASK-029/testing.md`,
benchmarks B1–B8).
Session: separate tester session (Software Assurance Agent — independent of the
implementer), 2026-09-21.
Methodology: `TASK-029-prescribed-verification` (prescribed-checklist; the
tester's checks C0–C10).

> **Compiled by the Architect, 2026-09-21.** The tester wrote their verdict and
> evidence to `.saa/evidence/TASK-029-testing-evidence.md`, not to this folder —
> TASK-029 was the only task in the repo missing its `testing-report.md`. Nothing
> below is new evidence and nothing was re-run by the Architect: every result is
> the tester's, and that evidence file is the authoritative source. Read it for
> the full quotations and raw output.

## Verdict

**PASS** — C0 ✓ C1 ✓ C2 ✓ C3 ✓ C4 ✓ C5 ✓ C6 ✓ C7 ✓ C8 ✓ C9 ✓ C10 ✓

- Deterministic harness: **`E2E VERIFY: ALL PASS (102/102)`**, exit 0.
- Independent spot-execution: **`SPOT-EXEC: ALL PASS (13/13)`**, exit 0.

## What was tested

Independent verification that the shipped mechanism implements the change and
that the builder's evidence is authentic, fresh and reproducible:

- **C0** Provenance / anti-drift — the tester re-ran the harness generator against
  the **live loaded plugin** and got a runtime **byte-identical** to the committed
  one (`diff` empty, exit 0), then re-ran the harness: `E2E VERIFY: ALL PASS
  (102/102)`, exit 0. The COPY CHECK binds every behavioral body to the live
  plugin — no private reimplementation is tested. Plugin: 1068 lines, sha256
  `140808f048e258e1aef842c22a38ff809cde05cde4f0610b5856f990911e42ea`.
- **C1** (B1) — a chore declares from idle (`chore_declared` is OPEN), the first
  edit-capable call flips it to `chore_working` and **is permitted**. Driven by the
  live `choreOnFirstCall` body, extracted byte-identical.
- **C2** (B2) — the single lock, **both directions**: a chore declare is refused
  while an editing cycle is open, an editing declare is refused while a chore is
  open, refused again while the chore is **submitted** (judges pending —
  `choreCycleOpen` stays true), and **accepted again after `closed`**.
- **C3** (B3) — `chore_cycle` requires `chore_working` + submitted; `judged-pass`
  requires **all three** verdicts PASS; `user-ruled-*` requires the owner's
  ruling text; judged against the **declaration and work log with NO mental
  model** — no `informed_by` / `domain_consulted` anywhere in the chore path
  (unlike `decide_validate`, which still demands both). Verdict shape reused.
- **C4** (B4) — tracks do not clash: a full editing cycle leaves the chore track
  **byte-unchanged** and vice versa; each has its own record (`record_type:
  "chore"`) and its own work log (`choreID` vs `decisionID`); `chore_cycle` never
  writes `s.phase`, `decide_cycle` never writes `s.chore`.
- **C5** (B5) — `.opencode/skills/entry-file/SKILL.md` exists (sha256
  `a4bb35d81a656ef771eab2b37f5f5df18edf0f072a1cfb259e76b018110b7d58`), frontmatter
  `name: entry-file`, teaches create and update, demands **"ASK THE OWNER FIRST"**
  naming the workspace, and forbids automatic / unapproved / framework-workspace
  creation. Its doctrine matches the owner-corrected rule (owner's important
  notes, not a mechanism catalogue; `methodology/manifest.md` a different thing).
- **C6** (B6) — an `ENTRY.md` write is **refused** with both tracks idle,
  **permitted** inside `chore_working`, blocked again once submitted; the approved
  editing path is unchanged. It flows through the chore path, not a gate carve-out.
- **C7** (B7) — editing lifecycle unchanged: against the pre-change baseline
  (`bfc9fba0115163da5bf03701d35d2c0ade399044236b053946cee4b0b5e572ea`, containing
  zero `chore` matches), `decide_validate`, `decide_close`, `decide_amend`,
  `decide_compare`, `decide_cycle` are **byte-identical**; `decide_declare` is the
  baseline plus **exactly** the 8-line single-lock block. The tester's own 319-line
  diff confirms the only changes are chore-track additions.
- **C8** (B8) — scope and tooling: `sed '4,10d' plugins/decision-gate.ts |
  sha256sum` == global `sha256sum` == `140808f048e258e1…` (mirror = global + the
  7-line MIRROR header; 1075 vs 1068 lines); `tsc --noEmit --strict` exit 0 on
  global gate, mirror and harness; `openspec validate --all` **10/10**;
  `openspec doctor` root ok; **no consumer workspace name** in any created
  artifact (only the planner's own prohibition text in the task files).
- **C9** — minimal independent spot-execution: a **tester-written** script (own
  brace-balanced extractor, not the implementer's harness) spliced the seven chore
  pure functions from the live plugin and drove B1/B2/B3 cases → 13/13 PASS, exit 0.
- **C10** — evidence preservation: the evidence file is non-`/tmp` and embeds the
  full harness output, the spot-execution source and output, the parity/baseline/
  skill shas, the tsc results, and the validate/doctor output. Nothing needed for
  the verdict lives only in `/tmp`.

## Evidence

- `.saa/evidence/TASK-029-testing-evidence.md` — the tester's full record
  (checks C0–C10, embedded verbatim output, hashes, script source).
- Builder's side: `.saa/evidence/TASK-029-compliance-report.md`,
  `openspec/tasks/TASK-029/implementation-report.md`.
- Hashes (runner-gathered): plugin both copies `140808f048e258e1…`; pre-change
  baseline `bfc9fba0115163da…`; entry-file skill `a4bb35d81a656ef7…`; full mirror
  file `3206b7a67a1154ba…`.
- `/tmp/opencode/task029/` — harness, baseline snapshots, bodies, proof output,
  tester re-run output, spot-exec script (corroboration only; `/tmp` may not
  survive a reboot, which is why C10 exists).

## Not covered / notes

- **2.5 config registration** (`~/.config/opencode/opencode.jsonc` `skills.paths`)
  was **rejected by the owner** as optional — the skill is read by absolute path.
  Recorded, not a gap.
- **No live chore run from a real video-editing primary session** — impractical
  from the maintenance CLI; the deterministic harness is the primary evidence
  (TASK-026/027/028 precedent).
- At test time the registry entries and the change's `tasks.md` were left
  **unticked** (correct — the owner's moment-three call); `openspec validate --all`
  read 10/10 because the change was still active.
- The task/testing files themselves name a consumer workspace in their rule text;
  no created artifact does.

## Architect's note (2026-09-21, moment three, after reviewing this report)

Reviewed against the task and its benchmarks B1–B8: the work matches. Both
registry entries ticked **DONE 2026-09-21**. The change
`openspec/changes/non-editing-chore-and-entry-file/` is **still open** — its
archive is a separate owner call.

(For the Architect: this report plus `.saa/evidence/TASK-029-testing-evidence.md`
are the evidence of completion.)
