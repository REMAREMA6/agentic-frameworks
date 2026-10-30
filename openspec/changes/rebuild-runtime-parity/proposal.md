## Why

The owner rebuilds reference sites in React and needs proof that a rebuilt site matches the reference **in a browser**, because the browser's final result is the only thing a framework cannot change — source is never compared. The existing `runtime-divergence` skill finds differences, reports them, and stops: finding is not parity. Three concrete failures force the rebuild. First, the skill's own words excuse a mismatch — *"Our React output will rarely be a literal clone of hand-written HTML — that is expected"* — which an agent reads as permission to stop. Second, it needs two sites, so there is no way to run the check as a gate before pushing, and nothing stops an agent claiming "done" on code that passes while the page is broken. Third, a second skill in the same folder (`browser-testing-with-devtools`) launches its own Chrome and works from screenshots, giving any agent that reads both two opposite sets of rules. Owner's rebuild brief: `/home/lordwhitefire/Downloads/runtime-parity-rebuild-brief.md`.

## What Changes

- The old skill is rebuilt and renamed **`runtime-parity`** (`~/.agents/skills/runtime-divergence/` → `~/.agents/skills/runtime-parity/`): three scenarios picked automatically from what it is given; nodes paired by tree position with tag and text as cross-check, no rescue matching; every node kept and counts enforced against the browser's own element count; every rule on every paired node compared as a computed value; behavior recorded as before / after / what changed; the first split named and the report stops there; a mismatch is a failure and the loop continues until the maps match. **BREAKING:** the skill's name and path change, so every living reference to the old name or path moves in the same change.
- A standalone **`browser-attach`** skill carries the browser rules **once**, usable by any agent: attach to the one visible Chrome on CDP 9222, never launch, never headless, process-count guard, a free port chosen per job and held for the whole job, two tabs for two sites and one tab for one site reused every run, no screenshots. `runtime-parity` uses it and carries no copy of its rules.
- Saved maps get a format and a home: `runtime-maps/` inside the project, committed with the code, one file per page or section, its header carrying the route, the state and the **date the owner confirmed** it, a Captured part, a plain-text Watch list with a fixed field set, and a notes area the skill never overwrites. Scenario 2 refuses a map with no recorded confirmation.
- Living files are swept to agree: truespec's standing procedure `browser-check.md` (which today says *"Comparison: none"* and hardcodes `:3210` / `:3211` / "never 3000"), its harnesses (`developer-workspace/scripts/task-002..006/_lib.mjs` and `LAUNCH-001/_lib.mjs`), and its `.saa` registries that point at the old skill; athletica's `ROLL-12` / `ROLL-13` procedures; ifedike's standing procedure. Owner ruling: **living files only** — closed reports, evidence logs and past task notes keep the old name as the record of what was done under it.
- `browser-testing-with-devtools` is **taken out of the skills folder** (not relabelled) and parked in this repo's `archive/` so it is kept if another project needs it; the owner is told where it went.
- LAUNCH-001's hand-written release checklist is untouched; it stays as it is.

## Capabilities

### New Capabilities

- `runtime-parity`: the rebuilt comparison skill — the three scenarios and their automatic detection, node pairing by position (never by class, id or selector), every node and every computed rule compared, behavior as before/after/changed, first-split reporting, mismatch-is-failure, cheap-to-run reporting, and the PASS / FAIL / NOT RUN result rules.
- `browser-attach`: the one standalone browser procedure — attach-only on 9222, never launch, never headless, process guard, dynamic port choice held for the job, tab reuse and count limits, no screenshots.
- `runtime-maps`: the saved-map artifact — the `runtime-maps/` home, the Captured / Watch list / notes format, the owner-confirmation stamp that makes a map a usable standard, stable captures (twice, compare, exclude the volatile), and machine-checkable watch items.
- `parity-consistency`: the files around the skill — no competing browser rule in the skills folder, every living procedure and harness agreeing with the rebuilt skill, the rename reaching every living reference while history keeps the old name, and LAUNCH-001 standing untouched.

### Modified Capabilities

- (none) — no capability in this repo's existing `openspec/specs/` covers these skills or the projects' procedures; the rebuild lands as new capabilities here, tracked in this repo by owner ruling even though the artifacts it changes live in the global skills folder and in truespec, athletica and ifedike.

## Impact

- **Global skills folder:** `~/.agents/skills/runtime-divergence/` is replaced by `~/.agents/skills/runtime-parity/`; `~/.agents/skills/browser-attach/` is created; `~/.agents/skills/browser-testing-with-devtools/` moves to `archive/browser-testing-with-devtools/` in this repo.
- **truespec:** `developer-workspace/procedures/browser-check.md` rewritten; six harnesses under `developer-workspace/scripts/` re-pointed and stripped of port numbers; `.saa/tool-registry/` and `.saa/methodology-registry/` profiles re-pointed; READMEs corrected. Its `runtime-maps/` folder appears when the first confirmed map is captured.
- **athletica:** `developer-workspace/ROLL-12/browser-check.md` and `ROLL-13/browser-check.md` brought into agreement.
- **ifedike_makuo:** `developer-workspace/procedures/browser-check.md` brought into agreement.
- No application source code is touched anywhere, and no compared site's source is ever read into the comparison.
- The change is tracked in this repo by owner ruling; the implementation reaches the other paths by absolute location, which every artifact names explicitly.
