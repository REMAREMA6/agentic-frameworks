---
name: video-scope-check
description: "Check that the work stayed inside the declared scope — run the video-scope-check command for pass or fail against a work log, honouring amendments by timestamp. Use before reporting an edit as done, or when a judge asks whether the work drifted."
---

# Scope check — run the command, get pass or fail

A deterministic, **mechanical** check: is every edit-changing call in the work log covered by the
scope that was in force when it ran?

**It does not evaluate the work.** It knows nothing about whether the edit was good, whether the
reasoning was sound, or whether the result serves the goal. That is not its job and it will not
pretend otherwise.

## The command

Run the `video-scope-check` command. It answers **PASS** or **FAIL** with the mismatches named.

You do not call the underlying `scope_check` tool yourself, and you do not assemble its arguments
by hand. The command is the only door: it is what you run, and it is what carries the declared
scope, the work log and any amendments.

| Scope entry | Matches a call when |
|---|---|
| `tool` | the entry's tool is listed in the scope |
| `args_includes` | **every** token appears in that call's arguments |

**Amendments are resolved by timestamp.** Work done *before* an amendment is judged against the
scope that was in force at the time, not the later one. An amendment does not retroactively
condone or condemn work that was already done.

## A FAIL is a real finding, and yours to act on

`extra_work` counts the calls that fell outside. A FAIL means work outside the scope was done —
scope creep, or work that does not serve the goal. What to do about it is **your** decision:
raise it, amend the declaration, or open a new declaration. The command reports; it does not
remedy, and it does not hide.

## What it never does

- **Never closes a cycle, passes an evaluation, or advances a phase.** There is no cycle and no
  phase. It is one question, one answer.
- **Never judges craft.** A mechanically in-scope edit can be a bad edit; an out-of-scope edit
  can be necessary. The command cannot tell, and neither can you from its answer.
- **Never runs unless you run it.**

## Never

- **Never present a scope PASS as though the work was verified.** It is a mechanical conformance
  result, one of several, and it is not a substitute for the judges.
- **Never edit the work log to get a PASS.** The log is the evidence; a doctored log makes the
  check meaningless.
- **Never judge pre-amendment work against post-amendment scope.** Pass the timestamps.
