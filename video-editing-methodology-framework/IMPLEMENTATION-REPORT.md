# TASK-021 — implementation report

Written after the work in `plan-v10-fixes.md` was carried out. Plain terms, same order as the
plan. This report records what was done; it edits nothing.

## What the work was for

The video agent is **installed** into a workspace. The build kit is not present at run time. So
no installed file may point into the build kit, or the agent follows a path and finds nothing.
Every item below serves that one rule, plus two decisions the owner made: the Decision agent's
name, and the fact that the CBR agent's job does not belong to the video agent.

## What was changed, in the plan's order

### The Decision agent's name — items 1 to 7

The plan of record calls it the **Decision agent**, and never "sub-agent". The video kit said
"decision sub-agent" about fifteen times and "the decider" eight times, which reads like a
routine helper rather than the one authority that decides.

- `video-editing/SKILL.md` — 14 × "decision sub-agent" and 2 × "decision-subagent" became
  **Decision agent**.
- `video-editing/SKILL.md` — the line that said the Decision agent "owns that protocol" and that
  you consult it by name without reading its files became **"Consult the Decision agent for
  decisions."** That is the whole of what the video kit now says about that agent.
- `video-work-flow/SKILL.md` — "decision-subagent" and 8 × "the decider" became **Decision
  agent**. The line "Spawn it by name: `decision-subagent`" became "Spawn the Decision agent",
  because a name in backticks is a file reference and that file is not ours.
- `video-route-file/SKILL.md` — the same wrong name became **Decision agent**.

**Verified:** zero occurrences of "decision sub-agent", "decision-subagent" or "the decider" in
any installed skill, command or identity.

### The old-world sentence — item 4

`video-editing/SKILL.md` line 78 said the brain block applies "in the framework workspace and in
any consumer workspace alike". That is the world where the framework is a folder you are inside.
There is one framework and one workspace shape now, so the clause was removed. The block itself
is unchanged.

**Verified:** the sentence is gone. One other skill still says "framework workspace" — see the
end of this report, where it is explained and left alone on purpose.

### The error-escalation skill — items 8 to 19

This was the largest defect. The skill was a copy of the CBR agent's job, and an incomplete copy:
the video agent was told to search a case bank by "weighted similarity" and was never given the
weights, and the case-file format had no readable home at all. It also carried the CBR agent's
own writing rules.

**Kept — the three steps and one line:**

- 1st occurrence — research it, fix it, verify the fix
- 2nd occurrence — it happened again, **consult the CBR agent**
- 3rd occurrence — stop, tell the owner
- "Never retry a third time silently"

**Cut — all of it the CBR agent's work:** the case bank, the weights, Jaccard on normalised
tokens, τ = 0.5 and the two-row match table, the four case fields, "the CBR agent is the only
writer", four of the five Never lines, and the closing note about the original document.

The skill was **not** deleted. The video spec still requires failures to be raised to the owner,
and this is where that now lives. It went from 64 lines to 31.

### One CBR file — items 20 and 21

Everything cut from the video kit went into one new file, so the procedure stops being
half-copied into the video kit and lives in one place:

`agentic-frameworks/cbr/openspec/working-procedures/cbr-error-learning.md`

It carries the weights table, Jaccard, τ = 0.5, the match table, the four case fields, the
recording rule, and one line saying it **cannot be installed until CBR has a kit of its own** —
CBR holds only `mental-model/` and `openspec/`, with no `live-global/`, no `engine/`, no
`data-workspace/`, no `README.md`. **No kit was built.**

### The CBR agent's name — items 22 to 25

You ruled the name is **CBR agent** and the identity file is renamed, not just the wording.

- `~/.config/opencode/agent/cbr-subagent.md` → **`cbr-agent.md`**
- `agentic-frameworks/.opencode/agent/cbr-subagent.md` → **`cbr-agent.md`**

The text inside already said "CBR agent" — the filename was the only thing wrong, which is why
the rename was all it needed. Three lines inside the file named its own old path; those were
corrected so the file points at itself correctly. Both copies remain byte-identical.

### The live build script — item 26

`~/.config/opencode/video-editing-agent/build-master.mjs` was the old copy and it was broken. It
read four paths that do not exist in the live global — `.opencode/agent`, `.opencode/skills`,
`.opencode/commands` and `mental-models/video-editing` (no dot, wrong name). Run, it would have
read nothing and baked an empty payload.

It was replaced with the kit's working `engine/build-master.mjs`, which reads the live global
correctly and fails loudly if it is missing. This matters because the CLI consumes a baked
payload — `bin/vedit.mjs` imports `STAMPED` and `MODEL` from `lib/master.mjs` — so without a
working build script nothing could re-bake the payload when the live global changes.

