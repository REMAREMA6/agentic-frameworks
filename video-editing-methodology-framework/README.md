# Video Editing Agent — build kit

The Video Editing Agent edits video inside the video editing methodology framework. It probes
media, hands the facts to the Decision agent, receives an edit directive, and executes it.

This folder is a **build kit**: reference material, copied by hand, **never operated**. It is not a
second copy of a running agent, it is not the place you edit the agent, and no command is ever run
against it. It is what you read to understand the setup, and what you copy from when standing up a
machine that has never seen this project.

**The one rule that governs everything below:** the **live global** (`~/.config/opencode/`) is the
source of truth. The agent is designed and edited there. This kit is kept to match it by copying
files across. Where the two ever disagree, the live global wins.

### The two sides, and which one runs

| | What it is | Is anything run here? |
|---|---|---|
| **The live setup** | `~/.config/opencode/` plus the engine at `~/.config/opencode/video-editing-agent/` | **Yes. This is the only place anything is run.** |
| **This build kit** | `video-editing-methodology-framework/` | **No. Never.** It is read, and copied from. |

`build`, `init` and `update` are commands of the **live** engine. They do not exist for the kit,
and they are not run here. Updating the kit is a hand operation: copy a file across.

---

## The four live pieces, and where each comes from

| Live piece | Where it lives on a real machine | Built from |
|---|---|---|
| **The live global** | `~/.config/opencode/` — identity, skills, commands, mental model | `live-global/` |
| **The live engine** | `~/.config/opencode/video-editing-agent/`, with `~/.local/bin/vedit` on `PATH` | `engine/` |
| **The data workspace** | `edits/` inside each project the agent works on | `data-workspace/` |
| **The knowledge base** | stays in this kit, at the path its instructions cite | `methodology/` |

The data workspace is per project. The engine is installed once per machine. The knowledge base is
never installed into anything.

### What the live global contains for this agent

| | Count | Installed as |
|---|---|---|
| Identity — who the agent is, a router and nothing else | 1 | `agent/video-editing-agent.md` |
| Skills — what it works from | 16 | `skills/video-*/` |
| Skill reference files — travel with their skill | 7 | `skills/video-*/references/` |
| Commands — what it can be told to do | 10 | `commands/video-*.md` |
| Mental model — its own thinking | 8 | `.mental-model/video-editing/` (hidden) |
| | **42** | |

The 42 are: 1 identity + 16 skills + 7 reference files + 10 commands = **34 instruction files**, plus
**8 mental-model files**. `vedit init` prints the split this way, so its numbers add up to the total
it reports.

Every name is prefixed `video-`. That prefix is what keeps this agent's files apart from the other
agents sharing the same global.

### One deliberate difference between the kit and the live global

The mental model is stored **visibly** here as `live-global/mental-model/video-editing/`, and
installed **hidden** as `~/.config/opencode/.mental-model/video-editing/`. The kit keeps a plainly
named copy so a human can read it; the platform hides it. This is correct, not drift — compare the
two **by content and intent, never by diffing paths**.

---

## Build the live setup

Every command in this section runs in the **live setup**, never in this kit. `vedit` is on `PATH`
only after step 1, because the engine is installed into the live setup and that is the copy the
commands come from.

### 1 — Install the engine

```bash
cp -r engine ~/.config/opencode/video-editing-agent
ln -s ~/.config/opencode/video-editing-agent/bin/vedit.mjs ~/.local/bin/vedit
```

Then bake the payload, in the live setup:

```bash
vedit build        # writes lib/master.mjs and advances the version
vedit --version    # prints the current version
```

