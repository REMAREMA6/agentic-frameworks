# runtime-parity — Implementation Task (the whole rebuild)

You are rebuilding the owner's browser-comparison skill. The owner rebuilds reference sites in React and needs proof the rebuilt site matches the reference **in a real browser** — the browser's final result is the only thing that counts, so source is never compared. The old skill (`runtime-divergence`) finds differences, reports them and stops, and its own words call divergence "expected". This rebuild makes it **`runtime-parity`**: parity means equal, so a difference is a failure to fix, not a finding to report, and the work does not finish while a mismatch remains.

The owner's brief is at `/home/lordwhitefire/Downloads/runtime-parity-rebuild-brief.md` — read it; it is the intent, and this task converts it. The architecture (what must exist and why) is decided and lives at `openspec/changes/rebuild-runtime-parity/` (proposal, four specs, design, tasks). **You choose the how and tell the owner what you chose.** Where the brief's own stop-rules apply — a pairing rule that fails on a real pair in a way the brief does not cover, or any conflict between the brief and a rule you find in the project — stop and ask the owner; do not guess.

Owner rulings this build must keep: both athletica and ifedike_makuo procedures are in scope; the rename touches **living files only** (closed reports, evidence logs and past task notes keep the old name as history); this repo tracks the change although the artifacts live in the global skills folder and in the projects.

## What to do — exact scope, in order

### 1. Write the shared browser skill first — `~/.agents/skills/browser-attach/`

Every other part reads it, so it lands first and proves itself before anything leans on it.

- `SKILL.md`: attach to **one** visible Chrome already listening on CDP **`:9222`** — the only fixed number anywhere. Never launch a browser; if none is attached, **stop and say so**. Never headless; confirm the browser is ours (automation marker present, no `Headless` in the UA) before navigating. Count Chrome processes before and after; the count must not go up. Detach in a `finally`, leaving the window and its tabs open. No screenshots, ever. Tabs: **two sites = exactly two tabs** (reference, build), **one site = exactly one tab**, both reused every run, never added; a missing required tab stops the run with a message. Ports for the served sites: **no number is written** anywhere; check which ports are taken, pick a free one, hold the chosen port for the whole job. The skill describes the browser procedure only — nothing about comparing anything — and any agent can use it alone.
- Scripts: move the still-valid pieces of the old `~/.agents/skills/runtime-divergence/scripts/browser.mjs` into it (attach, ours-check, guard, reliable resize, detach). `ensureChrome()` and the launch/start-command path **do not come across** — the old project rule was always the stricter attach-only variant; the new skill makes that the rule. Add the free-port picker.
- Prove it live: with no Chrome on 9222 it stops and creates nothing; with the owner's Chrome it attaches, drives nothing, detaches, and the process count is unchanged.

### 2. Rebuild and rename the comparison skill — `~/.agents/skills/runtime-parity/`

Write the new skill against `browser-attach` (it names it as its browser procedure and carries **no copy** of the browser rules). The old folder stays on disk until section 7 — no new reference points at it, but nothing dangles either.

