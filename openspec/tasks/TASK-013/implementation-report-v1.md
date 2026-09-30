# Implementation Report — Task v1: Remove relationships from the knowledge base; make every agent standalone

**Status:** implemented. `ontology/ontology.yaml` holds concepts only — zero relations, zero
constraints. The relationship knowledge moved into four per-agent skills. One piece could
not be placed and was left out, as instructed (§4).

**Scope note:** two files were **not** touched, by the owner's explicit direction:
`openspec/specs/ontology/spec.md` and `~/.config/opencode/agent/ontology-manager.md`. The
owner updated both to match the shape this task produces. They were treated as read-only.

---

## 1. What the world actually looked like when I started

The task describes three things as "already deleted". I verified each before starting, and
**all three were indeed already gone** — the owner had removed them between tasks:

- `tools/ontology-validate.mjs` — absent.
- `tools/fixtures/` — absent.
- `openspec/specs/validation-tool/` — absent, and `openspec validate --all` no longer
  counts it (14 items, not 15).

I recreated none of them and wrote no replacement.

**One number in the task was stale.** It says to delete "all 27 relations". The file held
**26**. The difference is real and not a mistake of mine: the `validation-tool` concept and
its relation were removed along with the tool, before this task began. The target is
unchanged either way — zero.

Baseline state frozen before any edit: **18 concepts, 26 relations, 5 constraints.**

---

## 2. `ontology/ontology.yaml` — now concepts only

| | Before | After |
|---|---|---|
| Top-level keys | `concepts`, `relations`, `constraints` | **`concepts`** |
| Concepts | 18 | **18** |
| Relations | 26 | **0** |
| Constraints | 5 | **0** |

The `relations:` and `constraints:` keys were **removed**, not emptied. An empty
`relations: []` would have implied "there are relations, there are none of them"; a
concepts-only file says what it is.

**The concepts survived byte-identically.** I sliced the concepts block out of a saved
copy of the original rather than retyping it, so this is a byte comparison, not an
eyeball one:

```
concepts before/after: 18 / 18
every concept present, same order: True
concepts whose full record differs: NONE — byte-identical
raw concepts block byte-identical: True
line 67 attribution fix intact: True
```

Every concept kept its name, its `kind`, and its definition. Nothing was reworded,
reordered, or dropped.

### The header comment had to change too

The file's own header still described the old shape — "what exists (concepts), how the
parts connect (relations), and the rules on those connections (constraints)" and "Keep the
structure: three top-level sections". Leaving that would have made the file contradict
itself on the first read. I rewrote the header to describe the concepts-only file and to
say plainly *why*: a relation is a promise that changing one thing obliges you to change
another, and that friction is removed on purpose. This is the only prose I authored inside
`ontology.yaml`; every concept definition is untouched.

---

## 3. Where the relationship knowledge went

26 relations and 5 constraints, each placed with the agent whose procedure it describes.
Four skills, one per agent, in `.opencode/skills/<name>/SKILL.md` (the convention the
sibling frameworks already use).

| Origin | Knowledge | Now in |
|---|---|---|
| relations 1–5, 8–11 | the Architect owns and writes intent, the plain architecture, the task registry, and both kinds of task | `architect-authority` |
| constraint 1 | only the Architect decides what should exist | `architect-authority` (and permanent Rule 1) |
| relations 6, 7, 12, 16, 17 | the Ontology Manager owns the ontology and the permanent rules, updates the ontology, reads the architecture and the ontology | `ontology-manager-cycle` |
| relations 20–24 | how the Ontology Manager checks the System Task Model, the Role Model, the Agent Behaviour Model, the Agent Interaction Model, and built work | `ontology-manager-cycle` |
| relation 25 | the ontology mirrors the plain architecture — same content, nothing added, dropped, or re-categorised | `ontology-manager-cycle` |
| constraint 2 | pass/fail on built work belongs to the Ontology Manager, by its own judgment, no tool | `ontology-manager-cycle` |
| relations 13, 14, 18 | the Builder reads its implementation task, writes the code, and writes the implementation report | `builder-work` |
| relations 15, 19 | the Tester reads its testing task and writes the testing report | `tester-work` |
| constraint 4 | the Tester does not perform the ontology check | `tester-work` |

The skills state the knowledge as **procedure**, not as a relation index. I deliberately
did **not** carry the old relation numbers into the skill bodies: an index of
"X relates to Y" inside a skill would rebuild the thing this task exists to remove. The
mapping table above lives here, in the report, where it is an audit record and not
something an agent reads at runtime.

### Three constraints were duplicates of permanent rules — nothing was lost

This is worth stating plainly, because it means deleting all five cost no knowledge:

| Constraint | Identical permanent rule |
|---|---|
| `architect-decides-what-exists` | Rule 1 — "Only the Architect decides what should exist" |
| `files-are-the-memory` | Rule 3 — files are the memory of the system |
| `permanent-rules-never-reinterpreted` | Rule 4 — no agent reinterprets a permanent rule |

Those three were enforcing statements that restated a permanent rule. The permanent rules
are untouched and still binding, so the knowledge survives in its stronger form. Only
constraints 2 and 4 were genuinely new, and both moved into skills.

---

## 4. What I could not place — left out, as instructed

