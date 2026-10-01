# TASK-021 — implementation report

Date: 2026-09-30
Workspace: `/home/lordwhitefire/agentic-frameworks/video-editing-methodology-framework/`
Authority: `agentic-framework-plan-v9.md` → `agent-workspace/spec.md` → `roles-boundaries/spec.md`
→ TASK-021 registry rulings.

## What was built

The workspace now has the v9 shape in full.

| | What | Where | Count |
|---|---|---|---|
| Engine | the CLI | `program/` | 757-line `bin/vedit.mjs`, 450 KB master |
| Identity | the router | `.opencode/agent/` | 1 |
| Skills | what it works from | `.opencode/skills/` | 16 (+7 reference files) |
| Commands | what it can be told to do | `.opencode/commands/` | 10 |
| Mental model | its own thinking | `mental-models/video-editing/` | 8 files |
| Data workspace | where the work happens | `edits/` | empty, engine-created |

`vedit init` writes 42 files and is byte-deterministic: two fresh installs `diff -r` clean.

## 1. `declaration_check` removed, `scope_check` preserved

`declaration_check` is gone from both plugin copies — the workspace copy at
`decision/plugins/decision-gate.ts` and the live global copy at
`~/.config/opencode/plugins/decision-gate.ts`. Each went 297 → 149 lines, and both are now
identical at SHA-256 `2058582c…60b7c`.

Removed with it, because only `declaration_check` used them: `BRAIN_PARTS`, `brainRoots`,
`buildBrainIndex`, `resolvesInBrain`, the `fs`/`path` imports, and the comment block describing
the check.

`scopeCheck` and the two helpers it calls (`entryMatchesScope`, `scopeForEntry`) are
**byte-identical** to the original, verified by diff against the pre-change backup. The plugin now
registers exactly one tool: `scope_check`. Strict TypeScript checking reports zero errors.

The `.opencode/skills/declaration-check/` skill was deleted. No global copy ever existed.

`~/.config/opencode/run-v7test.mjs` was deleted on the owner's direction (#5) — its stale
`t.declaration_check.execute(...)` calls no longer sit in a live config path.

## 2. The three judges moved out

Moved byte-for-byte, checksums matching before and after, into their own workspaces:

| Judge | SHA-256 |
|---|---|
| `judge-traceability` | `984bd285…232d24` |
| `judge-cognitive-content` | `9bcf4237…717f4df` |
| `judge-domain-relevance` | `292fce9e…605f2d6` |

They are not in the video workspace and the identity does not name them. An agent that judges its
own work is not judging it.

## 3. Skills: 14 renamed, 2 created, 9 removed

The 14 retained skills were renamed to `video-*` with frontmatter and every genuine cross-reference
updated. All 16 directory names now match their `name:` field exactly.

`video-ffmpeg` and `video-remotion` were created as self-contained skills. Their 7 reference
documents were copied **verbatim** from the methodology — only the index and front matter are
authored. Verified byte-identical on install.

Removed: 6 OpenSpec skills and 6 Architect-owned `opsx-*` commands.

Relocated: `brain-precedence` and `decision-consultation` → `decision/.opencode/skills/`;
`mental-model-refinement` → `mental-model-agent/.opencode/skills/`. All byte-identical.

## 4. The mental model moved as-is

The current working-tree content — including the uncommitted TASK-030 work — was moved from
`methodology/intent/mental-model/` to `mental-models/video-editing/`. All 8 files checksum-matched
before the source was removed. The owner chose "move the current content" over "move the committed
version".

The model is **written verbatim on install and never stamped**. Stamping it would add
`generatedBy` to a frozen artifact, and `update` would then treat it as managed. It ships as
authority for the judges and the Decision agent; the video agent never reads it.

## 5. The identity is now a router

292 lines → 104. It names no other agent, no tool, and uses no junior/senior hierarchy. Verified
zero occurrences of each: `junior`, `senior`, `decision agent`, `decision-subagent`, the three
judge names, `openspec`, `cbr`.

Wiring between agents lives in the skills, which is where Plan v9 puts it.

## 6. The engine

