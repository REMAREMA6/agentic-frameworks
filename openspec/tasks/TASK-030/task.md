> **SUPERSEDED 2026-10-01 — do not execute this file.**
> It instructs the Builder to build the **kit first** and says nothing live is set up. That ordering
> is reversed: the live setup is the source of truth and the only place the engine runs, and the kit
> is rebuilt to match it by hand. It also predates the engine verbs and the single root `.gitignore`.
> **Use instead:** `openspec/tasks/TASK-030/plan-build-like-video.md` and
> `openspec/tasks/TASK-030/testing-build-like-video.md`.
> Kept whole as the record of what was agreed on 2026-09-30, and for nothing else.

# TASK-030 — Product management agent

**Registry entry 6 of 12.** The only one of the twelve being built **from nothing**. Everything else
in this entry is new: workspace, identity, skills, commands, README. There is no v8 live copy to
dismantle — the v8 record here is a change folder full of plans nobody ever built.

The previous contents of this folder described the v8 proposal for this agent. They are kept beside
this file as `task-v8-superseded.md` and `testing-v8-superseded.md`, and they are **not** the plan of
record.

## Read this first — before you build anything

These are the design, and they outrank anything in this task:

- **The plan** — `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md` — **v10**, the plan of
  record. It holds the shape of the system.
- **The shape** — `agentic-frameworks/openspec/specs/agent-workspace/spec.md` — what every workspace
  holds, what the engine must do, and the rule that an agent's instructions are **skills and
  commands, never tools**.
- **The rules** — `agentic-frameworks/openspec/specs/roles-boundaries/spec.md` — how agents and their
  workspaces are meant to work.
- **This entry** — `agentic-frameworks/openspec/tasks-registry.md`, entry 6.
- **The v8 record** — `agentic-frameworks/openspec/changes/product-management-circles/` — the old v8
  change for this agent. It is **not** the plan of record; it is the earlier thinking, kept for what
  it got right: KB before model, CIRCLES as the method, real source material,
  recommend-but-do-not-decide.
- **The knowledge base** — `product-management/intent/knowledge-base/` and its index
  `sources.md`. **Already fetched and complete: 22 files covering all 23 approved items.** You do not
  fetch anything.
- **The Architect's plan for this entry** — `openspec/tasks/TASK-030/plan.md`. Everything you are
  building traces to it. If a ruling is recorded there, it is decided; do not re-derive it.

**If anything here conflicts with v10 or with the Architect's plan, the design wins and this task is
wrong. Say so in your report rather than guessing.**

## The one rule that governs this whole entry

**The methodology lives in skills and commands. The identity does not carry it.**

- The **identity** (`product-management-agent.md`) says who the agent is, what it is for, and where
  to find how — it points at its skills and its commands. It does **not** say "this is how you do
  product work." No procedure, no steps, no "use this command."
- The **skills** carry the actual process — how to do each thing. Cross-agent interaction lives here
  too, because skills may link to other agents and the identity may not (v10 §5).
- The **commands** carry any executable machinery the process needs. The identity refers to skills
  and commands; it never instructs the agent to run them itself.

**Why:** process changes and process links to other agents. That stays in the skills, which are
cheap to edit. The agent file is not touched when the process changes.

## The vocabulary this entry uses — from v10 §2

- **Live global** — the one real place the agent's skills, commands, and identity live and get read
  from; hidden from plain sight, because the platform's own convention requires that (v10 §2, lines
  18–20). On this machine its layout is `~/.config/opencode/`: `agent/<agent>.md`,
  `skills/<agent>-*/`, `commands/<agent>-*.md`, and a hidden ` .mental-model/<agent>/` (lines
  61–77). This is the agent's actual brain. **It does not exist yet for this agent — nothing is
  installed live.**
- **Live engine** — the CLI. It bakes a snapshot from the live global and prints that snapshot into a
  target project when run. Installed once, globally; belongs to no single project (lines 21–22).
- **Target project** — wherever the live engine is run. Each run sets up a ready-to-use copy of the
  agent's skills, commands, and mental model, and creates one empty data workspace beside them
  (lines 23–26). Its shape is `.opencode/agent/<agent>.md`, `.opencode/skills/<agent>-*/SKILL.md`,
  `.opencode/commands/` (may be empty — the layer exists first), and `.mental-model/<agent>/`
  (lines 81–93).
- **Mirror** — `agentic-frameworks/product-management/`. **A build kit, not a second copy of the
  same workspace** (lines 35–49). It exists so someone starting from nothing can reconstruct every
  live piece. It must contain: a copy of the **live global** (`live-global/`), a copy of the **live
  engine** (`engine/`), an **empty data workspace** with a README (`data-workspace/` + README), and
  **anything else a builder would need** — which is the **knowledge base**.
