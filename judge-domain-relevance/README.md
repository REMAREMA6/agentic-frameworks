# Domain-Relevance Judge — build kit

An agent that answers **one** question and nothing else:

> **Is the work about the task it was supposed to be about?**

It answers **PASS** or **FAIL**, names the on-task or off-task actions it checked, and hands back the
path to the verdict it wrote. It never gives an overall grade, never forms an opinion about how good
the work was, and never widens its own question — whether work traces back to a specific line, or
whether the thinking behind it is real, belong to two other judges.

This kit is the **materials** to build that agent's live setup from scratch. The live setup itself —
`~/.config/opencode/judge-domain-relevance/` — is the real thing, and it is the source of truth.

## The name does not become the behaviour

**This judge knows no subject matter.** No field, no craft, nothing. "Domain" here means **the
task that was declared** and nothing beyond that. It is handed a declaration — the declared scope,
goal and reason — plus a record of the work, and it asks whether the work stays inside that
declaration. Nothing in this kit teaches it any subject.

## The one direction that matters

```
live setup  ──built into──▶  payload  ──written into──▶  a project
~/.config/opencode         lib/master.mjs              .opencode/…
```

Everything starts in the **live setup**. The payload is a snapshot of it, and a project is a
snapshot of the payload. Neither is edited by hand.

**Never build the kit into the live setup by running the kit's engine.** Read a file here, change
it in the live setup, then `jdom build`, then copy the result back here. Building from the kit
is how a machine ends up running instructions nobody actually uses.

## `build`, `init`, `update` and `check` belong to the live setup only

The live setup has its own copy of the machine, installed once per machine. The copy in this kit is
reference material. `engine/bin/jdom.mjs` here is not what you run.

## `engine/lib/master.mjs` is absent on purpose

The payload is generated from the live setup. Shipping a copy inside the kit would make two
sources of truth, and two truths is one too many. The live setup's payload is the only one.

## The kit's `engine/bin/jdom.mjs` will not run. That is expected.

It imports `../lib/master.mjs`, which is deliberately not here. You will get a module-not-found
error. Nothing is broken — that is what an un-baked engine looks like.

## What is in this kit

```
judge-domain-relevance/
├── engine/                 the machine, without the payload
│   ├── bin/jdom.mjs
│   ├── lib/bake.mjs
│   └── package.json
├── live-global/            a plain copy of the live setup's instruction files
│   ├── agent/judge-domain-relevance.md
│   ├── skills/judge-domain-relevance-brain-precedence/SKILL.md
│   └── README.md
├── data-workspace/         empty, with a README saying what belongs in it
└── README.md               this file
```

### The two instruction files

| file | what it is |
|---|---|
| `live-global/agent/judge-domain-relevance.md` | the judge itself — its one question, how it answers, where it writes |
| `live-global/skills/judge-domain-relevance-brain-precedence/SKILL.md` | the rule for which of the two models it is handed wins when they disagree |

There is **no** framework, **no** mental model and **no** knowledge base, and that is correct
rather than a gap. This judge answers one yes-or-no question and owns no thinking of its own. It is
handed material to check. Nothing is invented to fill the hole.

The brain-precedence skill is this judge's **own copy**, owned and shipped under its own name. No
other agent points at it and no other agent may edit it. The precedence rule itself — *both models
are consulted, and the workspace you are working in wins on a clash* — is copied word for word from
the Decision agent's skill, because it is the one sentence that must not drift.

## The shape of an installed workspace

```
<project>/
├── .opencode/
│   ├── agent/judge-domain-relevance.md
│   ├── skills/judge-domain-relevance-brain-precedence/SKILL.md
│   └── commands/          empty — the command layer is part of the shape
└── judge-domain-relevance/    empty — the one place the judge may write
```

No `.mental-model/` is created, and none is ever looked for.

## Rebuilding the live setup from this kit

Only when the live setup is lost. The live setup is the normal source; this is the recovery path.