`engine/lib/master.mjs` is **not** in this kit, so the copy in step 1 has no payload until
`vedit build` writes one. That is the intended order: install, then build. See
[Why the payload is absent](#why-the-payload-is-absent).

### 2 — Place the live global

`~/.config/opencode/` is **shared**: on a working machine it holds roughly sixteen agents. **Copy
these in. Never replace or delete the folder.**

```bash
mkdir -p ~/.config/opencode/.mental-model
cp    live-global/agent/video-editing-agent.md      ~/.config/opencode/agent/
cp -r live-global/skills/video-*                     ~/.config/opencode/skills/
cp    live-global/commands/video-*.md                ~/.config/opencode/commands/
cp -r live-global/mental-model/video-editing         ~/.config/opencode/.mental-model/video-editing
```

The identity file's own path is named inside it. If you install to a different config root, set
`VEDIT_LIVE_GLOBAL` to that root so the engine and the build look in the right place.

### 3 — Verify the live global

```bash
vedit check ~/.config/opencode
```

Expect: `42 managed files, none drifted.` This is read-only and writes nothing. Run it with no
argument from outside a project and it checks the live global for you.

### 4 — Set up a project

```bash
vedit init /path/to/project
```

That writes the identity, the 16 skills with their 7 reference files, the 10 commands and the
mental model — 42 files — stamps the instruction files `generatedBy: "<current>"`, and creates an
empty `edits/`. The mental model is written verbatim and never stamped.

All three of these are **live-setup** commands:

```bash
vedit update /path/to/project          # rewrite only when payload is newer (never downgrade)
vedit update /path/to/project --force  # rewrite regardless, but still never downgrade
vedit check  /path/to/project          # is this project current?
```

`update` removes files carrying an older vedit stamp that a newer version no longer ships. It never
removes a file it did not write, and it never touches `edits/`.

---

## Why the payload is absent

`engine/lib/master.mjs` is **not in this kit, on purpose.** It is generated output, not source: it
is created by installing the engine into the live setup and running `vedit build` there. Three
reasons it is not shipped:

1. **Nothing may read it.** The kit's engine is never run, so a payload inside it has no reader and
   cannot do the job it would be kept for.
2. **It is the proven source of false states.** A shipped payload drifts silently — it names a
   builder that no longer exists, and it carries a version that falls behind the live one. That is
   exactly the failure this kit had: both copies stale, counter moving, payload frozen.
3. **It is derivable.** `vedit build` regenerates it byte-exactly from `live-global/`, which the kit
   already carries in full. Storing it would add a thing that can be wrong.

**Expect this when you try to run the kit's copy:**

```
$ node engine/bin/vedit.mjs --version
Error [ERR_MODULE_NOT_FOUND]: Cannot find module '.../engine/lib/master.mjs'
```

`engine/bin/vedit.mjs:43` imports `../lib/master.mjs`, so **the kit's copy of the CLI will not
run.** That is expected, not a defect, and the import is deliberately left unpatched — patching it
to make kit code loadable would turn reference source into something runnable, which is what the
reference-only rule rules out. The import resolves in the **live** setup, after `vedit build` has
written the payload there.

---

## What this kit holds that is never installed

| In the kit | What it is |
|---|---|
| `methodology/` | 305 files. The rules the agent's work reads at runtime, cited at their home here. `video-validate` loads   `methodology/framework/validation/rules.toml` at runtime, so a fresh install breaks without it. |
| `methodology/intent/knowledge-base/` | 291 `.md` files. The framework's own knowledge. Stays in the kit. |
| `mental-models/cbr/` | **another agent's** mental model. Present by owner ruling; this agent neither installs nor reads it. |
| `openspec/` | the v9 video-agent architecture. **Stale and superseded.** Kept deliberately for history. Nothing in the live setup depends on it. |
| `data-workspace/README.md` | explains the data workspace. Ships as documentation; the engine creates the real `edits/` itself. |
| `engine/lib/bake.mjs` | the internal bake module `vedit build` calls. Source, read to understand how the payload is produced. Not run by hand, and not run here at all. |
| `engine/bin/vedit.mjs` | the CLI source: `build`, `init`, `update` and the operational commands. Byte-identical to the live engine's copy. Will not run from here — see [Why the payload is absent](#why-the-payload-is-absent). |
| `engine/package.json` | a copy of the live engine's, at whatever version the live engine is really at. Not pinned: a version is a label on real content, and a pinned one would label it with a version that never existed. |

`methodology/` belongs to **this** kit and is not part of the general recipe. It is here because this
agent's instructions tell it to read those rules. Other build kits have no `methodology/` folder and
are not expected to.

---

## Lifecycle and the ten commands

The live engine has exactly three lifecycle commands: `build`, `init`, and `update`. The rest are
operational. **All three are run in the live setup only** — the kit is never operated.

| Command | Does |
|---|---|
| `build` | Bakes the live global into `lib/master.mjs` and advances the version counter. The only command that makes the payload newer. Run it in the live setup. |
| `init` | Installs the baked payload into a new project. |
| `update` | Copies a newer payload over an older install. It never goes backwards: if the installed copy is ahead of the engine, it refuses and leaves files alone. |

The operational commands:

| Command | Does |
|---|---|
| `video-probe` | real, readable facts about a media file (ffprobe, inlined). The first step of every edit. |
| `video-edit` | trim, concat, overlay, mux, resize, encode, remotion-render (ffmpeg + npx remotion) |
| `video-validate` | the five mechanical invariants I1–I5. The only thing that can reject an edit. Reads `methodology/framework/validation/rules.toml`. |
| `video-scope-check` | the deterministic scope check — was each call inside the scope in force at the time |
| `video-declare` | open a declaration before editing |
| `video-amend` | amend the open declaration |
| `video-close` | close it, after three judge verdicts are PASS |
| `video-declare-standard` | declare for work with no mental model in play |
| `video-checkpoint` | the checkpoint procedure |
| `video-checkpoint-50` | the 50%-context checkpoint trigger |

## The declaration flow

These are **live-setup** commands, run from the installed engine, never from this kit.

The agent declares before it edits. One open declaration per workspace, and the declaration is
data — it records what was decided, it does not gate whether a tool may run.

```bash
vedit declare --decision-id D1 --scope "..." --scope-spec '[{"tool":"bash","args_includes":["ffmpeg"]}]' \
              --goal "..." --reason "..." --informed-by "..." --domain-consulted "..." --record-path edits/D1.json
vedit amend  --decision-id D1 --reason "the work needed audio" --scope "..." --scope-spec '[...]'
vedit close  --decision-id D1 --verdict-traceability PASS --verdict-cognitive PASS --verdict-domain PASS
vedit status
```

A second `declare` is refused while one is open — that is the only lock, and it exists so two
declarations cannot compete. It is not a universal block on edit-capable commands. `close` requires
all three judge verdicts to be `PASS`, and releases the lock.

## The judges are separate

`judge-traceability`, `judge-cognitive-content` and `judge-domain-relevance` are not part of this
setup. They live in their own workspaces, because they judge, and an agent that judges its own work
is not judging it. The identity here names none of them.

## The model ships, and this agent never reads it

The 8 model files are the agent's own thinking. They install to the hidden `.mental-model/`. No
agent loads its own model — the content bloats its work. They are there for the Decision agent and
the judges.

---

## Changing the agent

The build reads the **live global**, never this kit. The kit cannot influence the payload.

`vedit build` bakes the live global into the payload and advances the version automatically. There
is no loose `build-master.mjs` to run by hand.

**Steps 1–3 are run in the live setup. Step 4 is the hand-copy that brings the kit into line. The
kit is never the input to a build and never runs an engine.**

```bash
# ── live setup ──────────────────────────────────────────────────────────────
# 1. edit the live global
vim ~/.config/opencode/skills/video-editing/SKILL.md

# 2. rebuild the payload from it
vedit build                          # bakes lib/master.mjs, bumps the version

# 3. confirm nothing drifted
vedit check ~/.config/opencode

# ── this kit: copy files across, by hand ────────────────────────────────────
# 4. refresh the kit's source copies to match the live global
cp    ~/.config/opencode/agent/video-editing-agent.md        live-global/agent/
cp -r ~/.config/opencode/skills/video-*                     live-global/skills/
cp    ~/.config/opencode/commands/video-*.md                live-global/commands/
rm -rf live-global/mental-model/video-editing
cp -r ~/.config/opencode/.mental-model/video-editing        live-global/mental-model/video-editing
cp    ~/.config/opencode/video-editing-agent/bin/vedit.mjs  engine/bin/
cp    ~/.config/opencode/video-editing-agent/lib/bake.mjs   engine/lib/
cp    ~/.config/opencode/video-editing-agent/package.json   engine/package.json

# 5. verify the kit's content matches the live global
diff -r live-global/skills ~/.config/opencode/skills
diff -r live-global/commands ~/.config/opencode/commands
```

**There is no payload to copy in step 4**, and no payload to diff in step 5. The kit ships
`bake.mjs`, not `master.mjs` — see [Why the payload is absent](#why-the-payload-is-absent).

### The model is named differently in the two places, on purpose

This is the one folder whose name is not the same on both sides, and it trips people up.

| Where | Path | Why |
| --- | --- | --- |
| Live global | `~/.config/opencode/.mental-model/video-editing/` | hidden dot-folder — a model is reasoning, not instructions, and the agent that owns it must not see it loaded |
| This kit | `live-global/mental-model/video-editing/` | plainly named — a dot-folder inside a build kit is invisible to the human reading it |
| Target project | `<project>/.mental-model/video-editing/` | same as the live global: hidden, because the agent runs there |

**The build only ever reads the live global's hidden copy.** It never reads this kit's folder.
So editing `live-global/mental-model/` changes nothing in the payload, and the build will not
complain — it will simply carry on using the live global's version. That is why the model is
edited in the live global first, and copied into this kit afterwards, as step 5.

**Compare the two by content, not by path.** They are not meant to be byte-identical in name, so
`diff -r` on the paths will always show the naming difference. Compare the folder contents:

```bash
diff -r live-global/mental-model/video-editing ~/.config/opencode/.mental-model/video-editing
```

**Step 5, properly — run this after any model change:**

```bash
# refresh this kit's copy from the live global
rm -rf live-global/mental-model/video-editing
cp -r ~/.config/opencode/.mental-model/video-editing live-global/mental-model/video-editing

# confirm the two now agree on content
diff -r live-global/mental-model/video-editing ~/.config/opencode/.mental-model/video-editing \
  && echo "model in sync"
```

**This kit carries only this agent's model.** The live global's `.mental-model/` also holds an
`ontology/` folder, which belongs to the Ontology Manager agent. It is not copied here and must
not be — each agent's kit carries that agent's model and no one else's.

The generator filters to this agent's own `video-` names, because the live global is shared. If it
cannot find the live global it **exits non-zero and writes nothing** rather than falling back to
this kit — so a build can never quietly come from the wrong tree.

---

## Sharp edges

- **The live global is shared with ~15 other agents.** Copy in; never replace the folder. This
  agent owns only `video-`-prefixed names, `agent/video-editing-agent.md` and
  `.mental-model/video-editing/`.
- **The kit's `live-global/` is a copy, not the truth.** If it disagrees with
  `~/.config/opencode/`, the live global is right and the kit is stale.
- **Nothing is ever run in this kit.** No `vedit` command, no engine, no bake. It is reference
  material, and it is brought into line by copying files across.
- **`engine/lib/master.mjs` is absent on purpose, and `engine/bin/vedit.mjs` will not run here** — it
  imports a payload this kit does not ship. That is the expected state, not a broken kit. See
  [Why the payload is absent](#why-the-payload-is-absent).
- **`methodology/` is never installed.** `vedit check` does not track it, because the engine does
  not own it. Losing it breaks `video-validate` at runtime, and no drift check will tell you.
- **The mental model is stored visibly here and installed hidden.** Intent, not drift.
- **`openspec/` is stale v9 architecture**, kept on purpose. Nothing live depends on it.
- **Three citations still point into the stale `openspec/working-procedures/` folder, and they are
  the Decision agent's, not this one's.** `video-editing/SKILL.md` names `domain-precedence.md` (×1)
  and `decision-subagent.md` (×2). That knowledge belongs to the Decision agent, which this agent is
  meant to **spawn**, not to carry — so those files are correctly absent from a target project, and
  the fix is to name the agent to consult rather than a file to read. Deferred by the owner; the
  Decision agent's own kit at `agentic-frameworks/decision/` is being handled separately. A fourth
  mention in `video-error-escalation` quotes the old path deliberately, to explain a defect that was
  fixed — leave it.
- **Templates travel with their skills.** The route-file form is
  `.opencode/skills/video-route-file/references/route-file.md`; the checkpoint form is
  `.opencode/skills/video-chunk-delegation/references/checkpoint-50.md`. Both are reference files, so
  they are installed with the agent. Do not reintroduce absolute paths to anything in this kit —
  they break on every machine but this one.
- **There is no plugin for this agent.** An earlier `plugins/checkpoint-50.ts` watched the context
  window and fired on its own at 50%; it was removed as dead code on the owner's ruling. Do not
  recreate it — code deciding when the agent stops breaks the rule that no tool runs unless the
  agent asked. Its knowledge and the reasoning behind its removal both live in the
  `video-checkpoint-50` command, which the agent runs deliberately when it wants a number.
- **`vedit check` with no path** checks the live global, and says so. From inside a project it
  checks that project instead.
