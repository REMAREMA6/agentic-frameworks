## Context

Owner's rebuild brief: `/home/lordwhitefire/Downloads/runtime-parity-rebuild-brief.md`. The brief decides **what** the rebuilt skill must be and how it is proven done (goals G1–G24); this design records **how** the rebuild is put together, and the open questions it settles that the brief leaves to implementation. Verified before writing: `~/.agents/skills/runtime-divergence/` (SKILL.md + `scripts/{browser,extract,run,normalize,model,compare}.mjs` + `references/`), `truespec/developer-workspace/procedures/browser-check.md` (line 7: "Comparison: none"), `truespec/developer-workspace/scripts/task-002..006/_lib.mjs` + `scripts/LAUNCH-001/_lib.mjs` (port defaults `:3210`/`:3211`, import of the old skill's `browser.mjs`), `truespec/.saa/` registries pointing at the old skill, `athletica/ROLL-12|13/browser-check.md`, `ifedike_makuo/procedures/browser-check.md`, and the screenshot skill `browser-testing-with-devtools` in `~/.agents/skills/`.

## Goals

- Rebuild the skill so parity, not divergence, is its contract: three scenarios, position-first pairing, every node and every computed rule, first-split reporting, confirmation gated maps.
- One browser procedure, shared, used by any agent.
- Projects' living files agree; nothing contradicts the skill.

## Non-Goals

- Rewriting closed reports, evidence logs or past task notes — history keeps the old name (owner ruling, 2026-10-29).
- Changing LAUNCH-001's hand-written checklist.
- Any application code in any project.
- New capture machinery where the old machinery can be reused and repaired — the old scripts are the starting point, extended only where they cannot reach (reuse before rebuild).

## Decisions

1. **Skill identity and layout.** The rebuilt skill lives at `~/.agents/skills/runtime-parity/`, with `SKILL.md`, `scripts/` and `references/` like the old one. The old folder is removed only after the new skill has run successfully in all three scenarios; between the two, both may exist so no live reference dangles. The new skill's description names "runtime parity" and its triggers ("compare", "match", "gate", "did it change").

2. **The browser layer is a skill, not a library.** `browser-attach` (`~/.agents/skills/browser-attach/`) is written first and `runtime-parity` is written against it. The keep-rules that survive from the old `browser.mjs` — attach-only, `connectOverCDP("http://127.0.0.1:9222")`, ours-check before navigating, process guard, detach in a `finally`, resize reliability — move into it; `ensureChrome()` and the launch-start-command do not. **Name recorded as `browser-attach`**; it is a plain name for "the attach-to-browser procedure", and the owner renames it on review if wanted.

3. **Runtime Map file format.** One file per page or section under `<project>/runtime-maps/`, markdown:

   ```
   # Runtime Map — <what it covers>

   Route: <url>            State: <named state>            Owner confirmed: <date or "unconfirmed">
   Captured: <date/time>            Nodes: <count>            Page element count: <count>

   ## Captured
   - NODE <path> | <tag> | <text/accessible name> | <meaningful attributes>
     - <property>: <computed value>          (one line per rule)
   - STATE <name>
     - trigger: <click/hover/resize/custom>
     - before: <node/rule snapshot id>            after: <node/rule snapshot id>
     - changed: <rule> <old> -> <new>
   ## Watch list
   - W01 | <what to check> | <what is expected> | <last result + date>
   ## Notes
   <free text, never overwritten>
   ```

   Two machine-readable siblings sit beside it when a capture is fresh (`<name>.capture.json`, the full tree) so scripts never parse markdown to compare; the file is the owner-readable face of the map. The volatile fields the old extractor zeroed (image `src`/`srcset`, count-up numbers, generated ids, timestamps) are excluded by the double-capture rule rather than by a hand list: capture the state twice, diff the two, and everything that moved is treated as unstable and excluded.

4. **Pairing.** Position in the tree is the key; tag and visible text / accessible name cross-check; `href`, `type`, `alt`, `src` corroborate. Class names, ids and selectors are never read for pairing. Pairing is computed by the script, not by the model; a disagreement between position and text is a finding, not a re-pairing. The report walks both node lists in order, reports the **first** index at which they diverge, and stops. No similarity scoring, no "best match", no fuzzy text.

5. **Cheap to run.** The comparison pipeline keeps the old shape — capture → normalize → compare — rewritten so that: normalize emits nodes with position paths and computed rules; compare pairs by position, checks counts first, then rules node by node in pair order, then state diffs; the report is capped (first split, the rules that differ on paired nodes, watch-item results, what was not run). The agent reads only the report. Whole maps never enter the model's context; where the agent must look, it reads single lines the report names.