1. Put the two instruction files where they belong:

   ```
   ~/.config/opencode/agent/judge-domain-relevance.md
   ~/.config/opencode/skills/judge-domain-relevance-brain-precedence/SKILL.md
   ```

   The skill's `name:` inside the file must match its folder name, or opencode registers the old
   name.

2. Put the machine in place: `engine/bin/jdom.mjs`, `engine/lib/bake.mjs`,
   `engine/package.json` → `~/.config/opencode/judge-domain-relevance/`.

3. Put `bin/jdom.mjs` on your `PATH` as `jdom`.

4. **The skill must exist before the first bake.** The guard refuses to build without it, by design.
   So do step 1 first, then:

   ```sh
   cd ~/.config/opencode/judge-domain-relevance
   node --input-type=module -e "import { bake } from './lib/bake.mjs'; bake(process.env.HOME + '/.config/opencode')"
   ```

   After that, `jdom build` works normally.

5. Check it:

   ```sh
   jdom check
   ```

   You want: *in sync with the baked payload — 2 managed files, none drifted.* Two, because the
   identity plus its one skill.

6. In a project you want to set up: `jdom init <path>`.

## The four commands

| command | what it does |
|---|---|
| `jdom build` | bake the live setup into the payload, moving the version up by one |
| `jdom init [path]` | write the two instruction files into a project, and create an empty `judge-domain-relevance/` |
| `jdom update [path]` | copy a newer payload over an older install — never backwards |
| `jdom update --force` | rewrite the instruction files even when the version has not moved |
| `jdom check [path]` | report whether the installed files still match the payload. Read-only: it writes nothing |

`update` reads only the `generatedBy` stamp, never the content of your files. If the payload is not
newer, it says so and touches nothing.

## The guard against a missing or broken skill

If the live setup's skill folder is renamed, removed, **half-copied**, or contains a `SKILL.md` that is
empty, truncated, missing its frontmatter, or renamed away from its own folder, `jdom build`
**refuses before writing anything**, names the skill, and **holds the version number**. The old
payload stays the newest thing that exists.

This is not decoration, and it is not inherited intact. In the Decision agent's build the guard was
absent: a missing skill shipped an empty payload, moved the version forward anyway, and left `init`
crashing halfway through a real project. **An independent test found that, not the builder.** A later
build then found the guard that replaced it was **also incomplete** — it only listed folder names, so
a half-copied skill sailed straight through. That is why this engine checks the file itself.

## Two sharp edges, on purpose

**`jdom init` overwrites without asking.** It writes unconditionally, with no version gate, so
running it a second time at the same version destroys a hand edit with no warning. `om`, `pman`,
`vedit`, `dcon`, `jtrace` and `jcog` all behave the same way. If you have hand-edited an instruction
file, use `jdom check` to look and `jdom update --force` to rewrite on purpose — **not** `jdom init`.

**Nothing is ever backed up.** When the version moves, the old instruction files are overwritten
and gone. No merge, no diff, no prompt.

## What the judge may write

Exactly one path pattern:

```
**/judge-domain-relevance/**
```

Both `edit` and `write` deny everything else, and `task` denies everything too, so the judge cannot
spawn another agent. `.opencode/artifacts/` does not appear anywhere in the judge's instructions — it
was removed from the identity entirely. The judge records one thing, the verdict it hands back,
inside its own data workspace, and returns the path.

**Old verdicts are left where they are.** 172 verdicts from earlier runs still sit in
`.opencode/artifacts/` — 7 at the repository root, 165 in the ontology kit's `gate-verdicts/`. Some
are this judge's, some belong to other judges. They are historical records and this kit does not
touch them.

## Pointing the machine at a different setup

```sh
export JDOM_LIVE_GLOBAL=/some/other/config/root
```

That root needs `agent/judge-domain-relevance.md` and `skills/judge-domain-relevance-brain-precedence/`.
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

## What this kit has not been checked for

**The judge has never been run.** No one has watched it answer a question, write a verdict, hand back
a path, or have a caller read that verdict back. Everything this README describes is checked at the
file level only. See `openspec/tasks/TASK-027/testing-report.md` for what that leaves untested, and
note that entry 12 of the task registry is **deliberately unticked** until the owner watches it work.