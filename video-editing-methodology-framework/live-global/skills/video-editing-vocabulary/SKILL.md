---
name: video-editing-vocabulary
description: "The video editing vocabulary and the process lifecycle — shot, beat, sequence, and the six ordered stages, plus the raw-footage input contract. Use when writing an edit plan, describing structure, or deciding what a stage means."
---

# Editing vocabulary — shot, beat, sequence

The words the framework reasons in. An edit plan written in anything else cannot be checked
mechanically, because `video-validate` reads these terms.

## Building blocks

| Block | What it is | Why it matters |
|---|---|---|
| **shot** | a continuous piece of footage with a start, an end, and a label | the unit that was recorded |
| **beat** | a group of shots that form one movement of the edit | the unit that is arranged |
| **sequence** | an ordered set of beats | the unit that sits on the timeline |

**A plan runs sequence → beat → element.** Each level nests in the one above it, and time
windows resolve upward: an element's start frame is relative to its parent beat, a beat's is
relative to its sequence, and the sequence's is relative to the timeline origin.
`video-validate` resolves exactly this way, so a plan that does not nest cannot be
validated.

## Process lifecycle

The six stages, in order:

1. **Probe** — find out what the media actually is.
2. **Discover shots** — structure raw footage into labelled shots with time spans.
3. **Plan** — write the edit in the vocabulary above.
4. **Assemble** — build it.
5. **Validate** — run the mechanical invariants. Only a PASS finishes it.
6. **Iterate** — on FAIL, revise and re-validate. Repeat until it passes.

**This is a description of the order, not a machine that moves you through it.** You follow it
because you read it, in `video-work-flow`.

## Input contract — raw, uncut footage is accepted

The framework does not require pre-cut material. Raw, uncut footage is a valid input and is the
normal case. Structure it into shots yourself before planning.

**Pre-cut rule:** when the input already has usable shot boundaries, **accept the provided shot
structure and skip forced re-discovery.** Do not re-split material that is already sensibly
split — the work is in the arrangement, not in inventing boundaries that were not asked for.

## What this skill does not contain

No craft. No pacing numbers, no "do X / do Y" editing guidance. Craft answers live in the intent
brain and are reached through the Decision agent, never written here and never reasoned out by
you. Engine syntax lives in the `video-ffmpeg` and `video-remotion` skills,
which you read before using ffmpeg or Remotion.