6. **Scenario detection.** A front door in the skill (and a `detect` step in the harness) decides the scenario from inputs: two site URLs → 1; one site URL plus a map file → 2; an "I just edited X, is it right?" claim with no map → 3; one URL and nothing else → say so and only scenario 3's rule applies. Scenario 2 refuses a map whose header has no `Owner confirmed` date, and names the refusal.

7. **Scenario 3's gate.** The gate is text in the skill and a required pre-check in the harness: before loading the page, the caller's expectation is written to `<map>.expectation.md`; the harness compares the live state to that expectation; on mismatch the run ends FAIL with no map written; on success the harness prints the owner-facing evidence and **stops — no capture**. The capture command is a separate, explicit step that only runs once the owner has confirmed, and it writes only the edited scope, stamping the confirmation date into the header. There is intentionally no "auto" path from success to map.

8. **Port and tab policy.** The shared browser layer holds `pickPort()` (ask the OS for a free port, remember it for the job) and tab rules: exactly two tabs for two sites (reference, build), exactly one tab for one site, both reused; a required tab missing stops the run. Harness config files carry no port numbers — the port is printed by the run and kept for its duration.

9. **The sweep.** Living files only. truespec procedure rewritten to describe the three scenarios and the shared discipline; `_lib.mjs` files rewritten to import the shared layer and drop ports; `.saa` registries and tool profiles re-pointed; READMEs corrected; athletica ROLL-12/13 and ifedike procedures brought into agreement. After the sweep, a search for `runtime-divergence`, `runtime-divergence/scripts`, `3210`, `3211`, `3000` over living files returns nothing.

10. **Parking the screenshot skill.** `browser-testing-with-devtools` moves to `archive/browser-testing-with-devtools/` in this repo — this repo already keeps superseded material in `archive/`, the repo is git-tracked so the parked copy has history, and it is out of the folder agents read. The owner is told the location, as the brief requires.

11. **Where the change is tracked.** This repo, by owner ruling, though the artifacts it changes live in the global skills folder and three projects. Every task below names its absolute path so the Builder never has to guess where an edit lands.

## Risks / Trade-offs

- **Position pairing is brittle by design.** One split shifts everything after it. Accepted deliberately: the report stops at the first split, and the loop (fix → recheck) is the only remedy. Adding rescue matching would hide real differences — rejected.
- **Two captures per state double capture time.** Accepted; it is how a page with an animation or a live clock stops being able to fail a fixed build.
- **The old folder stays during migration.** Two skills exist briefly. The old one stops being referenced anything except its own archive note — no living reference is revived after the sweep.
- **Parked screenshot skill is one identifier away from reuse.** It lives outside the skills folder on purpose; any agent that needs it must be told, which is the point.
- **This repo tracks work that lands elsewhere.** Accepted by owner ruling; the risk is tasks referencing paths outside the repo, which the explicit absolute paths in tasks.md mitigate.

## Migration Plan

1. Write `browser-attach` (skill + scripts) and prove it against the live Chrome with no browser running-free launches attached.
2. Rebuild `runtime-parity` SKILL.md + scripts against it (capture/pair/compare/report, scenario detection, the scenario 3 gate).
3. Capture a first confirmed map end to end (scenario 3 path, on the owner's confirmation).
4. Sweep living files in truespec, athletica and ifedike.
5. Park `browser-testing-with-devtools`; remove the old skill folder.
6. Run the G1–G24 evidence suite and record every goal's evidence; produce the final report (passed / failed / NOT RUN / NOT CHECKED).
7. `openspec validate --all`; owner review of what changed.

## Open Questions

- **The watch item's checkable form.** G12 requires the next run to answer a watch item PASS / FAIL / NOT RUN. The watch line's "what to check" must therefore be a machine-drivable action plus an expectation (for example: "open the Quick view modal on the 390 layout — it fills the width"). The rebuild settles the field grammar in the skill's Watch-list section; if an item cannot be driven, the answer is NOT RUN with a reason, never a skipped one. No owner ruling needed — this is an implementation constraint the brief implies.
- **Map file granularity** — one file per *page* or per *section* when a page has many? The brief allows both ("a section, a page or a component"). The skill's rule: the file is named for the smallest unit an owner confirms; scenario 3 captures that unit, scenario 1 and 2 use whole pages. Recorded, no ruling needed.
- **None for the owner.** The brief's four open decisions were settled when the proposal was written (pairing by position, plain-text watch list, screenshot skill parked, maps in `runtime-maps/`).
