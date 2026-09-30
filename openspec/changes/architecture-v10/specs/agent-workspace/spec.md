## REMOVED Requirements

### Requirement: Two copies — the mirror and the live one

**Reason**: v10 supersedes v9. The mirror is no longer a second copy of the live workspace — it is a
**build kit** that lets someone starting from nothing reconstruct every live piece (v10 §2, lines
35–49). The live side is not one thing but four, and the mirror is not required to be byte-identical
to it — on purpose (lines 45–49). The old mirror-first flow (design/edit in the mirror, copy the
mirror back) is replaced by: design and edit in the live global, rebuild the mirror to match it when
it changes, run the live engine wherever the work is (lines 51–52).

**Migration**: Replaced by the ADDED requirements below — "Four live pieces", "The mirror is a build
kit, not a second copy", "The engine's output is a baked artifact", and "The knowledge base is part
of the build kit, never any live piece".

## ADDED Requirements

### Requirement: Four live pieces

Each agent's live side SHALL be four pieces, not one (v10 §2, lines 16–26):

- **Live global** — the one real place the agent's skills, commands, and identity live and get read
  from; hidden from plain sight because the platform's own convention for skills and commands requires
  that. It is the agent's actual brain, on this machine.
- **Live engine** — the CLI. It SHALL bake a snapshot from the live global and print that snapshot
  into a target project when run. It is installed once, globally, and belongs to no single project.
- **Target project** — wherever the live engine is run. Each run SHALL set up a ready-to-use copy of
  the agent's skills, commands, and mental model, and create one empty data workspace beside them.
- **Data per workspace** — one empty folder per target project, created by the engine, holding nothing
  but the agent's own real work. Different every time. **Never shipped, never templated.**

The live global's layout on this machine SHALL be `~/.config/opencode/`: `agent/<agent>.md`,
`skills/<agent>-*/`, `commands/<agent>-*.md`, and a hidden `.mental-model/<agent>/` (lines 61–77). A
target project's layout SHALL be `.opencode/agent/<agent>.md`, `.opencode/skills/<agent>-*/SKILL.md`,
`.opencode/commands/` (may be empty — the layer exists first), and `.mental-model/<agent>/` (lines
81–93).

**Design and edit in the live global. Rebuild the mirror to match it when it changes. Run the live
engine wherever the work is.** (lines 51–52)

#### Scenario: Setup in a brand new empty folder

- **WHEN** the live engine is run in a folder that holds nothing
- **THEN** the instructions, the identity, and the mental model appear, the data workspace appears
  empty beside them, and no work product appears in it

#### Scenario: An agent is changed

- **WHEN** a change is made to an agent after it is live
- **THEN** it is made in the live global, and the mirror is rebuilt to match it afterwards

#### Scenario: Work happens

- **WHEN** an agent does real work for a project
- **THEN** it happens in that project's data workspace, not in the live global and not in the mirror

### Requirement: The mirror is a build kit, not a second copy

The mirror SHALL exist so that someone starting from nothing — another person, another agent, a fresh
machine — can reconstruct every live piece of the agent (v10 §2, lines 35–43). It SHALL contain:

- a copy of the **live global** (`live-global/`),
- a copy of the **live engine** (`engine/`),
- an **empty data workspace**, not bare — accompanied by a README explaining what it is for and what
  belongs in it (`data-workspace/` + README), and
- **anything else a builder would need** that the three items above do not capture (for this system:
  the knowledge base).

The mirror SHALL NOT be required to be byte-identical to the live global, on purpose (lines 45–49):
the live global may be hidden per platform convention while the mirror keeps a plainly-named, visible
copy for a human to read. The two SHALL be compared **by content and intent**, not by diffing paths.

#### Scenario: The owner moves an agent to another machine

- **WHEN** the owner copies an agent's mirror folder to another machine
- **THEN** the mirror alone is enough to reconstruct the live global, the live engine, and a data
  workspace, with nothing left unstated that the reader would need to guess

