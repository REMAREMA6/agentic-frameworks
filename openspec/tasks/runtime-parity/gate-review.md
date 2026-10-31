# Gate review — runtime-parity rebuild (Architect, 2026-10-31)

Sources: the builder's `implementation-report.md`, the builder-run `developer-workspace/reports/evidence.md`, `developer-workspace/HANDOFF.md`, `follow-up-sweep.md`, `living-file-search.md`, the task's benchmarks B1–B15 — and my own checks below. The owner has told us the rebuild is done (2026-10-31, recorded in `todo.md` C9); this review is what the gate can stand behind.

## What I verified myself

- `~/.agents/skills/runtime-parity/` and `~/.agents/skills/browser-attach/` exist with SKILL.md, scripts and references; `runtime-divergence` and `browser-testing-with-devtools` are gone from the skills folder; both are parked in this repo's `archive/`.
- The new skill's **code** (`SKILL.md`, `references/`, `scripts/`) contains no old name, no port literal (`3210`/`3211`/`3000`), and no excuse-wording ("rarely", "expected", "acceptable" appear only as the gate's own result language: "expected, browser showed, where to look" — correct usage).
- `openspec validate --all` re-run here: **17 passed, 0 failed**.
- Commits exist and are scoped (`ff5fb4f`, `4f156b7`, `7b3b541`, then the two handoff commits), none pushed; `current-project/` trees untouched by deletions.

## What the builder's evidence supports

The build is real, not paperwork. Its own evidence is specific and, where I could check, consistent:

- **B1–B3 (browser layer)** — attach-only proven by a dead-port run that stops and creates nothing, process counts before/after identical, tabs created once and reused, `pickPort()` holding a port per job.
- **B4–B8 (comparison)** — the Bootstrap-vs-Tailwind fixture pair, first-split naming, every-node coverage, computed-value comparison, repeated-node colour changes caught.
- **The mixed-content bug** — the first "identical" verdict on a differing page was caught, root-caused (`lib/stable.mjs` recorded text only on leaves), fixed, and locked with a regression fixture pair. A run that finds and fixes a real defect in its own method is the strongest evidence in the file.
- **The live run** on athleica's home page: PASS on the identical pair, FAIL with first split named on deliberate mismatches, the gate REFUSING an unconfirmed map, the claim flow stopping without a map.
- **B10's honesty** — the builder records that it set a confirmation date itself and states plainly this was wrong and proves only the plumbing, not the human gate. That is the right record.

## What is not done — honestly, not hidden

1. **There is no independent testing report.** The bar at the foot of this repo's registry requires an implementation report **and** an independent testing report that agree. Every check C1–C10 is builder-run. `testing.md` (checks 1–15, covering G1–G24) exists unrun.
2. **B10's human gate has not been exercised on a live page.** No confirmed map from the build may serve as a standard; the real athleica map needs the owner's own confirmation.
3. **The real athleica check is blocked.** `athleica/athletica/rollout/src/app/product/[slug]/page.tsx:45` has a pre-existing `TS2352` (commit `8e46822`), so `next build` fails and the live run ran on a copy under `~/parity-run/` with `ignoreBuildErrors`. The copy is byte-identical in `page.tsx` — but the real build has not been proven.
4. **The sweep is not finished (B14, scoped).** 75 code files (11 of them importing the now-parked skill's `browser.mjs` — broken imports, not stale) and 12 JSON configs under truespec remain, as one open item in `follow-up-sweep.md` (owner ruling: list, don't bulk-rewrite unrunnable probes).
5. **`todo.md` leaves checkpoints C2, C3, C4, C6, C7, C8 unticked** even though the report treats those phases as done — a bookkeeping gap, not a work gap, but it reads badly next to C5/C9 ticked.

## Two findings of my own at this gate

**F1 — One root cause, two misplaced writes (the owner corrected the first draft of this finding).**
The run directory is resolved from **`process.cwd()`** — `scripts/lib/rundir.mjs` line 22 — so a job's run tree lands wherever the command happened to be standing. Both of these came out of that:

- **Yesterday 2026-10-30, six runs (~78 MB), inside the ifedike project but at a doubled path** — `/home/lordwhitefire/current-project/ifedike_makuo/developer-workspace/scripts/developer-workspace/parity/ifedike_makuo/runs/` (the job ran with cwd = the project's `scripts/` folder, and the `developer-workspace/parity/…` suffix appended itself under it).
- **Today 2026-10-31, nine runs (~112 MB), inside the deployed skill** — `~/.agents/skills/runtime-parity/developer-workspace/parity/ifedike_makuo/runs/` (cwd = the skill folder). Every agent reading the skill reads this.

**All 27 map files across both trees read `Owner confirmed: unconfirmed`** — these are run artifacts, not standards. The runs appear in no report, the evidence file or the handoff. Fix: anchor the destination to the job's project root (or a required `--workdir`), never to cwd; refuse to write inside the skill folder; then move the project copy to a sane project path and delete the skill copy — after deciding which copy is the record. The `--workdir` override exists; the default is the defect.

**Owner ruling, 2026-10-31: this is the intended behaviour, not a defect.** "It saves where it stands" is the way the owner wants it — the run tree follows the directory you run from. F1 is downgraded from a defect to a **rule of use**: do not run a job from inside the skill folder, or accept that the run tree is written there. The code stays as it is. One cleanup call remains and is the owner's: the ~112 MB of today's runs sitting inside the deployed skill are duplicated effort inside the tool every agent reads — recommend deleting it and keeping the ifedike project copy as the record; the doubled `scripts/developer-workspace/…` path in the project is equally fine under the ruling and may stay.

**F2 — No `runtime-maps/` exists in any project.** truespec, athleica and ifedike each have none. The map placement rule (maps live in the project, committed with the code; scenario 2 reads them there) is proven only on fixtures inside this repo's task folder. The ifedike runs that did land in its workspace sit at the doubled path above and hold unconfirmed run artifacts — not the project's committed standard. G24 is proven on fixtures, not on a project.

## The tick decision is the owner's

Per the registry's bar and the brief's own definition of done, I have **not ticked RTP-01 to RTP-07**. The work is built and honestly evidenced; what stands between it and a clean tick is the independent pass, the human gate, the blocked real build, and the sweep remainder. The owner may overrule the bar — as entries 9–12 were settled, ticked on the owner's authority with the untested behaviour named — or run the independent pass first. Either way the record above stands, and F1/F2 need fixing regardless: they are cheap, and F1 will silently pollute the skill again on the next run.

## CLOSED 2026-10-31 — the owner's word

The owner has **used the rebuilt skill live in the ifedike_makuo project and is satisfied**, and instructed the task closed. That is the confirmation the gate exists to require, given by the person it belongs to. **All seven RTP entries are ticked on the owner's authority**; the record above stands as what the tick does not claim. The change is archived (`openspec/changes/archive/2026-10-31-rebuild-runtime-parity/`) and its four capability specs were synced into `openspec/specs/` — `runtime-parity`, `browser-attach`, `runtime-maps`, `parity-consistency` — with `openspec validate --all` passing. **What remains open, owned by the next work, not by this tick:** the 75-code-file + 12-config sweep in `truespec` (`openspec/tasks/runtime-parity/follow-up-sweep.md`), the real athleica build behind its pre-existing `TS2352`, the optional independent testing pass, and the cleanup call on the runs parked inside the deployed skill.