**One relation belongs to no agent, so it is in no skill and nowhere else:**

> `system-task-model` → `role-model` (`maps`) — "the System Task Model and the Role Model
> share content in MOBMAS: the tasks express the roles, and the roles own the tasks."

This is a fact about how two **models** relate to each other inside MOBMAS. It is not
something the Architect does, not something the Ontology Manager does, and not something
the Builder or Tester does. It describes a property of the framework's own structure.

Every skill I wrote is one agent's, so putting this in any of them would have made it
someone's procedure when it is not — it would have invented an owner, which the task
forbids. So it is **left out**, and I am flagging it here instead of quietly dropping it
or quietly forcing it somewhere.

**If you want it kept**, the honest options are: a MOBMAS reference note that belongs to
the framework rather than to any agent, or a permanent rule, which is a decision for the
Architect. I did not pick one for you.

---

## 5. The standalone rule, and one judgment call in it

> "Each skill is **one agent's own**. A skill never points at another agent's files,
> because that would make the agent dependent and standalone would be a lie."

Several relations unavoidably cross agents — the Ontology Manager checks the Builder's
work; the Architect's tasks are what the Builder receives. Read strictly, no skill could
mention any hand-off, and the task's own example ("how a build is verified") would be
impossible to write. So I read the rule as it is justified — **it is about ownership and
runtime dependence**:

- Each skill is **hosted by one agent** and describes **that agent's own procedure**.
- Where a relation crosses agents, the knowledge goes to the agent who **acts**, and the
  skill describes the action in terms of **what the user hands over** — never by telling
  the agent to go and read another agent's files.
- **No skill names another agent's workspace path.** Verified mechanically: each of the
  four was grepped for every other agent's paths and all four came back clean.

Concretely, the Ontology Manager's skill says the plain architecture "is handed to you by
the user" rather than pointing at where the Architect keeps it. The Builder's skill says
it reads "the implementation task you are handed", with no path. The result is that every
agent can be run from its own files alone.

**One place I tightened this against my first draft.** The Architect's skill originally
cited `ontology/permanent-rules.md` when saying the Architect is bound by the permanent
rules. The substance is right and permanent rules do bind the Architect — but `ontology/`
is the Ontology Manager's workspace, and naming it invites exactly the dependency the rule
forbids. I kept the rule and dropped the path: the Architect is told it may not weaken a
permanent rule, and is told not to go looking in another agent's files for a wording that
suits it. It now needs the rule, not the file.

Only two paths appear across all four skills, both legitimately the owning agent's own:

- `architect-authority` → `openspec/tasks-registry.md` (the Architect's own)
- `ontology-manager-cycle` → `ontology/ontology.yaml`, `ontology/permanent-rules.md` (the Ontology Manager's own)

---

## 6. Untouched, and proven byte-identical

Every file the task named as unsafe, plus both files the owner reserved, were hashed
before I started — **729 files** — and re-checked afterwards:

```
byte-identical: 729   changed: 0   missing: 0
```

That covers `ontology/intent/knowledge-base/` (both PDFs and `SOURCES.md`),
`ontology/permanent-rules.md`, `archive/`, the whole
`video-editing-methodology-framework/`, `openspec/specs/ontology/spec.md`, and
`~/.config/opencode/agent/ontology-manager.md`.

The knowledge base is exactly as it was. I did not add a relations file, a link index, or
a graph to it — and it needed none: it was already correct, as the task said.

*(One process note, disclosed because it affected a result I first reported wrong: my
first integrity check ran from the parent directory while the baseline held repo-relative
paths, so it falsely reported 728 files as MISSING. Re-run from the project root, the
answer is 729/729. The files were never at risk — the check was wrong, not the work.)*

---

## 7. Verification

| Check | Result |
|---|---|
| `ontology.yaml` relations | **0** |
| `ontology.yaml` constraints | **0** |
| Concepts preserved | **18/18, byte-identical**, line 67 attribution fix intact |
| Knowledge base byte-identical | yes — both PDFs and `SOURCES.md` |
| `permanent-rules.md` byte-identical | yes |
| `archive/` byte-identical | yes |
| Video framework byte-identical | yes |
| Reserved files untouched | yes — spec and agent file |
| Any skill naming another agent's workspace | **none** — all four clean |
| Validation tool or replacement created | **none** — nothing recreated |
| `openspec validate --all` | **14 passed, 0 failed** |
| Untouchables intact | **729/729 byte-identical** |

---

## 8. Honest limits of this work

- **One piece of relationship knowledge is deliberately not in the system** (§4). It is
  reported, not hidden and not forced.
- **No skill carries its origin.** I left relation numbers out on purpose so no skill
  rebuilds a relation index. The cost is that a future reader cannot trace a skill line
  back to what it replaced without this report.
- **The skills are unexercised.** They have been checked for structure, ownership, and
  cross-agent leakage, and nothing more. Whether an agent actually reaches for its skill
  and finds it useful is a behavioural question that needs a real session to answer. I am
  not claiming they are validated.
- **Two files were deliberately left inconsistent with my own judgement** — the ontology
  spec and the agent file — because the owner took them. My output matches the shape the
  owner put them in; if either drifts from the concepts-only ontology, it will not be
  caught by anything I built here.
