# Implementation Plan — runtime-parity rebuild

**Status:** awaiting the owner's go before execution.
**Task:** `openspec/tasks/runtime-parity/task.md`
**Brief:** `/home/lordwhitefire/Downloads/runtime-parity-rebuild-brief.md`
**Decided architecture:** `openspec/changes/rebuild-runtime-parity/`
**Report target:** `openspec/tasks/runtime-parity/implementation-report.md`

## Overview

Rebuild the owner's browser-comparison skill as two skills: a standalone, attach-only
`browser-attach` layer, and `runtime-parity`, which compares two Runtime Maps node by node,
reports a mismatch as FAIL, and never stops while a mismatch remains. Add the `runtime-maps/`
artifact with a Watch list and a confirm gate, sweep every living file that names the old skill
or a written port, retire the old skill and park the screenshot skill, and run the brief's
B1–B15 evidence suite. Nothing is declared done by the builder.

## Rulings from the grilling session (all owner-approved)

| # | Ruling |
|---|---|
| R1 | Execute in seven sections with an owner checkpoint after each; negative proofs use a dead CDP port — the owner's Chrome is never closed or touched. |
| R2 | Plan lives at `openspec/tasks/runtime-parity/plan.md`. |
| R3 | `browser-attach` carries its own `package.json` and a local `playwright-core@1.64.0` install; no global install. |
| R4 | Tabs: the skill **creates** exactly the tabs it needs on first use (two for two sites, one for one site), tags them, and reuses them every run; never a third; a tagged tab later closed → stop with a message. This overrides the task's "never added". |
| R5 | Retire the old skill by parking it at `archive/runtime-divergence/` in this repo; report both park locations. |
| R6 | Fixtures live at `openspec/tasks/runtime-parity/fixtures/` and are committed; Bootstrap/Tailwind/React are vendored locally, no CDN at run time. |
| R7 | "Living files" scope: the 16 §5 files + every `.md`/`.mjs`/`.yaml` under each project's `developer-workspace/`, the three `.saa` registry trees and `openspec/tasks/`, excluding `reports/`, `evidence/`, `plans/`, `notes/`, `models/`, `captures/`, `runs/`, `archive/`; search output recorded verbatim. |
| R8 | Scenario 3 is real: expectation written first, three-part evidence shown, run stops; only the owner's reply confirms; then a map of the edited section with the confirmation date. |
| R9 | Working maps live under `developer-workspace/`; the confirmed build map is promoted to the project's `runtime-maps/`. |
| R10 | Only the automation Chrome on 9222 is ever counted or used — no other browser. |
| R11 | Map scope is the `<body>` subtree; node count = `document.body.querySelectorAll('*').length + 1`; `<head>` style/script tags are not checked; SEO tags are Watch-list items; the report says exactly that. |
| R12 | The `<html>` root record checks `lang`, `dir` and `data-*`; `class` on `<html>` is never compared (a name). |
| R13 | Plumbing: a declared, owner-confirmed, project-wide list. Entries are exact selectors (custom-element tag with a dash, or an attribute predicate with `=`/`^=`); no bare tags, no `[attr]` presence tests. An entry must match **zero** reference nodes; it may absorb build-only nodes/attributes only. A matched subtree is set aside whole, every set-aside node listed by path. Each entry's match count is printed; growth between runs stops the run as FAIL; an entry matching 0 on the build is shown as stale. One file `plumbing.md` under `developer-workspace/`, next to the working maps; its hash covers the selectors only, in fixed order. Maps record `Plumbing: <hash>`; a map under an older hash is refused as a standard by name, never edited or silently re-run. |
| R14 | Truespec harnesses take `REF_URL`/`BUILD_URL` from the environment only; no built-in URLs. |
| R15 | Athletica's `3011` and ifedike's `3009` stay (real dev-port facts); `3210`, `3211` and the "3000 never used" rules go. |
| R16 | Scenario 3 is handed a claim file (expectation, URL, section); the test edit is card 3's padding on the fixture build. |
| R17 | Report cap: 60 lines. Every check ends PASS / FAIL / NOT RUN; NOT RUN carries a reason; FAIL carries paired nodes, rule, reference value, build value; uncheckable items are listed as not checked. |
| R18 | The `.saa` methodology profile folder and ID are renamed to `runtime-parity`; the tool profiles and `project.yaml` re-pointed. |
| R19 | One path-scoped commit at the end containing only this rebuild's artifacts; no push; other dirty files untouched. |
| R20 | Runtime inspection is against the **production build**, never a dev server: dev injects its own runtime (HMR, refresh, overlays) and can change between refreshes, so it cannot be a fixed standard. Build then serve the built output (`next build` + `next start`, `vite build` + preview/static). The ports 3011/3009 may still serve it; `next dev`/`vite` dev servers are refused by name before capture. Rule text in the skill: `runtime-parity/references/build-not-dev.md`. |

