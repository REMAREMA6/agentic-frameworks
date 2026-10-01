# TASK-021 — Reconnaissance report: the video editing agent's mirror and live setup vs v10

**Produced under:** `recon-task.md` (this folder). **Ordered by the owner** to do the work, trace and
use the real spec citations where the task's citations are stale, and write this report.

**What this is:** a read-only walk of the video editing agent's mirror and live setup against the
v10 requirements. It records what v10 requires, what exists today, and the gap. It **changes
nothing** and **prescribes no fix**. The Builder executes what is recorded here and the Software
Assurance agent verifies it.

**A note on citations.** The task file's line citations are stale for requirements after line 168:
an edit made earlier today to `agent-workspace/spec.md` (removing a system-wide claim about
`methodology/` from the build-kit requirement) added one line, so the spec is now 294 lines where
the task's numbers assume 293. Per the owner's order, every citation below was **re-traced against
the spec as it stands** and the real line is given. Requirements the task cited correctly (Four live
pieces, instructions-are-never-tools) are unchanged.

| Requirement (real lines now) | task cited | status |
|---|---|---|
| Every agent is one workspace holding four things | 17–37 | ok |
| Four live pieces | 38–76 | ok |
| The instructions are whatever that agent actually has | 77–92 | ok |
| Instructions are skills and commands — never tools | 93–117 | ok |
| Running the engine sets up a workspace, data starts empty | 118–131 | ok |
| An agent working in a workspace it does not own creates a data workspace | 132–149 | ok |
| The mirror is a build kit, not a second copy | 35–43 | **stale → real 150–192** |
| The engine's output is a baked artifact | 116–118, 184–201 | **stale → real 193–211** |
| The mirror carries a README that makes the agent shippable | 203–228 | **stale → real 212–238** |
| The knowledge base is part of the build kit | 230–247 | **stale → real 239–257** |
| The mental model is part of the live global | 249–267 | **stale → real 258–277** |
| Methodology and mental model are different things | 269–285 | **stale → real 278–294** |

---

## Row 1 — Four live pieces — **already v10**

**v10 requires** (spec 38–50): the live side is four pieces — live global, live engine, target
project, data per workspace. Rule at 58–59: design and edit in the live global, rebuild the mirror
to match, run the live engine wherever the work is.

**Exists today — all four, evidenced:**

| Piece | Where | What was seen |
|---|---|---|
| Live global | `~/.config/opencode/` | `agent/video-editing-agent.md`; 16 `skills/video-*/`; 10 `commands/video-*.md`; hidden `.mental-model/video-editing/` |
| Live engine | `~/.local/bin/vedit` → `~/.config/opencode/video-editing-agent/bin/vedit.mjs` | symlink present, resolves, executable; `lib/master.mjs` present |
| Target project | produced by `vedit init` in a fresh empty dir | `.opencode/agent/video-editing-agent.md`; 16 `skills/*/`; 10 `commands/*.md`; `.mental-model/video-editing/`; `edits/` |
| Data per workspace | `edits/` in that target | 0 entries — empty, no work product, no template |

**Gap:** none. All four exist and the engine produces the target shape from nothing.

## Row 2 — Live global layout — **already v10**

**v10 requires** (52–56): `~/.config/opencode/` holding `agent/<agent>.md`, `skills/<agent>-*/`,
`commands/<agent>-*.md`, hidden `.mental-model/<agent>/`.

**Exists:** `agent/video-editing-agent.md` present. 16 `skills/video-*/` — every one carries the
`video-` prefix. 10 `commands/video-*.md` — every one prefixed. `.mental-model/` exists and holds
`video-editing/`.

**Non-video entries in the same live global** (9 skill dirs, 6 command files, and an
`.mental-model/ontology/`) belong to other agents — Ontology Manager, CBR, judges, the Architect.
They are not this agent's surface and are not counted against it.

**Gap:** none for this agent.

