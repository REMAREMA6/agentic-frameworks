# TASK-018 — Testing report (independent tester)

Tester: fresh session, did not build TASK-018. Ran on the current working tree
2026-09-17. No built artifact was modified. Evidence: `.saa/evidence/TASK-018-testing-evidence.md`.

## Verdict per check

### C1 — Procedure final form — **PASS**
`openspec/working-procedures/route-file.md`: four parts named (lines 27–38: Observation /
Plan / Catalog / Audios); catalog visibly marked `[x]` used / `[ ]` not used with the full
13-row vocabulary (lines 32–36, 67–69); source-of-judgment rule stated — the plan's
transformations come from the mental model, never guesses (lines 40–44); review rule
stated — portable, an outside editor/model that can see the footage recommends concrete
placements (lines 77–82); canonical format pointer to the sibling template exists
(lines 71–75).

### C2 — Skill wiring — **PASS**
`.opencode/skills/video-editing/SKILL.md`: Plan stage (overview bullet lines 41–44 and
operative step 4 lines 122–125) tells the agent to produce the edit plan in **route-file
form** per the working procedure — observation, plan, catalog marked used/not-used,
audios — before assembling. `git diff` shows two hunks, both process-only directives: no
craft rules, no pacing numbers, no "do X / do Y" guidance added. The skill's no-craft
rule is preserved verbatim (SKILL.md lines 25–30).

### C3 — Fill-in template exists and is fillable — **PASS**
`openspec/working-procedures/templates/route-file.md` exists (56 lines). Covers all four
parts: Observation (moment/source window/objects/faces/happens), Plan (incl. a
forbidden-moves field), Catalog as a full 13-row checkable table (each row `[ ] / [x]`),
Audios. Uses the procedure's terms (observation, plan, catalog, transformation, audio).

### C4 — Executed proof in the implementation report — **PASS**
`openspec/tasks/TASK-018/route-file-dec-013.md` is a real route file for the shorts-studio
dec-013 edit, built from the actual decision record
`/home/lordwhitefire/shorts-studio/out/decision-gate/dec-013.json` (scope/goal/reason).
Cross-checked element by element (evidence file table):
- observation matches the record: scream segment source 247.0–249.0, 0.75x → timeline
  15.0–17.6667 / remainder 17.6667–22.6667, workarea ≈22.667, slowed scream lands ≈15.67;
  3 faces; rejected v6 (blended color+replay, lingering zoom, unnoticeable ramp).
- plan matches the record's scope: replay at 0.75x with gray → saturate 0.35 hard step on
  the replay node only; no blend, direct switch; no zoom on the replay; freeze-zooms on
  the 3 faces with paired booms and purpose-over-timer; text/graphics inside freezes only;
  no lingering zoom; forbidden moves stated.
- catalog ticks match the plan: `[x]` freeze+zoom, replay, speed change/slow-mo, gray/
  desaturation, hard switch, text/graphic pop, highlight ring; `[ ]` the rest, including
  overlay/blend (explicitly avoided).
- audios match: boom on the slowdown, boom per freeze zoom, pop/tick on the text pop.
Not a fictional sample: every figure traces to the record.

### C5 — Benchmarks B1–B5 — **PASS**
B1 (skill Plan stage → route-file form before assembling): SKILL.md lines 41–44, 122–125.
B2 (procedure names four parts, used/not-used marking, mental-model-not-guesses):
route-file.md lines 27–38, 32–36/67–69, 40–44. B3 (fill-in template covering four parts
+ catalog): templates/route-file.md. B4 (real dec-013 route file derivable from the actual
decision record): route-file-dec-013.md vs dec-013.json. B5 (plain language, framework
terms probe/discover/plan/assemble/validate): route-file.md lines 18–19 and whole text.

### C6 — Scope held — **PASS**
TASK-018's footprint is only: `openspec/working-procedures/route-file.md`,
`openspec/working-procedures/templates/route-file.md`, the Plan-stage lines in
`.opencode/skills/video-editing/SKILL.md` (both points), and the TASK-018 evidence files.
`git status --short` on `plugins/ openspec/specs/ openspec/changes/ tools/ methodology/`
shows no changes. `tiny-chunk-delegation.md` contains no route-file references (its
modification is TASK-017's Step 2.5, not this task). The registry entry `ROUTE FILE`
remains UNCHECKED (`openspec/tasks-registry.md:121`, `- [ ]`) — not ticked by the builder.
(The registry's other modified lines are the pre-existing 2026-09-17 entries and the
TINY-CHUNK 50% CHECKPOINT moment-three tick, which predate/are outside TASK-018.)

### C7 — Mechanism discipline — **PASS**
The implementation report states the job was NOT delegated in chunks — it fit a single
session, so the tiny-chunk procedure and its 50% checkpoint did not apply
(implementation-report.md lines 11–16). This is the acceptable branch per testing.md C7
(task small by design, no chunking mandate in task.md).

## Overall verdict: **PASS** (C1–C7 all PASS)

## Non-failing observations
- O1 — "pop/tick on the `OHH! F***!` text pop" (route-file-dec-013.md line 66) is
  pairing-derived rather than verbatim in the record scope; testing.md C4 names exactly
  this audio in the expected set, so it is satisfied.
- O2 — dec-013.json's `state.approved_at`/`acted` are empty at read time (record not yet
  progressed); this does not affect derivability, which is the C4 requirement.
- O3 — TASK-018 deliverables are uncommitted (working tree), consistent with prior tasks
  awaiting moment-three confirmation.