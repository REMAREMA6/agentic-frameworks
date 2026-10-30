# Brief — T7.7 sweep scope decision (open)

Date: 2026-10-30 · Task: rebuild-runtime-parity · Phase 7, step T7.7 · Status: **owner decision needed**

## What was done (T7.1–T7.6)

| File | Change |
|---|---|
| `current-project/truespec/developer-workspace/procedures/browser-check.md` | rewritten: build-not-dev, `REF_URL`/`BUILD_URL` required, three scenarios named, points at both new skills, no fixed ports, NOT RUN kept, old "Comparison: none" and intended/unintended-divergence wording gone |
| `current-project/truespec/developer-workspace/scripts/{task-002..006}/_lib.mjs` | import from `browser-attach/scripts/attach.mjs`; `REF_URL`/`BUILD_URL` required (no defaults); `twoTabs` kept as a thin wrapper over `takeTabs` for the standing probes; no written port; old name removed |
| `current-project/truespec/developer-workspace/scripts/LAUNCH-001/_lib.mjs` | same, plus its own `findTab`/`tabUrls` deviation kept; duplicate local attach/count code removed; its checklist files untouched |
| `current-project/truespec/.saa/tool-registry/profiles/{rd-compare,rd-browser,rd-extract,independent-census}/profile.yaml` | sources now the new scripts; no old path, no old name |
| `current-project/truespec/.saa/methodology-registry/profiles/runtime-parity/profile.yaml` (renamed from the old folder) | `id: runtime-parity`, workflow = the rebuilt pipeline, sources resolve |
| `current-project/truespec/.saa/project.yaml` | `methodology_selected.id: runtime-parity`; site addresses removed from `environments` |
| `current-project/truespec/developer-workspace/README.md` | pointer rewritten; no old name |
| `current-project/athleica/athleica/developer-workspace/ROLL-12/browser-check.md`, `ROLL-13/browser-check.md` | shared discipline + three scenarios; `:3011` kept but now serves `next build` + `next start`, never `next dev`; retired ports gone; intended/unintended split replaced by "the spec moves first" |
| `current-project/ifedike_makuo/developer-workspace/procedures/browser-check.md` | shared discipline; `:3009` kept but serves the production build, never `next dev`; PASS/FAIL/**NOT RUN** vocabulary aligned; retired ports gone |

Note: repeated `cd` mis-typing in this session meant several edits first failed; all files listed above were
verified by grep afterwards (no old name, no retired port).

## The discovery that needs a ruling

The plan's file list (15 files) is not the whole living surface. Excluding the agreed history directories
(runs/, runtime-ui-diff/, .saa/evidence/, reports/, plans/, notes/, briefs/, models/, captures/, model/,
compare-report, checklist*.json), these living files still match the B14 patterns:

- **13 files name the old skill**: truespec `OFFICE-tracker.md`, `scripts/colour-check.mjs`,
  `customer-check.mjs`, `drag-check.mjs`, `extract-rules.mjs`, `final-editor-check.mjs`,
  `office-diff/activity/probe-theme.mjs`, `office-diff/enquiries/probe-navheight.mjs`, `overflow-probe.mjs`,
  `section-tab-check.mjs`, `settings-check.mjs`, `state-editor-check.mjs`.
- **38 files carry a retired port** (`:3210`/`:3211`/`:3000`, incl. `console.mjs`, `console2.mjs`, `console3.mjs`,
  `console4.mjs`, `car-run.mjs`, `inv-run.mjs`, `interact.mjs`, `pad.mjs`, `task-002/surface-probe.mjs`,
  `task-003/*.mjs`, `task-004/*.mjs|.ts`, `task-005/*.mjs`, `task-006/browser-check.mjs`, `LAUNCH-001/car-images.mjs`,
  `office-diff/car/probe-pr.mjs`, and the two office-diff probes above).

T7.7 as written — "search over the agreed scope returns nothing" — cannot pass while these are in scope.

## The options

**A — extend the sweep to all living files (~38 files, mostly truespec probes and console helpers).**
Mechanical per file: repoint the import at `browser-attach/scripts/attach.mjs` (`connect`/`twoTabs` → `attach`/
`takeTabs`), and drop the hardcoded port default so the address comes from the environment. Risk: these probes
are not currently runnable (they need stacks and accounts); the edits are mechanical but each changes an
existing script, and `twoTabs(browser) -> {a,b}` call sites must become `takeTabs(browser, ["ref","build"])`.
Estimated ~38 small edits, mechanically checkable with `node --check` and grep.

**B — keep the plan's scope and redefine the search scope.** T7.7 searches the plan's named files plus the
registry and procedures; the search report names the 38 files above as known-remaining, why they were left, and
that they need their own task. B14 is then recorded honestly as *scoped*, not clean.

## Not done either way

- Nothing in `runs/`, `captures/`, `model/`, `runtime-ui-diff/`, `reports/`, `plans/`, `notes/`, `briefs/`,
  `.saa/evidence/` was touched. Those are dated records and are allowed to keep the old name.
- `current-project/ifedike_makuo/developer-workspace/scripts/divergence-model/*.json` — old-pipeline capture
  artifacts (a model file with `kind: runtime-divergence-model`, a `3211` URL). Left untouched; classified as
  capture artifacts, not a living reference. Overrule if you disagree.

## Open question for the owner

Which option — A (sweep the ~38) or B (scope the search and record the remainder)?
