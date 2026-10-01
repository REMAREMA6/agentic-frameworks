# Agent Workspace Specification

## Purpose

Defines the shape all twelve agents share: what a workspace holds, the four live pieces an agent's
live side is made of — the live global, the live engine, the target project, and the data per
workspace — and the mirror, which is a **build kit** that lets someone starting from nothing
reconstruct all four live pieces. The shape is uniform for every agent, real and helper alike, with
exactly one variation: an agent with no mental model simply has none.

Source of record: the owner's plan v10, `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md`. This spec carries v10. The older v8 and v9 accounts are **not** the plan of record; where any of them disagree, v10 wins.

This spec makes concrete the workspace requirement already stated in `roles-boundaries`. It does not restate it, and nothing here loosens it.

## Requirements

### Requirement: Every agent is one workspace holding four things

Each of the twelve agents SHALL have exactly one workspace, and that workspace SHALL hold everything about that agent:

- **the engine** — the CLI, the machine that does the work
- **the instructions** — the skills and commands, and never tools
- **the mental model** — the agent's own thinking, if it has one
- **the data workspace** — where the agent's real work actually happens

Nothing about an agent SHALL live outside its own workspace. The recipe does not change with the agent's kind: a real agent and a helper agent are built the same way, and the only difference is whether a mental model sits in the workspace.

#### Scenario: A helper agent is set up

- **WHEN** an agent with no mental model — the Mental Model Agent, the Decision Agent, or one of the three judges — is given its workspace
- **THEN** the workspace is built exactly as a real agent's is, minus the mental model, and the agent works from it alone

#### Scenario: An agent's material is found in another agent's workspace

- **WHEN** something belonging to an agent is found living only inside a different agent's workspace
- **THEN** that is a defect: it belongs in its own agent's workspace, and borrowing is what "standalone" forbids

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

### Requirement: The instructions are whatever that agent actually has

The instructions SHALL be the skills and commands the agent genuinely has. No agent SHALL be required to carry commands, or any number of them, in order to conform. An engine's setup SHALL write whatever instructions it holds and SHALL NOT fail or complain because one kind is absent.

*Owner's ruling, 2026-09-29: skills and commands depend on what is available, not a must.*

#### Scenario: An agent has skills and no commands

- **WHEN** an engine holding three skills and no commands is set up in a project
- **THEN** the three skills are written ready to use, no commands are invented to fill the gap, and setup succeeds

#### Scenario: An agent is checked for conformance

- **WHEN** a workspace is reviewed against this specification
- **THEN** it is conforming if it holds the instructions that agent has, and missing commands are not counted against it

### Requirement: An agent's instructions are skills and commands — never tools

An agent's instructions SHALL be **skills and commands only**. No agent SHALL carry a **tool** as part of its own shape. A tool — an in-process ability registered with opencode and handed to the model to call — is not how these agents are built, and SHALL NOT appear in a workspace, in the mirror, or in what an engine installs.

Anything an agent does beyond thinking and writing files SHALL be reached by running a **command**. A command carries the instruction and invokes the agent's engine; the engine does the work. An engine SHALL NOT write, register, or depend on a tool.

The reason is uniformity. Every agent's engine then has the same single job — write skills and commands into a workspace — instead of each engine inventing its own machinery for abilities. One shape, one job, for all twelve.

*Owner's ruling, 2026-09-29: no more tools. Every tool is converted into a command.*

#### Scenario: A tool is found in an agent's shape

- **WHEN** a tool is found belonging to an agent — a hand-written tool, a compiled helper, or an ability registered with opencode
- **THEN** that is a defect: the capability is converted into a command, the tool is removed, and nothing the agent's skills say to do depends on the tool afterwards

#### Scenario: An agent needs a capability that used to be a tool

- **WHEN** an agent needs something formerly provided by a tool — searching, checking, reading another file's structure
- **THEN** it is provided as a command, and the agent's skills name that command

#### Scenario: A workspace is reviewed for conformance

- **WHEN** a workspace is reviewed against this specification
- **THEN** any tool found in it fails the review, and the finding names the tool and the command it should have been

