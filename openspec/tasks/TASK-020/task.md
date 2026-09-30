# Task — Ontology Manager, complete

**This is entry 1 of 12. This is the whole agent, not a small part of it.**

## Read this first — before you build anything

**`/home/lordwhitefire/Downloads/documentation-framework-review.md`**

The design you must match is in **section 9C** — rulings 31 to 43. It is already decided. **Do not re-derive it, and do not ask again what it already answers.**

**Also read:**
- `/home/lordwhitefire/agentic-frameworks/openspec/specs/roles-boundaries/spec.md` — the boundaries
- `/home/lordwhitefire/agentic-frameworks/openspec/specs/ontology/spec.md` — what the ontology holds

**If something here seems to conflict with the plan, the plan wins — and say so in the report rather than deciding it yourself.**

## What we are building

The Ontology Manager, as a complete agent with three parts.

| Part | Where it lives | What it is |
|---|---|---|
| **The program** | outside any workspace | the `om` command you run to do the work |
| **The identity and skills** | `~/.config/opencode/` | who the agent is and how it works |
| **The mental model** | `~/.config/opencode/mental-models/ontology/` | the agent's thinking |
| **The data** | in each workspace | an empty folder to start; the real ontology goes here |

**Two copies, and they are different things:**

- **The live copy** — where it actually runs: the program, the identity, the skills, the mental model.
- **The framework copy** — in `agentic-frameworks/ontology/`. It holds the program and the data, so the whole agent can be read, changed and saved in one place.

**This agent shares nothing with the other eleven.** Each gets its own program, identity, skills, mental model and data. Nothing here reaches into another agent's space.

## The layout

Under `~/.config/opencode/`, three folders side by side:

```
~/.config/opencode/
├── agent/
│   └── ontology-manager.md          ← the identity
├── skills/
│   ├── openspec-*                   ← OpenSpec's own skills
│   └── ontology-*                   ← ours
└── mental-models/
    └── ontology/                    ← the model files
```

**The naming rule for skills — this is how you tell who owns what:** every skill is prefixed with the name of the agent that owns it.

- `openspec-propose`, `openspec-apply-change` → **OpenSpec's.** Not ours. Do not touch them.
- `ontology-decision-making` → **ours.**

When you cannot tell from the name who owns a skill, that is a bug in the name. Fix the name.

## The skill naming

The skills the Ontology Manager owns, all prefixed `ontology-`:

| Skill | What it is for | Status |
|---|---|---|
| `ontology-decision-making` | tells the agent to get a decision — see the section below | **build this now** |
| `ontology-manager-usage` | already exists, use the workflow already in it | keep it |

## The decision skill

**Build `ontology-decision-making`.**

The Ontology Manager does not decide things itself. When it needs a decision, this skill tells it what to do.

**The rule: it spawns the Decision agent. Not a sub-agent. A separate agent.**

- It is a **separate agent**, with its own identity, in `agent/`. It is not a sub-agent and must never be written as one.
- **That agent does not exist yet.** It is built later, as its own entry in the registry. That is expected. Your skill points at it by name; you do not build it and you do not stub it.
- When the Decision agent exists, it does this: **it reads the mental model and returns a decision.**

**So the flow is:** the Ontology Manager hits a decision → the skill tells it to spawn the Decision agent → the Decision agent reads the mental model → the decision comes back.

**Write the skill so this is unambiguous.** Anyone reading it should not be able to come away thinking the Ontology Manager decides for itself, or that it spawns a sub-agent.

**Do not write the Decision agent's identity file.** Do not write anything in `agent/` for it. You only write the skill that points at it.

## The rule we follow

**Copy OpenSpec. Exactly. Even the parts that are awkward.**

We are not making a new design. We do what OpenSpec does. If OpenSpec loses something, we lose it too.

- The **master copy** of the files lives inside the program, not as loose files.
- The program **copies them out** into the workspace.
- The program **makes the empty data folder**.
- Every copied file gets a **version note** so the program knows which version wrote it.
- A **refresh** command compares that note to the program's own version. Same version, nothing happens. Different version, it writes the files again.
- A **force** option writes the files again even when the version is the same.
- The program **never looks inside the files**. It only compares version numbers. If you edit a file by hand, the program will not notice and will not tell you.
- The refresh command **never touches the data folder.**
- The program finds the workspace when you run it. The path is never written into the files.

