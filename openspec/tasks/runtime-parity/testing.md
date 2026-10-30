# runtime-parity — Testing Task

You are testing a rebuild you did **not** do. The builder rebuilt the old `runtime-divergence` skill as **`runtime-parity`** — a comparison skill where a mismatch is a failure to fix, not a finding to report — wrote the browser procedure once as a standalone skill (**`browser-attach`**), gave saved maps a format and a home (**`runtime-maps/`** in each project), gated scenario 3 on the owner's confirmation, swept the living files so nothing contradicts the new rules, retired the old skill, and parked the screenshot skill out of the skills folder.

Work from this testing task, the implementation report, the actual files, and — where it helps — the owner's brief (`/home/lordwhitefire/Downloads/runtime-parity-rebuild-brief.md`). Form your own expectation before you read the builder's result; check what the files and the runs actually do, not what the report says they do. Every check ends **pass**, **fail** or **NOT RUN** — a NOT RUN is never a pass and needs its reason recorded.

The goals are numbered G1–G24 in the brief; the checks below cover all of them. The decisive ones are Check 1 (no launch), Check 2 (tabs and ports), Check 4 (pairing), Check 5 (every node), Check 6 (values not names), Check 9 (the gate), Check 10 (the confirm rule), Check 11 (living-file cleanliness) and Check 12 (the old and the screenshot skills are actually out).

## Checks — run each and record pass/fail with evidence

**Check 1 — the browser layer attaches, never launches (G19).** Read `~/.agents/skills/browser-attach/SKILL.md` and its scripts. With **no Chrome on 9222**: the skill stops with a clear message and **launches nothing** (count processes before and after — the count is unchanged, no new profile directory appears). With the owner's Chrome running: it attaches, confirms the browser is ours (automation marker present, no `Headless` in the UA) before navigating, detaches at the end, the window and its tabs stay open, and the Chrome process count is identical before and after. A headless browser is refused. **No screenshot file is created anywhere in any run** — search the likely output locations and the repo's working dirs for image files the run could have produced.

**Check 2 — tabs and ports (G17, G18).** Two sites: run the skill several times and confirm the **same two tabs** are reused (reference and build) and no third tab is ever opened. One site: the **same one tab** is reused every run. Remove a required tab and confirm the run stops with a named message rather than opening a new one. Search the new skill files and every swept living file for a written site port — **nothing**. Occupy a port a previous job used, run again, and confirm it picks a **free** port, names it, and keeps that port for the whole job. `9222` is the only fixed number and appears only as the CDP port.

**Check 3 — the browser skill is standalone (G20).** Another agent can use `browser-attach` with no parity work in scope: its files describe the browser procedure only, with no comparison instructions folded in. `runtime-parity` names `browser-attach` as its browser procedure and carries **no second copy** of the browser rules — grep the parity skill for any attach/launch/tab/port rule that belongs to the browser layer.

**Check 4 — pairing uses only stack-independent facts (G2).** Run a pair of sites built on completely different stacks (one Bootstrap, one Tailwind, ideally the same page). The pairing succeeds, and the report cites **no class name, id or selector** as the basis for any pairing. Where position and text disagree for a node, the report marks it a failure. There is no similarity scoring, fuzzy match or re-pairing anywhere: a node that exists on both sides but in a different place (a modal inline in the reference, at the end of the build's document) is reported as a real difference, not smoothed over.

**Check 5 — every node is kept, counts are enforced (G3, G4).** A page with wrapper elements and framework elements is captured: the map reports **every** wrapper — and script, style and meta elements too — and the map's node count equals the browser's own count of elements on the page (take the browser's count yourself; do not take the report's word). A build with one node removed fails, and the report **names the first point the trees split** and stops there — nothing after it is offered as evidence. A build with one extra wrapper fails the same way.

**Check 6 — every rule, as computed values (G5, G6).** On a card grid, change one style rule on the **third** card in the build: the report catches it and names that card. Change only class names in the build, keeping every computed value identical: the check **passes**. Change one computed value while every name stays the same: the check **fails**, and the failure cites the paired nodes, the rule, the reference value and the build value.

**Check 7 — behavior is what changed (G7).** Break a hover or click effect in the build while leaving the control in place: the report shows what the effect changed in the reference and what did **not** change in the build. "The click worked" never appears as a verdict on its own.

**Check 8 — mismatch is failure, first split is named (G8, G9).** Introduce two differences into a build: the report points to the **earlier** one first. A run that ends in a mismatch ends **FAIL** — not a summary, not a report that leaves the verdict ambiguous. Read the skill's text end to end and confirm no sentence calls divergence "expected", "rarely identical" or "acceptable" — the old excuse-wording is gone, not edited around.

**Check 9 — the three scenarios behave differently without being told (G10, G13).** Hand the skill two sites, then one site with a saved map, then a fresh unconfirmed edit — three different, correct behaviors, with no scenario named in any prompt. The scenario 2 gate covers the **whole site** the map covers: an unrelated change made elsewhere on the site is caught. A map with no recorded owner confirmation is refused as the standard, by name. One site and no map: the skill says so plainly and produces nothing except through the confirm rule.

**Check 10 — the gate: no map before the owner confirms (G14, G15, G16).** This is the heart of scenario 3. A deliberately broken edit must be reported **failed** with **no map file created**, even when the project's test code passes (run the project's own tests beside this to prove the contrast). An unbroken edit: the three-part evidence is shown — what was expected, what the browser showed, where the owner can look — and the run **stops**; no map. A run where the owner has not replied produces no map at all. Only after the owner confirms does a map appear, and it covers **only the edited section**, with the confirmation date in its header. Check there is no automatic success→map path anywhere in the skill or scripts.

