---
description: Open a standard-work-flow declaration. No mental-model basis required.
---

# video-declare-standard

Open a declaration using the **standard** flow — the flow for work with no mental model in play.
`informed_by` and `domain_consulted` are **not** required here.

Use `video-declare` instead when the work is judged against the video mental model.

## Run

```bash
vedit declare --standard \
  --decision-id <id> \
  --scope "<what this work changes, in words>" \
  --scope-spec '<JSON array of {"tool":..., "args_includes":[...]}>' \
  --goal "<the outcome you are working toward>" \
  --reason "<why this action, in your own words>" \
  --record-path <path to the work record you will fill in>
```

## What it does

Identical to `video-declare` in every way except the required fields. Same rule: **one open
declaration per workspace.** If one is open, `video-amend` or `video-close` it — never declare
again.

## Next

Walk the work inside the declared scope. Amend before you go beyond it.