- **Data per workspace** — one empty folder per target project, created by the engine, holding
  nothing but the agent's own real work. Different every time. Never shipped, never templated (lines
  25–26, 111–114).

**So: the KB exists only in the mirror — it is part of the build kit.** The live global, the live
engine's output, and every target project carry identity, skills, commands and the mental model —
**no KB**. Nothing you build may assume the KB is present anywhere except the mirror.

**Since this entry builds from nothing, the mirror's `live-global/` copy is the standing source** —
the material the live global will later be made from. Per v10 (lines 51–52) the flow after that is:
design and edit in the live global, rebuild the mirror to match it when it changes, run the live
engine wherever the work is. This build makes the kit and installs nothing.

## Step 0 — write a plan first, then stop

**Before you build anything, write your plan to `openspec/tasks/TASK-030/plan.md` — the Builder's
plan, at that same path — and stop so the owner can read it.**

The plan must state, plainly:

- what you are going to build, and what you are deliberately going to leave alone;
- the exact steps, in the order you will do them;
- how each step will be checked;
- anything in this task you believe is wrong, and why.

`openspec/tasks/TASK-020/plan.md` is the worked example — match its shape and its level of detail.
Four things in it are worth copying deliberately:

1. **It cites the authority by line** instead of paraphrasing it.
2. **It numbers every step and marks each one DONE or NOT DONE.** Work that has not started is
   visibly not started, so it survives a compacted session.
3. **It has a section for what you are deliberately NOT doing, and why.**
4. **It records its own mistakes in the plan, with the check that would have caught them.** Write
   that kind of lesson down instead of leaving it in the conversation.

**Do not begin building until the owner has read the plan and answered.** The owner may take some of
it, drop others, or add rulings of their own. Build to the plan as revised, not as first written.

## What this agent is

The product management agent works with the owner on product work: deciding what to build and why,
from the user's side. It does not manage a product alone and it does not make product decisions. It
**recommends and the user decides**. No product decision is made by this agent or by this change —
that is a ruling, not a style choice.

It works **standalone and as a helper**: it has its own workspace, and it can be brought into another
project to help with product work. Its instructions must work in both places.

The method is **CIRCLES** — Comprehend, Identify, Report, Cut, List, Evaluate, Summarize (™ Lewis C.
Lin). A real, published product-management method — **not invented here**. v10 §3 names it as this
agent's methodology (line 138). The CIRCLES material is already in the knowledge base; the skills
you write make it the agent's process.

## What is there today

Measured 2026-09-30. Do not trust these counts without counting them yourself.

- **The knowledge base is complete.** `product-management/intent/knowledge-base/` holds **22 files**
  in five groups: CIRCLES (6), product model / Cagan SVPG (8), continuous discovery / Torres (3),
  prioritization — RICE + academic (4), Shape Up (1). Its index `sources.md` maps every file to its
  original URL and access note. **You do not fetch, and you do not add sources.**
- **The mirror is otherwise empty.** `product-management/` contains only `intent/knowledge-base/`.
  There is no `live-global/`, no `engine/`, no `data-workspace/`, no identity, no skill, no command,
  no README, no brain declaration, no mental model.
- **The v8 record exists** at `openspec/changes/product-management-circles/` — plans only, never
  built. It is the earlier thinking, not the plan of record.
