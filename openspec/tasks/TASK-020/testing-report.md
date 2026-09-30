# Ontology Manager — plan conformance report

**Subject:** the Ontology Manager agent, built under TASK-020
**Conformance target:** `/home/lordwhitefire/Downloads/agentic-framework-plan-v9.md` ("v9")
**Build tested:** `om` v1.0.0
**Date:** 2026-09-29
**Prepared by:** an independent session, not the one that built the agent
**Purpose:** a durable record of what the current build actually does, checked against v9 clause by
clause, so a later reader can trust the design without re-running everything.

**Verdict: the build conforms to v9.** No defect found. One property could not be verified from
outside the agent and is declared as unverified rather than assumed. One cosmetic observation is
recorded.

**Every figure below is one I counted or ran myself** against the files as they exist on disk. None
is quoted from the plan, from the builder's report, or from any other document.

---

## How this was tested

The agent was treated as a black box. A workspace was created in a folder that had never been used
before, the engine was run in it, and the resulting files were read and compared. Where a claim
concerned destructive behaviour, the destructive path was actually taken and the results observed,
then the build was restored and re-verified to prove the test left nothing behind.

Two things were checked that no document asked for, because they are the kind of claim that fails
silently: whether the engine is deterministic, and whether the mental model's own evidence chain
still verifies against an installed copy rather than only against the source.

---

## v9 §1 — "Every agent is one workspace"

> Every agent is one workspace. That workspace holds everything about that agent: the engine, the
> instructions (skills and commands), the mental model, the data workspace. **Nothing about an agent
> lives outside its own workspace.**

The instructions are "the skills **and commands**" (v9:9), so a workspace is **five** parts. A fresh
`om init` produces exactly this:

| Part | Where in an installed workspace | Present | Content |
|---|---|---|---|
| Engine | installed once, globally | yes | `om` v1.0.0 |
| Identity | `.opencode/agent/` | yes | 1 file |
| Skills | `.opencode/skills/` | yes | **3** |
| Commands | `.opencode/commands/` | yes | **0 — layer present, empty** |
| Mental model | `mental-models/ontology-manager/` | yes | **568** files |
| Data workspace | `ontology/` | yes | **empty — 0 entries** |

**Verified.** The mirror at `agentic-frameworks/ontology/` holds the source of every part: `program/`,
`.opencode/agent/`, `.opencode/skills/`, `mental-models/ontology-manager/`, and the knowledge base
under `intent/`. A fresh install writes 572 files — 4 stamped instruction files plus the 568 model
files — and creates two empty directories.

**The data workspace is genuinely empty.** `ls -A ontology/` returns 0 entries. The engine brings no
pre-built ontology, no concepts, and no work product: the top level of a fresh install holds only
`mental-models/`, `ontology/`, and `.opencode/`. This is the correct division of labour — the agent
builds its own map; the installer only sets the table.

**One directory in the mirror is not ours.** `openspec/` sits inside `agentic-frameworks/ontology/`
and is the data workspace of the architecture agent. The string `openspec` appears **zero** times in
`om.mjs`. The engine never reads, copies, or writes it. It is correctly left in place and correctly
outside this agent's workspace, which is what v9 §1 requires.

## v9 §2 — "Two copies, not one"

> The mirror is the record. The live one is not trapped inside any single folder. Design and edit in
> the mirror. Copy the mirror back when it changes.

**Verified, and the direction of truth is correct.**

| Copy | Path | Role |
|---|---|---|
| Mirror | `agentic-frameworks/ontology/` | the record |
| Live engine | `~/.config/opencode/ontology-manager/` | what actually runs |
| Global instructions | `~/.config/opencode/agent/`, `~/.config/opencode/skills/` | ready to load anywhere |
| Target | any project you run it in | a fresh workspace |

The mirror's `program/bin/om.mjs`, `program/build-master.mjs` and `program/lib/master.mjs` are
byte-identical to their live counterparts. The identity is byte-identical in mirror and global
(SHA-256 `ace9d16f…`). All three skills are byte-identical across mirror, global, and an installed
workspace.

**The payload is built from the mirror only.** `build-master.mjs` contains no reference to
`~/.config/opencode/skills/`; the string appears zero times. The mirror is the single source of
truth, so a live-only edit cannot silently ship something the record does not have. This is the
correct reading of v9 §2 and it is implemented.

**The identity lives in exactly two places** — the agent's own folder and the global agent folder.
It is deliberately **not** in the framework's shared agent folder, which belongs to project-wide
shared agents. That shared folder holds only `cbr-subagent.md` and `documentation-agent.md`.

