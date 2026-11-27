> **SUPERSEDED 2026-10-01 — do not execute this file.**
> Its subject is the **kit's** mental model. Under the settled shape the model belongs to the **live
> global** first, and the kit carries a copy under `live-global/mental-model/` — it is never built
> there and never operated.
> The one thing that still stands is the standing of the material: the model is built from the
> fetched knowledge base, never from the agent's own instructions.
> **Use instead:** `openspec/tasks/TASK-030/plan-build-like-video.md`.
> Kept whole as the record of what was agreed on 2026-09-30, and for nothing else.

# Mental model task — TASK-030, the Product management agent

**For the Mental Model agent (registry entry 8).** This file lives inside TASK-030 because the model
it produces belongs to entry 6's mirror — but the task is yours, not the Builder's.

## What you are building

The product-management **mental model**, from the knowledge base, for the product management agent.

## The knowledge base

**`/home/lordwhitefire/agentic-frameworks/product-management/intent/knowledge-base/`** — complete.
22 files in five groups, with the index `sources.md` at its root mapping every file to its original
source and access note:

- `circles/` — the CIRCLES method (the agent's core method) — 6 files
- `product-model-svpg/` — Cagan / SVPG product model and discovery — 8 files
- `continuous-discovery/` — Teresa Torres — 3 files
- `prioritization/` — RICE (origin and guide) plus two academic papers — 4 files
- `shape-up/` — Ryan Singer's Shape Up — 1 file

The four paid books named in the index are **cited, not ingested** — you work from what is in this
folder, and from nothing else.

## Where it goes

The mental model is part of the **live global** (v10 §2, lines 75–77): hidden, at
`.mental-model/<agent>/` — a model is reasoning, not instructions. In this build kit, the
live-global copy lives at `product-management/live-global/`, so the model goes to:

**`/home/lordwhitefire/agentic-frameworks/product-management/live-global/.mental-model/product-management/`**

The mirror's brain declaration (`.opencode/domain-brain.json` or the shape's equivalent, in the
`product-management/` workspace — the Builder created it) names the mental model location and the
knowledge base as **two separate sources** (v10 §3 — methodology and mental model never come from the
same source). **Put the model where the declaration points** — which must be the path above or a path
the declaration explicitly names — and keep the declaration true. If the location does not exist or
the declaration is missing or disagrees with the task, stop and report — do not improvise a new path.

## The standard

**The same standard the other brains were held to.** The model is a **derived** reasoning layer: how
a product-management expert thinks — not a restatement of the knowledge base. An element of the model
that cannot be traced back to a named source in the KB is an element with no basis. Traceability
means: model element → the KB file it came from. The index `sources.md` is there to make that
traceable.

The model **never tells the agent what to do and never tells it who to contact** (v10 §5, lines
176–180 — the mental model is thinking only, no linking). Skills and commands carry procedure and
linking; the model carries thinking only.

And the model is **not read by the agent that owns it** (v10 §4, lines 149–153 — nobody reads their
own). Only the Decision agent and the 3 judges read mental models; the Decision agent reads the
asking agent's model and the workspace's own model, and the workspace's dominates on conflict (lines
159–170). Write for those readers, not for the product management agent itself.

## What you may not do

- **Do not change the knowledge base.** It is fetched, complete, and the Architect's.
- **Do not rewrite or add to the identity, the skills, or the commands.** If they need changes, that
  is a finding to report — not for you to edit.
- **Do not invent.** If the KB lacks something the model needs, report it. An agent with an invented
  brain is worse than an agent that does not exist yet.
- **Do not make product decisions.** The model describes how an expert thinks; it does not decide
  what the product should be.
- **Do not put linking or procedure in the model.** No "contact X", no "defer to Y", no steps — v10
  §5: the model is thinking only.

## How you will know it is done

- The model lands at the declared location (the live-global copy's `.mental-model/product-management/`),
  the declaration still resolves, and the KB is untouched.
- Every element in the model traces to a named source in the knowledge base.
- The model carries thinking only — no instructions, no "contact X", no procedure, no linking.
- Nothing anywhere wires the product management agent to read its own model.

## Deliberately absent

This task does **not** tell you how to build the model. You already know. No process steps, no gates,
no "do this then that." Build it the way you build the others, from this material.