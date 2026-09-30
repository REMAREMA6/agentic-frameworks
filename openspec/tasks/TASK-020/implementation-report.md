# Implementation report — TASK-020

**Date:** 2026-09-29
**Program:** `om` v1.0.0, at `~/.config/opencode/ontology-manager/`, mirror at `agentic-frameworks/ontology/program/`
**State:** complete. No open questions; both former questions were answered by plan v9 itself (§ Open,
§ 11). The one correction the owner found after the fact — a skill naming a file this task had
deleted — is fixed, swept and recorded below.

This report is a rewrite, not a patch. The previous version described a design the owner rejected:
an `ontology.yaml` register, a `permanent-rules.md`, a skill called `ontology-manager-cycle`, a
`specs/` + `changes/` data scaffold, and 573 files. **All of that is gone.** Patching it would have
left the old shape readable underneath.

`testing-report.md` in this folder is the **independent tester's** report — the plan conformance pass
against v9 — and it is current. The builder's own earlier testing report was left un-updated on
instruction and sits beside it as `testing-report-superseded.md`; this report says where.

---

## Final state, verified

| | |
|---|---|
| Program | v1.0.0, `om init` / `update` / `update --force` / `--version` |
| Master | `lib/master.mjs` — 572 entries, 18,032,152 bytes |
| Identity | 2 copies identical, SHA-256 `ace9d16f1637130e…` (a third was deleted under §14) |
| Skills | 3, in the mirror, global, and every workspace |
| Mental model | 568 files, **unchanged**, its own manifests verify |
| Data workspace | an empty `ontology/` per target |
| Mirror vs live | `bin/om.mjs`, `build-master.mjs`, `lib/master.mjs` all identical |

---

## The shape of a workspace

v9 §1 gives an agent four things; the instructions are "the skills **and commands**" (v9:8). A
workspace is therefore **five** parts, and this is the whole shape:

| Part | Where | Content now |
|---|---|---|
| **Engine** | `~/.config/opencode/ontology-manager/` | global, one copy, master inside itself |
| **Identity** | `.opencode/agent/ontology-manager.md` | 1 |
| **Skills** | `.opencode/skills/` | 3 |
| **Commands** | `.opencode/commands/` | **0 — the layer exists, empty** |
| **Mental model** | `mental-models/ontology-manager/` | 568 files |
| **Data workspace** | `ontology/` | empty |

No `config.yaml`, no `specs/`, no `changes/`, no `openspec/`. `om init` writes 572 files and creates
two empty directories.

### The command layer, and how I got it wrong twice

v9:8, v9:18 and v9:65 all put commands in the design. I asked the owner whether this agent needed a
command layer, and when he answered, I recorded his answer as *"there is no command layer."*

That was wrong, and wrong twice. First I misheard him: he said **there should be a command layer,
we have no commands yet** — the layer ships empty, like the data workspace. "Nothing to put in it"
is not "do not build it." Then, instead of re-reading v9, I carried the wrong version into the plan
as his ruling.

**Re-reading v9 also answered the second question I had handed back as unanswerable.** §4:48 — "Nobody
reads their own. An agent never loads its own mental model — too much content, it bloats the agent's
own work." §4:50 — only the Decision agent and the three judges ever read one. §2:18 installs the
model "if the agent has one", and this agent has one. **So the model ships and is never read by its
owner.** Not a contradiction: the files are present for the two kinds of agent allowed to consult
them. No owner decision was needed and none was required.

**Built:** `om init` creates the layer empty; `om update` creates it when an older workspace lacks
it, on the no-op path as well as `--force`; the cleanup walks it, so a future `om` shipping a
command cleans up after itself. Tested — an un-stamped command survives, a stamped stale one is
removed, the layer is restored when missing.