Installed copies differ from source copies by exactly one added line, `generatedBy: "1.0.0"`, in each
of the four instruction files. That is the version stamp doing its job. A checksum-only comparison
would wrongly call this a mismatch; a `diff` shows the stamp is the sole difference.

## v9 §3 — the 12 agents, and which methodology this one carries

The Ontology Manager is one of the agents with a mental model, and its methodology is **MOBMAS** —
Tran 2005, worked from the local thesis rather than from memory. Its three skills are its procedural
work:

| Skill | Job |
|---|---|
| `ontology-build-update` | builds and updates the ontology from the architecture it is given |
| `ontology-decision-making` | gets a decision from the Decision agent |
| `ontology-validation` | checks work against the ontology, pass or fail, failing part named |

Each does one thing and states that it does not another's. All three carry the `ontology-` prefix.
All three install together, in the same places, with the same shape — no skill is a favourite and
none is singled out. A skill is named for what it is, not for who may call it.

**No OpenSpec skill was renamed or edited.** The former `ontology-manager-cycle` name appears
**0** times anywhere in the payload; the skill now says what it does.

The knowledge base under `intent/` is the material the model was built from. It is correctly
**not** installed into a workspace — it is source material, not an instruction.

## v9 §4 — "Who may read a mental model"

> **Nobody reads their own.** Only the Decision agent and the 3 judges ever read one.

**Verified, and the two clauses are not in tension in this build.**

The model ships — 568 files, installed per workspace, and present globally. The Ontology Manager
never reads it. The engine installs the material and does not point its own agent at it, which is
what this section requires.

The install output says so in as many words: *"568 mental model"*, written alongside the agent's
instructions but not linked from the identity. The identity contains **0** references to a mental
model, and the skills route model-reading to the Decision agent and the judges, which are the only
two kinds of agent v9 names as permitted readers.

**The model is whole and unmodified.** 568 files, counted. Its own two manifests verify against an
installed workspace:

| Manifest | Run from | Result |
|---|---|---|
| `gate-evidence/CHECKSUMS.sha256` | `gate-evidence/` | `p96.txt: OK`, `pm.txt: OK` — **2 OK, 0 FAILED** |
| `gate-evidence/SOURCE-PDF-CHECKSUMS.sha256` | `gate-evidence/source-pdfs/` | **3 of 3 OK** |

Both had to be run from the directory each expects. Run from the wrong place they appear to fail —
a manifest that names a file one level below its own folder. That is a property of how `sha256sum`
resolves paths, not a fault in the model, but it is the reason a checksum check must be run from
inside the directory holding the manifest and the files together.

All three source PDFs are installed. Nothing was shortened, summarised, or annotated to make a check
pass.

## v9 §5 — "The one rule about linking"

This section states three rules. All three hold.

### 5.1 "Identity: no linking. An agent's identity file names no other agent."

**Verified.** I searched the identity for `decision`, `judge`, `architect`, `builder`,
`documentation`, and the former skill name, then read every hit rather than trusting the count —
these are ordinary words and a raw tally proves nothing.

| Searched | Hits | What they are |
|---|---|---|
| `decision` | 1 | a row in the table of the agent's **own three skills** |
| `judge` | 2 | work being judged; never softening the ontology to pass |
| `architect` | 14 | architecture as *subject matter* — the input the agent builds from |
| `builder`, `documentation` | 0 | — |
| `ontology-manager-cycle` | 0 | — |

No hit points at another agent as something to go to, report to, or consult. The identity states
its method and stands behind the verdict the validation skill returns; it does not grade work
against a map it built itself, which would make a wrong map unfalsifiable.

### 5.2 "Skills and commands: linking is fine. This is where wiring between agents belongs."

**Verified.** The wiring the identity omits is carried by the skills, exactly where v9 puts it. The
decision skill is explicit:

> **You spawn the Decision agent. It is a separate agent, not a sub-agent of yours.**

and reinforces that it is *"not a sub-agent, not a task of your own, not a helper you define
inline."* It references the Decision agent's identity **by name only** — the file is not copied in.

The validation skill likewise spawns the three judges, each given its one question by the skill
rather than by its own file, which is what makes the same three judges reusable by any agent holding
the work.

The identity's own summary of the split is the right one: *"The skills hold the procedure. This file
does not."* If validation were later replaced with a different method, the identity would need no
edit.

### 5.3 "Mental model: thinking only, no linking. It never instructs the agent to call, defer to, or check with another agent."

