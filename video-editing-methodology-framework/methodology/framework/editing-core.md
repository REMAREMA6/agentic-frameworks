# framework/editing-core.md — vocabulary

This document defines the **vocabulary** of the framework: the building blocks and the
process lifecycle. It is the shared language that the agent and the validation use so they
mean the same thing.

This file is deliberately **vocabulary only**. It contains no craft rules, no pacing
numbers, no "do X / do Y" guidance, and no engine syntax (no ffmpeg/Remotion commands).
Craft and technique knowledge lives in the intent layer, and engine mechanics live in the
`video-ffmpeg` / `video-remotion` reference skills.

---

## Building blocks

The framework operates on three named units. These are the primitives the agent plans in,
describes edits in, and the validation refers to by the same names.

### shot

The smallest continuous unit of recorded material — the footage captured from one
continuous take, between its start and stop. A shot is a single run of the camera (a single
piece of source footage as it was recorded).

A shot is also a **discovered unit** — a time span plus labels that the discovery stage
produces from raw footage, not only something that arrives pre-cut. This is the unit the
edit plan operates on.

### beat

A distinct dramatic or communicative moment built from material and/or added elements
(text, image, sound overlays). A beat is the smallest unit that carries intent — the
smallest meaningful unit an edit decision is made about. A shot or part of a shot can be a
beat; a beat can group material across shots or add elements on top of it.

### sequence

An ordered group of beats that together make up a portion of the finished piece — a run of
beats assembled in order that reads as one continuous section. A sequence is built from
beats; a finished edit is an ordered arrangement of beats and sequences.

> These definitions are the shared vocabulary named by the skeleton (`framework #2 —
> Building blocks`) and built per the Uschold & King ontology-building method.

---

## Process lifecycle

An edit moves through an ordered lifecycle. Nothing is finished without passing the
validate stage.

1. **Probe** — establish ground truth about the media: durations, streams, dimensions,
   frame rate. Produces the media facts the later stages operate on.
2. **Discover shots** — structure footage into discrete shots: a time span plus labels per
   shot. Produces the shot list.
3. **Plan** — decide what the edit will be: which material, in what order, with what added
   elements, drawing judgment from the intent brain. Produces the edit plan. Every decision
   made here runs through the **decision sub-lifecycle** (AWAITING DECISION → EVALUATING
   DECISION → ACTING → EVALUATING WORK → CLOSED, described in `skeleton.md` — Process):
   the agent declares, gets approved, acts within scope, and closes each decision before
   the plan is complete against the work log.
4. **Assemble** — build the edit according to the plan: arrange the material and elements
   into beats and sequences. Every edit operation is declared through a decision cycle the
   same way; a tool call that changes the edit requires an open, approved decision tag
   (the I6+ family, checked at the tool boundary).
5. **Validate** — run the deterministic mechanical checks against the assembled edit.
6. **Iterate** — if validation fails, revise the edit and re-validate; repeat until it
   passes.

The lifecycle is followed **in order** (probe → discover shots → plan → assemble → validate
→ iterate), and an edit is **not finished** until the validate stage passes. When the
validate stage rejects, the iteration stage is where the edit is revised and validated
again.

### Input contract — raw, uncut footage is accepted

The framework accepts **raw, uncut footage** as an input, not only pre-cut clips. Handling
raw footage stays **inside the same video-editing agent**: there is no upstream agent that
pre-cuts footage before it reaches the framework — the agent itself discovers shots from
the raw footage before planning. When the input already has usable shot boundaries, the
agent accepts the provided structure and need not run a discovery pass.