`program/bin/vedit.mjs` — `init`, `update`, `declare`, `amend`, `close`, `status`, `scope-check`,
`--version`, `--help`. Instruction files are stamped `generatedBy: "1.0.0"`; the model is not.
`update` removes files carrying an older vedit stamp and never touches a file it did not write.

`program/build-master.mjs` regenerates `program/lib/master.mjs` from the real files. Regeneration
is a no-op when the master is current — verified.

The declaration ledger is **data, not a gate**: it records what was decided and it prevents two
declarations competing. It is not a universal block on edit-capable commands.

## Bugs found and fixed during verification

Seven real defects, each found by running the thing rather than reading it:

1. **Flags stored kebab-case, read camel-case.** Every `--scope-spec` arrived as `undefined`, and
   every declare was refused with a JSON error that had nothing to do with the JSON.
2. **Positional parsing was unsound.** Positionals were derived by filtering out `--`, which
   cannot distinguish a flag's *value* from a path — so `--decision-id DEC-1` made `DEC-1` the
   workspace.
3. **The lock was checked after field validation.** A second declare was refused for a missing
   field rather than for the open declaration, sending the caller to fix something that should
   never exist.
4. **An absent `--scope-spec` read as a JSON error**, naming a flag the caller never wrote.
5. **An empty `scope_spec` array was treated as missing.** For `informed_by` that is right; for
   `scope_spec` it is backwards — `[]` is a deliberate statement that no tool call is in scope.
6. **A scope-spec entry with no `tool` was accepted.** `entryMatchesScope` matches on `item.tool`,
   so a list of bare strings parses fine and then never matches anything — the scope check would
   have reported every call as out of scope, much later, as a false FAIL.
7. **A write failure dumped a Node stack trace**, hiding the one line that mattered.

## A real gap found and closed

`video-probe`, `video-edit` and `video-validate` invoked `tools/probe`, `tools/edit` and
`tools/validate` by **relative** path — but `vedit init` does not install `tools/`, and an agent
launched in a project directory would have run a command that does not exist there.

Installing `tools/` alone would have been worse: `tools/validate` self-locates its repo root and
reads `methodology/framework/validation/rules.toml` from there, so a `tools/` copy in a project
would have lost its rules default.

This was first closed by pointing the invocation sites at the absolute `tools/` path. It is closed
properly now: the three commands embed their scripts themselves (see *Tools converted to commands
and removed*), so nothing points at a `tools/` directory any more — the converted `video-validate`
still reads `methodology/framework/validation/rules.toml` from the repo root by explicit path, and
the rules default is intact.

## The old two-flow gate was also in this repo

`plugins/decision-gate.ts` and `openspec/plugins/decision-gate.ts` were 1080-line copies of the
retired two-flow machinery, registering `decide_declare`, `decide_validate`, `decide_close`,
`decide_amend`, `decide_compare`, `decide_cycle`, `chore_declare`, `chore_close` and `chore_cycle`.

Those names were not the Decision agent's tools. `decide` and `chore` were the old names for the
machinery of the two flows — `decide` for the editing flow, `chore` for the standard flow. Both
copies are removed. The `scope_check` that had to survive lived in the **decision** workspace
plugin, not these copies.

## Global installation

| | Destination |
|---|---|
| Engine | `~/.config/opencode/video-editing-agent/` (`bin/`, `lib/`, `package.json`, `build-master.mjs`) |
| CLI | `~/.local/bin/vedit` → symlink, on PATH, reports `1.0.0` |
| Identity | `~/.config/opencode/agent/video-editing-agent.md` |
| Skills | `~/.config/opencode/skills/video-*/` — 16 |
| Commands | `~/.config/opencode/commands/video-*.md` — 10 |
| Mental model | `~/.config/opencode/.mental-model/video-editing/` — 8 |

Global copies are **unstamped** — the stamp marks engine-written project files, and the global
install is the source, following the `ontology-manager` precedent. All four groups verified
byte-identical to the mirror after the final re-sync.

The previous 291-line global identity was backed up to
`/tmp/video-editing-agent.md.global.bak` before being replaced.

## Known issues carried forward

