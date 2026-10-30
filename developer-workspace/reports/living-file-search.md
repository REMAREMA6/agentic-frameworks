# T7.7 — living-file search

Date: 2026-10-30 · Task: rebuild `runtime-parity` · Phase 7, step T7.7

Patterns: `runtime-divergence`, `runtime-divergence/scripts`, `3210`, `3211`, `3000`.

## Scope — what was searched

The **plan's living files** and the registry and procedure surfaces that sit with them, all under
`current-project/`:

```
current-project/truespec/.saa
current-project/truespec/developer-workspace/procedures
current-project/truespec/developer-workspace/README.md
current-project/truespec/developer-workspace/scripts/task-002
current-project/truespec/developer-workspace/scripts/task-003
current-project/truespec/developer-workspace/scripts/task-004
current-project/truespec/developer-workspace/scripts/task-005
current-project/truespec/developer-workspace/scripts/task-006
current-project/truespec/developer-workspace/scripts/LAUNCH-001
current-project/athletica/athletica/developer-workspace/ROLL-12
current-project/athletica/athletica/developer-workspace/ROLL-13
current-project/ifedike_makuo/developer-workspace/procedures
```

## The command and its output

```bash
$ cd /home/lordwhitefire/current-project && grep -rn -E 'runtime-divergence|3210|3211|3000' <the twelve scope entries above> | grep -v '/runs/'
exit=1   (1 = no matches)
```

Nothing printed — no match anywhere in the scope.

The same check, file by file, on the 17 files the plan names (six harnesses, the procedure, the README,
`.saa/project.yaml`, four tool profiles, the methodology profile, current-project/athletica/athletica/developer-workspace/ROLL-12, current-project/athletica/athletica/developer-workspace/ROLL-13, ifedike):

```
truespec/developer-workspace/scripts/task-002/_lib.mjs: clean
truespec/developer-workspace/scripts/task-003/_lib.mjs: clean
truespec/developer-workspace/scripts/task-004/_lib.mjs: clean
truespec/developer-workspace/scripts/task-005/_lib.mjs: clean
truespec/developer-workspace/scripts/task-006/_lib.mjs: clean
truespec/developer-workspace/scripts/LAUNCH-001/_lib.mjs: clean
truespec/developer-workspace/procedures/browser-check.md: clean
truespec/developer-workspace/README.md: clean
truespec/.saa/project.yaml: clean
truespec/.saa/methodology-registry/profiles/runtime-parity/profile.yaml: clean
truespec/.saa/tool-registry/profiles/rd-compare/profile.yaml: clean
truespec/.saa/tool-registry/profiles/rd-browser/profile.yaml: clean
truespec/.saa/tool-registry/profiles/rd-extract/profile.yaml: clean
truespec/.saa/tool-registry/profiles/independent-census/profile.yaml: clean
current-project/athletica/athletica/developer-workspace/ROLL-12: clean
current-project/athletica/athletica/developer-workspace/ROLL-13: clean
ifedike_makuo/developer-workspace/procedures/browser-check.md: clean
```

Inside `scripts/LAUNCH-001/runs/` (and the other runs trees) the same patterns match **6472** times. Those are
run artefacts — dated records of checks already performed — not living files, and they are excluded on purpose:
the rebuild retires the skill, it does not rewrite history.

## What this search does **not** say

It does **not** say the whole of `current-project/` is clean. The plan named 15 living files; `truespec`
holds many more. Reconciled 2026-10-30 with an exact walk of the whole project (history directories and
capture JSON excluded):

| bucket | count | handling |
|---|---|---|
| **code** (`.mjs` / `.ts`) | **75** | actionable — listed in `openspec/tasks/runtime-parity/follow-up-sweep.md` |
| **JSON configs** | **12** | actionable — same item |
| **dated records** (`.md` / `.txt`) | **37** | left as they are; records may keep the old name |
| **actionable total** | **87** | one open follow-up item |

An earlier version of this report said "38 more living files". **That was an undercount**, corrected here: the
search behind it was scoped to `developer-workspace/` only and never reached
`openspec/tasks/TASK-005/runtime/probe-*.mjs` (~40 files), `e2e/`, `lib/` or `scripts/`.

**Count of living files still saying `runtime-divergence`: 23** (11 scripts + 12 dated records), unchanged by the park:

- **11 scripts**, one mention each — an import of the retired skill's `browser.mjs`. **These are now
  broken, not merely stale:** the retired skill was parked at
  `/home/lordwhite/agentic-frameworks/archive/runtime-divergence/`, so the path they import no longer exists
  and any run fails with an unresolved-module error. Listed in the follow-up with the pointer note
  *old skill, see `runtime-parity`*.
- **12 dated records** — past-run outputs and closed task docs: 9 × `office-diff/*/compare-report*.txt`,
  `openspec/tasks/EXTRACT-001/task.md`, `openspec/tasks/RECON-001/RECON-001-state-editors-report.md`,
  `openspec/tasks/TASK-002/TASK-002-browser-check.md`. Left as they are under the exclusion policy.

`ifedike_makuo/developer-workspace/scripts/divergence-model/*.json` — old-pipeline capture output naming the
retired skill and a `:3211` URL — left untouched and classified as capture artefacts. Recorded as a judgement
call in the brief (`developer-workspace/briefs/t7-7-sweep-scope.md`).

## Excluded on purpose, everywhere

`runs/`, `captures/`, `model/`, `runtime-ui-diff/`, `reports/`, `plans/`, `notes/`, `briefs/`, `models/`,
`.saa/evidence/`, `archive/`, `compare-report*`, `checklist*.json` — dated records, which are allowed to keep
the old name.

## LAUNCH-001

Only `scripts/LAUNCH-001/_lib.mjs` was touched (import path, required env addresses, local duplicates
removed). None of its job scripts (`axe-check.mjs`, `baseline.mjs`, `cards-check.mjs`, `font-block.mjs`,
`grayscale-check.mjs`, `inventory-check.mjs`, `keyboard-check.mjs`, `llms.mjs`, `perf-check.mjs`, `privacy.mjs`,
`security.mjs`, `sitemap.mjs`, `storage-check.mjs`, `terms.mjs`, `verify.mjs`, `car-images.mjs`) and nothing in
`runs/` was modified.
