# Follow-up task — sweep the remaining truespec living files

Raised by: rebuild `runtime-parity`, Phase 7 (T7.7), 2026-10-30. Status: **open**, one item.
Counts reconciled and corrected 2026-10-30 — see "The corrected count".

## Why this exists

The rebuild swept the 15 living files named in the approved plan. The T7.7 search then found that
`current-project/truespec/` holds many more living files that still import the retired skill's browser
module or hardcode a retired port.

The first pass reported **38**. That was an **undercount**: the search that produced it was scoped to
`developer-workspace/` only, so it never saw `openspec/tasks/TASK-005/runtime/probe-*.mjs` (~40 probe
scripts) nor `e2e/`, `lib/`, `scripts/`. The reconciled count below walks the whole of `truespec`.

## The corrected count (2026-10-30, exact)

| bucket | count | what it is |
|---|---|---|
| **code** (`.mjs` / `.ts`) | **75** | the actionable set — every one still hardcodes a retired port or imports the retired skill |
| **JSON configs** | **12** | 10 `office-diff/*/checklist*.json` job configs + the 2 living task-002 matrices |
| **dated records** (`.md` / `.txt`) | **37** | past-run outputs and closed task docs — left as they are, allowed to keep the old name |
| **total in scope** | **87** actionable, 37 records |

Of the 75 code files, **11 name the retired skill** (`runtime-divergence` in an import path).
The remaining 64 name nothing old — they just carry a retired port literal.

Capture JSON (hundreds of files under `office-diff/*/captures*/`) and everything under `runs/`,
`runtime-ui-diff/`, `.saa/evidence/` are dated artefacts and are **not** in this item.

## These 11 files are now BROKEN, not merely stale

The retired skill was parked on 2026-10-30 at
`/home/lordwhitefire/agentic-frameworks/archive/runtime-divergence/`. Each of these files imports
`/home/lordwhitefire/.agents/skills/runtime-divergence/scripts/browser.mjs` — a path that **no longer
exists**. They were not runnable before (their stacks, builds and accounts are gone); now their imports
point at nothing either. Anyone running one gets an unresolved-module error, not a stale-name warning.

- `developer-workspace/scripts/colour-check.mjs`
- `developer-workspace/scripts/customer-check.mjs`
- `developer-workspace/scripts/drag-check.mjs`
- `developer-workspace/scripts/extract-rules.mjs`
- `developer-workspace/scripts/final-editor-check.mjs`
- `developer-workspace/scripts/office-diff/activity/probe-theme.mjs`
- `developer-workspace/scripts/office-diff/enquiries/probe-navheight.mjs`
- `developer-workspace/scripts/overflow-probe.mjs`
- `developer-workspace/scripts/section-tab-check.mjs`
- `developer-workspace/scripts/settings-check.mjs`
- `developer-workspace/scripts/state-editor-check.mjs`

> **Note for each of these 11:** the module they import was the **old skill**; the replacement is
> **`runtime-parity`** (method) plus **`browser-attach`** (`scripts/attach.mjs`, which is what that module
> actually provided). Do not resurrect the old skill; repoint the import.

## The one item

**Sweep the 75 code files and 12 JSON configs**: repoint every import of
`/home/lordwhitefire/.agents/skills/runtime-divergence/scripts/browser.mjs` at
`/home/lordwhitefire/.agents/skills/browser-attach/scripts/attach.mjs`, renaming the symbols the new module
actually exports (`connect` → `attach`, `twoTabs(browser)` → `takeTabs(browser, ["ref", "build"])` and
destructure `{ref: a, build: b}`; `resize` / `clearResize` / `detach` keep their names); and remove every
hardcoded `127.0.0.1` / `localhost` port literal so the address comes from the environment (`BUILD_URL` /
`REF_URL`, required, no default). Accept the `twoTabs` shim already used in the task harnesses
(`scripts/task-002/_lib.mjs`) where a call site is awkward to change.

Per-file verification before claiming done: `node --check <file>`, and a real import smoke test
(`node -e "import('file://<abs>')"`) so an unresolvable symbol fails now rather than in a month. Record which
files could be exercised further and which could not.