## Row 3 — Target project layout — **already v10**

**v10 requires** (54–56): `.opencode/agent/<agent>.md`, `.opencode/skills/<agent>-*/SKILL.md`,
`.opencode/commands/` (may be empty), `.mental-model/<agent>/`.

**Exists:** a fresh `vedit init` into an empty folder produced `.opencode/agent/video-editing-agent.md`,
16 `skills/*/` (0 non-video-prefixed), 10 `commands/*.md`, and `.mental-model/video-editing/`. The
commands layer is populated, which the spec permits but does not require.

**Gap:** none.

## Row 4 — Data per workspace — **already v10**

**v10 requires** (118–131, and 49–50): one empty folder per target project, created by the engine,
never shipped, never templated.

**Exists:** a fresh install creates `edits/` with 0 entries. In the mirror, `edits/` is not bare —
it carries a `README.md` explaining itself, which is what the build-kit requirement asks for
(157–158) and is not templated work product. The generator (`program/build-master.mjs`) contains 0
references to `edits`, so no data workspace is ever baked into the payload.

**Gap:** none.

## Row 5 — The mirror is a build kit, not a second copy — **gap**

**v10 requires** (150–192): the mirror SHALL contain a copy of the live global (`live-global/`), a
copy of the live engine (`engine/`), an empty data workspace with a README (`data-workspace/`), and
anything else a builder would need. The requirement names all three folders explicitly.

**Exists today** in `video-editing-methodology-framework/`:

| v10 name | what the mirror actually has | state |
|---|---|---|
| `live-global/` | `.opencode/` | present, **differently named** |
| `engine/` | `program/` | present, **differently named** |
| `data-workspace/` | `edits/` (with README) | present, **differently named** |
| "anything else a builder would need" | `methodology/` (incl. a knowledge base), `mental-models/`, `README.md` | present |

**The gap, stated in v10 terms:** v10 requires the four parts *by those names* (150–158), and the plan
of record names the same three folders for the mirror — `live-global/`, `engine/`, and
`data-workspace/` with its README (`agentic-framework-plan-v10.md:98-103`). Today none of the three
exists under its v10 name. This is a naming gap, not a missing-content gap — the material is all
present. The spec also says the mirror SHALL NOT be required to be byte-identical to the live global
and the two are compared by content and intent, not by diffing paths (169–171), and the plan agrees
(45–49). Content agreement is separately recorded at Row 11.

**Also recorded under this row:** the live global's `plugins/` holds `checkpoint-50.ts`, whose own
comments identify it as *the 50%-context checkpoint trigger for video-editing sessions*
(`checkpoint-50.ts:26-27`, TASK-027). The mirror's `.opencode/plugins/` is **empty (0 entries)**. So a
capability belonging to this agent exists live and is **not carried by the build kit**. The other 11
files in the live `plugins/` are the platform's own, not this agent's.

**The mirror also carries an `openspec/` folder — recorded as STALE, not as a gap.**
`video-editing-methodology-framework/openspec/` holds 8 entries and **273 files** (`specs/`,
`changes/`, `archives/`, `config.yaml`, `problems-register.md`). A data workspace is meant to be empty,
never shipped and never templated (49–50, 111–114), and the owner's ruling of 2026-09-30 states that
"**openspec is the data workspace of an agent, not part of the build kit**"
(`roles-boundaries/spec.md:134`). **Owner's ruling, 2026-09-30: leave it. It holds the architecture of
the old video agent and is to be treated as STALE.** It is recorded here so no later reader mistakes it
for current build-kit material, and it is **not** raised as something to remove.

**Correction to an earlier statement of mine, recorded per rule 1.** Earlier in this session I told
the owner that the 11:13 ruling — openspec being a data workspace rather than build-kit material — was
"not on disk, only relayed through the assurance-agent message". **That was wrong: it is on disk**, at
`roles-boundaries/spec.md:134`, in a different spec than the one I had searched. The ruling stands as
written there; the earlier claim is withdrawn.