## Architecture decisions (the how)

1. **Two skills, one browser layer.** `browser-attach` owns attach, ours-check, process count,
   tab lifecycle, resize, detach, free-port picking. `runtime-parity` imports it by absolute path
   and carries no copy of those rules.
2. **Scripts do the work; the model reads a 60-line report.** Pipeline: `capture → pair → compare`,
   with `detect`, `map`, `watch`, `gate`, `claim` around it. No tree or map is printed to the agent.
3. **Capture format.** One JSON per site/state: `root` (html record), `body` tree with position
   paths, per-node computed rules (the old 73-property list, extended where needed), visible text /
   accessible name, and only `href`, `type`, `alt`, `src` as attributes, plus `count`. Every state
   is captured twice; any value that differs between the two captures is marked volatile for that
   node and excluded, and listed as not checked.
4. **Pairing.** Position path only. No other key. Tag and text/name are cross-checks; a tag
   disagreement is a structural split, a text/name disagreement is a reported failure. First split
   in depth-first order stops the structural report. Plumbing is applied to the build tree before
   pairing and is never a pairing key.
5. **Comparison.** Every rule on every paired node, computed values only; repeated nodes included.
   Behavior recorded as before/after/diff per trigger, never "the click worked".
6. **Evidence fixtures.** A committed fixture project with a Bootstrap reference, a React/Tailwind
   build, seven broken variants, a Next-like plumbing variant, a motion page, and a dependency-free
   static server that asks `browser-attach` for a free port and holds it.
7. **Ports and tabs.** No site port is written anywhere. One port per job, chosen, named, held.
   Tabs are created once, tagged via `window.name`, reused, never a third.

## Dependency graph

```
browser-attach core ── tabs
        │                │
        └──── fixtures ──┴── capture ── pair/plumbing ── compare
                                                        │
                                          map ── watch ──┤
                                                        │
                                     detect ── S1 ── S2 ── S3 gate
                                                        │
                                       references ──────┤
                                                        │
                                       sweep (7 files groups) ── retire/park ── evidence + report
```

## Task list

### Phase 1 — browser-attach (highest risk: the owner's browser)

**T1.1 — Attach core and free-port picker** · deps: none · size M (3 files)
- Files: `~/.agents/skills/browser-attach/package.json`, `scripts/attach.mjs`, `SKILL.md` (draft).
- Build: `cdpAlive()`, `attach()` (never launches), `assertOurs()` (no `Headless`; automation profile present), `chromiumCount()` / `guardCount()` on the 9222 process only, `resize()` / `clearResize()`, `detach()`, `pickPort()`.
- Acceptance: dead CDP port → clear message, exit ≠ 0, no process/profile created; 9222 → attaches, UA has no `Headless`, detaches, count identical; `pickPort()` returns a free port and keeps it for the process lifetime.
- Verify: run both probes; compare `chromiumCount()` before/after; `ss` the chosen port.

**T1.2 — Tabs: create once, tag, reuse** · deps: T1.1 · size M (3 files)
- Files: `scripts/attach.mjs`, `scripts/prove.mjs`, `SKILL.md`.
- Build: `takeTabs(labels)` creates exactly N tabs on first use, sets `window.name = "browser-attach:<label>"`, reuses tagged tabs, refuses a third, stops with a named message when a tagged tab is missing; one-site = one tab.
- Acceptance: first run creates N; second run reuses the same N; never N+1; missing tagged tab → named stop; detach leaves tabs open.
- Verify: `/json/list` target count before/after each run; B1/B2 evidence.

**Checkpoint C1** — B1, B2, B3 evidence recorded; owner checkpoint before fixtures.

### Phase 2 — fixtures