**The awkward part, and the owner already agreed to it:** when the version changes, the refresh **overwrites the instruction files and the mental model, and the old copy is gone.** No backup.

You said on 2026-09-28: *let it be exactly as OpenSpec, I can worry later.*

**So this task must not add a backup, a merge, a diff, or a safety check.** Adding one is a failure, not an improvement.

## What is there today

Checked 2026-09-28:

- **The program** — built, at `agentic-frameworks/ontology/program/`, with `package.json`, `bin/om.mjs`, `lib/master.mjs`, `build-master.mjs`. Installed live as `om`, pointing at `~/.config/opencode/ontology-manager/bin/om.mjs`. Commands: `om init [path]`, `om update [path]`, `om update --force`.
- **The identity file** — `~/.config/opencode/agent/ontology-manager.md`, with an identical copy at `agentic-frameworks/.opencode/agent/ontology-manager.md`. Both 9756 bytes. It does not name any other agent.
- **The skills** — 7 live under `~/.config/opencode/skills/`: 6 are OpenSpec's, 1 is ours (`ontology-manager-usage`).
- **The data** — `ontology.yaml`, plus `openspec/config.yaml` and `openspec/specs/`.
- **The mental model** — **finished and final.** Do not change it, shorten it, summarise it, or comment on it. It is the owner's. Your job is to place it correctly, nothing more.

## What is left to build

1. **The `mental-models/` folder does not exist live.** There is no `~/.config/opencode/mental-models/` at all. Put the model files in `~/.config/opencode/mental-models/ontology/`.
2. **The decision skill does not exist.** Build `ontology-decision-making`, as described above.
3. **The program has never been run under test.** It exists. Nobody has proved it works.
4. **There is no testing report** in this folder at all.
5. **A stale leftover:** `~/.config/opencode/.tmp-v7test/` holds an old copy of the model from an old test. Report it. Do not delete it without saying so.
6. **The data folder was made by hand**, not by the program. It has no `changes/`, no `changes/archive/`, and no version notes.

## How you will know it is done

1. In a brand new empty folder, `om init` creates the instruction files and the empty data folder. **Nothing else.** No ontology content yet.
2. Every file it writes has a version note in it.
3. `om update` again, same version, **changes nothing.**
4. Edit one instruction file by hand. Run `om update`, same version. **It does not notice and does not change your edit.** Say this plainly in the report.
5. Change the version. Run `om update`. The instruction files **and the mental model** are written again, and the old copy is gone. **No backup exists.**
6. `om update --force` writes the files again even with the same version.
7. The master copy is inside the program. **No instruction file is written and kept by hand.**
8. The data folder is empty right after setup.
9. `~/.config/opencode/mental-models/ontology/` exists and holds the model files, unchanged. Checksum them against the source and prove they match.
10. `skills/` contains `ontology-decision-making`, named with the `ontology-` prefix, and it points at the **Decision agent** as a separate agent.
11. No skill we own is missing its prefix, and no OpenSpec skill was renamed or edited.
12. The live and framework copies of every identity file are identical. **Prove it with a checksum.**
13. The identity file does not name any other agent.
14. The identity file no longer claims the ontology cannot hold relations or constraints.
15. **Search the whole repo** for anywhere that still says the ontology has no relations or no constraints. Every hit is either fixed or explained.
16. `openspec validate --all` still says 14 passed, 0 failed.

## Not part of this task

- The other eleven agents. **Do not touch another agent's program, identity, skills, mental model or data.**
- **The Decision agent itself.** It is a separate entry in the registry. Write the skill that points at it; do not build it.
- The judges, the video editing framework, and anything in the CBR work.
- **The mental model's content.** It is final.
- `/home/lordwhitefire/agentic-frameworks/openspec/tasks/TASK-019/report.md` — never change it.

**The report already in this folder is from 16:20 and only covers copying the identity file across. It is stale. A new report covering the whole of this task is needed.**
