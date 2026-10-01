---
description: Close the open declaration. Requires all three judge verdicts to be PASS.
---

# video-close

Close the open declaration. The lock is released only when all three verdicts are `PASS`.

## Before you run this

The mechanical validation must already have passed (`video-validate`), and the three judges must
already have ruled (`video-edit-validation`).

## Run

```bash
vedit close \
  --decision-id <the open id> \
  --verdict-traceability PASS \
  --verdict-cognitive PASS \
  --verdict-domain PASS
```

## What it does

- **Refuses unless all three verdicts are `PASS`.** A missing, misspelled, or non-PASS verdict
  leaves the declaration open — the lock is not released.
- Refuses if no declaration is open, or if `--decision-id` does not match.
- Records the closure and releases the lock, so the next declaration can be opened.

## If it refuses

Read the refusal before retrying. A `FAIL` verdict is not a lock problem — it is the judges
reporting that the work does not stand up. Fix the work, or say plainly that it does not pass.

## Order that works

1. `video-validate` — mechanical invariants (I1–I5).
2. `video-edit-validation` — the three judges.
3. `video-scope-check` — was the work inside the scope that was in force.
4. `video-close` — only with three PASSes.