**T2.1 — Reference fixture + vendored Bootstrap + server** · deps: T1.1 · size M (5 files)
- Files: `fixtures/reference/{cards,modal,motion}.html`, `fixtures/vendor/bootstrap.min.css`, `fixtures/serve.mjs`.
- Acceptance: three pages render offline; cards page has nav/hero/3-card grid, wrappers, inline script/style/meta; modal page has the modal inline; motion page has a running animation and a live timestamp; server picks a free port via `pickPort`, prints it, holds it.
- Verify: serve, fetch each page, confirm HTTP 200 and the required nodes.

**T2.2 — Build fixture: React + Tailwind** · deps: T2.1 · size M (5 files)
- Files: `fixtures/build/{cards,modal,motion}.html`, `fixtures/vendor/react.umd.js`, `fixtures/vendor/react-dom.umd.js`, `fixtures/vendor/tailwind.css`.
- Acceptance: React renders the same body structure with Tailwind classes; no CDN requests; modal at end of document; motion page keeps the animation.
- Verify: serve, compare body element counts against the reference; confirm zero external requests.

**T2.3 — Variants: structural** · deps: T2.2 · size M (4 files)
- Files: `fixtures/make-variants.mjs`, `fixtures/variants/missing-node.html`, `extra-wrapper.html`, `renamed.html`, `README.md`.
- Acceptance: missing-node removes one real node; extra-wrapper adds one wrapper; renamed changes every class name but no computed value; generator is deterministic.
- Verify: serve each, capture counts, confirm the intended delta only.

**T2.4 — Variants: value, behavior, plumbing** · deps: T2.2 · size M (5 files)
- Files: `fixtures/variants/third-card.html`, `broken-hover.html`, `two-diffs.html`, `nextish.html`, `fixtures/plumbing.md`.
- Acceptance: third-card changes only card 3's padding; broken-hover keeps the control but loses the effect; two-diffs puts one structural and one value difference in that order; nextish adds `script[src^="/_next/"]` and `next-route-announcer` in the body only; plumbing list declares those two exact entries.
- Verify: capture each; confirm the deltas and that plumbing matches zero reference nodes.

**Checkpoint C2** — both sites and all variants serve on chosen ports; counts recorded; owner checkpoint.

### Phase 3 — capture, pair, compare (highest risk: correctness)

**T3.1 — Capture with double-capture stability** · deps: T2.1–T2.4 · size M (3 files)
- Files: `runtime-parity/scripts/capture.mjs`, `scripts/lib/drive.mjs`, `scripts/lib/stable.mjs`.
- Build: drive states/actions (reuse the old action vocabulary), capture twice, position paths, rules, text/name, allowed attributes, root record, count; volatile values excluded and listed.
- Acceptance: node count equals `document.body.querySelectorAll('*').length + 1`; no head nodes; animation/timestamp values do not appear as compared rules; two captures of a fixed page produce identical stable JSON.
- Verify: run on all fixture pages; diff the two stable JSONs (must be identical); check counts against the browser's own count.

**T3.2 — Pair, counts, first split, plumbing** · deps: T3.1 · size M (3 files)
- Files: `scripts/pair.mjs`, `scripts/plumbing.mjs`, `scripts/lib/paths.mjs`.
- Acceptance: count mismatch → first split named and nothing after it offered; extra wrapper and missing node both fail; plumbing entries validated (exact selector, zero reference matches, subtree set-aside with every path listed); hash from selectors only; growth → hard FAIL; stale entry shown.
- Verify: pairs against the three structural variants and nextish; record the first-split output.

**T3.3 — Compare every rule, behavior, verdict** · deps: T3.2 · size M (3 files)
- Files: `scripts/compare.mjs`, `scripts/lib/report.mjs`, `scripts/lib/rules.mjs`.
- Acceptance: every rule on every pair as computed values; third-card caught and named; renamed-only passes; one-value change fails with paired nodes, rule, reference value, build value; behavior shows before/after/diff; PASS/FAIL/NOT RUN; ≤60 lines; exit code.
- Verify: run B4–B8; capture the report text verbatim.

**Checkpoint C3** — B4, B5, B6, B7, B8 evidence recorded; owner checkpoint.

### Phase 4 — Runtime Maps and Watch list

