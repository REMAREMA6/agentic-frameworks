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

## Not committed

Nothing was committed. The repository already carried substantial uncommitted TASK-030/031, `.saa/`,
`openspec/` and methodology work before this task began, and it was left that way. `D
.opencode/agent/decision-subagent.md` in `git status` predates this task and is unrelated to the
judges, which were moved as part of it.