**One wrinkle, and the only judgement call I made here:** git cannot track an empty directory, so a
clone would lose the layer and stop matching the v9 shape. A `README.md` in `.opencode/commands/`
fixes that and records the shape. It is not a command, ships into no workspace, and `isOurs()` is
hard-wired never to remove it even if stamped by hand.

---

## The three skills

| Skill | Job |
|---|---|
| `ontology-build-update` | builds and keeps the ontology from the architecture it is handed |
| `ontology-decision-making` | gets a decision from the Decision agent |
| `ontology-validation` | checks work against the ontology, pass or fail |

`ontology-manager-cycle` was renamed to `ontology-build-update` — it is not a cycle. It asks
**"Where is the architecture?"** and uses what it is given rather than hunting for a folder.
`ontology-manager-usage` was removed: a fourth skill, an activation gate, not one of the three jobs.

**The two rules, now in both the plan and the README:**

> All three install together, in the same places, with the same shape. The mirror is the single
> source of truth. No skill is a favourite, and nobody picks one out.

> A skill is named for what it is, not for who may call it.

**How the first one came about.** I told the owner "the decision skill is the only one you invoke by
name, so it is the only one installed globally." **That rule existed nowhere** — not in the plan,
not in the README, not in the code. I invented it in conversation and presented it as settled design.
It was also backwards: `ontology-validation` is the most shareable of the three and it was the one
left out.

**A real defect found while fixing it:** `build-master.mjs` read the decision skill *and* the
identity from **live**, while reading the other two from the mirror. That made live the source of
truth for two of five inputs, inverting v9 §2, and meant a live-only edit would ship without the
mirror knowing. All five now come from the mirror.

---

## The identity

Rewritten from the local MOBMAS thesis — §6.2.4, §6.2.5, §6.4.4.3, ch. 7.2.3 — not from memory. It
carries the methodology and points at the skills rather than restating their procedures.

| check | result |
|---|---|
| names another agent | **0** |
| says it judges its own work | no — it asks through the skill, and stands behind the verdict |
| names the judges, their number, or their roles | **0** — validation can change without touching this file |
| mentions `permanent-rules.md` or a constitution | **0** |
| claims a person performs the check on our system | **0** |

The one occurrence of "by a person" sits inside a blockquote followed by *"Read that for what it
is"* — MOBMAS's own process, quoted, then set aside because our system uses a skill. That
distinction was the owner's explicit instruction.

---

## The engine work

**Path guard.** `assertPathWithin()` on all three write sites, two passes as OpenSpec has: a
`path.resolve` check for `..` and absolute paths, then a realpath pass so a symlink cannot redirect
the write. A symlinked `.opencode` and a symlinked skill dir are each blocked, 0 files written
outside.

No escape was reachable before this — every path came from a hardcoded list. It is a
**defence-in-depth gap, not a vulnerability**, and is not recorded as one.

**Stale-file deletion.** `removeStaleManagedFiles()`. A file is removed **only** if it carries an om
stamp — `generatedBy:` in frontmatter, or the `<!-- generatedBy -->` line on a plain model file.
Anything un-stamped is left alone. A directory is removed only when empty. Counts are reported. It
runs on the same-version no-op path too, because a stale file is stale even when the version has
not moved.

### The two bugs I wrote into the deletion

Both would have destroyed data. Both are recorded here because the method that caught them is the
part worth keeping.

1. **22 current model files deleted.** The set of "current" files was built from the stamped
   instruction files alone, so the entire 568-file mental model looked stale. The stamp check passed
   on 22 of them and the first `om update` removed them.
2. **Stale model files never detected.** `isOurs()` read only the first 1 KB. A plain model file
   carries its marker on the **last** line, so a long document never showed a stamp and was never
   cleaned up.

Neither was found by reading the code. Both were found by **diffing an updated workspace against a
clean one.** The same failure as the invented rule: something held only in my head, checked only by
my own reasoning. The plan now records both lessons next to each other.

---

## Testing

Manual checks, run by explicit request. No formal suite and no `openspec validate` was run.

