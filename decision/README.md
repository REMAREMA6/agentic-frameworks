# Decision agent — build kit

**This folder is reference material. It is never operated.**

There is no engine run here, no `dcon build`, no `dcon init`, no `dcon update`, no `dcon check`.
Nothing in this repository is ever installed from, and nothing here is connected to a live setup. If
you find an instruction anywhere in this folder that tells you to run a command from inside it, that
instruction is wrong.

The kit exists so that someone starting from nothing can reconstruct the agent: the code and the
three instruction files. Files are copied across **by hand**, in both directions, and nothing
automates it.

There is no framework and no mental model to reconstruct. This agent has none, on purpose — see
*What is in this kit*.

## The one direction that matters

| | |
|---|---|
| **The live setup** — `~/.config/opencode/` and `~/.config/opencode/decision/` | the truth. Real, run, versioned by `dcon build` |
| **This kit** — `decision/` | materials for rebuilding, kept current with the live setup by hand |

Changes start in the live setup and are copied **into** this kit. Never the other way round. A
change made here first and copied outwards is how the two start telling different stories — which
is exactly what happened once already, when the agent's name was corrected in the live setup and the
kit's engine kept the old version. Both now sit at the same version.

## `build`, `init`, `update` and `check` belong to the live setup only

They are run against `~/.config/opencode` and against projects. They are never run against this
folder. The kit is a box of parts, not a workshop.

## `engine/lib/master.mjs` is absent on purpose

`lib/master.mjs` is the **payload** — the three instruction files baked into one module. It is a
build product of `dcon build`, and it is not committed here.

A kit that shipped its own payload would carry a second, frozen copy of the truth that quietly goes
out of date. So the kit ships the **baker** and not the baked thing.

## The kit's `engine/bin/dcon.mjs` will not run. That is expected.

`dcon.mjs` imports `lib/master.mjs` at the top level. With no payload there, it cannot start.

So a fresh copy of this kit needs one hand-run step before the four commands work:

```sh
cd engine
node --input-type=module -e 'import {bake,defaultLiveGlobal} from "./lib/bake.mjs"; console.log(bake(defaultLiveGlobal()))'
```

That builds the payload from your live setup. After it, `dcon --version`, `dcon build`, `dcon init`,
`dcon update` and `dcon check` all work.

This step is only needed on a fresh copy. Changing the live setup is a separate, deliberate act —
`dcon build` — so the payload never moves unless someone says so.

## What is in this kit

```
decision/
├── engine/          the machine: bin/dcon.mjs, lib/bake.mjs, package.json. No payload.
├── live-global/     a plain copy of the three instruction files, exactly as they sit live
├── data-workspace/  empty, with a README saying what belongs in it
└── README.md        this file
```

Plus two folders that are **not** installed and are never touched by a build:

- `openspec/` — the closed design history. It keeps old wording on purpose, including the
  `.opencode/artifacts/` path this agent used before the owner's `decisions/` ruling. It is the
  record of what was once decided.
- `plugins/decision-gate.ts` — **out of scope** for this agent, left untouched.

### The three instruction files

| File | What it is |
|---|---|
| `agent/decision-agent.md` | who the agent is, what it may touch, and the two-model precedence rule |
| `skills/decision-brain-precedence/SKILL.md` | which brain wins when two disagree |
| `skills/decision-consultation/SKILL.md` | how an agent hands over a question and gets a decision back |

**Three files. Never four.** There is no framework file, no mental model, no knowledge base. The
Decision agent reads *other* agents' frameworks; it owns none of its own.

## The shape of an installed workspace

```
<project>/
├── .opencode/
│   ├── agent/decision-agent.md
│   ├── skills/decision-brain-precedence/SKILL.md
│   ├── skills/decision-consultation/SKILL.md
│   └── commands/          empty — the command layer, part of the v9 shape
└── decisions/             empty — the one place the agent may write
```

No `.mental-model/` is created, and none is ever looked for.

## Rebuilding the live setup from this kit

Only when the live setup is lost. The live setup is the normal source; this is the recovery path.

1. Put the three instruction files where they belong:

   ```
   ~/.config/opencode/agent/decision-agent.md
   ~/.config/opencode/skills/decision-brain-precedence/SKILL.md
   ~/.config/opencode/skills/decision-consultation/SKILL.md
   ```

   Each skill's `name:` inside the file must match its folder name, or opencode registers the old
   name.

2. Put the machine in place: `engine/bin/dcon.mjs`, `engine/lib/bake.mjs`, `engine/package.json`
   → `~/.config/opencode/decision/`.

3. Put `bin/dcon.mjs` on your `PATH` as `dcon`.

4. Build once, from inside `~/.config/opencode/decision/`:

   ```sh
   dcon build
   ```

5. Check it:

   ```sh
   dcon check
   ```

   You want: *in sync with the baked payload — 3 managed files, none drifted.* Three, because the
   identity plus two skills. A Product Management engine at the same count reports nineteen, because
   it also carries eleven mental-model files.

6. In a project you want to set up: `dcon init <path>`.

## The four commands

| command | what it does |
|---|---|
| `dcon build` | bake the live setup into the payload, moving the version up by one |
| `dcon init [path]` | write the three instruction files into a project, and create an empty `decisions/` |
| `dcon update [path]` | bring an older install up to the newer payload — **forward only** |
| `dcon check [path]` | **read-only.** compare an install to the payload and report drift. Writes nothing |

`dcon check` with no path, in a folder holding no Decision files, says so and checks the live
setup instead.

`dcon init` has no such fallback. With no path it writes into the folder you are standing in.

## Two sharp edges, on purpose

**`init` overwrites hand edits.** `update` reads the `generatedBy` stamp and leaves a hand-edited
file alone unless you pass `--force`. `init` does not read the stamp at all — it writes
unconditionally, so a same-version `init` wipes a hand edit with no warning. `om`, `pman` and
`vedit` all behave this way; the Decision engine was kept the same rather than made the odd one out.

If you have hand-edited an instruction file, use `dcon check` to look and `dcon update --force` to
rewrite on purpose. Not `dcon init`.

**A half-copied skill folder is refused.** If either of the two skills is missing or half-copied in
the live setup, `dcon build` **stops and names it**, and the version does not move. A build with a
hole in it is worse than no build: it would install half an agent and then crash.

## What the agent may write

Exactly one path pattern:

```
**/decisions/**
```

Everything else is denied, for both `edit` and `write`. The agent reads what it is given, reasons
about it, hands back a decision, and records that decision in its own `decisions/` workspace,
returning the path. It executes nothing and edits nothing else.

`.opencode/artifacts/` is **gone** — the path this agent used to write to, before the owner's
ruling. It exists nowhere in the live setup or this kit. The only file that still names it is this
README, in this sentence, so that anyone who knew the old rule is not misled.

## Pointing the machine at a different setup

`DCON_LIVE_GLOBAL=/some/path` reads and bakes that folder instead of `~/.config/opencode`. Useful
for rehearsing the whole thing somewhere throwaway before it touches the real setup.

## The environment it expects

Node, with ES modules. Nothing else — no packages to install.

## A note on the version in `engine/package.json`

It carries the **real live version**, copied across. A version labels real content; a pinned `1.0.0`
would invent a version that never existed.

The version lives in `package.json` and **not** in the payload — `lib/master.mjs` carries no version
of its own. The `generatedBy` stamp is injected into a **project's** files at write time, not into
the payload. So the payload alone cannot tell you which build it came from.

Two builds in a row with no input change produce byte-identical payloads while the version moves.
That is correct: the inputs did not change.