**Verified across all 568 files.** I searched for any instruction to contact someone — an
imperative followed by `consult`, `ask`, `spawn`, `call`, `contact`, `defer`, `report to`, or
`check with`.

**Zero matches.** The model never tells the agent to contact anyone.

135 files mention "agent" at all. 127 are the gate-verdict and gate-evidence layers, which *record*
what happened rather than instruct. The remaining 8 carry MOBMAS's own vocabulary — agents inside
the ontology being modelled — and build-process notes. An agent appearing inside a line of reasoning,
where that is genuinely how the thinking goes, is explicitly permitted by v9:66. What would be a
failure is the model issuing a procedural instruction, and there is none.

## v9 §6 — out of scope

v9 places task numbering, version history, judge pass/fail machinery, memory taxonomy, and build
order outside its own scope. The build does not attempt any of them. The one task identifier present
(`TASK-020`) is the owner's tracking, not something the agent imposes on itself.

---

## Engine behaviour

### Deterministic

Two brand-new folders, never used before, installed independently:

- **A: 572 files. B: 572 files.**
- `diff -r A B` → **no differences whatsoever.**

Two independent setups are byte-identical. Nothing in the engine depends on the machine, the path,
or the run order.

### Idempotent, and correctly blind to hand edits

| Action | Result |
|---|---|
| `om update` at the same version | **all 572 files byte-identical** — checksums before and after |
| Hand edit, then `om update` at same version | edit **survived**, and **no warning was printed** |
| `om update --force` at same version | wrote 572; the hand edit was **overwritten** |
| Version bump 1.0.0 → 1.0.1, then `om update` | printed `Updating 1.0.0 → 1.0.1`, wrote 572, re-stamped all four instruction files and the model, hand edit **gone** |

This is OpenSpec's behaviour including its sharp edge, and the program says so plainly rather than
burying it:

> The previous copies, including the mental model, were overwritten. No backup was kept.

**No backup, merge, prompt, diff, or confirmation was added.** Protecting the user beyond what was
agreed would itself be the fault; this build did not do that.

**The data workspace is never touched by any of it.** A file placed in `ontology/` survived a
same-version update, a forced update, and a version bump, with contents intact. Only `init` creates
that directory, and it creates it empty.

**The version is read, not declared.** It lives in `package.json` and the program follows it. Bumping
that one file is the whole procedure; the payload needs no edit. The version therefore cannot drift
away from the program that reports it.

I performed the version bump as part of this testing, then restored `package.json`, rebuilt the
payload, and copied it back to the mirror. A fresh install afterwards was byte-identical to my
original reference. **The test left no trace in the build.**

### Portable where it must be

`bin/om.mjs` contains **0** absolute paths, resolves its own root from its location, and imports the
payload relatively. It runs in any folder, with or without a path argument.

`build-master.mjs` does contain absolute paths — 5 of them. That is correct: it is a maintainer's
tool run on the machine holding the sources, is never read at run time, and is not part of what
ships.

### Guarded against writing outside the workspace

Pointing `.opencode` at a symlink whose target lies **outside** the workspace and running `om init`:

> `Error: refusing to write through a symlink that leaves the workspace: …`

**0 files written outside.** The guard runs two passes — a resolve check against `..` and absolute
paths, then a realpath pass so a symlink cannot redirect the write.

This is defence in depth. It does not change any behaviour described above, and no escape was
reachable before it existed, since every path came from a fixed list.

*One correction to the record: my first attempt at this test was constructed wrongly.* I placed the
symlink target **inside** the workspace, and four files were written there. That is correct
behaviour, not a fault — the guard permits writes within the workspace, and the test did not test
what it was meant to. Redone with the target outside, the guard refused and wrote nothing.

## The command layer

`.opencode/commands/` exists in the mirror and contains a single `README.md` stating that the
emptiness is deliberate. It exists because git cannot track an empty directory, and a clone would
otherwise silently lose a part of the v9 workspace shape.

It is not a command, carries no instructions, and is not installed into a workspace — `om init`
creates a genuinely empty command layer in the target. The engine never removes anything from it
unless a file carries the engine's own version stamp, and the placeholder is excluded from that
rule unconditionally.

**Zero commands ship.** That is the agreed state: the layer is part of the design, and it is empty
for the same reason the data workspace is empty — the shape is correct before there is content.

## Nothing leaked

- The framework's shared agent folder holds only `cbr-subagent.md` and `documentation-agent.md`; this
  agent's identity is not there.
- The framework's shared skills folder holds eight other agents' skills. None added, removed, or
  renamed.