| check | result |
|---|---|
| fresh init | 572 files, 3 skills, empty `ontology/`, no `openspec/` |
| frontmatter | one `generatedBy` per file, all 4 close cleanly |
| re-init | 572 → 572, stable |
| same-version update | no-op |
| hand edit at the same version | survives — required OpenSpec behaviour |
| `--force` | overwrites the hand edit |
| version bump 1.0.0 → 1.0.1 | prints `Updating 1.0.0 → 1.0.1`, writes 572, re-stamps all 4 and the model |
| path guard | both symlink escapes blocked, 0 files outside |
| deletion | stale stamped file removed; un-stamped skill, un-stamped data, and all 572 current files intact |
| other agents' `openspec/` and data | untouched |
| skill names match their directories | all 3 |
| installed validation skill carries both directions | present |
| installed identity names no agent | 0 |
| model manifests | `CHECKSUMS.sha256` verifies, `SOURCE-PDF-CHECKSUMS.sha256` verifies |

**The version lives in `package.json`**, read by `om.mjs` as `OM_VERSION`. Bumping the file is the
whole procedure; the master needs no edit. My first attempt edited `OM_VERSION` in `om.mjs`, which
did nothing, and the test reported 1.0.0.

**Three checks I ran were bad tests, and I am recording that rather than their numbers.** A
frontmatter check matched nothing. A portability check matched too much and reported 6 false leaks
from the model's own notes. A checksum check was run from the wrong directory and "passed" against
a missing file. Only the corrected versions — the real `STAMPED` export, and the checksum run from
the folder holding the PDFs — were valid.

---

## Deviation, stated plainly

**The version note is appended to model files, not placed in YAML frontmatter**, as OpenSpec does.
The model cannot take frontmatter: 553 of its Markdown files have none, 39 verdicts cite 140
specific line numbers inside model files, and the model is final. Prepending a block would move
every cited line onto the wrong text.

**What it costs: 15 of the 568 model files carry no version note.** They are the evidence layer.
`gate-evidence/CHECKSUMS.sha256` records the hashes of `p96.txt` and `pm.txt`; appending a note to
either makes that manifest fail to verify, and a note inside the manifest makes it malformed. An
unverifiable evidence chain is worse than a missing note, so those files are written byte for byte.

**The stamp criterion is met for 553 of 568 model files and 4 of 4 instruction files.** Not claimed
as fully met. **No cited line moved** — the only edit is appended after the last line.

---

## What was deleted, and why nothing was restored

You instructed that any audited file not matching the plan be deleted, and confirmed it. Four
removals, all recorded in the plan with sizes:

| deleted | size | why |
|---|---|---|
| `ontology/ontology.yaml` | 4,597 bytes | the register the v9 design does not have |
| `ontology/permanent-rules.md` | 1,872 bytes | the permanent rules the v9 design does not have |
| `.opencode/artifacts/p2-E2/` | 1 file | artifacts belong in the data workspace, not here |
| `.opencode/artifacts/` | — | same, now empty |

**Nothing was restored, and nothing should be.** Restoring the first two would undo your design
decision.

After the deletions, 30 files still referenced those paths. They split three ways, and none is a
reason to restore:

- **The mental model (24 files)** — frozen and final. It describes the world as it was when built.
  That is what a record is for, and it is not edited.
- **`openspec/` (3 files)** — the architecture agent's workspace, untouched.
- **The two `master.mjs` copies** — 28 hits, **all mental-model content**. The four stamped
  templates have **zero** references. A rebuild was the correct fix, not a restore.

