# TASK-030 — Gate enabler implementation report

Implemented 2026-09-24, directly per owner instruction ("implement it and write
record in task 30"), reversing the earlier plan of handing this to a separate
Builder session. Planning artifacts were already updated and validated
(`openspec validate --all` 10/10 PASS): change `cbr-error-case-bank` design.md
Decision 9 + goals, proposal.md bullet, tasks.md task 4.3; TASK-030 task.md §6 +
benchmark 8, testing.md §E (checks 22–24), chore-demo.md (corrected shape).

## What changed

The D7 spawn gate's `task` branch in `plugins/decision-gate.ts`
(`tool.execute.before`): an edit-capable subagent may now be spawned while the
chore track is open (`choreOpen(s.chore)` — declared or working, not submitted),
in addition to the editing phase `acting`.

Guard before:

```ts
if (s.phase !== "acting") {
  throw new Error(...)
}
```

Guard after:

```ts
// Owner ruling 2026-09-24 (CBR gate enabler, change cbr-error-case-bank
// task 4.3 / TASK-030 task.md §6): an edit-capable subagent may be
// spawned while the chore track is open (declared/working, not
// submitted) in addition to editing acting — a chore never sets the
// editing phase, so without this the CBR agent could never be spawned
// inside a declared recording chore. No name-based exceptions; the
// edit-capable classification stays by permission profile. The
// chore-track OR-branch below is untouched.
if (s.phase !== "acting" && !choreOpen(s.chore)) {
  throw new Error(
    `DECISION-GATE: cannot spawn edit-capable subagent '${target}' — phase is ${s.phase} and no chore is open; the decision must be in acting (approved + opened) or a chore must be open (declared/working, not submitted) before edit-capable subagents run`
  )
}
```

Nothing else changed:

- No name-based exceptions — `agentPermissionEditCapable` (lines 453–482) stays
  generic (edit: allow AND write: allow ⇒ edit-capable).
- The chore OR-branch (primary agent's own edits during `chore_working`) is
  untouched.
- The editing lifecycle and every other guard are untouched.

## Where

1. Loaded global copy `~/.config/opencode/plugins/decision-gate.ts` — edited
   first (task branch at line 1004).
2. Repo mirror `plugins/decision-gate.ts` — edited to match (task branch at line
   1011; 7-line offset = the documented MIRROR header).

## Verification

- `diff ~/.config/opencode/plugins/decision-gate.ts plugins/decision-gate.ts`:
  the ONLY difference is the documented 7-line MIRROR header (exit 1 as
  expected with only that difference; no other lines differ).
- Read-back of both edited regions: identical guard
  `s.phase !== "acting" && !choreOpen(s.chore)` in both copies, chore OR-branch
  intact below.
- `openspec validate --all` in the framework repo: 10 passed, 0 failed.
- The behavioral proof that matters — a real governed video-editing-agent session
  running the corrected chore-demo (declare → spawn CBR agent inside the chore →
  write bank files in scope → close → three judges pass with no mental model) —
  is the NEXT step and belongs to that governed session, not this report.

## What was NOT done here

- The chore itself was NOT run (correctly — only a governed `video-editing-agent`
  primary session can produce the genuine chore record; a run from this session
  would be refused at `chore_cycle`).
- No real `case-bank/` was created or touched anywhere; no seeding.

## Next step

Run `openspec/tasks/TASK-030/chore-demo.md` in a fresh `video-editing-agent`
session (fixture `/tmp/opencode/cbr-chore-fixture/`), then the tester re-runs
check 19 + checks 22–24.