#### Scenario: The mirror and the live global differ in layout

- **WHEN** the mirror stores the live global's content under plainly-named folders while the live
  global hides the same content per platform convention
- **THEN** that is correct, not a defect — the two are compared by content and intent, not by diffing
  paths

#### Scenario: A mirror drifts in content

- **WHEN** the mirror's rebuilt content no longer matches the live global's content or intent
- **THEN** it is a defect to fix — the mirror is rebuilt to match the live global

### Requirement: The engine's output is a baked artifact

The engine's payload (`lib/master.mjs` or equivalent) SHALL be a baked artifact, generated from the
live global — never hand-edited, and never treated as a second source of truth (v10 lines 116–118).
If the live global and the baked payload ever disagree, the live global SHALL win and the payload
SHALL be regenerated.

#### Scenario: The payload disagrees with the live global

- **WHEN** a difference is found between the live global and the baked payload
- **THEN** the live global wins, the payload is regenerated from it, and the payload is not patched by
  hand

#### Scenario: A new item is added to the live global

- **WHEN** a skill or command is added to the live global
- **THEN** the payload is regenerated from the live global — the addition is not written directly into
  the payload

### Requirement: The knowledge base is part of the build kit, never any live piece

The knowledge base SHALL live in the mirror — it is the "anything else a builder would need" that the
build kit carries (v10 line 43). It SHALL NOT be placed in the live global, produced by the engine, or
installed into any target project.

*Owner's ruling, 2026-09-30: the knowledge base is part of the build kit, not part of the live
setup.*

#### Scenario: A fresh run of the engine

- **WHEN** the engine is run in a brand-new empty folder
- **THEN** no knowledge base content appears in what it writes — the KB stays in the mirror

#### Scenario: The live global is inspected

- **WHEN** the live global for an agent is inspected
- **THEN** it holds identity, skills, commands, and the mental model — and no knowledge base content

### Requirement: The mental model is part of the live global

Each agent's mental model SHALL live inside the live global, hidden in the dot-folder
`.mental-model/<agent>/` — one folder per agent, so two models never collide (v10 lines 75–77). A
model is reasoning, not instructions, and it is kept out of sight until something is meant to consult
it.

*Owner's ruling, 2026-09-30: the mental model is part of the live global.*

#### Scenario: A model lands

- **WHEN** an agent's mental model is built
- **THEN** it is written into that agent's `.mental-model/<agent>/` inside its live global, and the
  mirror's copy of the live global carries it too

#### Scenario: A target project is set up

- **WHEN** the engine sets up a target project for an agent that has a mental model
- **THEN** the model is installed at `.mental-model/<agent>/` in the project, ready for its readers

## MODIFIED Requirements

### Requirement: The mirror carries a README that makes the agent shippable

An agent's mirror SHALL contain a README that tells a reader — human or agent — everything needed to
**reconstruct the agent's four live pieces** from the build kit: how the live global is made from
`live-global/`, how the live engine is made from `engine/`, how the data workspace works from
`data-workspace/` + its README, and where the knowledge base sits and that it stays in the build kit.
It SHALL cover what the parts are, how to install the program, how to set up a workspace, what each
command does, and what the sharp edges are.

The bar is that the README is **well written**: accurate, complete, and followable by someone who has
never seen this project. It is **not** required to be proven by running it on a second machine.

*Owner's ruling, 2026-09-29: the README must be well written.*

#### Scenario: The owner moves an agent to another machine

- **WHEN** the owner copies an agent's mirror folder to another machine and follows its README
- **THEN** the README is enough on its own to reconstruct the live global, install the live engine,
  set up a workspace, and bring the agent live, with nothing left unstated that the reader would need
  to guess

#### Scenario: An agent is pushed to GitHub

- **WHEN** an agent's mirror is pushed so someone else can use it
- **THEN** the README is the first thing that reader meets, and it accounts for the whole build kit
  rather than part of it