- The global OpenSpec skills differ from the repo copies by one frontmatter line:
  `Bash(openspec:*)` locally versus `Bash(openspec *)` globally. Report only.
- The brain is now split: the mental model under `mental-models/video-editing/` in the mirror, the
  ontology and knowledge base still under `methodology/intent/`. The remaining parts were not moved
  without a ruling.
- 87 build-history references exist inside the frozen model. Expected — it is a build artefact. The
  owner handles them.
- No `case-bank/` exists locally. Expected — the bank is derived per workspace. The owner handles
  it.
- `mental-models/` in this repo also holds a 4-file `cbr/` model belonging to unrelated work. The
  engine sources only `video-editing/`; `cbr/` was not touched. The owner handles it.

## Step 14 — the sweep

Each searched on its own, across the identity, all skills, the commands, the README, the engine
and the docs together. `program/lib/master.mjs` is generated from the skill sources, so a hit in
it is a hit in the source, not a separate finding. The engine tree matches v9 §2 and the ontology
precedent: `bin/`, `build-master.mjs`, `lib/master.mjs`, `package.json` — no top-level
`master.mjs`, which the old generator used to write and which was removed.

| # | What | Result |
|---|---|---|
| 1 | `declaration_check` | **0** |
| 1 | `declaration-check` | **0** |
| 1 | `openspec-apply-change` | **0** |
| 1 | `openspec-archive-change` | **0** |
| 1 | `openspec-explore` | **0** |
| 1 | `openspec-propose` | **0** |
| 1 | `openspec-sync-specs` | **0** |
| 1 | `openspec-update-change` | **0** |
| 1 | `decision-consultation` | **0** |
| 1 | `mental-model-refinement` | **0** |
| 2 | the 15 pre-prefix skill names, as a **path** (`skills/<name>/`) | **0** |
| 3 | `methodology/tool-skill/` | **0** — was 7, all repointed; the directory itself deleted |
| 4 | `methodology/intent/mental-model/` | **0** — directory gone |
| — | `ls .opencode/skills/ \| grep -v '^video-'` | prints nothing |
| — | `ls .opencode/commands/ \| grep -v '^video-'` | prints nothing |

### Hits left alone, and why

| Hit | Count | Why it stays |
|---|---|---|
| `ffmpeg`, `remotion` | 25 | tool and framework names used bare in prose — not skill references |
| `artifacts` | 7 | the English word "artifacts" — not a skill reference |
| `video-editing` | 18 | the agent's own name and the prefix itself |
| `route-file`, `scope-check` | 15 | parts of the prefixed names `video-route-file` / `video-scope-check`, and the `vedit scope-check` CLI invocation |
| `cbr/` under `mental-models/` | 4 files | unrelated pre-existing work; the engine sources only `video-editing/` |

Sweep 2 first appeared to fail on 12 names. That was a substring artefact: `video-edit-artifacts`
contains `artifacts`. Re-run as a path search, it is zero.

Sweep 3 first appeared to fail on 7 live references plus the directory on disk. The two tool
skills had copied all 7 captures into their own `references/` directories, byte-identical, so the
old path was a stale duplicate. The 7 references now name `video-ffmpeg` / `video-remotion`.

## Tools converted to commands and removed — owner ruling, 2026-09-30

The owner's answer to the three open items: **there are no tools in this framework, only skills
and commands.** All three were resolved on that standing:

- **`tools/` — deleted, after conversion.** `tools/probe`, `tools/edit` and `tools/validate` were
  converted byte-into-command following the `video-checkpoint-50` precedent: each command now
  embeds the full script as a `python3 - <<'PY'` block the agent runs itself. `video-validate`
  inlines the old subprocess call out to `tools/probe` (it now probes via ffprobe directly), and
  keeps reading `methodology/framework/validation/rules.toml` — repo content, not a tool. The
  three command bodies were diff-verified against the originals and smoke-tested (all compile;
  a PASS plan and a FAIL plan give exit 0 / exit 1). Then `tools/` was deleted.
