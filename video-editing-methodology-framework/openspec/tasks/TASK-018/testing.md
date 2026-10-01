# TASK-018 — Testing: Route file

This is the testing task for TASK-018. It is written to be handed to a separate
tester session that did not do the building. The tester runs a fresh checkout /
clean go, executes the checks below, records evidence, and reports PASS/FAIL per
check with the evidence named.

The tester must not modify any built artifact. Record all evidence, then produce
the testing report.

## What was built (scope of this test)

TASK-018 makes the route file real: the working procedure
`openspec/working-procedures/route-file.md` is refined to final form (the four
required parts, the catalog marked used/not-used, mental-model-not-guesses,
review rule, template pointer); the video-editing skill's Plan stage
(`.opencode/skills/video-editing/SKILL.md`) tells the agent to produce the edit
plan in route-file form; a fill-in template
`openspec/working-procedures/templates/route-file.md` exists; and the
implementation report contains an executed route file for the shorts-studio
dec-013 edit built from the actual decision record.

## Checks

### C1 — Procedure final form

- Read `openspec/working-procedures/route-file.md`.
- The four required parts are named: (1) observation, (2) plan, (3) catalog
  marked `[x]` used / `[ ]` not used, (4) audios (listed, not the focus).
- The source-of-judgment rule is stated: the plan's transformations come from
  the mental model, not guesses.
- The review rule is stated: the route file is portable; any outside editor or
  model that can also see the footage can recommend concrete placements.
- The canonical format pointer to the sibling template exists
  (`openspec/working-procedures/templates/route-file.md`).

### C2 — Skill wiring

- Read `.opencode/skills/video-editing/SKILL.md`.
- The Plan stage tells the agent to produce the edit plan in route-file form per
  the working procedure (observation + plan + catalog used/not-used + audios).
- The change is process-only: no craft rules, pacing numbers, or "do X / do Y"
  editing guidance were added to the skill (the skill's existing rule that it
  holds no craft guidance is preserved).

### C3 — Fill-in template exists and is fillable

- `openspec/working-procedures/templates/route-file.md` exists.
- It covers all four parts (observation, plan, catalog with checkable rows,
  audios) so a coordinator can copy it and fill it without inventing format.
- It uses the procedure's terms (observation, plan, catalog, transformation,
  audio).

### C4 — Executed proof in the implementation report

- The implementation report contains a real route file for the shorts-studio
  dec-013 edit.
- The route file is derivable from the actual decision record at
  `/home/lordwhitefire/shorts-studio/out/decision-gate/dec-013.json`: the
  observation matches the record (scream segment source 247.0–249.0, 3 faces,
  rejected v6 with blended color+replay, lingering zoom, unnoticeable ramp),
  the plan matches the record's scope (replay at 0.75x with gray → saturate
  0.35 hard step on the replay node only, no blend/direct switch, no zoom on
  replay; freeze-zooms on the faces with paired booms and purpose; text/graphics
  inside freezes only; no lingering zoom), the catalog ticks match the plan,
  and the audios match (boom on the slowdown, boom per freeze zoom, pop/tick on
  the text pop).
- A fictional "sample" with invented content FAILS this check.

### C5 — Benchmarks B1–B5

- **B1** — the skill's Plan stage tells the agent to produce the edit plan in
  route-file form before assembling.
- **B2** — the procedure names the four parts, the used/not-used marking, and
  mental-model-not-guesses.
- **B3** — the fill-in template exists covering the four parts and the catalog.
- **B4** — the implementation report shows the real dec-013 route file,
  derivable from the actual decision record, not fictional.
- **B5** — the section reads plainly, in the framework's own terms (probe /
  discover / plan / assemble / validate).

### C6 — Scope held

- Only `openspec/working-procedures/route-file.md`,
  `openspec/working-procedures/templates/route-file.md`, and the Plan-stage
  line(s) in `.opencode/skills/video-editing/SKILL.md` changed, plus TASK-018
  evidence files.
- No change to: the decision-gate plugin, the specs, the ontology/mental model,
  the tools, any other working procedure (incl. tiny-chunk), any built artifact
  from earlier tasks.
- The registry entry `ROUTE FILE` in `openspec/tasks-registry.md` is still
  UNCHECKED (ticking is the architect's moment-three work, not the builder's).

### C7 — Mechanism discipline

- If the builder delegated this task's own work in chunks, the tiny-chunk
  procedure (incl. the 50% checkpoint, Step 2.5) was followed and is evidenced.
- If the builder did NOT delegate in chunks (the job fit one session), the
  report says so — that is acceptable; the task is small by design.

## Reporting

Report per check: PASS or FAIL with the evidence named (file + line/region, or
the evidence path). Then give an overall verdict. Do not modify any built
artifact.