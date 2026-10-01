# TASK-018 Implementation Report — Route file: per-edit portable edit decision document

## Status

Complete. The route-file working procedure was refined to final form, a sibling
fill-in template (`openspec/working-procedures/templates/route-file.md`) was added,
the video-editing skill's Plan stage was wired to produce the edit plan in
route-file form, and the mechanism was proven with a real route file for the
shorts-studio dec-013 edit built from the actual decision record.

## Mechanism note

This job is small (3 artifacts + 1 evidence file) — **no chunking was used**; the
work fit a single session. The tiny-chunk procedure and its 50% checkpoint
(TASK-017) therefore did not apply (task.md mechanism note: no chunking mandate;
the procedure applies if the work is delegated in chunks).

## What changed

1. **`openspec/working-procedures/route-file.md` — final form** (rewritten):
   - **When this applies** — every treated edit; produced at the Plan stage
     (probe → discover → plan → assemble → validate), before assembling, updated
     if the plan changes.
   - **The four required parts** named with their content:
     (1) Observation (moment, source window, objects/faces, what happens);
     (2) Plan (simple words + governing rules; forbidden moves stated here, not
     silently omitted); (3) Catalog — the FULL vocabulary, every row marked
     `[x]` used / `[ ]` not used, nothing dropped for not being used;
     (4) Audios (listed, not the focus).
   - **Source of judgment** — the Plan's transformations come from the mental
     model, never from guesses; the route file is the reasoning made reviewable.
   - **Review rule** — portable; any outside editor or model that can also see
     the footage can recommend concrete placements.
   - **Canonical format** — pointer to the sibling fill-in template
     `openspec/working-procedures/templates/route-file.md`.

2. **`.opencode/skills/video-editing/SKILL.md` — Plan stage wired** (process-only):
   - Process overview Plan bullet (section 1) now reads: produces the edit plan
     in **route-file form** per the route-file procedure — observation, plan,
     catalog marked used/not-used, audios — before assembling.
   - Operative step 4 (Plan) now appends the same route-file-form directive.
   - No craft rules, pacing numbers, or "do X / do Y" guidance were added; the
     skill's own rule (line ~30) is preserved — the skill points to the
     procedure; it holds the vocabulary only there.

3. **NEW `openspec/working-procedures/templates/route-file.md`** — fill-in
   template matching the procedure's terms: the four parts (Observation with the
   moment/source window/faces/happens fields; Plan with rules and a stated
   forbidden-moves line; Catalog as a checkable full-vocabulary table with every
   row `[ ] / [x]`; Audios listed). Same pattern as the checkpoint-50 template:
   labeled fields, blank rows, quoted meanings.

4. **Executed proof** — the real route file for the dec-013 edit:
   `openspec/tasks/TASK-018/route-file-dec-013.md`, built from the actual decision
   record at `/home/lordwhitefire/shorts-studio/out/decision-gate/dec-013.json`
   (scope / goal / reason). See the full route file below — every field is
   derivable from that record.

## The executed route file (dec-013, real proof)

Full document: `openspec/tasks/TASK-018/route-file-dec-013.md`. Summary of
derivability from `dec-013.json`:

- **Observation** — scream moment; source window 247.0–249.0 replayed at 0.75x
  spans timeline 15.0–17.6667, remainder shifts to 17.6667–22.6667, workarea
  ≈22.667, slowed scream lands ≈15.67 (record scope); 3 faces at the scream
  moment (scope: freeze zooms on "the 3 faces (their expressions at the scream
  moment)"); the re-edit trigger — rejected v6 with blended color+replay,
  lingering zoom, unnoticeable ramp (record reason).
- **Plan** — replay at 0.75x; gray → saturate 0.35 hard step on the replay node
  ONLY, no blend, direct switch; no zoom on the replay, zoom inside freezes only
  returning to 1.0 immediately, continuous ramp dropped; freeze zooms on the 3
  faces with a boom each (pairing audio rule) and purpose (purpose-over-timer);
  text/graphics inside freezes only (`OHH! F***!` Kalam white + dark stroke on
  the scream freeze, `WHO?` + dashed arrow/circle on the "Who's screaming?"
  freeze, `REPLAY` badge at replay start, highlight ring per frozen face), no
  collision with rank rows. Forbidden moves stated: no lingering zoom, no blend,
  no continuous ramp.
- **Catalog ticks** — match the plan exactly: [x] freeze + zoom (punch), replay,
  speed change/slow-mo (0.75x), gray/desaturation (hard step), hard switch/direct
  cut, text/graphic pop, highlight ring/arrow/circle; [ ] zoom in/push, zoom
  out/pull, color grade/LUT shift, cut to rank reveal, pan/move; [ ] overlay/
  blend (explicitly avoided — no blend, direct switch).
- **Audios** — boom on the slowdown (≈15.67), boom per freeze zoom (one per
  frozen face), pop/tick on the `OHH! F***!` text pop.

Not a fictional example: the record's declared scope, goal, and reason are the
source; no content was invented.

## Benchmarks B1–B5

- **B1** — the skill's Plan stage (both the process-overview bullet and the
  operative step 4) tells the agent to produce the edit plan in route-file form
  (observation + plan + catalog marked used/not-used + audios) before assembling
  (`.opencode/skills/video-editing/SKILL.md`, Plan bullet and step 4).
- **B2** — the procedure names the four required parts, states the catalog is
  marked `[x]` used / `[ ]` not used with the whole vocabulary listed, and states
  the Plan's transformations come from the mental model, not guesses
  (`openspec/working-procedures/route-file.md`, four parts + source of judgment).
- **B3** — fill-in template exists covering all four parts and the full catalog
  as checkable rows (`openspec/working-procedures/templates/route-file.md`).
- **B4** — the implementation report contains the real dec-013 route file
  (`openspec/tasks/TASK-018/route-file-dec-013.md`), derivable from
  `dec-013.json` — real observation, plan, catalog ticks, audios — not fictional.
- **B5** — plain language, consistent with the framework's terms (probe /
  discover / plan / assemble / validate are named in "When this applies"; the
  wording stays newcomer-readable).

## Scope held

Changed: `openspec/working-procedures/route-file.md`, the new
`openspec/working-procedures/templates/route-file.md`, the Plan-stage lines in
`.opencode/skills/video-editing/SKILL.md` (both bullets), and the new TASK-018
evidence files (`route-file-dec-013.md`, this report). No touch to the
decision-gate plugin, the specs, the ontology/mental model, the tools, any other
working procedure (incl. tiny-chunk), or any built artifact from earlier tasks.
The registry entry `ROUTE FILE` remains UNCHECKED — ticking is the architect's
moment-three work, not the builder's.

## Notes

- Pre-existing workspace changes (not part of this task): `tasks-registry.md`
  (modified), `tiny-chunk-delegation.md` (modified by TASK-017),
  `framework-repomix-nokb.txt`, `route-file.md` (draft, untracked — now in final
  form by this task), `TASK-017/` and `templates/checkpoint-50.md` (TASK-017
  evidence). None were altered here beyond this task's own scope.
- The route file carries thinking outside and is designed to be handed to any
  editor or model that can see the footage — the real dec-013 route file is that
  portable review artifact.