**Check 11 — living files are clean, history is kept (G23, and the rename ruling).** Search every living file — the new skills, truespec's procedure and harnesses, truespec's living `.saa` registries and READMEs, athletica's ROLL-12/13 procedures, ifedike's procedure — for `runtime-divergence`, `runtime-divergence/scripts`, `3210`, `3211`, `3000`: nothing is found. Read truespec's `browser-check.md`: no "Comparison: none", ports chosen not written, the three scenarios stated, pointers to the new skill paths. Read any closed report or evidence file that names the old skill: it still names it — history was not rewritten. LAUNCH-001's checklist is untouched.

**Check 12 — the old and the screenshot skills are actually out (G23).** `~/.agents/skills/browser-testing-with-devtools/` is **absent** from the skills folder (not renamed, not relabelled) and present at its parked location; the owner was told where. `~/.agents/skills/runtime-divergence/` is gone. `~/.agents/skills/runtime-parity/` and `~/.agents/skills/browser-attach/` are present with SKILL.md, scripts and references all resolving — no path any file names points at something that does not exist.

**Check 13 — the maps (G11, G12, G21, G24).** Open a map file: header with route, state and owner-confirmation date; Captured part; Watch list as plain lines with the same fields every time (ID, what to check, what is expected, last result); notes area at the bottom. Add a watch item and a note, then re-capture: both survive **byte-for-byte** while the Capture refreshes. The next run answers the new item PASS, FAIL or NOT RUN **with evidence** (not an answer alone). On a page with a running animation or a changing timestamp, a fixed build does not produce a false failure. Maps live in the project's `runtime-maps/`, one file per page or section, committed with the code.

**Check 14 — cheap to run, and one word per check (G22, section 9).** A full run's visible output is a short report; the agent never reads a whole map or tree into its context to use the skill (check the skill says so and the scripts behave so). Every check ends PASS, FAIL or NOT RUN; a NOT RUN carries a reason; every FAIL carries paired nodes, rule, reference value, build value; anything that could not be checked is listed as not checked, not silently omitted.

**Check 15 — validation.** `openspec validate --all` still passes in this repo.

## How you know it passed

- **Checks 1, 2, 3, 11, 12** are the discipline set: one live browser, attach-only, tabs reused, no ports written, nothing contradictory in the living files, and the two retired skills actually retired.
- **Checks 4, 5, 6, 7, 8** are the comparison set: pairing without names, every node kept, every computed rule, behavior as what changed, mismatch as failure with the first split named.
- **Checks 9, 10, 13** are the scenario set: three scenarios auto-picked, the confirm gate real, the maps trustworthy and watch items answered.
- **Checks 14, 15** finish the brief's own bar: cheap, honest output, and validation clean.

A run is **done** only when the brief's definition of done is met: every goal G1–G24 has its evidence **recorded** (this file's checks are how that evidence gets produced), the old skill's text excuses nothing anywhere, section 8 of the brief is resolved and the owner was told what changed, the skill runs in all three scenarios unprompted, the browser skill works alone for another agent, and a final report lists what passed, failed, was NOT RUN and was NOT CHECKED. **The owner decides when it is done — not the builder, and not you.**

## What to write in your report

Per check: pass / fail / NOT RUN, the reason for any NOT RUN, and the evidence you actually saw (paths, process counts, tab counts, port search output, the report text a FAIL produced, hashes or before/after contents for the watch list and notes, the search output over living files). Name anything you found that is weaker than the benchmark says, and anything you could not check — an unchecked item is recorded, never assumed. End with the final verdict: what passed, what failed, what was NOT RUN, what was NOT CHECKED.

## Where to save your report (IMPORTANT)

```
/home/lordwhitefire/agentic-frameworks/openspec/tasks/runtime-parity/testing-report.md
```