> **Signpost corrected 2026-10-01.** `engine/build-master.mjs` no longer exists, in this kit or in
> the live engine. The baker was moved to `lib/bake.mjs` and is now called by `vedit build`; the
> loose script at `~/.config/opencode/video-editing-agent/build-master.mjs` was deleted. The
> sentence above is left as written because it was true when written — it records what was replaced,
> not where the baker lives now.

**Verified:** the script now bakes 16 skills, 10 commands and 8 model files, and produces a
payload identical to the one the kit's engine produces.

### The stray model folder — item 27

`~/.config/opencode/mental-model/video-editing/` held a single `index.md` and none of the seven
other files the model actually has. Nothing read it, and its own text carried a stale count of
288. Deleted. The two real models were not touched: the kit's visible copy and the live hidden
one, 8 files each, byte-identical. The plan of record is explicit that this pair is correct on
purpose, so the mirror keeps a plainly-named copy for a human to read.

## One change beyond the written list

The main skill carried a **second copy of the whole CBR algorithm** at lines 260-282 — the case
bank path, the weighted-similarity method, τ = 0.5, the match table, and the case-recording rule
with a stale pointer to `cbr-subagent`.

The plan's item 46 requires the CBR procedure to be out of the video kit. That paragraph was
that procedure, in the main skill, so it was cut. The 2nd occurrence now says consult the CBR
agent, matching the escalation skill.

This was the only change made that the written list did not name.

## Correction — the live payload was stale, and this report was wrong when first written

The original version of this section claimed the live payload and the kit payload were identical and
that a fresh install matched the live global. **Both claims were false at the time they were
written.**

What had happened: after the last live bake, one more edit was made to
`skills/video-editing/SKILL.md` — the duplicate copy of the CBR algorithm was removed. The live
global and the kit mirror were updated, and the kit payload was re-baked, but the **live** payload
was never re-baked. It still carried the removed block.

| | size | CBR mentions in the `video-editing` skill body |
|---|---|---|
| live payload (stale) | 496,732 bytes | 3 |
| kit payload (current) | 495,954 bytes | 1 |
| live global source | — | 1 |

**Why nothing caught it.** `vedit check` compares a workspace against the payload belonging to the
CLI that ran it. The check that reported "42 managed files, none drifted" was the **kit** CLI against
the **kit** payload, so it passed while the **live** CLI was serving a stale payload. A fresh
install made with the live CLI would have installed the outdated skill.

Both payloads are now byte-identical at 495,954 bytes, and a fresh install from the live CLI
matches the live global on all 42 files once the injected `metadata:` / `generatedBy` block is
excluded. The claims below are true as of that re-bake.

**What this exposes.** There was no way to tell a stale payload from a current one, because the
version never moves and no check compares the live payload. That is the defect fixed in
`plan-build-update-init.md`: `vedit build` becomes a real command, every bake advances the version
counter in `package.json`, and `update` compares versions by order rather than by difference.

---

## Verification

- **42 managed files, none drifted.** The live global and the baked payload agree.
- **Fresh install works.** `vedit init` into an empty folder produced 42 files — 1 identity, 16
  skills with 7 reference files, 10 commands, 8 model files written verbatim, and an empty data
  workspace beside them.
- **The installed copy matches the live global** apart from the `generatedBy` stamp the engine
  writes into installed files. That is the only difference, and it is by design.
- **No installed file contains a build-kit path.** No `video-editing-methodology-framework`, no
  `methodology/framework`.
- **No installed file references a document that is not installed.** The two paths that resolve
  to nothing — `.opencode/domain-brain.json` and `.opencode/checkpoint-state.md` — are files the
  agent writes at run time, not documents it expects to find.
- **The validator is self-contained.** It needs no `rules.toml`; `--rules` is an optional
  override. The one reference to `framework/validation/rules.toml` is inside a usage string and
  the argument's own help text.
- **The scope-check skill names the command**, `video-scope-check`, and states the agent does not
  call the underlying tool.
- **The main skill says "Consult the Decision agent for decisions."** and nothing further about
  that agent.
- **The escalation skill holds only the three steps and the never-retry line.** No case bank, no
  weights, no τ, no Jaccard, no case fields. The only two mentions of a case bank left in the
  video kit are the consult line in each of the two skills, which is correct — it names what the
  CBR agent holds, not how it works.
- **The CBR procedure is not in the video kit.**

Re-verified 2026-10-01 after the baker fix: 42 managed files
none drifted; a fresh install produced 42 files and matched the live global on all 42 once the
`generatedBy` stamp is excluded (15 byte-identical, 27 differing only by the stamp); the payload
header reads `Generated by \`vedit build\``; no `lib/lib/` in either place; the kit ships no
payload; and the 31-check lifecycle suite passes. The version reads v1.0.13 because the suite
itself runs three real builds; the number moves, the payload behind it is correct every time.

