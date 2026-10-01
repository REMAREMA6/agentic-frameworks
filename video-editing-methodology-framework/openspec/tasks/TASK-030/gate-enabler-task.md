# TASK-030 — Gate enabler: allow an edit-capable subagent to be spawned while a chore is open (Builder task)

Recorded in TASK-030 per owner instruction 2026-09-24. Planning artifacts are
already updated and validated (`openspec validate --all` 10/10 PASS): change
`openspec/changes/cbr-error-case-bank/` design.md Decision 9 + goal, proposal.md
bullet, tasks.md task 4.3; TASK-030 task.md §6 + benchmark 8, testing.md §E
(checks 22–24), chore-demo.md (corrected shape). This file is the Builder's
plain-language job for the one remaining code change.

## What the change is

The D7 spawn gate in `plugins/decision-gate.ts` (`tool.execute.before`, `task`
branch, lines 1008–1017) currently permits spawning an edit-capable subagent only
while the editing phase is `acting`. A non-editing chore never sets that phase
(separate track, single lock), so the CBR agent — edit-capable by generic
permission profile — could never be spawned inside a declared recording chore in a
governed session. That is the root cause of the TASK-030 testing check 19 FAIL
(no genuine governed chore record).

**Owner ruling 2026-09-24: an edit-capable subagent MAY be spawned while a chore
is open (`choreOpen(chore)` — declared or working, not submitted), in addition to
editing `acting`.**

## The exact change (both copies, global first)

1. Edit the **loaded global copy** `~/.config/opencode/plugins/decision-gate.ts`
   first — it is the one opencode loads.
2. In `tool.execute.before`, the `task` branch (same lines as the repo mirror,
   lines ~1008–1017): change the single guard condition so the throw happens only
   when BOTH the editing phase is not `acting` AND no chore is open.

Before:

```ts
      if (t === "task") {
        const target = typeof args?.subagent_type === "string" ? args.subagent_type : ""
        if (target && !agentPermissionEditCapable(target)) return
        if (s.phase !== "acting") {
          throw new Error(
            `DECISION-GATE: cannot spawn edit-capable subagent '${target}' — phase is ${s.phase}; the decision must be in acting (approved + opened) before edit-capable subagents run`
          )
        }
        return
      }
```

After:

```ts
      if (t === "task") {
        const target = typeof args?.subagent_type === "string" ? args.subagent_type : ""
        if (target && !agentPermissionEditCapable(target)) return
        if (s.phase !== "acting" && !choreOpen(s.chore)) {
          throw new Error(
            `DECISION-GATE: cannot spawn edit-capable subagent '${target}' — phase is ${s.phase} and no chore is open; edit-capable subagents run only during editing acting or inside an open chore`
          )
        }
        return
      }
```

Constraints — do NOT change anything else:

- No name-based exceptions. `agentPermissionEditCapable` (lines 453–482) stays
  generic (edit: allow AND write: allow ⇒ edit-capable).
- The chore OR-branch (lines 1019–1031, primary agent's own edits during
  `chore_working`) is untouched.
- The editing lifecycle is untouched.
- The throw message may mention the chore allowance; everything else identical.

3. Sync the repo mirror `plugins/decision-gate.ts` byte-identical apart from its
   documented MIRROR header (verify `diff` both ways; keep the header).

## Verify

- `diff` both ways — global vs repo mirror, expected difference is only the
  MIRROR header comment.
- A static check (read the edited region): the guard now reads
  `s.phase !== "acting" && !choreOpen(s.chore)`.
- `openspec validate --all` still 10/10 PASS (affects only the plugin, but
  confirm the repo stays clean).
- Do NOT run the chore itself — the governed chore recording is a separate
  video-editing-agent session (chore-demo.md). Your job ends at the code change +
  mirror sync + the checks above.

## Report

Write `openspec/tasks/TASK-030/gate-enabler-implementation-report.md`: the exact
edit applied (before/after), the diff results for mirror parity, the validate
result, and confirmation the chore-demo was not run by you.