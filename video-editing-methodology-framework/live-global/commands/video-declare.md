---
description: Open a video-flow declaration before an edit. Refuses if one is already open.
---

# video-declare

Open a declaration for the edit you are about to make. Video flow — this carries the
mental-model basis, so `informed_by` and `domain_consulted` are required.

## Before you run this

You have already probed, gathered, and consulted the Decision agent. You are declaring the edit
you are **about to build**, not describing work you have already done.

## Run

```bash
vedit declare \
  --decision-id <id> \
  --scope "<what this edit changes, in words>" \
  --scope-spec '<JSON array of {"tool":..., "args_includes":[...]}>' \
  --goal "<the outcome you are working toward>" \
  --reason "<why this action, in your own words>" \
  --informed-by "<comma-separated brain or skill paths you drew on>" \
  --domain-consulted "<how you consulted the video mental model>" \
  --record-path <path to the edit record you will fill in>
```

`--scope-spec` is the only field with a shape to get wrong. Each entry names the tool and the
argument fragments that keep the action inside the declared scope.

## What it does

- **Refuses if a declaration is already open.** One at a time, per workspace. To change the open
  one use `video-amend`. To finish it use `video-close`. Never open a replacement.
- **Refuses and names any missing field.** Fix the flags; do not work around the refusal.
- Writes the open declaration to the workspace ledger and echoes where to find it.

## If it refuses

| Refusal | What it means |
|---|---|
| a declaration is already open | one is open — amend or close it, do not declare again |
| declaration is missing: … | a required flag is absent or empty — the message names it |

## Next

Build inside the declared scope. If the work needs to go beyond it, `video-amend` first.