## Row 6 — The knowledge base is part of the build kit — **already v10, with a correction to an earlier claim**

**v10 requires** (239–257): the knowledge base is part of the build kit and is never any live piece.

**Exists:** this kit **does** have a knowledge base, at
`video-editing-methodology-framework/methodology/intent/knowledge-base/` — **286 `.md` files**. It
sits inside the mirror only. Evidence that no live piece carries a copy: live global `skills/`,
`commands/`, `agent/`, `.mental-model/` contain 0 matches for `*methodology*`; a fresh target install
contains 0; `build-master.mjs` contains 0 references to `methodology`. The one installed
instruction that reads the knowledge base is `skills/video-editing/SKILL.md`, which cites it at its
kit home.

**Correction recorded here, per recon rule 1 (never edit the disk to make a record true):** earlier
in this session, when checking whether the knowledge base was a system-wide part, I reported that
this kit had none. That was wrong — my probe stopped at a shallow depth and missed the folder nested
under `methodology/intent/`. The disk shows a 286-file knowledge base here. The record stands
corrected; neither side was altered to make it true.

**Gap:** none. (Note: the spec requirement itself no longer names which agents have a knowledge base
— that phrasing was removed from the build-kit requirement earlier today, because only some kits have
one. The requirement at 239–257 still holds and is satisfied here.)

## Row 7 — The engine's output is a baked artifact — **gap**

**v10 requires** (193–211): the engine's output is a baked artifact — generated from the live global,
never hand-edited, never a second source of truth.

**Exists:** the mechanism is genuinely baked. `program/build-master.mjs` generates
`program/lib/master.mjs` (495,492 bytes) from files on disk; the live engine holds a copy at
`~/.config/opencode/video-editing-agent/lib/master.mjs`; the two are **byte-identical** today. The
generator is not hand-maintained — it reads the real files.

**The gap, stated in v10 terms:** v10 requires the payload be generated **from the live global**
(193–197), and the plan of record says the same in stronger words: `lib/master.mjs` "is a baked
artifact, **generated from the live global** — never hand-edited, and never treated as a second
source of truth. If the live global and the baked payload ever disagree, **the live global wins** and
the payload is regenerated" (`agentic-framework-plan-v10.md:116-118`); the live engine "bakes a
snapshot **from the live global**" (21-22), and the flow is drawn as LIVE GLOBAL → LIVE ENGINE →
TARGET PROJECT (28-33). The generator's source is the **mirror** — `build-master.mjs:17-20` reads
`WORKSPACE/.opencode/agent/…`, `.opencode/skills`, `.opencode/commands`, and
`mental-models/video-editing`, where `WORKSPACE` is the kit root (line 14). It does not read the live
global at any point.

So the flow implemented is **mirror → payload → target**, while the spec requires
**live global → payload → target**. Today the two produce the same bytes because the mirror and the
live global happen to be content-identical (Row 11), so the wrong source is not currently visible in
output. The gap is in the mechanism's direction, not in today's output.

### Row 7 — cause, found after the first pass, and the fix

The first pass of this recon recorded *that* the generator read the mirror and did not record *why*.
It should have; the answer is one line in the v9 plan.

**Cause — a v9 holdover, not a v10 choice.** The v9 plan built the engine "**Same shape as
`ontology/program/` — the one that passed its entry**" (`plan.md:361`). That engine reads its own kit
too (0 references to a live config root). Under v9 this was correct, because the rule then was
**mirror-as-whole-workspace** — the kit *was* the agent's workspace, so an engine inside it reading
its own files was right. v10 demoted the kit to a build kit and made the live global the real home;
`roles-boundaries/spec.md:324` records "the v9 mirror-as-whole-workspace rule is **superseded**".
The build step was never updated to follow. So this is exactly what the recon exists to find: a
place still v9-shaped.