## Already done (so they are **not** in this item)

The truespec procedure, the six task harnesses `scripts/task-00{2..6}/_lib.mjs`,
`scripts/LAUNCH-001/_lib.mjs`, the `.saa` registries, `developer-workspace/README.md`, the
`OFFICE-tracker.md` heading, the comment line in `scripts/settings-check.mjs`, and the ROLL-12 / ROLL-13 /
ifedike procedures.

## The lists

### Code (75)

- `developer-workspace/scripts/LAUNCH-001/car-images.mjs`
- `developer-workspace/scripts/car-run.mjs`
- `developer-workspace/scripts/colour-check.mjs`
- `developer-workspace/scripts/console.mjs`
- `developer-workspace/scripts/console2.mjs`
- `developer-workspace/scripts/console3.mjs`
- `developer-workspace/scripts/console4.mjs`
- `developer-workspace/scripts/customer-check.mjs`
- `developer-workspace/scripts/drag-check.mjs`
- `developer-workspace/scripts/extract-rules.mjs`
- `developer-workspace/scripts/final-editor-check.mjs`
- `developer-workspace/scripts/interact.mjs`
- `developer-workspace/scripts/inv-run.mjs`
- `developer-workspace/scripts/office-diff/activity/probe-theme.mjs`
- `developer-workspace/scripts/office-diff/car/probe-pr.mjs`
- `developer-workspace/scripts/office-diff/enquiries/probe-navheight.mjs`
- `developer-workspace/scripts/overflow-probe.mjs`
- `developer-workspace/scripts/pad.mjs`
- `developer-workspace/scripts/section-tab-check.mjs`
- `developer-workspace/scripts/settings-check.mjs`
- `developer-workspace/scripts/state-editor-check.mjs`
- `developer-workspace/scripts/task-002/surface-probe.mjs`
- `developer-workspace/scripts/task-003/browser-check.mjs`
- `developer-workspace/scripts/task-003/checkpoint-c.mjs`
- `developer-workspace/scripts/task-003/checkpoint-d.mjs`
- `developer-workspace/scripts/task-003/repeat-leak-probe.mjs`
- `developer-workspace/scripts/task-004/_office-browser.mjs`
- `developer-workspace/scripts/task-004/export-check.ts`
- `developer-workspace/scripts/task-004/flows-witness.mjs`
- `developer-workspace/scripts/task-004/refusal-proof.ts`
- `developer-workspace/scripts/task-004/refusals.mjs`
- `developer-workspace/scripts/task-004/resilience-probe.mjs`
- `developer-workspace/scripts/task-004/task32-witness.mjs`
- `developer-workspace/scripts/task-004/template-check.ts`
- `developer-workspace/scripts/task-004/upload-probe.mjs`
- `developer-workspace/scripts/task-005/delete-in-place.mjs`
- `developer-workspace/scripts/task-005/load-signin.mjs`
- `developer-workspace/scripts/task-006/browser-check.mjs`
- `e2e/smoke.spec.ts`
- `lib/origin-rules.test.ts`
- `openspec/tasks/TASK-005/runtime/probe-activity-trace.mjs`
- `openspec/tasks/TASK-005/runtime/probe-office-door.mjs`
- `openspec/tasks/TASK-005/runtime/probe-open-door.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r23-dialogs.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r23-read.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r23-undo-timing.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r23-undo-timing2.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r24-blip.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r24-photo-order.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r24-recover.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r24-verify.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r25-notfound.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r25-privacy.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r26-behaviours.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r26-overflow-cause.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r26-overflow-time.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r26-overflow.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r26-overlap.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r26-widths.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r27-cases.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r27-detail.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r27-drafts.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r27-empty.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r27-gallery.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r27-linked.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r27-nophoto.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r27-store.mjs`
- `openspec/tasks/TASK-005/runtime/probe-r27-visibleempty.mjs`
- `openspec/tasks/TASK-005/runtime/probe-session.mjs`
- `openspec/tasks/TASK-005/runtime/probe-store-state.mjs`
- `playwright.config.ts`
- `product-management/handover/scripts/inventory-detail.mjs`
- `product-management/handover/scripts/inventory.mjs`
- `scripts/leak-check.ts`
- `scripts/reconcile.ts`

