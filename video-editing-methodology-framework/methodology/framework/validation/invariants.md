# framework/validation/invariants.md — the deterministic edges

Validation checks an edit against the mechanical invariants with deterministic commands
(`video-probe`, `video-edit`, `video-validate`). This page defines
**what** is enforced and **why only these things are enforced**.

## The governing principle

The framework rests on one principle (skeleton.md — Principles): *video editing is not
deterministic.* There is no machine-checkable definition of a correct edit. Therefore:

- **Validation enforces only mechanical invariants** — objectively verifiable brokenness.
  These are the **ONLY enforced rules** of the framework, and the only thing that can stop
  an edit.
- **Validation never judges craft.** Whether an edit is good, appropriate, or well-executed
  is a judgment for the agent, based on the intent it gleaned from the intent layer. No
  tool here scores quality.
- **The ontology and the mental model are never gates.** They inform the agent's reasoning
  but are never checked against. An edit is never rejected for deviating from craft
  guidance, the ontology, or the mental model.
- **A FAIL means "outside the framework", not "bad".** The moment an edit breaks a
  mechanical invariant it has left the framework's container; it iterates (revise and
  re-validate) or an explicit exception is recorded.

## Invariant definitions

Each invariant must be stated so it can be checked deterministically by `video-validate`
(kind: check-groups, pass/fail, and where on failure). Frames count from 0; a "window"
is `[start_frame, start_frame + duration_frames)`.

### I1 — audio fits its visual window

Audio/voiceover/narration that belongs to a beat must sit fully inside the beat's
visual coverage — an element of kind `voiceover` or `narration`, or of type `audio`, must
have its window fully contained in the window of *some* visual element of the same beat,
and that visual element must be in the same beat.

*Rejects:* voiceover that starts before or ends after every visual in its beat — i.e. audio
that would hang over a missing picture.

### I2 — elements inside their windows

Every scheduled element must sit inside its containing window: an element inside its beat,
and a beat inside its sequence. Element `start_frame` values are relative to their parent
beat; sequence start is the timeline origin.

*Rejects:* elements scheduled outside their parent's coverage (a clip starting before its
beat, a beat whose start is negative, content pushed past its sequence's declared end).

### I3 — no gap without visual

Within a beat, every rendered second must be covered by a visual element. Concretely: the
first visual must start at the beat start, the union of visual windows must be contiguous
(no gap of 1 frame or more without a visual), and the union must reach the beat end.
A small tolerance (`frame_tolerance = 1` frame) is allowed for rounding; a gap of **1 frame
or more** (per the configured `fps`) is a violation. A beat with no visual at all is also a
violation.

*Rejects:* black/empty gaps in the picture — the classic broken edit.

### I4 — no dead elements

No element may be scheduled that can never be seen or heard. Two deterministically checked
cases:

- **Zero duration** — an element whose `duration_frames` is missing, 0, or negative.
- **Statically invisible** — an element whose `opacity_start` and `opacity_end` are both
  0 (it never becomes visible).

*Rejects:* planner or edit bugs that schedule inert elements that waste render time and
silently produce nothing.

### I5 — assets load

Every `src` referenced in the plan must exist on disk and must probe successfully
(`video-probe` exits 0 and returns usable stream metadata). A referenced asset that is
missing, unreadable, or not probed means the edit cannot render from its own plan.

*Rejects:* dangling citations — plans that reference media that is not there.

## The capability-edge model

The three commands map to the three capabilities validation needs:

| Command | Capability | Role in validation |
| ---- | ---------- | ------------------ |
| `video-probe` | Read media ground truth | Provides the observed stream metadata (duration, dimensions, fps, codecs, pix_fmt) that the invariants are checked against. Validation never guesses media facts. |
| `video-edit` | Execute edits | The agent's hands over ffmpeg + Remotion; produces the media the validation then probes. Validation itself does not execute edits. |
| `video-validate` | Check the boundary | Reads the edit plan + `rules.toml`, probes the referenced media, checks structure and invariants, and emits the pass/fail report. |

## Why only these rules are enforced

The two-kind split (skeleton.md — Rules) mirrors how the framework stays a container
rather than an instruction manual:

- **Mechanical invariants** are the enforced rules: they are objectively verifiable
  brokenness, stated so a machine can check them.
- **Craft guidance** comes exclusively from the housed intent materials (mental model →
  ontology → knowledge base). Those are the same three pieces of the intent brain, and they
  *never gate*. Enforcing them is impossible (they are not machine-checkable) and wrong (the
  framework houses intent, it does not command it).

## How the checks run

The validation mechanism is: **gather → probe → check structure → check invariants →
verdict** (skeleton.md — Validation). `video-validate` runs this deterministically; the
order of the checks and the report format are documented in `README.md`.