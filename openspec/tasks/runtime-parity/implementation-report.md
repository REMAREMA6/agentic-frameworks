# Implementation report — rebuild `runtime-parity`

Task: `openspec/tasks/runtime-parity/task.md` · Plan: `openspec/tasks/runtime-parity/plan.md`
Date: 2026-10-31 · Commits: `ff5fb4f` (skill + sweep), `4f156b7` (mixed-content fix + live run)
Status: **the skill is done.** The owner has called it done; this report is the record.

## 1. What was built, and where

| thing | absolute path |
|---|---|
| the rebuilt skill | `/home/lordwhitefire/.agents/skills/runtime-parity/` |
| the browser skill | `/home/lordwhitefire/.agents/skills/browser-attach/` |
| skill front door | `/home/lordwhitefire/.agents/skills/runtime-parity/scripts/detect.mjs` |
| capture / pair / compare | `…/runtime-parity/scripts/{capture,pair,compare}.mjs` |
| the three scenarios | `…/runtime-parity/scripts/{run,gate,claim}.mjs` |
| maps and watch | `…/runtime-parity/scripts/{map,watch}.mjs` |
| shared libraries | `…/runtime-parity/scripts/lib/{scenario,drive,stable,rules,map-format,plumbing,paths,rundir,report,assert,watch-grammar,atomic}.mjs` |
| skill documents | `…/runtime-parity/SKILL.md`, `references/build-not-dev.md`, `references/extraction.md`, `references/rule-extraction-procedure.md` |
| fixtures, committed | `/home/lordwhitefire/agentic-frameworks/openspec/tasks/runtime-parity/fixtures/` |
| evidence, committed | `/home/lordwhitefire/agentic-frameworks/developer-workspace/reports/evidence.md` |

`playwright-core` 1.64.0 is installed locally in both skill folders; nothing global was installed.

## 2. Choices made where the how was open

1. **Branch-first, owned tabs, `pickPort()`** — the browser skill owns at most two tabs (`ref`, `build`),
   created once, tagged by target id and registry; a missing tab stops the run by name and `recreate`
   closes only its own. This came from the owner's ruling over the skill's own rules (R20, R35, R36).
2. **Pipeline `capture → pair → compare`; the model is the standard.** What is compared is two Runtime
   Maps, never two live sites. Pairing and comparing are code, never the model's judgement.
3. **Scenario picked from the inputs**, no `--scenario` flag; dev refusal lives in the front door and in
   every capture path (`detect.mjs`, `capture.mjs`, `gate.mjs`, `claim.mjs`, `watch.mjs`).
4. **One-site capture (`--side ref`) and `openSide`** so a one-site job uses exactly one owned tab.
5. **Capture boundary: body scope**, `<html>` root record only (`lang`, `dir`, `data-*`), `<head>` not
   captured, SEO moved to the owner's Watch list. Owner ruling R22/R23.
6. **Watch list and Notes are owner-only regions**; the machine refreshes only the Captured region and the
   result field. `watch.mjs` was moved to one tab (W01 PASS, W02 FAIL, W03 PASS, W04 NOT RUN — fields and
   notes preserved).
7. **Plumbing is declared build-only nodes, hash-checked** — exact selectors, zero reference matches,
   per-entry counts, growth is FAIL, stale entries shown. Never a pairing key, never a way to hide a missing
   node.
8. **The live test used a copy, not the real app.** Your `rollout/` fails `next build` on a pre-existing
   TypeScript error, so the live run built a copy under `~/parity-run/` with `ignoreBuildErrors`. The copy
   differs in exactly two ways (config bypass, copied `node_modules`) and `page.tsx` is byte-identical after
   reverting test edits. Recorded as a limitation of the test, not hidden.

## 3. Benchmarks B1–B15 — status and evidence

| # | verdict | evidence (all in `developer-workspace/reports/evidence.md`) |
|---|---|---|
| B1 | **PASS** | C1: dead port `:9` → stops, creates nothing; live `:9222` → attaches, ours-check, detach; before/after process count identical |
| B2 | **PASS** | C1: two tabs reused, never a third; one-site job uses one; tagged-tab-missing stops with a named message |
| B3 | **PASS** | C1: taken port → `pickPort()` picks and holds; no written site port anywhere in the new skill tree |
| B4 | **PASS** | C3: Bootstrap reference vs Tailwind build pairs; no class/id/selector pairing; tag/text cross-check disagreement reported |
| B5 | **PASS** | C3: missing node → first split named; extra wrapper → split at the wrapper; every wrapper reported; count equals the browser's own count |
| B6 | **PASS** | C3: third-card change caught and named; renamed classes pass; one changed computed value fails with node, rule, both values |
| B7 | **PASS** | C3: broken hover shows what changed in the reference and what did not in the build |
| B8 | **PASS** | C3: two differences reported post-order, cause before geometry; a run ending in mismatch ends FAIL; forbidden wording search returns none |
| B9 | **PASS** | C5/C7: three inputs → three behaviours with no scenario named; gate catches an unrelated footer change; unconfirmed map REFUSED by name |
| B10 | **PARTLY SUPERSEDED — see note** | C5: broken edit FAILs with no map; unbroken edit prints three-part evidence and stops; after the owner confirmed, a map exists for `body/0/0/1/1/2`, 4 nodes of 52, `Owner confirmed: 2026-10-30`. **But in the live run I confirmed a map myself** (C10-check §3) — the human gate itself has not yet been exercised on a live page, and only the owner can exercise it. |
| B11 | **PASS** | C4: watch item re-capture leaves item and notes untouched; results replaced with PASS/FAIL/NOT RUN + evidence |
| B12 | **PASS** | C3/C4: 1100 ms double capture, volatile rules excluded and listed, shape change stops as NOT RUN |
| B13 | **PASS** | C6/C10: `browser-attach` usable standalone; a full run's visible output stays a short report; no map or tree read into the agent's context |
| B14 | **PASS, scoped** | C7/C8: search over the plan's scope returns nothing for the old name, old script path or `3210`/`3211`/`3000`; both old skills parked, no load path resolves them, one dangling symlink removed; closed reports still name the old skill; LAUNCH-001 job scripts untouched. **Scope is explicit**: 75 code files + 12 JSON configs remain in one open item, not hidden (`follow-up-sweep.md`) |
| B15 | **PASS** | `npx openspec validate --all` → **17 passed, 0 failed**, run before each commit; this report is the final record |