### Requirement: Running the engine sets up a workspace, and the data starts empty

When an agent's engine is run inside a target project it SHALL: write the instructions ready to use, write the mental model if the agent has one, and create an **empty** data workspace beside them. It SHALL bring no content into the data workspace — the real work is created there afterwards, by the agent doing the work.

#### Scenario: Setup in a brand new empty folder

- **WHEN** the engine is run in a folder that holds nothing
- **THEN** the instructions and the mental model appear, the data workspace appears empty, and no work product appears in it

#### Scenario: Setup is run again

- **WHEN** the engine is run a second time in the same project
- **THEN** the existing work in the data workspace is untouched, because setup writes instructions and creates the data workspace — it never fills the data

### Requirement: An agent that works in a workspace it does not own creates a data workspace there

An agent brought into a workspace it does not own SHALL create a data workspace **inside that workspace**, and everything it accumulates SHALL go there. The data belongs to the workspace the work was done in, not to the agent that happened to do it.

**The CBR agent is the worked example, and it owns no single case bank.** When it is brought into a workspace it creates a data workspace there and keeps **that workspace's** case bank inside it. A case is recorded in the data workspace of the workspace **where the error was made** — never in the data workspace of the agent that called it.

*Owner's ruling, 2026-09-29.*

#### Scenario: An agent is used inside someone else's workspace

- **WHEN** an agent is brought into a workspace that is not its own, to do work there
- **THEN** it creates a data workspace inside that workspace, and what it accumulates goes there and not into its own

#### Scenario: An error is made while working in a workspace

- **WHEN** the CBR agent is present in a workspace where an error was made — the video agent working inside Shorts Studio, say
- **THEN** the case is recorded in **that** workspace's data workspace, because that is where the mistake was made, and not in the video agent's own data workspace

### Requirement: The mirror is a build kit, not a second copy

The mirror SHALL exist so that someone starting from nothing — another person, another agent, a fresh
machine — can reconstruct every live piece of the agent (v10 §2, lines 35–43). It SHALL contain:

- a copy of the **live global** (`live-global/`),
- a copy of the **live engine** (`engine/`),
- an **empty data workspace**, not bare — accompanied by a README explaining what it is for and what
  belongs in it (`data-workspace/` + README), and
- **anything else a builder would need** that the three items above do not capture. Whether an agent
  has any such material is a property of that agent, not of this recipe: a kit carries whatever its
  own installed instructions read, and an agent whose instructions read nothing extra has nothing
  extra to carry. What it is differs per kit, so no kit is named here — a kit's own README states
  what that kit carries. Whatever it is, it is build-kit material: carried by the mirror and cited
  at its kit home, and never installed into a target project.
  *Owner's ruling, 2026-09-30: the build kit is anything needed to build to the setup — it is called a
  build kit, not a duplicate of the live setup.*

An installed instruction file that cites such material names the **kit's** copy of it, so the citation
resolves for whoever holds the build kit; the engine is not expected to deliver it into a project.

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

### Requirement: Methodology and mental model are different things, from different sources

The **methodology** is how an agent does its procedural work — the format it writes in, the steps it follows. The **mental model** is expert judgment, built from its own separate knowledge base about the actual domain the agent has to reason about. The two SHALL never be built from the same source.

A mental model built from the system's own documentation of its own tooling is a manual, not a mental model. That is wrong at the root, and no later pass repairs it.

The Architect is the worked example. Its methodology is **OpenSpec** — that is how it writes proposals and specs. Its mental model is built from real architecture and system-design material, and **never from OpenSpec's own documentation**, which teaches spec-writing and not judgment.

#### Scenario: An agent's mental model is about to be built

- **WHEN** a mental model is built for an agent
- **THEN** the source material is the expert's own published thinking about that agent's real domain, and not that agent's own procedures, specs, or manuals

#### Scenario: The Architect's mental model is built

- **WHEN** the Architect's mental model is built
- **THEN** it is built from real architecture and system-design material, and OpenSpec's documentation is excluded, because OpenSpec is its methodology and not a source of architectural judgment
