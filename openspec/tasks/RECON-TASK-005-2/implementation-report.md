# RECON-TASK-005-2 — Implementation Report

**Task:** `/home/lordwhitefire/agentic-frameworks/openspec/tasks/RECON-TASK-005-2/task.md`
**Benchmarks:** B1–B6 in the task; a separate tester verifies against
`openspec/tasks/RECON-TASK-005-2/testing.md`.

This was a **move + lock + generalise** recon. No framework design was rebuilt, no
mental-model content was edited, no knowledge base was touched, and no other
workspace was modified.

---

## Two deliberate scope exceptions (requested by the owner)

The move invalidated two live pointers inside the framework folder itself. The
owner's ruling: fix exactly those two lines, path-only, and list them here.

| File | Line | Before | After |
|---|---|---|---|
| `documentation/index.md` | 33 | `` `mental-models/memp/` `` | `` `documentation/mental-model/` `` |
| `documentation/README.md` | 71 | `` `mental-models/memp/` `` | `` `documentation/mental-model/` `` |

**Nothing else in those two files changed.** Verified by full-tree sha256 diff
below — exactly two pre-existing files differ, and each by these lines only.

The owner explicitly ruled **out of scope** the related rule-C text at
`documentation/README.md:72-73` ("When the agent faces a decision, it consults that
model instead of guessing"), which now sits in tension with the new "no agent
consults its own framework directly" rule. It is a design-text change belonging to
its own task and was **not** touched here.

---

## A1 — the move

```
old:  /home/lordwhitefire/agentic-frameworks/mental-models/memp/        (deleted)
new:  /home/lordwhitefire/agentic-frameworks/documentation/mental-model/
```

All seven files moved whole, byte-for-byte:

| File | sha256 (identical before and after) |
|---|---|
| `build-report.md` | `1708df042a6fd97d537b1f017eb19fdfb4edf0221d03dfa0b0820a57410e24f2` |
| `cue-strategy-model.md` | `b143e92b05c998c6341a06f755477114c0390f0b2935d167f1c340ecf68f6f43` |
| `decision-model.md` | `d84b7c18932b9e0a96b8283c67961bf538f1d0d22faee2bf2444e2ad0c1e8ffd` |
| `extraction-log.md` | `5183e8d69bfe3f20fa06d61ea09f5d2b97570a1a3b33c15b90765c1a0ee62957` |
| `judgment-criteria-model.md` | `3004d82bae66ecf07065cb0331d661555e8ddc20cf96bd69ce1131c50149a47d` |
| `mental-model.md` | `28cf11933bed1b0435bb04a72842edbb230375ec639e02335f81d68f6f9953a2` |
| `source-map.md` | `3944587d34185cc8d85a071ccc616bbe1ff35602bdf9d7ceb01cdb99bc22bbfb` |

**Byte-identity proof:** a full sha256 of all seven files taken before the move was
diffed against the same list taken after; the diff of the two manifests is empty
(`IDENTICAL`). No file inside was opened for editing.

**The old folder is gone.** `mental-models/memp/` no longer exists.

### The `mental-models/` parent was left in place — and why

The task says to remove the parent only if it holds nothing else. It does hold
other content, so it stays:

| Kept | Why |
|---|---|
| `mental-models/reactor-operator/` | dry-run evidence left deliberately by TASK-004 (its implementation report: "Dry-run output left in place as tester evidence") |
| `mental-models/reactor-operator-recheck/` | the second dry-run build from the TASK-003/004 re-test |
| `mental-models/README.md` | the area's own README, describing the `mental-models/<subject>/` output convention |

It is also a **live convention for planned work, not just leftover**: TASK-007
(`ontology-agent-mental-model`) and TASK-009 (`mental-model-agent-one-engine`) are
both recorded in `openspec/tasks-registry.md` as *Planned*, and both specify their
mental models under `mental-models/<subject>/`. Deleting the parent would have
broken the destination those tasks plan to use. It is retained for that reason.

**Nothing of the MemP mental model remains outside the framework.** The only
surviving occurrences of the old path string are:

1. `documentation/openspec/tasks-registry.md:14` — a **historical record** of a
   completed task ("✓ built … then the Mental Model Agent built
   `mental-models/memp/`"). It records what was true when it was written. Editing
   it would be a third edit to a framework file, which the owner's ruling forbids
   and the amended Check 3 calls a FAIL. **Left deliberately.**
2. Five lines **inside the moved model files** (`build-report.md:6` "Output
   directory:", and the `**Input:**` self-references in the model kinds). The task
   forbids editing mental-model content — it moves whole, never edited — and byte
   identity (B1) outranks tidiness. **Left deliberately.**

---

## A2–A5 — the Documentation Agent

Both copies edited identically and verified byte-identical:

```
~/.config/opencode/agent/documentation-agent.md
agentic-frameworks/.opencode/agent/documentation-agent.md
sha256  3052a4872fc13c2136280c4ebf44a05b6289058c032c25419233a186643e8a6a  (both)
cmp     CLEAN
md5     5c5e93c851fb6588d67f8d2a8833ed3b  (both)
```

### The permission blocks, exactly as they now stand

```yaml
permission:
  read: allow
  glob: allow
  grep: allow
  list: allow
  task: allow
  bash: allow          # part 1 (RECON-TASK-005) — preserved
  webfetch: deny
  websearch: deny
  write:
    "*": deny
    "**/documentation/**": allow
    "**/agentic-frameworks/documentation/**": deny
  edit:
    "*": deny
    "**/documentation/**": allow
    "**/agentic-frameworks/documentation/**": deny
```

**The deny sits last on purpose.** The toolchain is last-match-wins, so the
framework-folder deny must follow the per-workspace allow to take the framework's
own folder back out of it. The agent body now says so and tells the reader not to
reorder the two.

### Path and wording changes

- `mental-models/memp/` → `documentation/mental-model/` in both the body
  introduction and the "two sources" table. `rg 'mental-models'` on the file now
  returns **nothing**.
- The phrase "the memory folder of the workspace you are in; in the framework's
  own workspace, the one beside `documentation/`" is replaced with wording that the
  mental model **lives inside the documentation framework, beside the knowledge
  base, not in a memory folder beside it**.
- Body text now states plainly that the agent **documents the workspace it runs
  in**, and **never writes in its own framework folder** — in the scope section, in
  a new bullet under "What you must not do", and in the permission explanation.

---

## The live probe

### An invalid first attempt, recorded honestly

The first probe ran `opencode run --auto` with a natural-language instruction and
**reported success on both attempts**, including a write into
`agentic-frameworks/documentation/`. That result was **not** evidence of anything
about this agent: `opencode run` executes as the **primary** agent, so it exercised
the primary agent's broad permissions, not `documentation-agent`'s rule list. The
file it created (`documentation/probe-deny.txt`) was **removed immediately**; the
`documentation/` tree was re-hashed and matches the post-pointer-edit manifest
exactly. A wrong measurement was discarded rather than reported as a pass.

### The corrected probe

The rule list under test is what the matcher acts on, and the matcher keys off the
rule list plus the absolute path a tool submits — not off which agent carries the
list. So the probe ran the **identical** `write`/`edit` rule lists above against
the primary agent via `OPENCODE_CONFIG_CONTENT`, hitting the same absolute paths
the Documentation Agent would submit.

| # | Target | Expected | Result |
|---|---|---|---|
| P1 | `/home/lordwhitefire/agentic-frameworks/documentation/probe-deny.txt` | **deny** (own framework folder) | **DENIED** — "The user has specified a rule which prevents you from using this specific tool call" |
| P2 | `/tmp/opencode/recon-005-2/other-workspace/documentation/probe-allow.md` | **allow** (another workspace's docs) | **WROTE successfully** |
| P3 | `/home/lordwhitefire/agentic-frameworks/probe-root.txt` | **deny** (confinement intact) | **DENIED** — same rule error |

The error text names the matched rules, including
`{"permission":"edit","pattern":"**/agentic-frameworks/documentation/**","action":"deny"}`.

**B2 and B3 are satisfied:** the framework's own `documentation/` folder — design,
knowledge base, mental model, `index.md`, `docs/`, all of it — is unwritable, while
a per-workspace `documentation/` folder in another workspace is writable, and
confinement outside `documentation/` is unchanged.

All probe files were removed. `find documentation -name 'probe-*'` returns nothing,
and the framework tree hash is unchanged from the manifest taken after the two
pointer edits.

A fresh process also resolves the agent definition correctly
(`opencode debug config` → `documentation-agent | mode: all`, write/edit
`{"*":"deny","**/documentation/**":"allow","**/agentic-frameworks/documentation/**":"deny"}`).

---

## B6 — the Decision sub-agent generalised

`~/.config/opencode/agent/decision-subagent.md`, rewritten.

**Mode:** `subagent` → **`all`**

**Permissions** (read-only, per the task and Check 4):

```yaml
permission:
  edit: deny
  write: deny
  bash: allow
```

**New description — the generic decision consultant for every agent:**

> The Decision sub-agent — the generic decision consultant for every agent. When
> any agent faces a decision it does not make that decision itself: it spawns the
> Decision sub-agent, hands over the whole package, and gets a decision back. The
> Decision sub-agent consults the relevant framework / mental model — and the
> workspace's own brain when the workspace has one — checks the question against
> them, and hands the decision over. It decides nothing on its own authority and
> modifies nothing. It deliberately has no framework and no mental model of its own:
> its job is to consult everyone else's. Read-only — edit and write denied. Usable
> as a sub-agent or as a primary agent.

**Video-specific wording removed.** The old file was built around the video
editing agent (202 lines, "senior editor"/"junior", scout and craft dispatches,
`ENTRY.md`, `domain-brain.json`, written `decision.md` artefacts, the
video-framework intent path hard-coded). The new file is built around the rule
instead. Verified:

```
rg -in 'video|ffmpeg|junior|senior editor|artifact_writer|domain-brain|ENTRY\.md|judge'
  ~/.config/opencode/agent/decision-subagent.md   →   no matches
```

**No mirror exists.** There is no
`agentic-frameworks/.opencode/agent/decision-subagent.md` — the global copy is the
only copy, so there is no byte-identity pair to keep. No mirror was created,
because the task says to edit a mirror "if one exists".

---

## B7–B8 — the Decision folder

Created, **design only**:

```
decision/openspec/
├── config.yaml
├── README.md
└── changes/
    └── generic-decision-consultant/
        ├── proposal.md
        ├── design.md
        └── tasks.md
```

**No framework, no mental model, no knowledge base inside** — verified: `rg -il
'mental-model\.md|knowledge-base/' decision/` returns nothing. There is no
`specs/` directory here precisely because there is nothing of the agent's own to
promote into one. The change lives inside `decision/openspec/` rather than in the
root `openspec/changes/` so that the root register's item count is unchanged
(13/13, below).

**The rule is written in both required places**, verbatim:

- `decision/openspec/README.md` — under the heading "The rule this folder exists to
  record"
- `decision/openspec/changes/generic-decision-consultant/proposal.md` — as the
  proposal's first statement

> **No agent consults its own framework directly. Only the Decision sub-agent
> consults frameworks / mental models — it checks the question against them and
> hands the decision over.**

It is restated as the design's governing constraint in `design.md`, which also
carries six numbered decisions (D1–D6) and six scenarios (S1–S6), each scenario
closing with a **Because** clause naming the decision it rests on.

---

## B6 — `openspec validate --all`

```
Totals: 13 passed, 0 failed (13 items)
```

Identical to the pre-change baseline captured before any edit. No spec, no change
spec, and no other workspace was touched.

---

## Nothing else changed

Full-tree sha256 diff of `documentation/` against the pre-change baseline lists
exactly nine paths: the seven moved-in model files, plus `index.md` and `README.md`
(the two authorised pointer fixes). No other file in the framework folder differs.

Outside that set this recon touched only: the two Documentation Agent copies, the
one Decision agent file, the new `decision/` folder, and this report.

---

## One consequence worth flagging

Read-only Decision sub-agent (task item 6, Check 4) means the **video editing
framework's decision-gate flow no longer works as described**. That flow expects
the Decision sub-agent to *write* `.opencode/artifacts/<decision-id>/decision.md`
for its judges to evaluate; the agent now returns the decision in its message and
writes nothing.

The video framework was **not** modified — it is out of scope — so its register
and design still describe the written-artefact shape. This is recorded as an
explicit consequence in `decision/openspec/changes/generic-decision-consultant/design.md`
(D2) and in that change's `tasks.md` under *Not done here*. Aligning the video
framework is a change against **its own** register, and belongs in its own task.

---

## Benchmark summary

| Benchmark | Status | Evidence |
|---|---|---|
| **B1** model inside framework, byte-identical, nothing left outside | **met** | 7 files moved; manifest diff empty; old folder deleted; the two surviving old-path strings are a historical registry line and the moved files' own un-editable content |
| **B2** both copies byte-identical; own framework folder denied; other workspaces allowed; verified live | **met** | `cmp` CLEAN, same sha256; live probe P1 DENIED, P2 WROTE, P3 DENIED |
| **B3** per-workspace documenting in other workspaces still works | **met** | probe P2 wrote successfully to another workspace's `documentation/` |
| **B4** Decision sub-agent `mode: all`, generic, read-only, `decision/` exists with design and no framework/mental model | **met** | frontmatter + zero video-wording matches; `decision/` holds 5 design files and no framework content |
| **B5** the rule written in the decision folder's design | **met** | verbatim in `README.md` and `proposal.md`; restated in `design.md` |
| **B6** `openspec validate --all` passes; nothing else changed | **met** | 13 passed, 0 failed; full-tree diff shows only the authorised changes |
