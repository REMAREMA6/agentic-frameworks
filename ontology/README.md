# Ontology Manager — build kit

**This folder is reference material. It is never operated.**

There is no engine run here, no `om build`, no `om update`, no `om init`, no `om check`. Nothing in
this repository is ever installed from, and nothing here is connected to a live setup. If you find an
instruction anywhere in this folder that tells you to run a command from inside it, that instruction
is wrong.

The kit exists so that someone starting from nothing can reconstruct the agent: the code, the
instructions, and the thinking. Files are copied across **by hand**, in both directions, and nothing
automates it.

## The one direction that matters

| | |
|---|---|
| **The live setup** — `~/.config/opencode/` and `~/.config/opencode/ontology-manager/` | **The source of truth.** This is where the agent is designed and edited, day to day. This is the only place anything is **run**. |
| **This kit** — `ontology/` | Materials for rebuilding, kept current with the live setup. Never operated. |

> **Design and edit in the live global. Rebuild the kit to match it when it changes. Run the live
> engine wherever the work is.**

The old README had this backwards — it called the kit the source and said the live copy was made from
it. That is corrected here (2026-10-01). The reason it matters is beyond this agent: the framework's
other agents are built by copying a reference. An inverted direction in a reference kit gets
inherited by everything copied from it.

## `build` and `update` belong to the live setup only

`build` and `update` are **not** run here and **must not** be run here.

| Command | Where it runs |
|---|---|
| `om build` | the **live setup only** — bakes the live global into the payload, advances the version |
| `om init [path]` | anywhere, on a target project |
| `om update [path]` | anywhere, on a target project |
| `om check [path]` | anywhere — read-only |
| `om --version` | anywhere |

To change what the agent installs: edit the live global, then run `om build` **in the live setup**.
Then copy the changed files into this kit by hand.

## `engine/lib/master.mjs` is absent on purpose

The payload is **generated output**. It is not in this kit, and its absence is correct — not a
missing file.

It is created by installing the engine and running `om build` in the **live setup**. Three reasons it
does not ship here:

- **Nothing may read it.** This kit's engine is never run, so a payload inside it has no reader and
  cannot do the job it would be kept for.
- **A shipped payload snapshot is the proven source of false states.** Hand-copying a generated file
  is exactly how drift happens, and it happens silently. A payload sitting in a kit looks current
  long after it stopped being current.
- **`build` regenerates it** from the live global, and this kit already carries the full content in
  `live-global/` — the same content, in a form a person can read and diff.

So the content ships as **readable source**, and the payload ships nowhere.

## The kit's `engine/bin/om.mjs` will not run. That is expected.

```js
import { STAMPED, MODEL } from "../lib/master.mjs"
```

The import is left exactly as it is in the live engine, and `master.mjs` is deliberately not here, so
running the kit's copy fails with `ERR_MODULE_NOT_FOUND`. **That is not a defect — do not file it as
one, and do not "fix" it by adding a payload or editing the import.**

The import is byte-identical to the live engine's. Keeping it identical is the point: this folder is
here so a reader can see the real code, and a patched import would show them code that is not what
runs.

## What is in this kit

```
live-global/                          the content, in the config-root layout a human reads
  agent/ontology-manager.md             the agent's identity — carries the MOBMAS methodology
  skills/                              the three skills it works from
    ontology-build-update/               build and update the ontology from the architecture
    ontology-decision-making/            get a decision from the Decision agent
    ontology-validation/                 check work against the ontology — anyone can use this
  commands/README.md                     the command layer — empty for now, on purpose
  mental-model/ontology/                 the mental model (568 files)
engine/                               the code
  bin/om.mjs                             the CLI — byte-identical to the live engine's
  lib/bake.mjs                           the bake, called by `om build` in the live setup
  package.json                           the real version, copied from live
data-workspace/                        empty — stands for the `ontology/` folder a project gets
intent/knowledge-base/                 the MOBMAS + Uschold & King sources the model was built from
openspec/                              NOT OURS — the architecture agent's data workspace, left in place
README.md                              this file
```

### Why `live-global/` is visible and the real one is hidden

`live-global/` here is a **plainly-named, visible** copy. In the live global the same content is
**hidden** — `agent/`, `skills/`, and `.mental-model/ontology/` — because the platform's convention is
that agent-owned things stay out of plain sight.

The two are **not byte-identical by path, on purpose.** Compare them by content and intent, not by
diffing paths. The live global is where editing happens; this is the readable copy kept beside it.

## The shape of an installed workspace

Five parts. Nothing about an agent lives outside its own workspace.

