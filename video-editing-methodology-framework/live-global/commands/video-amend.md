---
description: Amend the open declaration when the work goes beyond the declared scope.
---

# video-amend

Change the declaration that is currently open. This is the only way to widen scope after the
fact — a second declare is refused while one is open, on purpose.

## When to amend

The work has turned out to need something the declaration does not cover. Amend **before** doing
the extra work, not after.

## Run

```bash
vedit amend \
  --decision-id <the open id> \
  --reason "<why the scope is changing>" \
  --scope "<the new scope in words>" \
  --scope-spec '<the new JSON array>'
```

`--reason` is required. An amendment with no reason is refused, because an unexplained widening
is indistinguishable from drift.

## What it does

- Refuses if no declaration is open, or if `--decision-id` does not match the open one.
- Refuses an amendment with no `--reason`.
- Records the change against the open declaration, keeping the original in the ledger's history.

## Note

Amending is not a judgement call about whether you were right to go further. It is a record.
The `video-scope-check` command judges whether the work stayed inside the scope that was in force
when each action ran.
