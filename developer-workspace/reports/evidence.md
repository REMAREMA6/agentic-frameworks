# Evidence log — runtime-parity rebuild

Each entry: what was run, what was seen. PASS / FAIL / NOT RUN. The owner decides done.

## Checkpoint C1 — browser-attach (B1, B2, B3)

Date: 2026-10-29. Host: Chrome 149.0.7827.200 on CDP 127.0.0.1:9222, PID 488110,
profile `google-chrome-automation`.

### B1 — attach, never launch

Run 1 (no Chrome on the probed endpoint):

```
$ CDP_URL=http://127.0.0.1:9 node scripts/attach.mjs --probe
automation browser processes before: 1 (guard 10)
STOP: no Chrome on CDP http://127.0.0.1:9 — open the visible automation Chrome yourself;
      this skill never launches a browser
exit=1
```

Run 2 (the owner's Chrome):

```
$ node scripts/attach.mjs --probe
automation browser processes before: 1 (guard 10)
attached http://127.0.0.1:9222 — ours; UA has no Headless
UA: Mozilla/5.0 (X11; Linux x86_64) ... Chrome/149.0.0.0 Safari/537.36
tabs (5): [the owner's five]
automation browser processes after: 1 (unchanged)
detached; window and tabs left open
exit=0
```

- Headless refusal: `assertOurs()` throws on `/Headless/i` in `Browser.getVersion`.
- Ours-check marker: the process on :9222 must carry `google-chrome-automation`.
- No launch: the module contains no launch path (`ensureChrome` absent). Process count 1 → 1.
- No screenshots created by any run. The only image files under the skill are
  `node_modules/playwright-core/lib/.../appIcon.png` (package assets, `npm install` at 17:46).
  `/tmp/opencode/*.png` predate this session (2026-10-26/27); none was created by these runs.
- **PASS.**

### B2 — tabs created once, reused, never a third

```
$ node scripts/prove.mjs tabs
tabs before: 5
first run created/reused 2 owned tabs; tabs now: 7
second run reused them; tabs now: 7
same page objects: true
no third tab: true

$ node scripts/prove.mjs one
one-site run: tabs before 7, after first 7, after reuse 7
same page: true; no tab added: true

$ node scripts/prove.mjs tabs-missing
closed the owned "build" tab; tabs: 6 (was 7)
STOPPED as required: tagged tab "build" is gone — this skill never replaces a tab silently;
  re-run with recreate to close its own remaining tabs and create a fresh set
recreated a fresh pair; tabs: 7
```

- The skill owns **at most two tabs, `ref` and `build`**; a one-site job reuses `ref` alone
  (7 tabs before and after, same page object).
- Two-site run: exactly two owned tabs, reused by target id; never a third.
- Missing tagged tab: named stop; explicit `recreate` closes the skill's only remaining owned tab
  and creates a fresh pair. No owner tab was touched, navigated or closed.
- Current state: 7 page tabs = the owner's 5 + the skill's 2 (`ref`, `build`, about:blank).
- **PASS.**

### B3 — ports chosen, never written

```
$ node scripts/prove.mjs port
picked free port: 5769
a taken port is refused: no free TCP port found in the chosen range
next job gets a different free port: 5511
```

- `pickPort()` checks the port by binding it; 3210 and 3211 are currently occupied by the owner's
  servers, and the picker never returned them.
- No site port appears in any file under `browser-attach/`; 9222 is the only written number.
- **PASS** (site-server holding proof lands with the fixture server, T2.1).

### Notes

- Owned tabs now open in the automation Chrome: exactly two, `ref` and `build` (about:blank).
  They will be reused by the real runs.
- `playwright-core@1.64.0` installed locally in the skill folder; no global install.

## Checkpoint C2 — fixtures (T2.1–T2.4)

Date: 2026-10-29. Server: `node fixtures/serve.mjs .` picked port **4275** via `pickPort` and
held it; every page below fetched from `http://127.0.0.1:4275`. No request left 127.0.0.1
(verified by request listener on the page: `external requests: none`).

### T2.1 — reference fixture

```
reference/cards.html   -> 200   body elements 40
reference/modal.html   -> 200   body elements 35   dialog parent: main
reference/motion.html  -> 200   body elements 26   animation pf-pulse; clock 16:55:04 -> 16:55:05
vendor/fixture.css     -> 200
vendor/bootstrap.min.css -> 200 (Bootstrap 5.3.3, vendored)
```

- Cards page keeps a `<style>`, a `<meta>` and a `<script>` inside `<body>` (`metaInBody: true`,
  `styleInBody: true`, one body script).
- The nav/hero/3-card grid/panel/footer are present; the `html` record has `lang="en"`,
  `data-theme="light"`.
- Motion page: dot `matrix(1,0,0,1,0,0)` → `matrix(1.3431,…)` and clock text changed between
  two reads; both really move.
- **PASS.**

### T2.2 — React + Tailwind build

```
build/cards.html   40   same tag path sequence as reference/cards.html (all 40 nodes)
build/modal.html   35   dialog parent: body (React portal at end of document)
build/motion.html  26   same tag path sequence as reference/motion.html; animate-pulse runs
```

- Bootstrap 5.3.3 CSS, React 18.3.1 UMD, ReactDOM UMD and a compiled Tailwind 3.4.17 stylesheet
  are all under `fixtures/vendor/`; pages fetch only `127.0.0.1`. Tailwind was compiled at build
  time (`npx tailwindcss -i build/input.css -o vendor/tailwind.css`), not the CDN runtime.
- Modal build mounts the dialog through `ReactDOM.createPortal(..., document.body)`; body children
  are `div, script, div` against the reference's `div, script` — the position difference B5 needs.
- **PASS.**

### T2.3 — structural variants

```
$ node make-variants.mjs   # twice
deterministic: identical sha256 for all seven variants
```

| Page | Count | Intended delta |
|---|---|---|
| `variants/missing-node.html` | 36 | third card subtree removed (4 nodes) |
| `variants/extra-wrapper.html` | 41 | one `div.pf-wrap` around the grid |
| `variants/renamed.html` | 40 | every class token renamed; 0 computed-value differences |

- `renamed.html`: all 40 nodes compared property-by-property against the reference (every
  enumerable computed property, not a sample) → **0 differences**. Its rewritten Bootstrap +
  fixture CSS is embedded inline, and it carries no reference class token.
- The generator refuses a missing anchor and uses a sorted token map, so output is deterministic.
- **PASS.**

### T2.4 — value, behavior, plumbing variants

| Page | Count | Intended delta |
|---|---|---|
| `variants/third-card.html` | 40 | card 3 `padding-top: 31px`; cards 1/2 stay `18px` |
| `variants/broken-hover.html` | 40 | hover rule overridden in the existing body `<style>`: transform `none`, shadow `0 1px 2px` |
| `variants/two-diffs.html` | 36 | card 3 removed (structural, earlier) + panel `padding-top: 33px` (value, later) |
| `variants/nextish.html` | 42 | `script[src^="/_next/"]` ×1 + `next-route-announcer` ×1 at body end |

- `broken-hover`: at rest, all computed properties on all 40 nodes are identical to the
  reference; on hover the card reports `transform: none` / `box-shadow: 0 1px 2px rgba(0,0,0,.06)`
  against the reference's `matrix(1,0,0,1,0,-3)` / `0 8px 20px rgba(0,0,0,.12)`. Markup and node
  count unchanged.
- Plumbing validation: both declared selectors match **0** reference nodes and each matches
  exactly 1 node on `nextish.html`. `fixtures/plumbing.md` lists them as exact selectors.
- **PASS.**

### Design note recorded for T3.3

Structure compares in pre-order (first split wins). Values compare in **post-order**, with causes
(padding, colour, text, attributes) reported before derived geometry (width, height, grid tracks);
see C3 — a card's padding change is named at the card, not at a stretched sibling's height or
`<body>`'s size.

## Checkpoint C3 — capture, pair, compare (B4–B8)

Date: 2026-10-30. Chrome had been closed; it was relaunched **at the owner's request** on CDP
127.0.0.1:9222 with the `google-chrome-automation` profile. The skill has no launch path; it
reattached, found its tagged tabs gone, and recreated its own pair with `recreate` (2 owned tabs).
Fixture server: `node fixtures/serve.mjs .` picked **4389** and held it. Captures under
`developer-workspace/captures/fixtures/`.

### T3.1 — capture, twice, stable

All 13 fixture pages captured as ref=build=page; the two sides' stable trees were byte-identical:

```
reference/cards.html   40 40   reference/motion.html  26 26 (2 volatile nodes)
reference/modal.html   35 35   build/cards.html       40 40
build/modal.html       35 35   build/motion.html      26 26 (2 volatile nodes)
variants: missing-node 36 | extra-wrapper 41 | third-card 40 | broken-hover 40
          two-diffs 36 | nextish 42 | renamed 40 | text-change 40
```

- Counts equal `document.body.querySelectorAll("*").length + 1` (read in the page); no head nodes
  are in the tree. `pageElements` is stored separately (38 on the cards page).
- Cards captured twice into different directories: all six state/side files identical after
  stripping `capturedAt` (`default`, `hover-card`, `click-highlight`).
- Motion: the dot's `opacity` and `transform` and the clock's `text`/`name` were excluded as
  volatile (4 values, 2 nodes); a self-compare is PASS, not a false failure.

### T3.2 — pair, counts, first split, plumbing

```
missing-node   FAIL — first split at body/0/0/1/1/2: reference article, build has no node
extra-wrapper  FAIL — first split at body/0/0/1/1: reference section, build div
modal          FAIL — first split at body/0/0/1/2: reference div, build has no node
nextish (no plumbing) FAIL — first split at body/4: reference has no node, build script
```

- `extra-wrapper.html` count 41 vs 40; the wrapper is a real node at the split, not pruned.
- Plumbing (two entries) validates: `[type="button"]` → refused (matches the reference);
  `div` → refused (bare tag); `[src]` → refused (presence test); `[class^="x"]` → refused
  (attribute not captured). Reordering the two valid entries gives the same hash `0c206d58d823`.
- With plumbing, nextish pairs: 40/40, 2 nodes set aside (`body/4`, `body/5`), PASS. Without it,
  FAIL at `body/4`. A previous count of 0 for either entry → `FAIL — plumbing growth`. An entry
  matching nothing on the build prints `STALE` (and does not fail on its own).

### T3.3 — compare every rule, behavior, verdict

Design note: values compare in post-order, and causes (padding, colour, text, attributes) are
reported before derived geometry (`width`, `height`, grid tracks, `flexBasis`). Without that, a
card's padding change would be reported as its siblings' stretched heights first. Every rule is
still compared; only the order of the report changes.

**B4 — different stacks, same tree.** Cards (Bootstrap) vs build (React/Tailwind): `PAIRED — 40
nodes each, same tags at every position`, verdict FAIL on values (the two stacks compute
differently). Every line names a position path and a computed rule — no class name, id or selector
appears anywhere in the report. A text-only change (`text-change.html`) pairs and fails at the
paired node:

```
values    : FAIL — 2 difference(s)
  body/0/0/1/1/1/1 text: reference "The second card, same shape as the first.", build "The second card, with different words now."
  body/0/0/1/1/1/1 name: reference "The second card, same shape as the first.", build "The second card, with different words now."
```

**B5 — structure.** missing-node / extra-wrapper / modal split as quoted above, with both counts
printed; `nothing after this point is compared.`

**B6 — one value, names kept; renamed passes.** third-card:

```
values    : FAIL — 10 difference(s)
  body/0/0/1/1/2 paddingTop: reference "18px", build "31px"
  body/0/0/1/1/0 height: reference "152px", build "165px"
  ...
```

Renamed (every class token changed, same computed values): `verdict : PASS — every rule on every
pair, and every driven state, matches` (exit 0). The failure line cites the paired path, the rule,
the reference value and the build value.

**B7 — effect broken, control kept.** broken-hover: `default` is PASS (identical at rest);
`hover-card`:

```
values    : FAIL — 2 difference(s)
  body/0/0/1/1/2 transform: reference "matrix(1, 0, 0, 1, 0, -3)", build "none"
  body/0/0/1/1/2 boxShadow: reference "rgba(0, 0, 0, 0.12) 0px 8px 20px 0px", build "rgba(0, 0, 0, 0.06) 0px 1px 2px 0px"
behavior  : FAIL — reference changed 1 node(s), build changed 0
  body/0/0/1/1/2: reference transform "none" → "matrix(1, 0, 0, 1, 0, -3)", boxShadow "..." → "..."; build nothing changed
```

**B8 — two differences, earlier first.** two-diffs removes card 3 (structural, earlier) and changes
the panel's padding (value, later). The report stops at the card 3 split and offers nothing after
it; exit 1. `grep -rniE "divergen|expected|rarely|acceptable"` over `scripts/` finds only the old
skill's name in a provenance comment, never a claim that a mismatch is acceptable.

Reports: 11–47 lines, all ≤60. Exit 0 PASS / 1 FAIL / 2 NOT RUN (verified with a missing side:
`NOT RUN — default captures missing`).

## Checkpoint C4 — Runtime Maps and watch items (B11, B12)

Working map: `developer-workspace/parity/fixtures/cards-reference.md` (9159 lines) with its
sibling `cards-reference.capture.json` (512 KB, all three states, full trees). Header:

```
Route: http://127.0.0.1:4389/reference/cards.html
State: default, click-highlight, hover-card
Owner confirmed: 2026-10-30
Captured: 2026-10-30T02:25:15.049Z
Nodes: 40
Page element count: 52
Scope: body
Root: {"lang":"en","dir":"","data":{"theme":"light","fixture":"reference"}}
Plumbing: none
```

The Captured part carries every node of the scope, every rule on it, each state with its trigger
and viewport, and the before/after of each driven state (`- changed body/0/0/1/1/2: transform
"none" → "matrix(...)"`, …). A scoped map is real: `--scope body/0/0/1/1` writes 13 nodes while
page element count stays 52. `--plumbing fixtures/plumbing.md` records the same hash the
comparator uses: `0c206d58d823`. A file with no Watch-list/Notes region is refused cleanly, exit 1,
nothing written.

### T4.1 — refresh preserves the owner's regions

Owner added four watch items and two notes lines; the map was then refreshed (`map.mjs write`).
SHA-256 of the two regions, before → after:

```
watch  ff6e53cb2fc6…  →  ff6e53cb2fc6…   identical
notes  cee6041fdd8e…  →  cee6041fdd8e…   identical
Captured: 02:22:16.085Z → 02:25:15.049Z  refreshed
```

The owner-confirmed date and plumbing line survive a refresh; the timestamp does not.

### T4.2 — watch items answered on the real page (B11)

```
runtime-parity watch — cards-reference.md
W01 PASS 2026-10-30 — display = "block"
W02 FAIL 2026-10-30 — count [data-card]: expected "4", got "3"
W03 PASS 2026-10-30 — transform = "matrix(1, 0, 0, 1, 0, -3)"
W04 NOT RUN 2026-10-30 — no element matches "#no-such-thing"
verdict: 2 PASS, 1 FAIL, 1 NOT RUN          (exit 1)
```

- W01 drives the real button (click) and observes the panel's computed `display`.
- W03 drives hover on card 3 and observes the computed transform.
- W02 is a genuine wrong expectation and fails with the evidence.
- W04 cannot be driven — its selector matches nothing — so it is NOT RUN with the reason, not a
  failure and not a pass.
- The run replaces only the fourth field. Fields 1–3 are byte-identical before and after, the
  Notes region is byte-identical, and a deliberately malformed line in the owner's area is left
  untouched and reported (`! line N is not a four-field item — left untouched`). The Captured part
  is not touched by a watch run.

### B12 — animation is not a false failure

Motion page: the dot's `opacity`/`transform` and the clock's `text`/`name` are excluded as volatile
for both sides, and a self-compare is `values: identical (75 rules on 26 pairs)` with
`not checked: 4 volatile value(s) excluded` — PASS, exit 0. A fixed build compared against the
moving page does not fail on the values that were seen to move.

## C5 — scenarios (B9, B10) — in progress

### T5.1 — the front door picks the scenario, and refuses dev

Four shapes, no scenario named by the caller:

```
$ detect.mjs --ref …/reference/cards.html --build …/variants/renamed.html
runtime-parity — scenario 1 (two sites)
build check: reference production build (no dev markers); build production build (no dev markers)

$ detect.mjs --site http://127.0.0.1:4389 --maps developer-workspace/parity/fixtures
runtime-parity — scenario 2 (one site against every confirmed map)
maps      : 1 confirmed
  - …/cards-reference.md
    build check: production build (no dev markers)

$ detect.mjs --claim …/claim/claim.json
runtime-parity — scenario 3 (a fresh edit, checked before it is believed)
note      : the page is not loaded here — the expectation must already be written.

$ detect.mjs --site http://127.0.0.1:4389
runtime-parity — NOT RUN
one site and no saved Runtime Map: there is no standard to compare against.
```

Dev refusal, before any browser is opened (marker test with a Vite HMR client):

```
$ detect.mjs --ref 'data:text/html,<script type="module" src="/@vite/client"></script>' --build …
runtime-parity — NOT RUN
dev server refused: reference — Vite HMR client (/@vite/client). Build the site and serve the
production build (next build + next start, vite build + preview or static files). Never inspect a
dev server.                                                       (exit 2)
```

`SKILL.md` opens with the build-not-dev rule and points at `references/build-not-dev.md`.
`capture.mjs`, `watch.mjs`, `run.mjs`, `gate.mjs` and `claim.mjs` all call the same guard.

### T5.2 — scenario 1 clean and broken pairs

Clean pair — reference vs `renamed.html` (classes renamed, values identical):

```
$ run.mjs fixtures/jobs/cards-clean.json --project fixtures-run --id clean-02 --base …
reference map: …/runs/clean-02/reference.md
build map    : …/runs/clean-02/build.md
verdict   : PASS — every rule on every pair, and every driven state, matches
promotion    : none — working maps only, nothing promoted          (exit 0)
```

Broken pair — reference vs `third-card.html`:

```
$ run.mjs fixtures/jobs/cards-third-card.json --project fixtures-run --id broken-01 --base …
values    : FAIL — 10 difference(s)
    body/0/0/1/1/2 paddingTop: reference "18px", build "31px"
    body/0/0/1/1/0 height: reference "152px", build "165px"
    ...
verdict   : FAIL — 2 failing check(s)
promotion    : none — working maps only, nothing promoted          (exit 1)
```

The cause (the card's `paddingTop`) is named before the derived heights and grid row.

### T5.3 — scenario 2 gate

Confirmed map, clean site: `PASS cards-reference.md` (exit 0). A change made elsewhere — the
footer text on `/gate/unrelated.html`, outside the card grid — against a map of the same page:

```
FAIL    unrelated.md — …/report.txt
    body/0/0/2/0 text: reference "Fixture footer — one line of text.",
                       build "Fixture footer — changed elsewhere on the page."
verdict: 0 PASS, 1 FAIL, 0 REFUSED, 0 NOT RUN                      (exit 1)
```

Unconfirmed map: `REFUSED unconfirmed.md — unconfirmed map — refused as a standard` (exit 2).
Old plumbing hash: `REFUSED oldhash.md — plumbing hash map deadbeef ≠ current 0c206d58 — refused;
re-capture it, never edit it to match` (exit 2). Two confirmed maps in one directory: both checked
(`1 PASS, 1 FAIL`).

### T5.4 — scenario 3 claim, up to the gate stop

Broken edit (`card.html` card 3 padding 18px) against the written expectation of 31px:

```
runtime-parity claim — FAIL
expected: rule [data-card="3"] padding-top 31px
browser : padding-top: expected "31px", got "18px"
where   : body/0/0/1/1/2 — cards — card 3
no map written.                                                    (exit 1)
```

Changing the expectation after the check is refused: “the expectation changed after it was
written. Write a new claim; a claim is not edited to fit the result.” (exit 2)

Fixed edit (`card.html` card 3 padding 31px):

```
runtime-parity claim — PASS
expected: rule [data-card="3"] padding-top 31px
browser : padding-top = "31px"
where   : body/0/0/1/1/2 — cards — card 3
stopped — no map written. Show this to the owner and wait for their reply.   (exit 0)
```

No owner reply → `confirm` writes no map: “the owner has not confirmed. Silence is not
confirmation; record their reply and the date first.” (exit 2)

**Gate stop:** the edit is checked and the evidence is shown; no map exists. Waiting for the
owner's confirmation before `claim.mjs confirm`.

**Owner confirmed:** the owner replied "yes" on 2026-10-30. `claim.mjs confirm` then wrote:

```
runtime-parity claim — CONFIRMED
map     : developer-workspace/parity/fixtures/runtime-maps/cards-card-3.md
capture : developer-workspace/parity/fixtures/runtime-maps/cards-card-3.capture.json
scope   : body/0/0/1/1/2 — cards — card 3
owner   : 2026-10-30 (yes)
counts  : 4 nodes in the map, 52 page elements — only the edited section captured
```

The map header carries `Owner confirmed: 2026-10-30`, `Scope: body/0/0/1/1/2`, `Nodes: 4` and
`Page element count: 52`. The four nodes are the card and its heading, paragraph and link; the
rest of the page was not captured. The claim file now records the owner's reply, the date and the
map path. No whole-page map was produced.

## C6 — references rewritten; wording search

Rewritten for the rebuilt rules:

- `~/.agents/skills/runtime-parity/references/extraction.md` — body scope, every node kept, the
  75 computed rules, double-capture stability, first split, plumbing, the three map regions, and
  the list of what is deliberately not checked.
- `~/.agents/skills/runtime-parity/references/rule-extraction-procedure.md` — build-not-dev,
  front door, states, capture, pair/compare, maps, all three scenarios, the watch list, the loop,
  and the traps. The old report-a-finding contract is replaced by “a mismatch is FAIL; fix it and
  run again.”
- `~/.agents/skills/runtime-parity/SKILL.md` — opens with build-not-dev, names the three
  scenarios, the front door, the claim gate and the references. Pointers added.
- `scripts/lib/rules.mjs` — the old skill name removed from the comment.

Wording search (skill tree only):

```
$ grep -rniE 'rarely identical|acceptable|divergence|runtime-divergence|then stop|expected difference|expected divergence' .
none

$ grep -rnE '\b(3210|3211|3000)\b' .
none
```

The remaining uses of “expected” are the Watch list field and scenario 3's written expectation —
the mechanism the brief requires — not a description of a mismatch. The 3011 / 3009 mentions in
`build-not-dev.md` are the project port rulings, kept deliberately; the dev commands there are
named as what must stop. Both new references were read end to end against the brief's 4.1–4.7.


## C7 — sweep complete over the plan's scope; remainder named, not hidden

Swept (all verified clean of `runtime-divergence`, `runtime-divergence/scripts`, `3210`, `3211`, `3000`):
the truespec procedure and README, `.saa/project.yaml`, the renamed methodology profile
`runtime-parity`, the four tool profiles, `task-002..006/_lib.mjs`, `LAUNCH-001/_lib.mjs`,
ROLL-12, ROLL-13, ifedike's procedure.

- The harnesses now import `browser-attach/scripts/attach.mjs`; `REF_URL`/`BUILD_URL` are required with no
  default; `twoTabs` survives as a thin wrapper over `takeTabs` so the standing probes keep working;
  `node --check` passes on all six and an unset environment refuses with a clear message before anything runs.
- Build-not-dev in all three project procedures: `next build` + `next start` on `:3011` and `:3009`;
  `next dev` is named as refused. Retired ports no longer appear.
- The old skill name no longer appears in the truespec registry, procedures, harnesses, ROLL files or ifedike.

Search output (scope, command, exit code and the 6472 excluded `runs/` hits) is recorded verbatim in
`developer-workspace/reports/living-file-search.md`.

**Known remaining, in scope of the sweep but outside the plan's file list** — 38 living truespec files, listed
with what each imports in `openspec/tasks/runtime-parity/follow-up-sweep.md` (one open item, owner ruling
2026-10-30: names matter more than ports; bulk-rewriting unrunnable probes breaks them silently). 12 of them
name the old skill; 11 of those 12 also carry a retired port. Not claimed as clean; not silently skipped.

B14 verdict: **PASS, scoped.** Within the searched scope nothing matches; the remainder is listed by file with
its imports in the follow-up item, and the search report says so plainly.


## C8 — both old skills parked; the three pre-park checks

**1. Count of living files still saying `runtime-divergence`: 23, not zero.**
Whole of `current-project/`, history directories excluded, 60,163 files scanned (2026-10-30):

- **11 scripts**, one mention each — an import of the retired skill's `browser.mjs`:
  `truespec/developer-workspace/scripts/{colour-check,customer-check,drag-check,extract-rules,
  final-editor-check,overflow-probe,section-tab-check,settings-check,state-editor-check}.mjs`,
  `office-diff/activity/probe-theme.mjs`, `office-diff/enquiries/probe-navheight.mjs`.
  All 12 carry the pointer note in `openspec/tasks/runtime-parity/follow-up-sweep.md`:
  *old skill, see `runtime-parity`*.
- **11 dated records** (past-run outputs and closed task docs, allowed to keep the old name under the
  exclusion policy): 7 x `office-diff/*/compare-report*.txt`, `openspec/tasks/EXTRACT-001/task.md`,
  `openspec/tasks/RECON-001/RECON-001-state-editors-report.md`,
  `openspec/tasks/TASK-002/TASK-002-browser-check.md`.

So the count is **not** zero and is recorded as such; the decision was to list rather than rewrite, because
rewriting those 11 means editing unrunnable probe scripts. **Those 11 are now broken, not stale**: the
retired skill is parked at `/home/lordwhite/agentic-frameworks/archive/runtime-divergence/`, so the module
they import no longer resolves. The follow-up item says so plainly.

**2. `archive/` is outside every load path.** Load roots checked: `~/.agents/skills`,
`~/.config/opencode/skills`, `~/.claude/skills`. The archive is
`/home/lordwhitefire/agentic-frameworks/archive/`, in the repo, in none of them. Before parking, a sweep of
all three roots found **one extra location**: a symlink
`~/.claude/skills/browser-testing-with-devtools` -> `~/.agents/skills/browser-testing-with-devtools`
(that root is a symlink farm; `runtime-divergence` was not mirrored there). Moving the directory would have
left that link dangling, so the link was removed as part of the park — the archive holds the real content.
After the move: neither name appears in any load root, and no symlink anywhere resolves to either skill.

**3. No typo'd directory.** Every entry of `current-project/` was compared for edit distance 1; the only
near-identical pair is the real `test-truespec-v1` / `test-truespec-v2`. All `ath*` paths under the project
spell the project name the same way. Nothing stray was created by the failed edits, and nothing was deleted.

**Where they ended up:**
- `~/.agents/skills/runtime-divergence/` (SKILL.md, references/, scripts/) ->
  `/home/lordwhitefire/agentic-frameworks/archive/runtime-divergence/`
- `~/.agents/skills/browser-testing-with-devtools/` (SKILL.md) ->
  `/home/lordwhitefire/agentic-frameworks/archive/browser-testing-with-devtools/`
- Removed: the dangling `~/.claude/skills/browser-testing-with-devtools` symlink (nothing but a link).

Post-park checks: `~/.agents/skills` lists neither; `runtime-parity` names no path under `~/.agents` that
does not exist (`browser-attach/scripts/attach.mjs` is the one the project files import), every relative
import in its scripts resolves, and `detect.mjs --help` still runs.

**Honest mistakes this phase.** (a) Check 1's first run reported 0 hits because a `cd` in the command failed
and the grep ran in the repo root instead — a false clean. It was re-run in python with derived paths and
returned the real 23. (b) The first park attempt used `mv dir/.` and failed with "Device or resource busy";
nothing had moved, and the retry moved the directories properly. Check 2 was going to report "the link still
resolves" from that same failed run; the symlink topology was then measured directly and is what the record
above says.


## C8-addendum — count reconciliation (2026-10-30, after the owner's count check)

The owner's check found the stated split wrong. It was, and wider than that:

- The actionable set is **75 code files + 12 JSON configs**, plus 37 dated records — not "38".
  The "38" was an **undercount**: its search was scoped to `developer-workspace/` and never reached
  `openspec/tasks/TASK-005/runtime/probe-*.mjs`, `e2e/`, `lib/` or `scripts/`.
- The retired-skill split is **11 scripts + 12 dated records = 23** (I had said 12 scripts + 11 records).
- The 11 scripts are now **broken imports**, not stale names — the retired skill is parked.
- All three records (`living-file-search.md`, `follow-up-sweep.md`, this file) now carry the full lists by path.