### JSON configs (12)

- `developer-workspace/scripts/office-diff/activity/checklist.json`
- `developer-workspace/scripts/office-diff/car/checklist-add.json`
- `developer-workspace/scripts/office-diff/car/checklist.json`
- `developer-workspace/scripts/office-diff/dashboard/checklist.compare.json`
- `developer-workspace/scripts/office-diff/dashboard/checklist.json`
- `developer-workspace/scripts/office-diff/enquiries/checklist.json`
- `developer-workspace/scripts/office-diff/inventory/checklist.compare.json`
- `developer-workspace/scripts/office-diff/inventory/checklist.json`
- `developer-workspace/scripts/office-diff/login/checklist.json`
- `developer-workspace/scripts/office-diff/settings/checklist.json`
- `developer-workspace/scripts/task-002/checklist.office.json`
- `developer-workspace/scripts/task-002/checklist.public.json`

### Dated records — not in this item, but known (37)

- `.env.example`
- `README.md`
- `developer-workspace/OFFICE-tracker.md`
- `developer-workspace/procedures/LAUNCH-001-runtime-checklist.md`
- `developer-workspace/scripts/office-diff/activity/compare-report.txt`
- `developer-workspace/scripts/office-diff/car/compare-report.txt`
- `developer-workspace/scripts/office-diff/dashboard/compare-report-verify.txt`
- `developer-workspace/scripts/office-diff/dashboard/compare-report-verify2.txt`
- `developer-workspace/scripts/office-diff/dashboard/compare-report.txt`
- `developer-workspace/scripts/office-diff/enquiries/compare-report.txt`
- `developer-workspace/scripts/office-diff/inventory/compare-report.txt`
- `developer-workspace/scripts/office-diff/login/compare-report.txt`
- `developer-workspace/scripts/office-diff/settings/compare-report.txt`
- `docs/cookies.md`
- `docs/handover.md`
- `docs/performance.md`
- `docs/release-checklist.md`
- `openspec/tasks-registry.md`
- `openspec/tasks/DEMO-001/DEMO-001-report.md`
- `openspec/tasks/EXTRACT-001/task.md`
- `openspec/tasks/RECON-001/RECON-001-state-editors-report.md`
- `openspec/tasks/RECON-001/report.md`
- `openspec/tasks/TASK-001/leak-check-output.txt`
- `openspec/tasks/TASK-002/TASK-002-browser-check.md`
- `openspec/tasks/TASK-002/TASK-002-model-check.md`
- `openspec/tasks/TASK-003/TASK-003-checkpoint-e.md`
- `openspec/tasks/TASK-003/TASK-003-key-and-hash.md`
- `openspec/tasks/TASK-004/TASK-004-report.md`
- `openspec/tasks/TASK-005/close-out.md`
- `openspec/tasks/TASK-005/research-plan.md`
- `openspec/tasks/TASK-005/testing.md`
- `openspec/tasks/TASK-006/findings/04-sys-006-job.md`
- `product-management/PLAN-mvp-handover.md`
- `product-management/handover/01-requirement.md`
- `product-management/handover/02-page-inventory.md`
- `tasks/plan.md`
- `tasks/todo.md`

## Scope call

Excluded as dated records or artefacts: `runs/`, `captures*`, `model*`, `runtime-ui-diff/`, `.saa/evidence/`,
`reports/`, `notes/`, `plans/`, `briefs/`, `models/`, `archive/`, and the record files listed above.
`ifedike_makuo/developer-workspace/scripts/divergence-model/*.json` is old-pipeline capture output (names the
retired skill and a `:3211` URL) — treated as capture artefacts. Overrule if you disagree.

## Done when

Every file above imports `browser-attach` or nothing at all, no retired port literal remains in any of them,
each passes `node --check` plus the import smoke test, and a rerun of the T7.7 search in
`developer-workspace/reports/living-file-search.md` returns nothing for `runtime-divergence`, its script
paths, or `:3210` / `:3211` / `:3000` across the whole of `current-project/`.