- `SKILL.md`:
  - **Three scenarios, picked automatically** from what it is given: two sites → scenario 1 (map the reference fully, build to match, compare the two maps, loop until they match); one site plus a saved map → scenario 2 (the before-pushing gate: whole site against the map); an agent's fresh unconfirmed edit with the claim it works → scenario 3. One site and no map → say so plainly, and only scenario 3's confirmation rule can produce anything.
  - **Maps are compared, not sites.** Scenario 1 captures one Runtime Map per site, the same way, and compares the two files; the report names both.
  - **Pairing.** Nodes pair by place in the tree — nothing else is a key. Tag and visible text / accessible name cross-check the pair; `href`, `type`, `alt`, `src` corroborate. Class names, ids and selectors **never** enter pairing. Where position and text disagree, that disagreement is itself a failure to report. **No rescue matching**: when an extra or missing node splits the tree, the report names the **first** split and stops there. A node rendered in a different place (a modal inline in the reference, at the end of the build's document) is a real difference to fix, not a pairing problem. If you find a better way that still uses only stack-independent facts, propose it to the owner before using it.
  - **Keep every node.** Nothing dropped: wrappers, framework elements, single-child elements, script / style / meta. The map's node count equals the browser's own count of elements on the page. Fewer nodes than the reference has failed — never an acceptable "framework difference".
  - **Every rule on every paired node**, repeated nodes (cards, list items, gallery images) included, compared as **computed values**, never names.
  - **Behavior** means what changed: for hover, click, resize and any other trigger, record the page before, the page after, and the diff. "The click worked" is never a verdict.
  - **A mismatch is a failure and the loop continues.** Nothing in the skill's text calls divergence "expected", "rarely identical" or "acceptable". A run ending in a mismatch ends **FAIL**.
  - **Cheap to run.** Scripts do the heavy work; the agent's visible output is a short report; no whole map or tree is read into the agent's context.
  - **Result rules.** Every check ends PASS, FAIL or NOT RUN. NOT RUN is never a pass and carries a reason. Every FAIL carries evidence: which paired nodes, which rule, the reference value, the build value. Anything that cannot be checked is listed as not checked, never left out.
  - Delete the old excuse-wording everywhere it survives ("Our React output will rarely be a literal clone of hand-written HTML — that is expected").
- Scripts (reuse before rebuild — the old `extract` / `normalize` / `run` / `model` / `compare` pipeline is the starting point, extended only where it cannot reach): capture with **position paths**, computed rules, visible text / accessible name, the allowed attributes; **capture every state twice** and exclude whatever moved between the two captures (animations, generated ids, timestamps) so it cannot cause a false failure; pair by position; compare counts → every rule on every pair in order → state diffs; stop at the first split; print the short report. The pairing and comparing is done by scripts, never by the model.
- Rewrite `references/` (the extraction and rule-extraction procedure) to the rebuilt rules: every node kept, computed values only, double-capture stability, first-split behavior.

### 3. Runtime Maps — the saved-map artifact

- One file per page or section under the project's `runtime-maps/`, committed with the code, named by what it covers. Header: the route, the state, and the **date the owner confirmed the map**.
- Two parts plus notes: the **Captured** part (every node, every rule, every state, the behavior changes — written by the machine from the real runtime) and the **Watch list** (the owner's own items, plain text, one line per item, the same fields every time: an ID, what to check, what is expected, the last result), and a free-text notes area at the bottom.
- The skill refreshes the capture and the results; it **never overwrites** the owner's watch-list items or notes. Watch items are machine-checkable (an action plus an expectation) and next run answers PASS, FAIL or NOT RUN with evidence — an item that cannot be driven gets NOT RUN with a reason.
- A map is taken only from a state already confirmed working, and only of the scope the edit covered (a section, a page, a component — not the whole site by default).
- Scenario 2 uses only maps whose header records the owner's confirmation; an unconfirmed map is refused as the standard, by name.

### 4. Scenario 3's gate — an agent's own claim

- Before looking, the agent writes down what it expects; it loads the result in the real browser and checks the page against that expectation.
- It does not work → **no map exists**; the agent says plainly that it failed, fixes it, checks again.
- It works → the agent shows the owner short evidence (what it expected, what the browser showed, where the owner can look) and **stops**. It does not call the work done.
- **Only after the owner confirms** is the map captured, and only of what changed.
- Silence is not confirmation. The agent's own success is not confirmation. There is no automatic path from success to map — the capture is a separate, deliberate step.

### 5. Sweep the living files so nothing contradicts the skill

- `truespec/developer-workspace/procedures/browser-check.md` — rewritten: no "Comparison: none", no fixed-port section, the three scenarios and the shared discipline named, pointers to the new skills.
- truespec harnesses — `developer-workspace/scripts/task-002/_lib.mjs`, `task-003`, `task-004`, `task-005`, `task-006`, and `scripts/LAUNCH-001/_lib.mjs`: no written port, import the shared browser layer by its new path, attach-only kept. **LAUNCH-001's checklist itself stays as it is.**
- truespec living registries re-pointed to the rebuilt skill: `.saa/tool-registry/profiles/{rd-compare,rd-browser,rd-extract,independent-census}/profile.yaml`, `.saa/methodology-registry/profiles/runtime-divergence/profile.yaml`, `.saa/project.yaml`, `developer-workspace/README.md`. Closed evidence, plans, decisions and task notes are history — left unchanged.
- `athletica/athletica/developer-workspace/ROLL-12/browser-check.md` and `ROLL-13/browser-check.md` brought into agreement; `ifedike_makuo/developer-workspace/procedures/browser-check.md` the same.
- Prove it: a search of the living files for `runtime-divergence`, `runtime-divergence/scripts`, `3210`, `3211`, `3000` returns nothing. Record the search output.

### 6. Retire the old, park the screenshot skill

- Move `~/.agents/skills/browser-testing-with-devtools/` **out of the skills folder** to `archive/browser-testing-with-devtools/` in this repo — out of the folder an agent reads, kept if another project needs it. **Tell the owner the exact location.**
- Remove `~/.agents/skills/runtime-divergence/` — only after sections 1–5 pass, and only with no living reference pointing at it.

### 7. Evidence suite, and the record of it

- Run the brief's G1–G24 suite (benchmarks B1–B15 below) and record **each goal's evidence** — what was run, what was seen. A goal is met only when the evidence exists; "it should work" is not evidence.
- Write the final report listing what passed, what failed, what was NOT RUN and what was NOT CHECKED. The owner decides when the rebuild is done — you do not declare it.
- `openspec validate --all` still passes.

## Do NOT touch

LAUNCH-001's hand-written checklist. Any application's source code, in any project. Closed reports, evidence logs, past task notes and the archived `.saa` records — history keeps the old name and is not rewritten. Screenshots: none anywhere, at any step. The owner's own browser, its tabs and its windows. No project is left pointing at a path that no longer exists — every file that moved is re-pointed first.

## Where to save your report (IMPORTANT)

```
/home/lordwhitefire/agentic-frameworks/openspec/tasks/runtime-parity/implementation-report.md
```

State, per section 1–7: what was built (paths), what the choice was where the brief left the how open, the evidence per benchmark B1–B15, every living file changed with its absolute path, where the screenshot skill was parked, what was removed, and the validate result.

## Benchmarks

- **B1** — with no Chrome on 9222 the browser skill stops with a clear message and creates no process; with the owner's Chrome it attaches, proves it is ours, detaches, and the Chrome process count is identical before and after.
- **B2** — a two-site run reuses exactly the same two tabs and never opens a third; a one-site run reuses the same one tab; a missing required tab stops the run with a named message.
- **B3** — with the port a previous job used already taken, the skill picks a free one, names it and keeps it for the whole job; a search of living files finds no written site port.
- **B4** — a reference built with Bootstrap against a build built with Tailwind pairs successfully, and no pairing in the report is justified by a class name, id or selector; where position and text disagree for a node, that disagreement is reported as a failure.
- **B5** — a build with one node removed fails and names the first point the trees split; a build with one extra wrapper fails too; a page with wrapper elements still reports every wrapper, and the map's node count equals the browser's own element count.
- **B6** — with a style changed on the third card of a grid, the report catches it and names that card; a build that renames classes but keeps every computed value passes; a build that changes one computed value but keeps every name fails, and the failure cites the paired nodes, the rule, the reference value and the build value.
- **B7** — with a hover or click effect broken while the control remains, the report shows what changed in the reference and what did not change in the build.
- **B8** — a build with two differences reports the earlier one first; a run that ends in a mismatch ends as FAIL, and no text in the skill calls divergence expected, rarely identical or acceptable.
- **B9** — two sites, one site with a map, and a fresh unconfirmed edit produce three different correct behaviors without anyone naming a scenario; the scenario 2 gate catches an unrelated change made elsewhere on the site; an unconfirmed map is refused as a standard by name.
- **B10** — a deliberately broken edit is reported as failed with no map file created, even when the project's test code passes; an unbroken edit prints the three-part evidence and stops with no map; a run where the owner has not replied produces no map; after the owner confirms, a map exists covering only the edited section with the confirmation date in its header.
- **B11** — adding a watch item to a map and re-capturing leaves the item and the notes area untouched, and the next run answers the item PASS, FAIL or NOT RUN with evidence.
- **B12** — a page with a running animation or a changing timestamp does not cause a false failure against a fixed build.
- **B13** — another agent can use the browser skill with no parity work in scope, and a full run's visible output is a short report — no whole map or tree is read into the agent's context.
- **B14** — after the sweep, the living-file search returns no old name, old script path or written port; the screenshot skill is out of the skills folder and the old skill's folder is removed, with both new park and removal locations reported; the closed reports still name `runtime-divergence` as history; LAUNCH-001 is unchanged.
- **B15** — `openspec validate --all` passes, and the final report exists listing what passed, failed, was NOT RUN and was NOT CHECKED.