## One thing left alone, on purpose

`video-entry-file/SKILL.md` line 31 says "Never create an entry file on your own, for the
framework workspace, or for any unapproved workspace." That is a prohibition on writing an entry
file for the framework's own repository without the owner's approval. It is **not** the old-world
path wording that item 4 removed, and it names no location. The verification check for item 49
was written too broadly and matched this line as well. Left unchanged.

## Not done, by instruction

- **The task registry still says fifteen skills.** It has sixteen. Not touched — the registry is
  not this work's to edit.
- **The recon report still says 286 knowledge-base files.** The real count is 291. Recorded in
  the plan rather than the report, because reports are records of what agents did.
- **The video spec still says "decision sub-agent"** and still names `tools/probe`, `tools/edit`
  and `tools/validate`. It is architecture.
- **The 273 superseded `openspec/` documents are untouched**, including the six places that hold
  Decision agent material. That is the standing rule.
- **No Software Assurance sign-off.**
- **Nothing committed.**
- **No kit built for `/cbr` or `/decision`.** One file went into `/cbr` and nothing else.

## Backups

Taken before changing anything, all outside the workspace:

- `/tmp/opencode/plan-v10-fixes.bak.md` — the original plan
- `/tmp/opencode/plan-v10-fixes.pre-edit.bak.md` — before the three plan corrections
- `/tmp/opencode/plan-v10-fixes.bak2.md` — before items 26 and 27 were added
- `/tmp/opencode/master.before.mjs` — the payload before the re-bake
- `/tmp/opencode/build-master.broken.mjs` — the broken build script
- `/tmp/opencode/build-master.live.loose.bak.mjs` — the loose live `build-master.mjs`, taken when it
  was deleted on 2026-10-01. It had been superseded by `lib/bake.mjs` called through `vedit build`
  and was the writer of the stale `Generated by build-master.mjs` header, so leaving it in place
  kept a second way to produce the wrong payload.

---

## Correction — the baker wrote to the wrong path, so `build` never moved the payload

Found on 2026-10-01, while implementing `plan-fix-live-build-reference-kit.md`. The correction
section above fixed a stale payload. **This is a different and deeper defect: the cause of it.**

`bake.mjs` used to sit at the engine root, so `HERE` was the engine root and
`path.join(HERE, "lib")` was right. The baker was then moved into `lib/`, and `HERE` became `lib/` —
so the output path became `lib/lib/`.

| | wrote to | header the CLI read | result |
|---|---|---|---|
| live engine | `lib/lib/master.mjs` | `Generated by build-master.mjs` | counter advanced, payload frozen |
| build kit | same line, same bug | `Generated by build-master.mjs` | stale; never rebuilt there |

`lib/lib/master.mjs` existed at 495,951 bytes, read by nothing. **Every version number that moved
during the lifecycle work moved a counter and not the file the CLI loads.** The fix resolves the
engine root instead of `lib/`:

```js
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const libDir = path.join(ROOT, "lib")
```

**Why the earlier verification missed it, and what closed the gap.** The lifecycle tests read
`package.json` and never `lib/master.mjs`. Checking the counter is what let a build that wrote
nothing pass as a build that worked. The replacement suite asserts on the payload the CLI actually
reads — its header, its mtime, its bytes — after every build, so a counter that moves without a
payload behind it now fails:

- two builds in a row move the payload's mtime, not only the counter
- `init` stamps the current version
- `update` on an older install writes and moves the version forward
- `update` on an equal install reports "up to date" with files byte-unchanged
- `update` on a newer install refuses, files byte-unchanged
- `update --force` on a newer install still refuses
- `vedit check` is read-only on the live global

31 checks, all passing. The orphan `lib/lib/` was deleted, the payload now carries
`Generated by \`vedit build\``, and `vedit check` reports 42 managed files with none drifted.

**A second defect surfaced while testing it.** `cmdBuild` reads `opts.quiet` to drop its "next:"
line, but `--quiet` was never declared in `BOOLEAN_FLAGS`, so the parser treated it as
value-taking and `vedit build --quiet` was refused — the flag was readable in the body and
unparseable on the command line. Declared it.

### The kit no longer ships a payload

`engine/lib/master.mjs` was deleted from this kit on 2026-10-01, along with the loose
`build-master.mjs` in both places. The payload is generated output, it is regenerable byte-exactly
from `live-global/`, and shipping it is what produced the two silent false states above: a header
naming a deleted script, and a version behind the live one. `engine/bin/vedit.mjs` is left
byte-identical to the live engine, with its `../lib/master.mjs` import unpatched — the kit's copy
of the CLI does not run, and that is the intended state. The README says so, so a builder does not
file it as a broken kit.
- `/tmp/opencode/stray-mental-model.bak/` — the deleted one-file model folder