- **This folder** holds `plan.md` (the Architect's plan), `task-v8-superseded.md` and
  `testing-v8-superseded.md`.

## What must be true when this is done

### 1. The mirror is a build kit for all four live pieces — and the KB is part of it

`product-management/` holds the build kit that can reconstruct every live piece — v10 §2 (lines
35–43). Nothing an agent needs lives outside its own workspace (v10 §1, line 12). Concretely:

- **`live-global/`** — a rebuildable copy of the live global, in the v10 global layout:
  `agent/product-management-agent.md`, `skills/product-management-*/SKILL.md`,
  `commands/product-management-*.md`, and `.mental-model/product-management/` (empty — see §2
  below). **This is the standing source** the live global will later be made from.
- **`engine/`** — a rebuildable copy of the live engine, the same CLI source that will later sit at
  `~/.config/opencode/product-management/`: the CLI, its payload (`lib/master.mjs` or equivalent),
  and its package metadata.
- **`data-workspace/`** — empty, plus a **README** explaining what it is for and what belongs in it,
  so a builder isn't guessing (lines 41–42). No work product of its own — it is the one part of the
  shape that is different every time (lines 111–114).
- **`intent/knowledge-base/`** — the KB, staying where it is. It is the "anything else a builder
  would need" (line 43). The KB is part of the build kit and **never** part of any live piece.

The mirror is **not byte-identical** to the live global, on purpose (lines 45–49): the live global
may be hidden per platform convention while the mirror keeps a plainly-named, visible copy. Compare
the two by content and intent, not by diffing paths.

### 2. The mental model location is declared and empty — and you do not build the model

The mental model is **built by the Mental Model agent, from the knowledge base, as a separate task**
(`openspec/tasks/TASK-030/mental-model-task.md` — not yours). Your job is to make a place for it:

- The mental model is part of the **live global** — hidden, at `.mental-model/<agent>/` (lines
  75–77). In this build kit, that means `live-global/.mental-model/product-management/`.
- The mirror carries a **brain declaration** (`.opencode/domain-brain.json` or the equivalent the
  shape requires) that names the **knowledge base** and the **mental model location** as two separate
  sources — v10 §3: methodology and mental model are not the same thing and never come from the same
  source (lines 122–127).
- The declared mental model location exists in the mirror and is **empty**, ready for the Mental
  Model agent. You do not write model content, you do not stub a model, and you do not invent what
  the model "would" say.
- The engine knows the location so that, once the model lands, target projects can carry it.

### 3. The instructions are skills and commands — never tools

Everything that is "how to do product work" is a **skill**, grounded in the knowledge base — CIRCLES
as the core method, plus the rest of the KB (product model/discovery, continuous discovery,
prioritization, Shape Up delivery) where the process needs them. When a skill names a source, it
points at **the knowledge base file**, not the web URL.

Everything that is executable machinery is a **command**, with a skill that says when to reach for it
and what to do with what comes back. If the process genuinely needs no machinery, say so in the plan
and build no commands — no command is invented to make the shape look complete.

No functionality is a **tool** (no plugin, no registered ability). Search for tools and find none.

### 4. The identity lives in its own folder and names no other agent

One identity file, at its v10 home — `live-global/agent/product-management-agent.md` — and it names
**no other agent**. Identity: no linking (v10 §5, line 174). The wiring between agents lives in the
skills and commands, not in the identity. It carries **no procedure**.

### 5. The engine works from nothing, and never carries the KB

There is a CLI for this agent, and running it in a brand-new empty folder sets up a target project in
the v10 shape (lines 81–93): it writes `.opencode/agent/product-management-agent.md`,
`.opencode/skills/product-management-*/SKILL.md`, `.opencode/commands/` (may be empty — the layer
exists first), `.mental-model/product-management/`, and creates **one empty data workspace** beside
them. It writes nothing else and brings no work product with it.

**The engine's output is a baked artifact.** The payload (`lib/master.mjs` or equivalent) is
generated from the live-global copy — never hand-edited, never treated as a second source of truth.
If the live global and the baked payload ever disagree, the live global wins and the payload is
regenerated (lines 116–118). A documented regeneration step exists and works.

**The KB is never copied.** The engine must be able to produce global and live copies that contain
**no KB content** — prove it in a fresh run, count what appears.

Running it a second time at the same version changes nothing. A re-run at a changed version rewrites
per the version-note discipline the shape requires. The engine never writes into the mirror and never
writes product work product.

### 6. A README that makes it shippable

Someone who has never seen this project reads the README and can reconstruct **all four live pieces**
from the mirror: how the live global is made from `live-global/`, how `engine/` becomes the live
engine, how the data workspace works, and where the KB sits — with the understanding that **the KB
stays in the build kit and never ships** in any live piece. Accurate, complete, followable.

### 7. Nothing live is installed

No live global is placed, no live engine is installed into any target project, nothing under
`~/.config/opencode/` is touched for this agent. Build kit first; the live pieces come later, from
the finished mirror (after the mental model lands), per the v10 flow (lines 51–52). This is a ruling.

### 8. It recommends; the user decides

Nothing in what you build lets the agent make a product decision. The process ends in a
recommendation. This is a ruling, not an optional.

### 9. The other eleven agents are untouched

No other agent's program, identity, skills, mental model or data is changed. The AlphaX Mini agents
are likewise **out of scope — leave them alone**. The v8 change folder is not deleted — it is the
record.

## How you will know it worked

After this change:

- **When** the mirror is listed, **then** it holds the four build-kit parts — `live-global/`,
  `engine/`, `data-workspace/` with its README, and the KB with its `sources.md` index.
- **When** the engine is run in a brand-new empty folder, **then** the v10 target tree appears —
  `.opencode/agent/`, `.opencode/skills/product-management-*/`, `.opencode/commands/`,
  `.mental-model/product-management/` — plus **one empty data workspace**, and **no KB content and
  no work product does**.
- **When** the engine is run a second time at the same version, **then** nothing changes.
- **When** the baked payload is regenerated from `live-global/` by the documented step, **then** it
  matches what the engine installs — and it is provably generated from the live-global copy, not
  hand-edited.
- **When** a search is made for tools belonging to this agent, **then** none is found.
- **When** the identity file is read, **then** it names no other agent and carries no procedure.
- **When** the mental model location is read, **then** it is declared in the brain file, matches the
  v10 hidden-dot layout (`.mental-model/<agent>/` inside `live-global/`), and is empty — the Mental
  Model agent's task will fill it.
- **When** every path in every instruction file is resolved, **then** every one points at something
  that exists — you report how many did not, counted, rather than quoting a number from here.
- **When** someone new follows the README, **then** they can reconstruct the four live pieces from
  the mirror without guessing.
- **When** a search is made for KB content outside the mirror, **then** none is found in any engine
  output or target copy produced.

## Constraints

- **Do not fetch anything and do not add sources.** The approved list is closed. If you believe a
  source is missing, report it — do not go get it. Adding an unfetched source is inventing a brain
  (the Architect's plan says so: *an agent with an invented brain is worse than an agent that does
  not exist yet*).
- **Do not build the mental model.** It is the Mental Model agent's task. A stub, a summary, or a
  "placeholder model" is a failure.
- **Do not invent machinery.** A command exists because the process needs one, not to make the shape
  look complete. If the honest answer is "no commands needed yet", that is the answer.
- **Do not make product decisions, and do not let the agent make them.** No roadmap, no "the product
  should be X". Recommend-and-user-decides everywhere.
- **Do not invent methodology.** CIRCLES is the method and it is real. No new frameworks, no
  renamed steps.
- **Do not copy the KB into any live piece.** The engine proves it does not.
- **Do not hand-edit the baked payload** (`lib/master.mjs` or equivalent). It is generated from the
  live-global copy; if they disagree, live-global wins and the payload is regenerated, not patched
  (v10 lines 116–118).
- **Do not create a second hand-maintained copy of anything.** The standing source is the
  `live-global/` copy; any other copy is an engine-generated artifact, produced from that source.
- **Do not invent out-of-scope machinery from v10 §6** — no task numbers, no versioning history, no
  judges' pass/fail machinery, no memory taxonomy, no build order.
- **Do not touch another agent's workspace.** The AlphaX Mini agents are out of scope; leave them
  alone.
- **Do not delete or rewrite the v8 change folder** or the superseded files in this folder.
- **Do not add protection the owner did not ask for.** No backups, no prompts, no confirmations.
- **Do not "improve" anything you notice that is not yours.** Write it in your report and leave it
  alone.

## Not part of this task

- **The mental model's content.** Separate task file — `mental-model-task.md` — for the Mental Model
  agent (registry entry 8). You make the place; they fill it.
- **The live pieces.** Made later, from the finished mirror, per the v10 flow. Nothing live now.
- **The other eleven agents.** And the AlphaX Mini agents.
- **Product decisions, product data, or a roadmap.**
- **Any new methodology.**
- **The v8 change folder** — record only.
- **Any of v10 §6's out-of-scope machinery.**

## Checklist for your own report

- [ ] A plan was written to `plan.md` and the owner answered it before building began
- [ ] The mirror holds the four build-kit parts — `live-global/`, `engine/`, `data-workspace/` with
      its README, and the KB with its `sources.md` index
- [ ] One engine exists, and running it in a brand-new folder sets up the v10 target tree plus one
      empty data workspace, from nothing
- [ ] Running it again at the same version changes nothing — proven by diffing a clean run against a
      re-run, not by reading the code
- [ ] **No KB content appears in any engine output or target copy produced**
- [ ] The baked payload is provably generated from `live-global/`, not hand-edited
- [ ] The mental model location is declared in the brain file, matches the v10 hidden-dot layout, and
      is empty — no stub, no summary
- [ ] Zero tools; no skill names a tool
- [ ] The identity is in its own folder (`live-global/agent/`), names no other agent, and carries no
      procedure
- [ ] Every skill that names a source points at a knowledge base file, not a web URL
- [ ] A README exists, is accurate, and documents how all four live pieces are reconstructed from the
      mirror — and that the KB stays in the build kit
- [ ] Every path in every instruction file resolves
- [ ] Nothing live was installed and nothing in `~/.config/opencode/` was touched for this agent
- [ ] Nothing in the built work makes a product decision or lets the agent make one
- [ ] No source was fetched, no source was added, and no methodology was invented
- [ ] The other eleven agents were untouched; the AlphaX Mini agents were left alone; the v8 change
      folder and the superseded files are intact
- [ ] Anything you noticed and deliberately left alone is written down