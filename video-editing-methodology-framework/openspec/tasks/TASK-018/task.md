# TASK-018 — Route file: per-edit portable edit decision document

## What and why

The owner's rule (2026-09-17): a treated edit must produce a **route file** — a
small, simple, per-edit document that carries the edit's reasoning outside. It
contains the observation of the clip, how we plan to edit it (in plain words),
the full catalog of visual transformations marked used/not-used, and the
audios (listed, not the focus). The transformations are **not guesses** — they
come from the mental model (the thinking about the clip). The route file is
portable: any outside editor or model with real-time access to the footage can
review it and recommend concrete placements ("apply this here", "do that
there").

The working procedure draft already exists (`openspec/working-procedures/route-file.md`,
added by the Architect 2026-09-17). This task makes it real and proves it:

1. Verifies/refines the draft to final form.
2. **Wires it into the edit workflow** — the video-editing skill's Plan stage
   tells the agent to produce the edit plan in route-file form, so the route
   file is actually produced on every treated edit, not just documented.
3. Gives the route file a concrete fill-in **template** (sibling template file,
   same pattern as TASK-017's `checkpoint-50.md`).
4. **Proves it with a real executed example**: a real route file for the
   shorts-studio dec-013 edit (replay + 0.75x slow-mo + gray hard step +
   freeze zooms), built from the actual decision record — not a fictional
   example.

**Mechanism note:** this job is small (2–3 artifacts) — no chunking mandate.
If the builder does delegate in chunks, the tiny-chunk procedure and its 50%
checkpoint (Step 2.5, TASK-017) apply per the procedure's own rules.

## What to change

**1. `openspec/working-procedures/route-file.md` — final form.** The draft
stays in spirit. Final form must make explicit:

- **When it applies**: every treated edit; the route file is produced at the
  Plan stage, before assembling, and updated if the plan changes.
- **The four required parts**: (1) Observation — what we saw in the clip
  (moment, source window, objects/faces, what happens); (2) Plan — how we plan
  to edit it, simple words, including rules that govern the edit (e.g. "no
  lingering zoom"); (3) Catalog — the full vocabulary of visual transformations,
  every row marked `[x]` used / `[ ]` not used by this edit, with forbidden
  moves stated in the Plan, not silently omitted; (4) Audios — the paired
  sounds, listed (sounds are listed, not the focus).
- **The source of judgment**: the plan's transformations come from the mental
  model (the thinking), never from guesses; the route file is the edit's
  reasoning made reviewable.
- **The review rule**: the route file is portable — give it to any editor or
  model that can also see the footage and ask for concrete placement
  suggestions.
- **Canonical format**: pointer to the sibling fill-in template
  `openspec/working-procedures/templates/route-file.md`.

**2. Wire into the skill — `.opencode/skills/video-editing/SKILL.md`.**
The Plan stage currently says (around line 41–42): "decide what the edit will
be (material, order, added elements), drawing judgment from the intent brain.
Produces the edit plan." Extend it minimally so the stage names the route file:
the edit plan is produced in route-file form per
`openspec/working-procedures/route-file.md` — observation, plan, catalog
marked used/not-used, audios. Keep it a process instruction only; do NOT add
craft rules, pacing numbers, or "do X / do Y" editing guidance (the skill's own
line ~30 forbids that; the route file procedure holds the vocabulary, the
skill only points to it).

**3. NEW template `openspec/working-procedures/templates/route-file.md`** —
a fill-in template with the four parts and the full catalog as checkable rows,
matching the procedure's terms (same pattern as the checkpoint-50 template:
labeled fields, blank rows, quoted meanings where needed).

**4. One executed proof.** In the implementation report, show a **real route
file for the dec-013 edit** — built from the actual decision record at
`/home/lordwhitefire/shorts-studio/out/decision-gate/dec-013.json` (scope =
replay of the scream segment 247.0–249.0 at 0.75x, gray → saturate 0.35 hard
step on the replay node only, no blend/direct switch, no zoom on replay;
freeze-zooms on the 3 faces with paired booms, purpose-over-timer; text/graphics
inside freezes only; no lingering zoom; audios: boom on slowdown, boom per
freeze zoom, pop/tick on the 'OHH! F***!' pop). The example must be derivable
from that record — real observation, real plan, real catalog ticks, real
audios. A fictional "sample" with invented content is not acceptable; the
record's actual scope/goal/reason is the source.

## Benchmarks

- **B1** — After this change, when the agent runs a treated edit under the
  framework skill, the Plan stage tells it to produce the edit plan in
  route-file form (observation + plan + catalog marked used/not-used + audios)
  before assembling; the skill text says so.
- **B2** — After this change, when a reader opens
  `openspec/working-procedures/route-file.md`, the section names the four
  required parts, states the catalog is marked used/not-used, and states the
  plan's transformations come from the mental model, not guesses.
- **B3** — After this change, when a coordinator needs the route-file format,
  a fill-in template exists (sibling `templates/route-file.md`) covering all
  four parts and the full catalog, so no format has to be invented.
- **B4** — After this change, when someone reads the implementation report, it
  contains a real executed route file for the dec-013 edit — real observation,
  real plan, real catalog ticks, real audios — derivable from the actual
  decision record at `/home/lordwhitefire/shorts-studio/out/decision-gate/dec-013.json`,
  not a fictional example.
- **B5** — After this change, when the owner reads the section, it is in plain
  language a smart newcomer can follow, consistent with the rest of the
  framework's terms (probe / discover / plan / assemble / validate).

## Scope

- Change: `openspec/working-procedures/route-file.md` (final form), the new
  sibling template `openspec/working-procedures/templates/route-file.md`, and
  the Plan-stage line in `.opencode/skills/video-editing/SKILL.md`.
- Add evidence files under `openspec/tasks/TASK-018/`.
- Do NOT touch: the decision-gate plugin, the specs, the ontology/mental model,
  the tools, any other working procedure (incl. tiny-chunk), any built artifact
  from previous tasks.
- The registry entry `ROUTE FILE` stays UNCHECKED until the work is confirmed
  in moment three.