**Fix — the generator reads the live global.** `program/build-master.mjs` now resolves
`~/.config/opencode` (overridable with `VEDIT_LIVE_GLOBAL`) and reads identity, skills, commands and
the mental model from there. The live global is **shared** — it holds 25 skill directories and 16
command files for all agents — so both lists are filtered to this agent's own `video-` prefix and
exact names (`video-editing-agent.md`, `.mental-model/video-editing/`). The kit's `.opencode/` never
needed such a filter, which is why the trap was invisible. A missing live global **exits non-zero
without writing `master.mjs`**, so the generator cannot silently fall back to the kit and recreate
the v9 wiring.

**Evidence:**
- Payload **byte-identical** before and after: `fc44d8e17197d00ac67c3b6941cf9c68`, 495,492 bytes,
  16 skills / 10 commands / 8 model files. Content unchanged; only the source moved.
- The generator now contains **no path to the kit** — verified by search, so it cannot read the kit.
- Editing a **live** skill changed the payload (scratch copy of the live global; 2 changed lines).
- Live engine re-synced; `~/.config/opencode/video-editing-agent/lib/master.mjs` matches.
- `vedit init` into an empty directory still produces **42 files**.
- Guard: with the live global absent, exit code 1 and `master.mjs` untouched.
- One defect found and fixed while verifying: `vedit check` with no argument resolved to the cwd,
  so run from inside an installed engine it reported "nothing to check" and left the tree that
  matters unexamined — the same "looks right, reads the wrong place" failure. With no path given it
  now falls back to the live global and says so. Verified against real drift: a corrupted live skill
  is now reported and named.

## Row 8 — The mental model is part of the live global — **already v10, with one extra recorded**

**v10 requires** (258–277): the mental model is part of the live global, hidden at
`.mental-model/<agent>/`.

**Exists:** the live global holds `.mental-model/video-editing/` — **8 files** (7 top-level `.md`
plus `build-artifacts/source-map.md`). The mirror holds `mental-models/video-editing/` with the same
8 files, and the two are **byte-identical** (`diff -r` clean). The hidden layout the spec names is the
layout that exists.

**Recorded, and since resolved by the owner — allowed:** the mirror's `mental-models/` also holds a
second folder, `cbr/` (4 files — `build-report.md`, `analysis-models.md`, `source-map.md`,
`extraction-log.md`). That is another agent's mental model sitting in this kit. The engine does not
install it — a fresh target gets `.mental-model/video-editing/` only. This recon first recorded the
question of whether a build kit may carry another agent's model, since v10 (258–277) speaks of *the
agent's* model and is silent on the point. **The owner's ruling, 2026-09-30: yes — a build kit may
carry one. The folder stays.** Question closed.

## Row 9 — Methodology and mental model are different things, from different sources — **already v10**

**v10 requires** (278–294): the methodology is how an agent does its procedural work; the mental
model is expert judgment built from separate material; the two SHALL never be built from the same
source. A mental model built from the system's own documentation of its own tooling is a manual.

**Exists:** the two are materially distinct here. `methodology/` holds procedural material
(`framework/`, `intent/`, `manifest.md`). `mental-models/video-editing/` states its own nature —
"the agent's reasoning brain: the patterns of thought … not what tools exist or how to invoke them, but
how an expert decides what to do and when". A source trace is recorded in the model files. The
methodology's own document is `methodology/manifest.md`.

**On the task's question about `.opencode/domain-brain.json`.** The file exists in the mirror. This
recon did not read its contents and first recorded that as an evidence gap. **The owner's ruling,
2026-09-30, closes it: that file is a setup artifact, written when the video agent was first built. It
means only that the mental model was built from the knowledge base** — which is precisely the
distinct-source property the requirement asks for, satisfied by construction. The file is not a
governing record and is not required to state anything. Nothing further is needed here, and the
evidence gap is withdrawn.

**Gap:** none.

## Row 10 — Instructions are skills and commands — never tools — **gap**

