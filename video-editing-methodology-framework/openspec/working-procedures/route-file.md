# Working procedure — route file

## What it is

A **route file** is a small, simple, per-edit document that records the
observation about a clip and how we plan to edit it — in plain words, no
architecture talk. It exists so that **another editor** (a person, another
agent, or an outside model that can see the actual footage) can review the
edit's reasoning and say: *"you should apply this here"*, *"do that there"*.

The visual transformations listed in a route file are **not guesses** — they
come from the mental model (the thinking about the clip). The route file is
what carries that thinking outside. An outside model with real-time access to
the footage can then make better placement judgments against it.

## When this applies

Every treated edit. The route file is produced at the **Plan stage** of the
framework workflow (probe → discover → plan → assemble → validate), before
assembling, and is updated if the plan changes. Producing the route file is
part of the edit workflow: observation → route file (plan) → edit within
declared scope. It is written **before** the edit and reviewed against after
the edit is done.

## The four required parts

1. **Observation** — what we saw in the clip: the moment, the source window,
   the objects/faces, what happens there.
2. **Plan** — how we plan to edit it, in simple words, including the rules
   that govern the edit (e.g. "no lingering zoom"). Forbidden moves are stated
   in the Plan, not silently omitted.
3. **Catalog** — the full vocabulary of visual transformations below, every
   row marked `[x]` used by this edit or `[ ]` not used by this edit. The
   whole vocabulary is listed every time; nothing is dropped because it was
   not used. A transformation the mental model forbids in this edit (e.g. a
   lingering zoom) is said in the Plan, not just left unchecked.
4. **Audios** — the sounds paired with the edit, listed. The sounds are
   listed, not the focus; the visual transformations are the focus.

## Source of judgment

The Plan's transformations come from the mental model (the thinking about the
clip), never from guesses. The route file is the edit's reasoning made
reviewable — the mental model decides *what* the edit does; the route file
carries why outside.

## Catalog of visual transformations (the vocabulary)

The full vocabulary, every row marked in the route file:

| Transformation | Meaning |
|---|---|
| zoom in / push | scale up toward an object slowly (cap ≤150% on mobile) |
| zoom out / pull | scale back away from the subject |
| freeze + zoom (punch) | freeze frame on an object/face + quick zoom punch, with a purpose |
| replay | replay a moment from the source (with or without retreatment) |
| speed change / slow-mo / speed ramp | alter playback speed at a moment |
| color grade / LUT shift | overall color change for contrast/emotional shift |
| gray / desaturation (hard step) | drop color as a hard switch (no blend) on a node only |
| hard switch / direct cut | direct cut with no blend between states |
| text / graphic pop | on-screen text or graphics that appear and vanish |
| highlight ring / arrow / circle | marking an object/face on screen |
| cut to rank reveal | cut timed to the rank/gameplay reveal |
| pan / move | camera-like movement (no zoom) |
| overlay / blend | content on top with blending (avoided per current rules) |

The route file lists **every row** with a mark: `[x]` used by this edit, `[ ]`
not used. Marked rows match the Plan, and the Plan names any forbidden move
explicitly.

## Canonical format

The canonical fill-in format is the sibling template file
`openspec/working-procedures/templates/route-file.md` — the coordinator copies
it at the Plan stage and fills it in.

## Review by an outside editor

The route file is portable: give it to any editor or model that can also see
the footage, and ask for concrete placement suggestions ("apply this here",
"do that there"). The route file is the edit's reasoning made reviewable; it
is not a report of what was already done unless the edit is complete.