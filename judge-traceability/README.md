# Traceability Judge — build kit

An agent that answers **one** question and nothing else:

> Does the finished work trace back to a specific line in the material it was given?

It answers **PASS** or **FAIL**, names the exact lines it traced to, and hands back the path to
the verdict it wrote. It never gives an overall grade. It never widens its own question — whether
the thinking is real, or whether the work is on topic, belong to two other judges.

This kit is the **materials** to build that agent's live setup from scratch. The live setup itself —
`~/.config/opencode/judge-traceability/` — is the real thing, and it is the source of truth.

## The one direction that matters

```
live setup  ──built into──▶  payload  ──written into──▶  a project
~/.config/opencode         lib/master.mjs              .opencode/…
```

Everything starts in the **live setup**. The payload is a snapshot of it, and a project is a
snapshot of the payload. Neither is edited by hand.

**Never build the kit into the live setup by running the kit's engine.** Read a file here, change
it in the live setup, then `jtrace build`, then copy the result back here. Building from the kit
is how a machine ends up running instructions nobody actually uses.

## `build`, `init`, `update` and `check` belong to the live setup only

The live setup has its own copy of the machine, installed once per machine. The copy in this kit is
reference material. `engine/bin/jtrace.mjs` here is not what you run.

## `engine/lib/master.mjs` is absent on purpose

The payload is generated from the live setup. Shipping a copy inside the kit would make two
sources of truth, and two truths is one too many. The live setup's payload is the only one.

## The kit's `engine/bin/jtrace.mjs` will not run. That is expected.

It imports `../lib/master.mjs`, which is deliberately not here. You will get a module-not-found
error. Nothing is broken — that is what an un-baked engine looks like.

## What is in this kit

```
judge-traceability/
├── engine/                 the machine, without the payload
│   ├── bin/jtrace.mjs
│   ├── lib/bake.mjs
│   └── package.json
├── live-global/            a plain copy of the live setup's instruction files
│   ├── agent/judge-traceability.md
│   └── skills/judge-traceability-brain-precedence/SKILL.md
├── data-workspace/         empty, with a README saying what belongs in it
└── README.md               this file
```

### The two instruction files

| file | what it is |
|---|---|
| `live-global/agent/judge-traceability.md` | the judge itself — its one question, how it answers, where it writes |
| `live-global/skills/judge-traceability-brain-precedence/SKILL.md` | the rule for which of the two models it is handed wins when they disagree |

There is **no** framework, **no** mental model and **no** knowledge base, and that is correct
rather than a gap. This judge answers one yes-or-no question and owns no thinking of its own. It is
handed material to check. Nothing is invented to fill the hole.

The brain-precedence skill is this judge's **own copy**, owned and shipped under its own name. No
other agent points at it and no other agent may edit it.

## The shape of an installed workspace

```
<project>/
├── .opencode/
│   ├── agent/judge-traceability.md
│   ├── skills/judge-traceability-brain-precedence/SKILL.md
│   └── commands/          empty — the command layer is part of the shape
└── judge-traceability/    empty — the one place the judge may write
```

No `.mental-model/` is created, and none is ever looked for.

## Rebuilding the live setup from this kit

Only when the live setup is lost. The live setup is the normal source; this is the recovery path.

1. Put the two instruction files where they belong:

   ```
   ~/.config/opencode/agent/judge-traceability.md
   ~/.config/opencode/skills/judge-traceability-brain-precedence/SKILL.md
   ```

   The skill's `name:` inside the file must match its folder name, or opencode registers the old
   name.

2. Put the machine in place: `engine/bin/jtrace.mjs`, `engine/lib/bake.mjs`,
   `engine/package.json` → `~/.config/opencode/judge-traceability/`.

3. Put `bin/jtrace.mjs` on your `PATH` as `jtrace`.

4. The first bake has to be done by hand, because the machine cannot find the payload it is meant
   to create. From inside `~/.config/opencode/judge-traceability/`:

   ```sh
   node --input-type=module -e "import { bake } from './lib/bake.mjs'; bake(process.env.HOME + '/.config/opencode')"
   ```

   After that, `jtrace build` works normally.

5. Check it:

   ```sh
   jtrace check
   ```

   You want: *in sync with the baked payload — 2 managed files, none drifted.* Two, because the
   identity plus its one skill.

6. In a project you want to set up: `jtrace init <path>`.

## The four commands

| command | what it does |
|---|---|
| `jtrace build` | bake the live setup into the payload, moving the version up by one |
| `jtrace init [path]` | write the two instruction files into a project, and create an empty `judge-traceability/` |
| `jtrace update [path]` | copy a newer payload over an older install — never backwards |
| `jtrace update --force` | rewrite the instruction files even when the version has not moved |
| `jtrace check [path]` | report whether the installed files still match the payload. Read-only: it writes nothing |

`update` reads only the `generatedBy` stamp, never the content of your files. If the payload is not
newer, it says so and touches nothing.

## Two sharp edges, on purpose

**`jtrace init` overwrites without asking.** It writes unconditionally, with no version gate, so
running it a second time at the same version destroys a hand edit with no warning. `om`, `pman`,
`vedit` and `dcon` all behave the same way. If you have hand-edited an instruction file, use
`jtrace check` to look and `jtrace update --force` to rewrite on purpose — **not** `jtrace init`.

**Nothing is ever backed up.** When the version moves, the old instruction files are overwritten
and gone. No merge, no diff, no prompt.

## What the judge may write

Exactly one path pattern:

```
**/judge-traceability/**
```

Both `edit` and `write` deny everything else. `.opencode/artifacts/` does not appear anywhere —
it was removed from the identity entirely. The judge records one thing, the verdict it hands back,
inside its own data workspace, and returns the path.

## Pointing the machine at a different setup

```sh
export JTRACE_LIVE_GLOBAL=/some/other/config/root
```

That root needs `agent/judge-traceability.md` and `skills/judge-traceability-brain-precedence/`.
It does **not** need a `.mental-model/` folder, and the machine will not look for one.

## The environment it expects

- **Node** with ES modules. `package.json` sets `"type": "module"`.
- **No dependencies.** Nothing to install, no `node_modules`, no lockfile.

## A note on the version in `engine/package.json`

The version lives in `package.json`, not in the payload. The payload carries no version at all;
the stamp is injected into a **project's** files at the moment they are written.

The rule that keeps `build` and `update` apart: `build` moves the version forward **only after a
bake has actually succeeded**, and `update` moves a project forward only when the payload's version
is newer than the stamp it finds. A failed bake changes nothing.