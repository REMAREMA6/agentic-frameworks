# Handoff — runtime-parity rebuild

**Status: the rebuild is done.** The owner called it done on 2026-10-31. This file is the
starting point for whoever picks up the *next* work: the live athleica check, or the follow-up sweep.

**Architect's closing note, 2026-10-31:** the owner has since **used the rebuilt skill live in the
ifedike_makuo project and is satisfied** — item 3 below (B10's human gate) is therefore **closed** by the
person it belonged to. All seven RTP entries are ticked in `openspec/tasks-registry.md`; the change is
archived at `openspec/changes/archive/2026-10-31-rebuild-runtime-parity/` and its four capability specs now
live in `openspec/specs/`. The record of what the tick does **not** claim — no independent testing pass, the
real athleica build still blocked by the `TS2352`, the 75+12 sweep remainder — is kept in the registry entry
and in `openspec/tasks/runtime-parity/gate-review.md`. The ~112 MB of today's runs inside the deployed skill
is a cleanup call, not an issue: the owner ruled "saves where it stands" is intended.

## 1. What exists, and where

| thing | path |
|---|---|
| the skill | `/home/lordwhitefire/.agents/skills/runtime-parity/` |
| the browser procedure | `/home/lordwhitefire/.agents/skills/browser-attach/` |
| the two old skills, parked | `/home/lordwhitefire/agentic-frameworks/archive/{runtime-divergence,browser-testing-with-devtools}/` |
| the task, plan, todo | `openspec/tasks/runtime-parity/{task,plan,todo}.md` |
| evidence, C1 → C10 | `developer-workspace/reports/evidence.md` |
| the final report | `openspec/tasks/runtime-parity/implementation-report.md` |
| the search + what remains | `developer-workspace/reports/living-file-search.md` |
| the open sweep item | `openspec/tasks/runtime-parity/follow-up-sweep.md` |
| fixtures | `openspec/tasks/runtime-parity/fixtures/` |
| the live-run scratch copy | `~/parity-run/` (two builds, two servers, throwaway) |

Three commits, all path-scoped, none pushed: `ff5fb4f` (skill + sweep + parks), `4f156b7`
(mixed-content fix + live run), `7b3b541` (implementation report).

## 2. Open work, in order

1. **Fix the TypeScript error, then run the real check.**
   `/home/lordwhitefire/current-project/athletica/athletica/rollout/src/app/product/[slug]/page.tsx`
   line 45: `TS2352` casting `URLSearchParams` to `Record<string, string>` (commit `8e46822`, pre-existing).
   The live test ran on a copy under `~/parity-run/` for this reason. Once the real app builds,
   `next build` + `next start -p 3011` and run the four live checks in `evidence.md` §C10 against
   the real page. **You** confirm the map — the agent must not.
2. **The follow-up sweep** — `follow-up-sweep.md`. 75 code files + 12 JSON configs under
   `truespec` still import the parked skill (those imports are broken, not just stale) or hardcode
   retired ports. The owner ruled: list, don't bulk-rewrite unrunnable probes.
3. **B10's human gate** — only the owner can close it.

## 3. Rules that must not be broken

- **Build, never dev.** `next build` + `next start` (Vite: `vite build` + preview). `next dev` is
  refused by name in the front door and in every capture path. Never stabilise a dev server into a map.
- **Two maps, never two live sites.** A mismatch is **FAIL** to fix, then re-run. NOT RUN is never a
  pass and always carries a reason.
- **Only the owner confirms a map.** A map without a confirmation date is REFUSED as a standard.
  In the live test the agent set its own date and that was recorded as the rule being broken — never
  repeat it.
- **Browser discipline:** attach only, the one Chrome on `:9222`, at most two owned tabs
  (`ref`/`build`, one for a one-site job), never a third, never the owner's tabs, no screenshots,
  process count must not go up before → after.
- **No written site ports.** Pick with `pickPort()`, name it, hold it for the job.
- **A claim is not edited to fit a result.** The expectation hash refuses it.

## 4. Traps the next session will hit

- **Type absolute paths from a variable or `~`, never by hand.** In this session a recurring single-character
  slip in the home directory and the athletica path caused several failed edits, one false-clean check,
  and one bad line in a report. Derive paths (glob, `expanduser`) and verify with a real read.
- **`claim.mjs` expectations take a CSS selector**, not a body path: `rule h1 font-size 30px`, not
  `rule body/1/0/1/0 …`. A path gives a NOT RUN with a CSS-parse message.
- **`gate.mjs` flags** are `<site-origin> <maps-dir-or-map.md> [--plumbing …] [--workdir …]` —
  there is no `--id`.
- **`run.mjs` needs `--project <name>**.
- **A rebuild does not update a running `next start`** — kill the port listener and restart, or the new
  content is invisible (it produces a false PASS).
- **The fixture server picks its own port** (`node serve.mjs` in `fixtures/` prints it).
- **The capture does not cover** `<head>`, typed input values, pseudo-elements, closed shadow DOM,
  iframes, SVG internals, canvas, real paint order, loaded fonts, scroll/focus/storage. Those belong on a
  Watch item. Full list: `evidence.md`, "The capture's coverage".
- **Mixed-content text** (a heading with an inline child) is covered since the `stable.mjs` fix —
  regression pair: `fixtures/reference/mixed.html` vs `fixtures/variants/mixed-inline-heading.html`.
  If you touch `lib/stable.mjs`, re-run that pair.

## 5. Everyday commands

```bash
# front door — prints the scenario from the inputs
node ~/.agents/skills/runtime-parity/scripts/detect.mjs --ref URL --build URL
node ~/.agents/skills/runtime-parity/scripts/detect.mjs --site URL --maps runtime-maps/
node ~/.agents/skills/runtime-parity/scripts/detect.mjs --claim claim.json

# scenario 1 — two sites, one run directory
node ~/.agents/skills/runtime-parity/scripts/run.mjs job.json --project NAME

# scenario 2 — gate a site against its confirmed maps
node ~/.agents/skills/runtime-parity/scripts/gate.mjs http://host/ runtime-maps/

# scenario 3 — write the claim first, then check
node ~/.agents/skills/runtime-parity/scripts/claim.mjs check claim.json
node ~/.agents/skills/runtime-parity/scripts/claim.mjs confirm claim.json --maps runtime-maps/
```

## 6. If you only remember one thing

The skill's value is that it says **FAIL** and keeps going until the trees match, and that the owner —
not the agent — says when a standard is real. Everything else is plumbing.