**T4.1 — Map write/refresh with preservation** · deps: T3.3 · size M (3 files)
- Files: `scripts/map.mjs`, `scripts/lib/map-format.mjs`, `scripts/lib/atomic.mjs`.
- Acceptance: header has route, state, owner-confirmation date, captured timestamp, node count, page element count, root record, plumbing hash; Captured refreshes; Watch list and Notes preserved byte-for-byte; `.capture.json` sibling written.
- Verify: add a watch item and a note, refresh, compare SHA-256 of both regions.

**T4.2 — Watch items answered** · deps: T4.1 · size M (3 files)
- Files: `scripts/watch.mjs`, `scripts/lib/watch-grammar.mjs`, `scripts/map.mjs`.
- Acceptance: items parsed by the fixed four fields; an action drives the real page; PASS/FAIL/NOT RUN with evidence; undriveable → NOT RUN with reason; item text never edited.
- Verify: one passing, one failing, one undriveable item; record outputs.

**Checkpoint C4** — B11, B12 evidence recorded; owner checkpoint.

### Phase 5 — Scenarios

**T5.1 — Detection and the front door** · deps: T4.2 · size M (3 files)
- Files: `scripts/detect.mjs`, `scripts/lib/scenario.mjs`, `SKILL.md`.
- Acceptance: two sites → S1; one site + confirmed map → S2; claim file → S3; one site no map → plain refusal, nothing produced; no scenario named by the caller; a dev-server URL is refused by name (build, not dev — R20) before any capture; `SKILL.md` opens with that rule and points at `references/build-not-dev.md`.
- Verify: four invocations, four different correct behaviours.

**T5.2 — Scenario 1 loop** · deps: T5.1 · size M (3 files)
- Files: `scripts/run.mjs`, `scripts/lib/rundir.mjs`, `SKILL.md`.
- Acceptance: working maps in `developer-workspace/parity/<project>/runs/<id>/`; reference map + build map captured the same way; report names both; mismatch → FAIL and loop continues; no map promoted before confirmation.
- Verify: one clean pair and one broken pair.

**T5.3 — Scenario 2 gate** · deps: T5.1 · size M (3 files)
- Files: `scripts/gate.mjs`, `scripts/map.mjs`, `scripts/plumbing.mjs`.
- Acceptance: every confirmed map checked; unconfirmed map refused by name; plumbing-hash mismatch refused by short hashes; unrelated change elsewhere on the site caught.
- Verify: confirmed-map run, unconfirmed-map run, old-hash run, unrelated-change run.

**T5.4 — Scenario 3 claim and confirm** · deps: T5.1 · size M (3 files)
- Files: `scripts/claim.mjs`, `scripts/map.mjs`, `SKILL.md`.
- Acceptance: expectation written before looking; failed → "no map", fix, recheck; success → three-part evidence and stop; no automatic success→map path; `confirm` captures only the edited section with the date.
- Verify: broken edit, unbroken edit, no reply (stopped state), owner reply → map.

**Checkpoint C5** — B9, B10 evidence recorded; **the live gate stop and the owner's confirmation**.

### Phase 6 — references and wording

**T6.1 — Rewrite the references** · deps: T3.3, T5.4 · size M (3 files)
- Files: `references/extraction.md`, `references/rule-extraction-procedure.md`, `SKILL.md`.
- Acceptance: every node kept, computed values only, double-capture stability, first-split behaviour; no sentence calls divergence expected/rarely identical/acceptable; the old "then stop" contract is replaced by "mismatch is failure, loop continues".
- Verify: grep the skill tree for the forbidden wording; read end to end.

**Checkpoint C6** — wording search output recorded; owner checkpoint.

### Phase 7 — sweep the living files (seven groups)

**T7.1 — truespec procedure** · deps: T6.1 · size S (1 file)
- File: `current-project/truespec/developer-workspace/procedures/browser-check.md`.
- Acceptance: no "Comparison: none", no fixed ports, three scenarios named, pointers to both new skills, NOT RUN rule kept.

**T7.2 — truespec harnesses A** · deps: T1.2 · size M (3 files)
- Files: `task-002/_lib.mjs`, `task-003/_lib.mjs`, `task-004/_lib.mjs`.
- Acceptance: import `browser-attach` by its new absolute path; `REF_URL`/`BUILD_URL` required, no defaults; attach-only kept; no written port.