**The one live pointer was real and has been fixed.** `intent/knowledge-base/SOURCES.md` said the
ontology model "lives one level up in `ontology/ontology.yaml` and `ontology/permanent-rules.md`."
It now says the model lives in the agent's own empty `ontology/` workspace, that **no ontology model
file is committed in the repository**, and that those two files were deleted by owner decision under
TASK-020. The exclusion table keeps the original reasoning and marks both as deleted — deleting them
made the reason *stronger*, since there is now nothing left to mistake for source material, and the
knowledge they were never meant to supply comes from the MOBMAS thesis in §1. The tension note is
updated honestly: moot for those two files, still live only for
`openspec/specs/ontology/spec.md`, which is another agent's workspace.

---

## Open

**None.** Two questions were open earlier in this work. Both were answered by plan v9 itself once I
actually read it, and the answers were built:

1. **Commands** — there **is** a commands layer. `om init` creates `.opencode/commands/`, `om update`
   restores it, and it is empty because no command has been written. See "The command layer" above.
2. **Its own model** — it **is** installed, and the Ontology Manager never reads it. The model ships
   per workspace; the Decision agent and the judges are who may consult it. See "Where the model
   lives" below.

**Not done, and not claimed:**

- `testing-report-superseded.md` — the builder's earlier testing report, stale, describing the pre-v9
  design. The owner said not to touch it. `testing-report.md` beside it is the independent tester's
  report and is current.
- `openspec/tasks-registry.md` — TASK-020 **is now ticked**: entry 1 was closed on the owner's
  instruction, 2026-09-29, after the independent report found no defect.
- `~/.config/opencode/.tmp-v7test/` — a 40-byte stub from an old test run, not a model copy. Left
  alone; deleting is the owner's call.

---

## The identity, in exactly two places

**Ruled by the owner, 2026-09-29:**

> The Ontology Manager's identity exists in **exactly two places** — its own folder, and the global
> agent folder. Nowhere else. `agentic-frameworks/.opencode/agent/` is not a permitted home for it.

| copy | path | why |
|---|---|---|
| source of truth | `ontology/.opencode/agent/ontology-manager.md` | the agent's own workspace |
| live | `~/.config/opencode/agent/ontology-manager.md` | so the agent is loadable everywhere |
| **deleted** | `agentic-frameworks/.opencode/agent/ontology-manager.md` | not its workspace; the agent is not shared across the whole framework |

The shared folder now holds only `cbr-subagent.md` and `documentation-agent.md`, both untouched. The
two surviving copies are byte-identical (`ace9d16f…`) and were re-verified after the deletion.

**Why this is a rule and not a one-off cleanup.** Until the deletion there were three copies, and all
three were byte-identical, so no check would ever have caught the extra one: `diff` passes on any
number of identical copies, `om init` is unaffected, and the shipped payload does not change. The
registry caught it by *counting* them, not by comparing them. The only thing that can catch it is a
written list — which is why it is in the plan (§14) and here.

**The consequence, stated rather than discovered later:** the Ontology Manager no longer loads as an
agent in the `agentic-frameworks` workspace itself. That is intended — that folder is not the agent's
workspace, and the agent is not a project-wide shared one. It still loads globally and in
`ontology/`, which is where it works. Making it work in some other workspace means installing it
there properly, not leaving a copy in a shared folder.

---

## Other things worth knowing

**Where the model lives.** `om init` writes it per workspace; there is also a live global copy. They
are separate, and a change to one is not a change to the other.

**The program is portable; its regenerator is not.** `bin/om.mjs` has no absolute paths, resolves its
root from its own location, and imports the master relatively. `build-master.mjs` does have absolute
paths — it is a maintainer's tool run on the machine holding the sources, and is never read at run
time. The four stamped templates in the master carry **no** absolute paths.

**`openspec/` is not ours.** It is the architecture agent's data workspace. It sits in this mirror
untouched, and `om` never reads, copies, or modifies it.

**The model was not changed.** No file under `mental-models/ontology-manager/` was edited, added,
removed, summarised, or commented on. 568 files; its own `CHECKSUMS.sha256` and
`SOURCE-PDF-CHECKSUMS.sha256` both verify.