- **`methodology/tool-skill/` — deleted.** Its 7 reference files were byte-identical duplicates
  of the captures already inside the `video-ffmpeg` / `video-remotion` skills; the content
  survives there, only the duplicate directory is gone. All skills, the manifest, the validation
  README, the rules file, and the framework docs were repointed from `tools/…` / `tool-skill`
  names to the commands (`video-probe`, `video-edit`, `video-validate`) or the reference skills.
- **`plugins/checkpoint-50.ts` — deleted, superseding the earlier ruling.** The 2026-09-30
  "convert, do not delete" ruling kept it for history. The owner's same-direction answer now
  says the plugin goes: there are no tools, only skills and commands. The `video-checkpoint-50`
  command (already converted, live) is the whole of the 50% trigger; the plugin file and the
  empty `plugins/` directory were removed. The command's provenance paragraph ("The plugin is
  gone") now refers to a file that is truly not on disk.

## The checkpoint-50 command

The 50% context trigger is now the
command **`video-checkpoint-50`** (`10 commands` total), installed by the engine like any other
command.

The plugin's disablings are preserved, not undone: it still never runs on hooks, it still matches
no hardcoded agent, and it still never injects anything the agent did not ask for. What survives
as a command is the *measurement* — read on request:

- **Real token data.** The command reads the current session's assistant-message tokens from
  opencode's own store (`~/.local/share/opencode/opencode.db`), the same per-message figures the
  plugin summed off the `event` hook. Verified live: it aggregated this session's 368 assistant
  messages and resolved `big-pickle`'s `limit.context` (200,000) from
  `~/.cache/opencode/models.json`.
- **Same formula and threshold.** `input + output + reasoning + cache.read + cache.write` on
  assistant messages, against 50% of `model.limit.context` — the plugin's exact semantics,
  carried verbatim.
- **Honest divergence, documented.** The plugin reset its counter on `session.compacted`; those
  boundaries are not persisted to disk, so the command cannot reset there. It therefore reads
  cumulatively, which after a compaction errs toward checkpointing *earlier* — the safe
  direction. The command says this in its limitations.

The plugin file is gone (deleted on the owner's direction — see *Tools converted to commands and
removed*, above); the token-accounting logic survives verbatim inside the command as the
reference. `video-checkpoint-50` is named by both `video-chunk-delegation` (Step 2.5) and
`video-editing` (§8), so step 10 still holds.

**A trap found and fixed in the engine: `COMMAND_ORDER` was a hardcoded list.** Exactly as had
just been warned, adding `video-checkpoint-50.md` silently shipped nothing — the master rebuilt
and installed "9 commands". The generator now walks the commands directory like it walks skills,
so future commands cannot vanish again. This is why the report earlier said "41 files" and now
says 42.

**Engine tree brought into line with v9 §2.** v9 §2's engine tree is `bin/`, `lib/master.mjs`,
`package.json` (line 33-36) and step 11 names `build-master.mjs`; the Ontology engine — the
precedent that passed — carries exactly `bin/`, `build-master.mjs`, `lib/master.mjs`,
`package.json` and **no** top-level `master.mjs`. Mine carried an extra top-level `master.mjs`, a
byte-identical copy of `lib/master.mjs` that the generator wrote to both places. The generator no
longer writes it, the stray copy was deleted from `program/` and
`~/.config/opencode/video-editing-agent/`, and the engine tree now matches the precedent exactly.
Two fresh generations of the master are byte-identical.

## Steps 10, 12, 14, 16 — closed on re-audit

An earlier draft of this report called the task complete while four of the plan's own checks were
unrun. They are now run.

**Step 10 — every command has a skill.** Two commands were orphans: `video-validate` and
`video-checkpoint` were named in **0** skills. The pre-existing skills predate the commands.
`video-edit-validation` now opens with how to run `video-validate` and states that only a PASS
finishes the edit; `video-chunk-delegation` Step 2.5 now records the checkpoint with
`video-checkpoint` and carries the declaration verbatim. Re-run: **10 commands, 0 orphans**, no
skills added, so the count stays 16.

**Step 12 — dead weight.** Deleted: `node_modules/`, `.opencode/node_modules/` (66 MB),
`.opencode/package.json/`. `package.json` at the root was already gone. `program/package.json` is
the engine's own manifest and stays. The two originally-contested targets — `tools/` and
`methodology/tool-skill/` — were later deleted too under the owner's no-tools ruling (see *Tools
converted to commands and removed*).