| | What it is | Where (installed) |
|---|---|---|
| **The engine** | the CLI — the machine that does the work | `~/.config/opencode/ontology-manager/`, once, globally |
| **The identity** | who the agent is | `.opencode/agent/` |
| **The skills** | what it works from | `.opencode/skills/` — 3 |
| **The commands** | what it can be told to do | `.opencode/commands/` — **empty for now** |
| **The mental model** | its own thinking | `.mental-model/ontology/` (568 files) — **hidden** |
| **The data workspace** | empty, where its real work happens | `ontology/`, per project |

**The command layer is empty on purpose.** The layer is part of the design; there are no commands
yet. Same state as the empty data workspace — the shape is right before there is anything to put in
it. The file shape is borrowed from OpenSpec: `commands/<name>.md`, `description` in frontmatter,
instructions in the body.

**The model ships, and this agent never reads it.** No agent loads its own model, because the content
bloats its work. The 568 files are there for the Decision agent and the three judges, which are the
only kinds of agent allowed to consult one.

**`openspec/` is not one of them.** It is the data workspace of a *different* agent — the
architecture agent's — left here in the kit. The CLI does not install it, does not read it, and does
not touch it. It is not ours.

## The three skills

| Skill | What it does |
|---|---|
| **`ontology-build-update`** | **Builds and updates the ontology from the architecture.** Asks where the architecture is, then writes concepts, relations, and constraints into `ontology/`. Also answers questions about the ontology. It does not validate work. |
| **`ontology-decision-making`** | **Gets a decision.** Spawns the Decision agent, a separate agent, and hands it the question. The Decision agent is the one that decides. |
| **`ontology-validation`** | **Checks work against the ontology and returns pass or fail**, with the failing part named. Spawns three judges to do the checking. |

**The validation skill is not the Ontology Manager's alone.** It belongs to the ontology, and anyone
can run it: the Builder after building, the Ontology Manager on its own work, any other agent that
wants to know whether what it did is on the map. Whoever holds the work runs the skill and gets pass
or fail back.

Each skill names other agents — that is where the wiring belongs. The identity names none.

> **A skill is named for what it is, not for who may call it.**

`ontology-validation` is the ontology's validation skill. "Anyone may run it" is a fact about
permission, not about identity, and it never becomes part of the name.

## What the engine does, in the live setup

```bash
# ALL of these run in the LIVE setup or against a TARGET PROJECT — never in this kit.

om init <project>       # write the instruction files, create the empty data workspace
om check <project>      # the standing drift check — read-only, writes nothing
om update <project>     # copy a NEWER payload over an older install — never backwards
om build                # bake the live global into the payload (live setup only)
```

To change what the agent installs: edit the live global, run `om build` there, then `om init` a
throwaway project and `om check` it. Copy the changed files into this kit by hand.

## Behaviour you must know before running `update`

`update` behaves exactly like OpenSpec's own, and it is **destructive by design**:

- **It only ever moves a project forward.** An install already ahead of the payload is left alone
  entirely, and `--force` does **not** override that — there is no way to downgrade by accident.
- **On the init/update path it never reads an instruction file's content.** It reads one thing: the
  `generatedBy` stamp. Hand-edit an installed file and `update` will not notice, will not warn, and
  will overwrite your edit without comment on the next version bump. That is OpenSpec's behaviour and
  it is kept exactly, sharp edge included. The one exception is `check`, which reads content and only
  reports.
- **It overwrites the files it knows about.** No backup, no merge, no diff, no confirmation.
- **It leaves unknown files alone.** A file the payload does not contain is never touched.
- **It never touches the data.** `update` does not read, write, or refresh `ontology/`. Only `init`
  creates it, and it creates it empty.

## The Decision agent

`ontology-decision-making` tells the Ontology Manager to spawn the **Decision agent** — a separate
agent, with its own identity and its own authority, which is where decisions come from.

The Decision agent is **not** part of this kit and is **not** built here. The skill points at it by
name. If it is not installed, the Ontology Manager stops and reports rather than deciding alone. Do
not write a substitute for it.

## The three judges

`ontology-validation` spawns three judges, each of which answers **one** question and nothing else:

| Judge | Its one question |
|---|---|
| `judge-domain-relevance` | Is the work about the declared task? |
| `judge-traceability` | Does the work trace back to a specific line in the basis it was given? |
| `judge-cognitive-content` | Is that basis real expert judgement, or a fact restated as thinking? |

A judge file does not know what it is checking — **the skill supplies that, every time.** That is
what makes the same three judges reusable for anything, rather than private to one framework.

The judges are **not** part of this kit either, and are not built here. The skill points at them by
name. One of them failing makes the whole check fail; the verdicts are not averaged.

## A boundary worth stating plainly

The engine installs material the Ontology Manager is **not** to open. It lives apart from the skills,
and the agent is not pointed at it. This is deliberate: the agent that built a thing must not be the
one reasoning from its own account of it. Keep it that way when editing the payload — if an
instruction file needs to explain that material to the agent, something has been moved that should
not have been.