**T7.3 — truespec harnesses B** · deps: T7.2 · size M (3 files)
- Files: `task-005/_lib.mjs`, `task-006/_lib.mjs`, `scripts/LAUNCH-001/_lib.mjs`.
- Acceptance: same as T7.2; LAUNCH-001's checklist file untouched.

**T7.4 — truespec tool profiles** · deps: T1.2, T3.3 · size M (4 files)
- Files: `.saa/tool-registry/profiles/{rd-compare,rd-browser,rd-extract,independent-census}/profile.yaml`.
- Acceptance: sources point at the new scripts; no old path, no old name.

**T7.5 — methodology profile and project registry** · deps: T7.4 · size M (3 files + dir rename)
- Files: `.saa/methodology-registry/profiles/runtime-parity/profile.yaml` (renamed), `.saa/project.yaml`, `developer-workspace/README.md`.
- Acceptance: id and folder are `runtime-parity`; references resolve; no old name.

**T7.6 — athletica and ifedike procedures** · deps: T6.1 · size M (3 files)
- Files: `athletica/.../ROLL-12/browser-check.md`, `ROLL-13/browser-check.md`, `ifedike_makuo/.../browser-check.md`.
- Acceptance: agree with the shared discipline and three scenarios; ports 3011/3009 kept but **serving the production build** (`next build` + `next start`), never `next dev`; 3000/3210/3211 gone; ifedike's PASS/FAIL/NOT RUN vocabulary aligned.

**T7.7 — living-file search** · deps: T7.1–T7.6 · size S (1 file)
- File: `developer-workspace/reports/living-file-search.md`.
- Acceptance: search over the agreed scope returns nothing for `runtime-divergence`, `runtime-divergence/scripts`, `3210`, `3211`, `3000`; command and output verbatim; history still names the old skill.

**Checkpoint C7** — B14 search output recorded; LAUNCH-001 unchanged; owner checkpoint.

### Phase 8 — retire and park

**T8.1 — Park both skills** · deps: C7 · size S (2 moves + 1 note)
- Move `~/.agents/skills/browser-testing-with-devtools/` → `archive/browser-testing-with-devtools/`.
- Move `~/.agents/skills/runtime-divergence/` → `archive/runtime-divergence/`.
- Acceptance: neither is in the skills folder; the two new skills resolve every path they name; locations recorded.

**Checkpoint C8** — check 12 evidence; owner checkpoint.

### Phase 9 — evidence and report

**T9.1 — Consolidate B1–B15 evidence** · deps: C8 · size M (1 file)
- File: `developer-workspace/reports/evidence.md`.
- Acceptance: each benchmark has what was run and what was seen; PASS/FAIL/NOT RUN; not-checked items listed.

**T9.2 — Implementation report** · deps: T9.1 · size M (1 file)
- File: `openspec/tasks/runtime-parity/implementation-report.md`.
- Acceptance: per section 1–7: built paths, choices where the how was open, B1–B15 evidence, every living file with its absolute path, park locations, removals, validate result.

**T9.3 — Validate and commit** · deps: T9.2 · size S
- Run `openspec validate --all`; record the totals.
- Path-scoped commit of `openspec/changes/rebuild-runtime-parity/`, `openspec/tasks/runtime-parity/`, `developer-workspace/`; no push.
- Acceptance: validate passes; commit contains only those paths.

**Checkpoint C9 (final)** — the owner reviews; the owner decides when the rebuild is done.

## Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Touching the owner's tabs/window | High | Create-once then reuse; tags; only 9222 counted; negative proofs on a dead port. |
| Pairing brittleness on real pairs | High | Position only, first split named, fixtures built to break it; owner's stop-rule applies if a real pair cannot be paired — stop and ask. |
| Plumbing becoming the new excuse | High | Zero-reference-match, exact-selector validation, per-entry counts, growth = FAIL, hash refusal. |
| Node count vs head | Medium | Body scope ruling; head listed as not checked; SEO on the Watch list. |
| Double capture cost | Medium | Only the states in the job config; stable JSON cached per state. |
| Sweep touching history | High | Agreed scope excludes reports/evidence/plans/notes/archives; search output recorded. |
| `openspec validate` failing for pre-existing reasons | Medium | Run before and after; fix only this change's files; record honestly. |
| Local `playwright-core` install in the skills folder | Low | Local package only; no global install; version pinned 1.64.0. |

## Open questions

None — the owner closed the frontier on 2026-10-29.