**Step 14 — the sweep.** Table above, with hits left alone and why.

**Step 16 — the skills against v9 §4 and §5, after the renames.**

| Check | Result |
|---|---|
| does any skill tell the video agent to read its **own** mental model, or send it to the mental-model agent? | **No.** The only match is the prohibition itself — `video-work-flow:105` "You never read your own mental model, ontology or knowledge base." |
| does the edit plan's provenance cite the **Decision agent's artifact**, or go read the model? | **It cites the artifact.** The basis is what the Decision agent returned; no skill instructs the editor to open a brain path. Every `provenance` hit is frozen knowledge-base material (PROV-O, XES), unrelated. |

Both pass. `video-editing` does still name the model, but only to say the agent never reads it
directly and that the decider consults both brains with the working workspace's model winning —
which is v9 §4 exactly.

## Mental model path corrected to v9 §2

v9 §2 puts the installed model in a **hidden** `.mental-model/<agent>/`, stated twice — line 45
(global) and line 58 (live per project). It had been installed to `mental-models/video-editing/`,
unhidden. The Ontology agent, whose entry passed, has it at `~/.config/opencode/.mental-model/ontology/`.
TASK-021's own §3 recorded the unhidden path as "the realized configuration", but the same plan says
at line 5-6 that v9 wins on conflict, so v9 governs.

Source stays unhidden at `mental-models/video-editing/` in the mirror, which is where the Ontology
agent keeps its source too; only the destination is a dot-folder. The live tree now matches v9 §2
exactly. One stale in-skill reference (`video-editing`, "the `mental-models/` directory of the
workspace you came from") was repointed to `.mental-model/<agent>/`.

## Closeout — rebuild, re-sync, verify

After the conversion the master was rebuilt (`node build-master.mjs` in `program/`): **16 skills, 10
commands, 8 model files, 495,492 bytes**. Two consecutive generations are byte-identical, so the
master is deterministic. The rebuilt `lib/master.mjs` was copied to the global engine at
`~/.config/opencode/video-editing-agent/lib/master.mjs`.

Two fresh `vedit init` runs into empty directories were `diff -r`-clean. Each install:
42 stamped instruction files (1 identity, 16 skills with their 7 reference files, 10 commands), 8
mental-model files written verbatim, hidden `.mental-model/video-editing/`, empty `edits/`, no
`tools/` or `tool-skill/` directory anywhere, and no residual `tools/(probe|edit|validate)` or
`framework/tools/` / `methodology/tool-skill` references in any installed file. The three converted
commands ship their embedded python (`python3 - … <<'PY'`) in the installed copy — each compiles —
and their only difference from the source `.md` is the stamped `generatedBy` frontmatter, as
designed.

## Live-global propagation and the standing drift check — 2026-09-30

The closeout above made the *mirror* and a fresh target project correct, but the **live global**
(`~/.config/opencode/skills/video-*`, `commands/video-*`) was still the pre-conversion copy: 5 skills
and 4 commands still named `tools/probe|edit|validate` and absolute paths into the deleted `tools/`
directory. Only the engine's `lib/master.mjs` had been re-synced, never the config surface that
OpenCode actually loads. That gap is fixed: the 5 skills and 4 commands were overwritten from the
mirror, and the live global is now **byte-identical to the mirror on all 16 skills and 10 commands**
(verified by diff). This was the last copy made in that direction; under v10 the live global is the
source and the mirror is rebuilt to match it, so drift now runs the other way.

Two engine changes came out of this, both verified against a fresh run:

- **`vedit init` count label corrected** (`program/bin/vedit.mjs`, `cmdInit`). The line read
  `instructions: 42 files — 1 identity, 16 skills (+7 reference files), 10 commands`, but that
  breakdown sums to **34**; 42 was the whole-install total (34 + the 8 mental-model files) wrongly
  attributed to the instructions line. It now prints `instructions: 34`, `mental model: 8`, and a
  `total: 42`, so each line matches its own breakdown. The `vedit update` summary had the same
  defect and is fixed the same way.
- **`vedit check` added — the standing drift check.** The spec's "if the two disagree the live
  global wins" is a rule for when you *already know*; every other drift clause begins "WHEN a
  difference is found", so nothing was required to go looking. `vedit check` recomputes the baked
  payload and reports every managed file that has drifted, **read-only** — it writes nothing,
  repairs nothing, and exits non-zero on drift. It auto-detects both layouts (a target project's
  `.opencode/…` stamped files, and a live global's unstamped `skills/`, `commands/`, `agent/` at the
  config root). Verified: a fresh project and the real live global both report `in sync — 42 managed
  files`; a hand-edited skill, a deleted command, and a tampered mental-model file are each caught
  and named; replaying the F1 stale `tools/validate` line into a copy of the live global is caught
  and named (`commands/video-checkpoint.md`) — the check that would have found F1 before a human
  did. The embedded python in the three converted commands still compiles after propagation.

The registry's "done when" was amended to **sixteen skills** (owner ruling, 2026-09-30: the fourteen
surviving skills plus the two tool skills `video-ffmpeg` and `video-remotion`). The mirror and live
global both carry 16 `video-` skills and 10 `video-` commands, with the `video-` prefix holding on
every one.