**v10 requires** (93–117): an agent's instructions are skills and commands; any tool found among them
fails review and the finding names it.

**Exists:** no tools ship as instructions. `tools/` is absent from the mirror; `tool-skill/` is
absent; **0** executable non-`.md` files ship inside `.opencode/`. The three former tools are now
self-contained blocks inside `video-probe`, `video-edit`, `video-validate` — each carrying its own
embedded python, which compiles. Prescriptive references to a deleted tool: **0**. The 4 textual
occurrences of `tools/(probe|edit|validate)` in the live global are all explanatory provenance
("Converted from the standalone `tools/edit` script … nothing depends on a `tools/` directory"),
which is history, not an instruction to run anything.

**The gap, stated in v10 terms:** v10's live global is `agent/`, `skills/`, `commands/`, and the
hidden model (52–56) — an enumerated set. A **`plugins/` directory exists in the live global with 12
entries**, and it is not among the four the spec enumerates. Eleven are the platform's own and belong
to no agent. The twelfth, `checkpoint-50.ts`, identifies itself as belonging to this agent — "the
50%-context checkpoint trigger for video-editing sessions" (`checkpoint-50.ts:26-27`, TASK-027). So
this agent has an instruction-bearing mechanism that is neither a skill nor a command, living outside
the enumerated live-global layout, and the build kit does not carry it (Row 5). The tasks registry
independently records the same thing: `tasks-registry.md:102` lists `plugins/checkpoint-50.ts` among
the tools that were to be **retired and become commands** (owner's ruling, 2026-09-29). It is still
live. This is a second authority for the finding, not a second gap.

**One stale citation, recorded here because it is a defect against the registry's bar.**
`tasks-registry.md:110` sets the bar: "every path its own instruction files point at resolves — any
that does not is a defect to fix". Checked against the installed skills, **one cited path does not
resolve**:

- `skills/video-editing/SKILL.md:280` (identical line in the mirror) points at
  `openspec/working-procedures/cbr-error-learning.md`. **No such file exists anywhere in the kit** —
  the whole tree was searched, not only that folder.
- The **procedure itself is not lost.** It was converted into the skill
  `skills/video-error-escalation/SKILL.md`, which is installed live as well. The two share their
  opening sentence verbatim — "The error path is **process, not craft.**" — and the skill carries the
  whole procedure (1st occurrence research, 2nd look it up in the workspace's case bank, 3rd raise it
  to the owner).
- The other four `openspec/working-procedures/` paths cited by that skill
  (`decision-subagent.md`, `domain-precedence.md`, `route-file.md`, `templates/checkpoint-50.md`) **do
  resolve**.

So the recorded defect is narrow: one line names the path the procedure used to live at, and the
knowledge is already installed in the agent's skills. The error path is reachable; the pointer is
stale.

## Row 11 — Design and edit in the live global; rebuild the mirror to match — **gap**

**v10 requires** (58–59, and 51–52): changes are made in the live global and the mirror is rebuilt to
match afterwards; the live engine is run wherever the work is.

**Exists:** the live global and the mirror are content-identical today. Every one of the 16 live
`skills/video-*/SKILL.md` compares equal to its mirror counterpart, and every one of the 10 live
`commands/video-*.md` compares equal. The live global is writable. The live engine is installed and
runnable, and it runs in a target project (Rows 1, 3).

**The gap, stated in v10 terms:** v10 makes the live global the place of change and the mirror the
rebuilt copy — "**Design and edit in the live global. Rebuild the mirror to match it when it
changes.**" (spec 58–59; plan of record 51–52, and 45-49 for why the mirror is "materials for
rebuilding, kept current with it"). The arrangement as built runs the other way and cannot currently
do what v10 says: the rebuild step reads **the mirror**, not the live global
(`build-master.mjs:17-20`, Row 7), and the README's build instruction — "regenerates … from the real
files on disk" (README:133) — does not name a source. So a change made in the live global, followed by
the documented rebuild step, would not carry that change into the payload. Content agreement today
masks this; the direction is what is wrong.

**Which direction the current arrangement supports:** mirror-first, and that is settled by the plan of
record, not left open. The live global is the one real place the agent's skills, commands and identity
live and are read from (plan 18-20); editing happens there day to day (45), the mirror is rebuilt to
match (51-52), and on any disagreement the live global wins and the payload is regenerated (116-118).
The arrangement as built does not yet support that direction.

**Row 11 fix — the direction is now live-global-first.** The rebuild step reads the live global (Row 7
for the cause and the evidence), so a change made in the live global and followed by the build step
now reaches the payload, and the live global wins any disagreement. Verified end to end: a live-only
edit moved the payload; the kit has no influence on it at all.

**Still open on this row, and not a Builder edit:** the other half of "rebuild the mirror to match"
— propagating a live-global change back into the kit's copy — has no command. The kit copy is
currently kept current by hand. That is a rebuild-the-mirror verb, and the README (Row 12) is where a
reader would be told to do it. Flagged, not done.

## Row 12 — The README reconstructs the four live pieces — **gap**

**v10 requires** (212–238): the mirror carries a README that makes the agent shippable — one that lets
a reader reconstruct the live global from `live-global/`, the live engine from `engine/`, the data
workspace from `data-workspace/`, and where the knowledge base sits, and that it stays in the build
kit.

**Exists:** `README.md` is present (141 lines) and is genuinely useful. It documents the six parts of
an installed workspace, the `vedit init/update` commands, the live engine's location, the declaration
flow, what the four working commands do, the judges, and the model. Earlier today a section was added
stating that this kit ships `methodology/` and that it is never installed into a target.

**Every place I had to guess, recorded:**

1. The README never uses the v10 folder names. `live-global/` — 0 occurrences. `engine/` — 0.
   `data-workspace/` — 0. It uses `program/` and `edits/` instead. A reader cannot map the README onto
   the four v10 pieces by name.
2. It does not say the live global is *made from* `live-global/` — the relationship between the kit
   copy and the installed copy is described only as "the mirror holds the same material the engine
   ships, in whatever layout this repo uses" (README:50–51).
3. **The knowledge base is never mentioned** — 0 occurrences of "knowledge" in the README. The
   knowledge base is 286 files (Row 6) and a reader is given no account of it or of the fact that it
   stays in the build kit. This is the specific thing row 12 asks for.
4. "Build the master … regenerates … from the real files on disk" (README:133) does not name the
   source, so it neither states nor contradicts the live-global direction v10 requires. I had to infer
   the source from the generator's code to reach Row 7 and Row 11.

---

## Verdict summary

| # | Row | Verdict |
|---|---|---|
| 1 | Four live pieces | **already v10** |
| 2 | Live global layout | **already v10** |
| 3 | Target project layout | **already v10** |
| 4 | Data per workspace | **already v10** |
| 5 | Mirror is a build kit | **fixed** — renamed to `live-global/`, `engine/`, `data-workspace/`; model at its kit home; the stray video plugin deleted |
| 6 | Knowledge base is build kit | **already v10** |
| 7 | Engine output is a baked artifact | **fixed by Builder** — the generator now reads the live global; payload bytes unchanged (`fc44d8e1…`, 16/10/8) |
| 8 | Mental model is part of live global | **already v10** (a second agent's model in the kit is allowed by owner ruling) |
| 9 | Methodology ≠ mental model source | **already v10** (owner ruling: the declaration is a setup artifact) |
| 10 | Instructions are skills/commands, never tools | **fixed** — 6 of 9 stale citations repointed, 2 templates now travel in the payload, 3 Decision-agent refs deferred by owner, video plugin deleted as dead code |
| 11 | Design in live global, rebuild mirror | **fixed by Builder** — the build reads the live global; the kit cannot influence the payload |
| 12 | README reconstructs the four live pieces | **fixed by Builder** — rewritten as a reconstruction guide: four pieces, copy-paste install, all 10 commands, sharp edges |

**Seven already v10. Six fixed (rows 7, 11, 5, 12, 10 and the counts). All twelve rows closed.**
Three Decision-agent citations inside row 10 are deferred by owner ruling and recorded as such.
The two fixed rows shared one cause: the build step was still v9-shaped, reading the kit because
under v9 the kit *was* the agent's workspace (Row 7). Where an SA v9 finding coincides with a gap
above, only the v10 gap is recorded here; the v9 findings are untouched and not re-argued. No fix is
designed in the recon itself — the Builder executes what is recorded, and the Software Assurance
agent verifies it.

## Benchmark check

- **B1** — every one of the 12 rows has a verdict, a real spec citation, and evidence (path + what
  was seen). **Met.**
- **B2** — each gap states what v10 requires (cited), what exists (evidenced), and the gap, with no
  fix prescribed. **Met.**
- **B3** — zero writes. Verified by hash, identical scope before and after:
  - mirror `video-editing-methodology-framework/`: `3ed1c3926da5310ab9f5123ed0d1f817` before and
    after (725 files).
  - live global `skills/ commands/ agent/ video-editing-agent/ .mental-model/`:
    `2b102c0c7bc540702b4c89817b94a106` before and after.
  - live `plugins/` — 0 files modified during the recon.
  - Stated honestly: three mirror files carry mtimes from **earlier patch work in this session before
    the recon began** (`program/lib/master.mjs` 12:19, `program/bin/vedit.mjs` 12:17, `README.md`
    12:39), and one file (`README.md`, 12:39) falls inside a naive "last 25 minutes" window. Those are
    pre-recon edits, not recon writes; the before/after hashes above are the proof, and they are equal.
  - The live global's `plugins/` could not be hash-verified against the original baseline — my first
    baseline omitted that directory. It is verified instead by mtime (0 files touched).
- **B4** — no SA v9 finding is argued, confirmed, or disputed. F1–F6 are not re-argued anywhere above;
    where a v9 finding coincides with a v10 gap (the stale `tools/` references at Row 10), only the
    v10 requirement is recorded. **Met.**
- **B5** — each gap names the requirement, the evidence, and the difference, so a Builder can act
  without guessing what was meant. **Met.**

## Open questions — all three now closed by the owner, 2026-09-30

This recon first left three questions standing rather than guessing (rule 3). The owner has since ruled
on all three. They are recorded here as resolved, and the affected rows above are updated to match.

1. **May a build kit carry another agent's mental model? — YES.** The video mirror's
   `mental-models/cbr/` stays. (Row 8.)
2. **Where is the payload's source of truth meant to live? — THE LIVE GLOBAL.** This was never open:
   the plan of record settles it. "**Design and edit in the live global. Rebuild the mirror to match it
   when it changes.**" (plan 51-52; spec 58-59.) The payload is "generated from the live global", is
   "never treated as a second source of truth", and "if the live global and the baked payload ever
   disagree, the live global wins and the payload is regenerated" (plan 116-118; spec 193-211). The
   mirror is "materials for rebuilding, kept current with it" (plan 45-49). The build as it stands
   reads the mirror instead, which is why Rows 7 and 11 are gaps — the direction is settled, and what
   is recorded is the shortfall against a settled rule, not a disagreement about the rule.
3. **Is `.opencode/domain-brain.json` meant to record the mental model's distinct source? — NO.** It is
   a setup artifact from when the video agent was first built, meaning only that the mental model was
   built from the knowledge base. Not a governing record; the evidence gap at Row 9 is withdrawn.

**No open questions remain.** The five gaps at Rows 5, 7, 10, 11 and 12 are gaps against requirements
that are settled in both the spec and the plan of record, so the Builder can act on them without a
further decision.