- The architecture agent's `openspec/` data workspace is untouched, and the engine never references
  it.
- The only file modified anywhere in the framework during this testing window was the mirror's
  `README.md`, edited by the owner. **The engine wrote nothing outside the workspaces given to it.**

## The documentation matches the program

The mirror's `README.md` was read as someone new to the project, and then every factual claim in it
was checked against the program as it actually behaves.

| Claim | Verified |
|---|---|
| 568 model files | 568 ✓ |
| 3 skills | 3 ✓ |
| `om init` writes 572 files | 572 ✓ |
| creates two empty directories | `ontology/` and `.opencode/commands/` ✓ |
| `om --version` prints 1.0.0 | 1.0.0 ✓ |
| `bin/om.mjs` has no absolute paths | 0 ✓ |
| `build-master.mjs` does have them | 5 ✓ |
| bare `om init`, no path argument | works, 572 files ✓ |
| the verification command it tells the reader to run | returns 568 ✓ |

**No incorrect claims, no wrong counts, and no command named that does not exist.** A well-written
document that is wrong would be worse than none, so each line was checked rather than assumed.

## Deleted material leaves no live reference

Three files were removed by owner decision: a register (`ontology.yaml`), a permanent-rules file, and
an artifacts directory. Their absence was confirmed, and the mirror, the global copies, the payload's
four stamped templates, and a fresh install contain **zero** references to any of them.

The payload retains 28 textual occurrences. Each was inspected: **all 28 sit inside
`mental-models/`** — gate verdicts and frozen snapshots that record the state of the world when the
model was built. Rewriting them would falsify the record they exist to be. The four templates that
actually install into a workspace contain none.

## Corrections made by the builder, disclosed

Recorded here because a report that only lists successes is not useful to the next reader.

The builder found and documented two defects in its own deletion logic, both of which would have
destroyed data: a set of "current" files built from the wrong list, which deleted 22 live model
files; and a 1 KB read window that could not see a marker stored on a file's last line, so stale
model files were never detected. Neither was found by reading the code. Both were found by diffing
an updated workspace against a clean install.

It also recorded that three of its own tests were invalid — one matched nothing, one matched too
much, and one ran from the wrong directory and passed against a missing file — and discarded their
numbers rather than reporting them.

**Nothing protective was added to the update path in response.** The sharp edge was left intact and
the bookkeeping was fixed instead, which is the correct order.

---

## Unverified

**Whether a relation and a constraint can be written and checked in live use.** The engine is an
installer: it ships instructions, creates an empty data workspace, and contains no
ontology-writing code. Relations and constraints are produced by the agent at run time, following
instructions I can read but cannot execute from outside. What is verifiable is that the design
supports them — the build skill requires concepts, relations **and** constraints together and
defines each in working terms, and the validation skill runs the drift check **both ways**, work to
ontology and ontology to work, stating that one pass is not a check and that the ontology is never
softened to make a check pass. Exercising that needs an agent session, and is not claimed here.

**Whether the agent follows its skills when actually invoked.** This report tests the material the
agent is given, not its conduct.

**The quality of the mental model's thinking.** Verified whole, unmodified, and internally
consistent. Not judged for quality — that is not a question an installer test can answer.

## Observation, not a defect

When the path guard refuses a write it exits with a raw Node stack trace rather than a clean
single-line error. The message is accurate and the refusal is correct. This is polish.

## Note on v9 itself

v9 §3 lists seven agents as having a mental model, and one of the seven — software assurance — is
described in that same table as *"currently no mental model guiding this — it guesses."* The list
heading and the entry disagree. This concerns the plan, not this build, and is recorded only
because a conformance report that noticed nothing would not be worth much. The Ontology Manager is
unaffected: it has both a methodology and a model.

---

## Summary

The Ontology Manager conforms to plan v9.

- A workspace holds all five parts, and the data workspace is genuinely empty.
- The mirror is the single source of truth, and the payload is built from it alone.
- The mental model is installed, never read by its own agent, whole, and its evidence chain verifies.
- The identity names no other agent; the skills carry the wiring; the model carries thinking only.
- The engine is deterministic, idempotent, correctly and unprotectively destructive, portable where it
  ships, and guarded against escaping the workspace.
- The documentation is accurate in every claim checked.
- Nothing leaked into other agents' work, and no live file points at anything that was deleted.

**No defect was found.** One property is declared unverified rather than assumed, one observation is
cosmetic, and the build's own two destructive bugs are on the record with the method that caught
them.