## Not committed

Nothing was committed. The repository already carried substantial uncommitted TASK-030/031, `.saa/`,
`openspec/` and methodology work before this task began, and it was left that way. `D
.opencode/agent/decision-subagent.md` in `git status` predates this task and is unrelated to the
judges, which were moved as part of it.

## The build now reads the live global, not the kit — 2026-09-30

Owner ruling: "the build should not build from kit." Recon rows 7 and 11, one cause, now closed.

**Cause.** The v9 plan built the engine "same shape as `ontology/program/`" (`plan.md:361`), and that
engine reads its own kit. Under v9 that was right: the rule then was mirror-as-whole-workspace, so
the kit *was* the agent's workspace and an engine inside it reading its own files was correct. v10
demoted the kit to a build kit and made the live global the real home — `roles-boundaries/spec.md:324`
records that v9 rule as superseded. The build step was never updated, so it kept reading the kit. Not
a v10 choice: a v9 holdover, which is what the recon was asked to map.

**What changed** — `program/build-master.mjs` only:
- Resolves the live global at `~/.config/opencode`, overridable with `VEDIT_LIVE_GLOBAL`.
- Reads identity, skills, commands and the mental model from there. Identity is
  `.opencode/agent/video-editing-agent.md`, skills `.opencode/skills/video-*/`, commands
  `.opencode/commands/video-*.md`, model `.opencode/.mental-model/video-editing/`.
- **Filters to this agent.** The live global is shared — 25 skill directories and 16 command files
  across all agents. The kit's `.opencode/` only ever held this agent's files, which is why this trap
  was invisible. Unfiltered, the generator would have baked every agent into the payload.
- Exits non-zero **without writing `master.mjs`** if the live global is missing, so it cannot quietly
  fall back to the kit and rebuild the v9 wiring.
- The generator now contains no path to the kit at all.
- One mislabel fixed: the summary printed `content.length` (characters) as "bytes", ~5 KB short of the
  file size because the payload carries em-dashes and box characters. Now `Buffer.byteLength`, and it
  matches `wc -c`.

**Verified**
- Payload byte-identical before and after — `fc44d8e17197d00ac67c3b6941cf9c68`, 495,492 bytes,
  16 skills / 10 commands / 8 model files. Content unchanged; only the source moved.
- Editing a live skill changed the payload. Run against a scratch copy of the live global, then the
  real payload restored.
- Live engine re-synced: `~/.config/opencode/video-editing-agent/lib/master.mjs` matches.
- `vedit init` into an empty directory: **42 files**.
- Guard: live global absent → exit 1, `master.mjs` untouched.

**One further defect found and fixed while verifying.** `vedit check` with no argument resolved its
target from the cwd, so run from inside an installed engine — the obvious place to run it — it
reported "nothing to check" and left the tree that actually matters unexamined. Same failure mode as
the bug above: looks right, reads the wrong place. With no path given it now falls back to the live
global and states that it did. Confirmed against real drift: a corrupted live skill is reported and
named. Explicit-path behaviour is unchanged, verified on both layouts.