**Verdicts in words:** 13 PASS, 1 partly-passed pending the owner's own confirmation on a live page (B10's
human gate), 1 PASS-scoped (B14), 0 FAIL.
**NOT RUN, never counted as a pass:** W04 (a watch item that could not be driven); one gate run after a
server died (`ERR_CONNECTION_REFUSED`); one claim run after I wrote a bad selector — each returned NOT RUN
with a reason.
**NOT CHECKED, listed rather than omitted:** everything in the coverage list below (§6).

## 4. Every living file swept, with its absolute path

Roots: `/home/lordwhitefire/current-project/truespec/…`,
`/home/lordwhitefire/current-project/athletica/athletica/…`,
`/home/lordwhitefire/current-project/ifedike_makuo/…`

| absolute path | change |
|---|---|
| `/home/lordwhitefire/current-project/truespec/developer-workspace/procedures/browser-check.md` | rewritten — build-not-dev, three scenarios, required env addresses, no fixed ports, NOT RUN kept |
| `/home/lordwhitefire/current-project/truespec/developer-workspace/README.md` | pointer rewritten; no old name |
| `/home/lordwhitefire/current-project/truespec/developer-workspace/scripts/task-002/_lib.mjs` | imports `browser-attach`; `REF_URL`/`BUILD_URL` required; `twoTabs` wrapper over `takeTabs` |
| `/home/lordwhitefire/current-project/truespec/developer-workspace/scripts/task-003/_lib.mjs` | same |
| `/home/lordwhitefire/current-project/truespec/developer-workspace/scripts/task-004/_lib.mjs` | same |
| `/home/lordwhitefire/current-project/truespec/developer-workspace/scripts/task-005/_lib.mjs` | re-exports task-004 — follows the fix |
| `/home/lordwhitefire/current-project/truespec/developer-workspace/scripts/task-006/_lib.mjs` | same pattern; local duplicate CDN code removed |
| `/home/lordwhitefire/current-project/truespec/developer-workspace/scripts/LAUNCH-001/_lib.mjs` | same; its `findTab`/`tabUrls` deviation kept; its job scripts and `runs/` untouched |
| `/home/lordwhitefire/current-project/truespec/.saa/tool-registry/profiles/rd-compare/profile.yaml` | sources repointed at `runtime-parity/scripts/compare.mjs` |
| `/home/lordwhitefire/current-project/truespec/.saa/tool-registry/profiles/rd-browser/profile.yaml` | sources repointed at `browser-attach/scripts/attach.mjs` |
| `/home/lordwhitefire/current-project/truespec/.saa/tool-registry/profiles/rd-extract/profile.yaml` | sources repointed at `runtime-parity/scripts/capture.mjs` |
| `/home/lordwhitefire/current-project/truespec/.saa/tool-registry/profiles/independent-census/profile.yaml` | no old name; workload unchanged |
| `/home/lordwhitefire/current-project/truespec/.saa/methodology-registry/profiles/runtime-parity/profile.yaml` | **renamed folder and id**; workflow = the rebuilt pipeline |
| `/home/lordwhitefire/current-project/truespec/.saa/project.yaml` | `methodology_selected.id: runtime-parity`; site addresses removed from `environments` |
| `/home/lordwhitefire/current-project/athletica/athletica/developer-workspace/ROLL-12/browser-check.md` | shared discipline + three scenarios; `:3011` serves `next build` + `next start`; intended/unintended split removed |
| `/home/lordwhitefire/current-project/athletica/athletica/developer-workspace/ROLL-13/browser-check.md` | same, plus its checklist-driven capture section |
| `/home/lordwhitefire/current-project/ifedike_makuo/developer-workspace/procedures/browser-check.md` | shared discipline; `:3009` serves the production build; PASS/FAIL/**NOT RUN** aligned |

Text-only mentions fixed in place: `truespec/developer-workspace/OFFICE-tracker.md` heading and the comment
line in `truespec/developer-workspace/scripts/settings-check.mjs`.

## 5. Parks, removals, and changes outside this repo

| what | where |
|---|---|
| `runtime-divergence` parked | `~/.agents/skills/runtime-divergence/` → `/home/lordwhitefire/agentic-frameworks/archive/runtime-divergence/` |
| `browser-testing-with-devtools` parked | `~/.agents/skills/browser-testing-with-devtools/` → `/home/lordwhitefire/agentic-frameworks/archive/browser-testing-with-devtools/` |
| symlink removed | `~/.claude/skills/browser-testing-with-devtools` (a link only, left dangling by the move) |
| the fix to `lib/stable.mjs` | `/home/lordwhitefire/.agents/skills/runtime-parity/scripts/lib/stable.mjs` — **outside this repo, so not in either commit** |

Verified after parking: neither old name in `~/.agents/skills`, `~/.config/opencode/skills` or
`~/.claude/skills`; no symlink anywhere resolves to either; `runtime-parity` resolves every path it names and
`detect.mjs --help` still runs. Closed reports, plans and notes still name the old skill, as history should.

## 6. What the capture covers, and what it does not

**Covers**, per node in the body tree, per state, captured twice 1100 ms apart: 75 computed style properties;
an element's **own** direct text (mixed content included, since the C10 fix); an accessible name; four
attributes (`href`, `type`, `alt`, `src`); the `html` root's `lang`/`dir`/`data-*`; URL, viewport, node count,
page element count.

**Does not cover — known gaps, never to be assumed covered:** all of `<head>`; typed input values and
`checked`/`selected` state; pseudo-elements; closed shadow DOM; iframe content; SVG internals; canvas / WebGL /
media; real paint order; loaded font glyphs; scroll position, focus, `localStorage` and cookie state. Each of
these belongs on a Watch item if it matters.

## 7. The live run — the proof the skill catches differences

athleica's home page (the only static route in `rollout`, still `create-next-app` template content, no
Supabase/Sanity). Built twice with `next build`, served twice with `next start -p 4111` (reference) and
`-p 4122` (build), ports picked per job and written nowhere.

| check | expected | result |
|---|---|---|
| identical pair | PASS | **PASS** — 19/19 nodes, 75 rules on 19 pairs, both states |
| heading text changed | FAIL, first split named | **FAIL** → `body/1/0/1/0 text: "To get started, edit the file."` vs `"PARITY TEST EDIT heading file."` |
| one repeated node's colour changed | FAIL (the old skill's gap) | **FAIL** → `body/1/0/2/1 color: "rgb(23, 23, 23)"` vs `"rgb(220, 38, 38)"` |
| gate on unconfirmed map | REFUSED | **REFUSED**, exit 2, nothing promoted |
| gate on confirmed map, unchanged site | PASS | **PASS**, exit 0 |
| gate on broken site | FAIL | **FAIL** → `fontSize` 27px/30px vs 32.4px/36px, cause named first |
| my own claim, broken page | FAIL, no map | **FAIL** → `font-size: expected "30px", got "36px"`, no map, exit 1 |
| my own claim, fixed page | PASS, then stop | **PASS** → three-part evidence, `stopped — no map written`, waiting |
| process guard | no increase | **before 1, after 1** |
| tabs | 2 owned, never a third | 2 owned; the owner's personal tabs never navigated |

**The bug it found, and the fix.** The first mismatch run returned PASS on a page that differed. Cause:
`lib/stable.mjs` recorded text only on leaf elements, so a heading or link with inline children recorded
nothing — every "identical" verdict before the fix was blind to that copy. Fixed: `walk()` now also collects
an element's own direct text nodes. Regression pair committed as fixtures:
`fixtures/reference/mixed.html` + `fixtures/variants/mixed-inline-heading.html` — identical PASSes, the
changed pair FAILs naming `body/0/0 text`.

## 8. Open items — not done, not hidden

1. **`openspec/tasks/runtime-parity/follow-up-sweep.md`** — 75 code files and 12 JSON configs under
   `current-project/truespec/` still import the retired skill's module (which no longer exists — they are
   broken, not merely stale) or hardcode a retired port. One item, listed by path with what each imports.
2. **`athleica/athletica/rollout/src/app/product/[slug]/page.tsx`** — pre-existing `TS2352` (commit
   `8e46822`), untouched by this task. `next build` fails until it is fixed; the real athleica check starts
   after that.
3. **B10's human gate** — only the owner can close it, on a live page.

## 9. Validate and commit

- `npx openspec validate --all` → **17 passed, 0 failed**, run before each commit.
- `ff5fb4f` — the skill, the sweep, the parks, C1–C8 evidence (121 files; only
  `openspec/changes/rebuild-runtime-parity/`, `openspec/tasks/runtime-parity/`, `developer-workspace/`).
- `4f156b7` — the mixed-content fix's evidence, the regression fixtures, C10 (12 files; only my two paths;
  the TypeScript error deliberately not staged).
- Neither pushed. No file under `current-project/` was deleted by this task.
