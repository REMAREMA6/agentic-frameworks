---
description: Check the work stayed inside the declared scope. Mechanical and informational.
---

# video-scope-check

Check that every edit-changing call is covered by the scope that was **in force when it ran**.
The check is deterministic and it names the failing part — but it evaluates nothing and closes
nothing. A FAIL is information; what you do about it is your call.

## Run

The declarations and work log come from the workspace, so this is normally run with no arguments:

```bash
vedit scope-check
```

## Run it

- after the work, before `video-close`
- whenever you are unsure whether something you did was inside the declared scope

## Reading the result

| Result | Means |
|---|---|
| pass | every edit-changing call was covered by the scope in force at the time |
| fail | a call ran outside the scope that governed it, or under a scope amended after it ran |

Amendments are honoured by timestamp: work done before an amendment is judged against the scope
that was actually in force then, not the later one. That is why an amendment taken *after* the
drift does not retroactively make the drift compliant.

## On FAIL

Say so plainly. The declaration is not a formality, and a FAIL here is a real finding about the
record. Whether to re-declare, amend, or leave the finding standing is a judgement — but do not
close the declaration over it in silence.