**Not done, flagged.** "Rebuild the mirror to match" has no command — the kit's copy is still kept
current by hand. That is a rebuild-the-mirror verb and belongs with the README work (row 12). The
Builder has not invented it unasked.

## Owner-directed: folders, the stale pointer, and the README — 2026-09-30

Recon rows 5, 10 and 12, on the owner's instruction. 31/31 checks pass.

**#1 — the kit now uses the v10 folder names.** `program/` → `engine/`, `edits/` →
`data-workspace/`, `.opencode/` → `live-global/`. The video mental model moved to
`live-global/mental-model/video-editing/`: it is a live-global piece, and the spec wants the kit to
keep a *plainly named, visible* copy where the platform hides the live one — the two are compared by
content and intent, never by diffing paths. `mental-models/cbr/` stays at the kit root (a second
agent's model, allowed by owner ruling). The empty `live-global/plugins/` was removed. Nothing else
referenced the old names, so the rename broke nothing; the engine resolves its own root relatively and
needed no edit.

**#2 — the broken pointer now cites the real file.** `video-editing/SKILL.md` named an absolute path
to `openspec/working-procedures/cbr-error-learning.md`, which does not exist. The procedure is
installed as the `video-error-escalation` skill, so the line now names that skill. Kit and live global
copied, payload rebuilt (16/10/8), live engine re-synced, `vedit check` clean.

**#3 — the README is now a reconstruction guide.** Rewritten. It names the four live pieces and
where each comes from, gives copy-pasteable steps to build the live setup on a machine that has never
seen the project, documents all 10 commands (was 4), states the live global as the source of truth,
accounts for the whole kit including the 291-file knowledge base, and ends with a **Sharp edges**
section. Every path and command it names was checked to exist.

**Two defects found while working, both reported rather than guessed:**

1. **Nine further citations into the stale `openspec/` folder.** The recon recorded one broken
   pointer; there are nine live ones, and they resolve. Five use absolute paths under one machine's
   home directory, so they break on any other machine. The knowledge mostly exists now as skills
   (`video-route-file`, `video-chunk-delegation`, `video-error-escalation`) and as
   `video-checkpoint-50`, so the pointers can move — but choosing the right target for each is a
   judgment call, not a mechanical fix. Not done unasked. Recorded in the README's sharp edges.

2. **The plugin cannot simply be deleted.** `~/.config/opencode/plugins/checkpoint-50.ts` is
   video-owned, sits outside the enumerated live layout, and the registry rules it retired — so rows
   5 and 10 both point at it. But its own header reads "SUPERSEDED — DO NOT RE-ENABLE… convert, never
   delete," and its knowledge is already converted. Deleting it would break that instruction; keeping
   it in the live global leaves a tool outside the enumerated layout. Both rows stay open on the
   owner's answer.

## Templates now travel with the agent; decision-agent pointers deferred — 2026-09-30

Owner instruction: fix this agent's own material, leave the Decision agent's alone, and bullet the
issues. 15/15 checks pass.

**The recon had understated this.** It recorded one broken pointer. There were **nine**, all
resolving into the stale `openspec/working-procedures/` folder, five of them by absolute path under
one machine's home directory. Two distinct things were being cited under similar names:
`route-file.md` (4 KB, the working *procedure*) and `templates/route-file.md` (1.8 KB, the blank
*form*).

**Fixed — the video agent's own material, 6 citations:**
- The route-file **form** now travels as `video-route-file/references/route-file.md`.
- The checkpoint-50 **form** now travels as `video-chunk-delegation/references/checkpoint-50.md` —
  the plugin's own header names `chunk-delegation` as the holder of that fill-in template.
- `video-editing/SKILL.md`'s two citations of the old route-file *procedure* now name the
  `video-route-file` skill, which **is** in the payload. That is the difference from the
  Decision-agent case: this replacement is installed, so the pointer resolves in a target project.

**Install is now 44 files, not 42** — 36 instructions (1 identity + 16 skills + 9 reference files +
10 commands) plus the 8 model files. The engine computes these, so nothing hardcoded broke; the
README's hand-written counts were corrected.

**Two citations broken by my own rename, found and fixed.** `video-editing/SKILL.md` pointed at
`<kit>/.opencode/skills/video-ffmpeg/references/` and `.../video-remotion/references/`. Renaming
`.opencode/` → `live-global/` made both dead. They now cite the installed relative path
`.opencode/skills/video-ffmpeg/references/`, which resolves in a target project. Worth recording
because it is the second time a rename here silently broke a citation — the absolute paths were
hiding it.

**Deferred by the owner, untouched:** the 3 Decision-agent citations (`domain-precedence.md` ×1,
`decision-subagent.md` ×2) and the 1 deliberate historical quotation in `video-error-escalation`.

**Open issues, bulleted for the owner:**

1. **The plugin.** `~/.config/opencode/plugins/checkpoint-50.ts` is video-owned, sits outside the
   enumerated live layout, and the registry rules it retired — but its own header says "convert,
   never delete", and its knowledge is already converted. Rows 5 and 10 both wait on this one file.
   Recommended: move it into the kit as history.
2. **3 Decision-agent pointers.** Correct by design — this agent spawns the Decision agent, it does
   not carry its files. But a target project receives a pointer to a file it does not have. The fix
   is wording ("consult the `decision-subagent`"), which is why it is the owner's or Architect's call,
   not a mechanical edit. `video-editing:96` and `video-work-flow:48` already spawn it by name, so
   the pattern already exists in the kit.
3. **3 absolute paths to `methodology/framework/`** (`artifacts.md`, `editing-core.md`,
   `validation/rules.toml`). They resolve here, break on any other machine. The spec wants kit
   material cited at its kit home, so the fix is a kit-relative path, not a machine path.
4. **`methodology/` is never installed, yet `video-validate` reads `rules.toml` at runtime.** In a
   target project that file does not exist. This is a functional gap, not a citation problem, and it
   is the one issue here that would stop a fresh install working as documented.
5. **`.saa/` inside the kit** — Software Assurance registries and TASK-0xx decisions, duplicated in
   the parent repo. Not build-kit material; nothing about reconstructing the live setup needs it.
6. **Stray non-kit files at the kit root:** `AGENT-GLOBALIZATION-REPORT.md`,
   `architecture-design-pack.txt`, `framework-repomix-nokb.txt`, `mental-model-pack.txt`,
   `tmp-transcribe/`.
7. **No "rebuild the mirror to match" command.** The kit copy is still refreshed by hand. The
   reverse direction is now correct; this one has no verb.
8. **Recon figure corrected:** the knowledge base is **291** `.md` files, not 286.

## The video plugin is deleted — 2026-09-30

Owner ruling: "dead code delete." Closes the last open part of recon rows 5 and 10.

**Verified inert before removing.** `opencode.jsonc` registers exactly 6 plugins by explicit path,
and `checkpoint-50.ts` was not among them — opencode loads only what is listed, so its 4 hooks had
not fired despite the file sitting in `plugins/`. The file's own claim that it was "removed from the
live plugin list" was true.

**Removed** `~/.config/opencode/plugins/checkpoint-50.ts`. Its own header had said "convert, never
delete"; the owner overruled that, having been told plainly that it was unloaded dead code and that
the reasoning is preserved elsewhere. Nothing is lost: `video-checkpoint-50.md` states in its own
body that it was converted from that plugin, keeps the same 50% threshold and the same token
formula, and explains why a plugin deciding when the agent stops was wrong. The safety copy taken
before deletion is at `/tmp/opencode/checkpoint-50.ts.deleted` for this session only.

**After:** all 6 registered plugins still present, config intact, no video-owned plugin anywhere in
the live global, `vedit check` clean at 44 files, fresh install 44 files. The README's sharp-edges
section now records the removal and tells a future builder not to recreate it.

**Recon status: all twelve rows closed** — 7 already v10, 5 fixed. The only outstanding items are
the deferred Decision-agent citations and the bulleted issues 3–8 above, which are not recon rows.
