# TASK-020 — working plan

**Written so it survives compaction.** Everything still open, in order, with what is already done
recorded so it is not redone. Last updated after the plan-v9 cleanup round.

Authority for the shape of the thing: `/home/lordwhitefire/Downloads/agentic-framework-plan-v9.md`
(four things per agent, two copies, no linking in identity). Authority for the method:
`intent/knowledge-base/mobmas/` — Tran 2005 thesis is primary; cite the **thesis**, not the 2008
journal article, because the section numbering differs.

---

## 0. DONE — the identity no longer claims to judge

**The two rules that govern every edit below.**

1. **The identity points at a skill; it does not restate the skill.** Say *which* skill and *that*
   it holds the detail. The how lives in the skill. So when a skill changes, the identity does not.
2. **Never name who does the checking.** Refer to **"the skill"** and nothing more. The identity
   must not name the judges, and must not describe their count or their roles. Then validation can
   be replaced entirely — different judges, a different method, a different number — and the
   identity needs no edit.

**The bug.** The identity says **"You judge whether built work agrees with the ontology"** in
four places: the `description` frontmatter field (line 4), the body (line 170), Standing Rules 3
and 6, and Rule 9. The truth is **it does not judge at all**.

**Why it matters.** The Ontology Manager builds the ontology. If it also graded work against its
own map, a wrong map would pass everything and the check would be worth nothing. §6.4.4.3 says the
check is done by someone other than the map's author.

**The constraint.** Plan v9:64 — the identity names **no other agent**. And now the owner's ruling
on top of it: name the **skill**, never the judges.

**The fix, as applied:**

| Where | Was | Now |
|---|---|---|
| `description` (line 4) | "Judges whether built work agrees with the ontology, and returns pass or fail…" | "Asks whether built work agrees with the ontology, through the skill that does it, and stands behind the verdict — pass or fail, failing part named." |
| Body (line 170) | "**You judge whether built work agrees with the ontology.**" | "**You ask, and you stand behind the answer.** The check is done by the skill, not by you. You never grade work against a map you built." |
| Rule 3 | "When you judge, check that…" | "The check must cover **both** directions. The skill sets out how." |
| Rule 6 | "**Pass or fail, and the failing part named.**" | unchanged — still true, it is the Ontology Manager's job to *return* the verdict |
| Rule 9 | "**The checks are done by you**, at numbered steps, by reading." | "**The check is not yours, and it is not something you automate.** The skill does it. You never grade work against a map you built." |

**Do not write "a person checks."** That is MOBMAS's system, not ours — MOBMAS has a human at
numbered steps (v9 note: the source is faithful *about its own system*). Ours has a skill. Keeping
the phrase would describe a build that does not exist, which is the same error as claiming the
OpenSpec behaviour matched when it did not: borrowing the source's wording without adjusting it to
what we actually built. Same error, second time — so §2 below now marks which sentences are the
source speaking and which are ours.

**Then:** rebuild master, sync program (steps 8c–8d below).

### §0b — the identity must point at its skills, not restate them

**Also required by the owner, same round.** The identity currently *describes how to build the
ontology* — §"What you do" carries the architecture-handover rule, concepts/relations/constraints,
mirroring on change, the scope-slice answer. That detail belongs to the build-and-update skill, and
it belongs **there only**.

**The rule:** the identity says **which skill** and **that it holds the detail**. Nothing more. A
skill changes → the identity does not.

| Identity | Should say | Not |
|---|---|---|
| building the ontology | "the build-and-update skill — it asks for the architecture and writes the ontology" | how to ask, what to write, how to mirror a change |
| answering a question | "the build-and-update skill" | the scope-slice rule |
| checking work | "the skill that does the checking" | who checks, how many, what they ask |

**Result:** the identity becomes short — the methodology it is built on, the standing rules, the
never-list, and a short map of which skill is which. The skills hold the procedure. That is the
split plan v9 draws between an agent's own thinking and its procedural work.

### §0c — DONE — the both-directions check is in the skill

**Found while doing §0.** (resolved) Identity Rule 3 says the check must cover both directions and that "the
skill sets out how." **The skill does not set out how.** Nothing in `ontology-validation` covers
it. Rule 3 pointed at a skill that did not deliver — a dangling pointer.

**Why it happened.** The both-directions rule lived in the identity. Moving the procedure into the
skills cleared the old home without filling the new one. That is precisely the failure §0b exists
to prevent: detail has exactly one home, and clearing it without refilling it loses the rule
silently. Nothing failed loudly; the text was simply gone.

**§0c ran BEFORE the identity was rewritten.** The check went into the skill, was gated, and only then
did the identity point at it. Gate passed on all four: both directions, iterative, no-softening.

**What goes in.** §6.4.4.3 runs both ways, and neither direction is optional:

| Direction | The question | A fail looks like |
|---|---|---|
| **work → ontology** | is everything in the work covered by the ontology? | the work uses a concept the ontology has no name for — a missing concept, not a pass |
| **ontology → work** | is anything in the ontology the work contradicts, or that nothing uses? | the ontology carries something the work does not support, or nothing reaches — drift the other way |

**The rule to state in the skill:** one pass is not a check. Go round until it settles — the source
is explicit that this is **iterative**.

**And:** never soften the ontology to make a check pass. Removing a relation or a constraint so a
verdict comes out clean is the failure that makes the whole thing worthless.

**Verify before moving on:** grep the skill for both directions. If either is missing, stop and fix
it — do not rewrite the identity to point at a skill that is not there yet.

---

## 1. DONE — files deleted (4)

| Deleted | Size |
|---|---|
| `ontology.yaml` | 4,597 bytes |
| `permanent-rules.md` | 1,872 bytes |
| `.opencode/artifacts/p2-E2/` | 1 file |
| `.opencode/artifacts/` | gone empty after that |

Not in the plan. `permanent-rules.md` was a third authority — v9:24 puts methodology in the
skills and judgment in the model, leaving no room for a constitution.

## 2. DONE — identity rewritten from the thesis

Carries MOBMAS itself:

- **§6.2.4** — the Ontology Model. Concepts **and relations**. Quotes the MAS Application
  ontology definition.
- **§6.2.4.2** — OCL constraints. So the three things are always: concepts, relations,
  constraints. **A glossary is a defect, not a draft.**
- **§6.2.5** — Identify Ontology-Management Role. MOBMAS's own name, following FIPA. Its four
  duties: answer queries, distribute to authorised agents, control updates, inform holders of
  changes.
- **Adapted, not identical** — in MOBMAS the role is a component *inside* the system being built.
  Ours is a peer of the other agents. Say "adapted from", never "is".
- **§6.4.4.3** — the drift check, verbatim. Runs **both ways**, **iteratively**, and is done by
  someone other than the map's author. **The source says "a person, at numbered steps" — that is
  MOBMAS's system, and it is faithful about MOBMAS. Ours is the skill, not a person. Quoted as the
  source; acted on as ours.**
- **Chapter 7.2.3 item 15** — the caution: the role may be supplied by the platform and need not
  be designed from scratch. Does not make it optional.
- **No roster** — MOBMAS elicits roles per project and publishes no fixed list. So the identity
  hardcodes no agents.
- **Never finished** — §6.2.4: subject to ongoing refinement and verification.

Verified: **0** other agents named, **0** mentions of permanent rules or constitution.

## 3. DONE — skill renamed

`ontology-manager-cycle` → **`ontology-build-update`**.

Its rule now: ask **"where is the architecture?"**, then work from what is given. No folder name,
no hunting, no reading another workspace. The cross-reference in `ontology-decision-making` was
updated too. **0** references to the old name remain anywhere in the payload.

*Why the rename:* "cycle" read as a fourth routine distinct from "creating the ontology". The name
now says the job.

## 4. DONE — CLI creates an empty `ontology/`

- `DATA_DIR_NAME` is `"ontology"`, not `"openspec"`.
- `createDataStructure` is now **one `mkdirSync` and nothing else**.
- No `config.yaml`, no `specs/`, no `changes/`, no `changes/archive/`.
- Verified by running `om init`: `ontology/` file count **0**; `openspec/` **absent**.

**`openspec/` is not one of the four things.** It is the architecture agent's data workspace, left
in the mirror. The CLI does not install it, does not read it, does not touch it. Owner is neutral
on keeping it — it stays.

## 5. DONE — judges write the verdict to `ontology/`

The validation skill now says: the verdict is data, so it goes in the data workspace. Not a
scratch folder, not beside the agent. That skill writes nothing else.

## 6. DONE — README corrected

Four-things table. `openspec/` marked **NOT OURS**. New skill name. 572 files (not 573). No
`config.yaml`.

## 7. DONE — malformed frontmatter fixed

**The bug.** `stampMarkdown` did string surgery: `indexOf("\n---")` then `slice(end + 1)`. The
`+1` skipped the newline, so `---` got glued onto the last value — `generatedBy: "1.0.0"---` —
and the regex replace inserted a **second** metadata block without removing the first.

**Why it survived my checks.** `extractGeneratedByVersion` matches the *first* `generatedBy` line,
and that one was clean. I verified the stamp was **present**. I never verified the frontmatter
was **well-formed**. The "three identity copies identical" checks compared source files, never
written output.

**The fix.** Rebuild the whole file, the way OpenSpec's `generateSkillContent` does — it returns
the entire file as one string and never edits an existing file's bytes, so its output cannot come
out malformed. Parse frontmatter into keys, drop any `generatedBy`, insert exactly one, re-emit.

Verified: all four files have **1** `generatedBy`, frontmatter closes properly, **0** glued
delimiters, and stamping twice is **byte-identical**.

## 8. DONE — engine work

| # | What | Why | State |
|---|---|---|---|
| 8a | **Path guard** — `assertPathWithin()` before every write, as OpenSpec has | Defence-in-depth gap, **not** a vulnerability — no escape was reachable, and it must not be recorded as one. | **DONE** — two passes, as OpenSpec has: `path.resolve` catch for `..`/absolute, then a realpath pass so a symlink cannot redirect the write. On all 3 write sites (stamped files, model files, data dir). Tested: a symlinked `.opencode` and a symlinked skill dir both stop it, 0 files written outside. |
| 8b | **Delete stale managed files** | OpenSpec's `update` removes obsolete managed skills: `removeSkillDirs` (`update.js:193`, `init.js:635`), `removeUnselectedSkillDirs` (`:189`), `removeCommandFiles` (`:222`), `removeUnselectedCommandFiles` (`:214`), and reports counts (`:255-271`). | **DONE** — `removeStaleManagedFiles()`. Removes a file **only** if it carries an om stamp; anything un-stamped is left alone. Directories are removed only when empty. Counts reported. Runs on the same-version no-op path too, since a stale file is stale even when the version has not moved. |
| 8c | **Rebuild master** | `cd ~/.config/opencode/ontology-manager && node build-master.mjs`, then copy to `program/lib/master.mjs` and `program/master.mjs`. Current: **572 entries, 18,032,152 bytes.** | **DONE** |
| 8d | **Sync program** | `program/bin/om.mjs` and `program/build-master.mjs` from live. | **DONE** |

**Two bugs I wrote and caught while testing 8b — both would have destroyed data.**

1. `current` was built from `STAMPED_FILES` only, so the entire 568-file mental model looked stale. The stamp check passed on 22 of them and **deleted 22 current model files** on the first update. Caught by diffing an updated workspace against a clean one. Fixed: `current` is now stamped files **plus** every `MODEL` path.
2. `isOurs()` read only the first 1 KB. A plain model file carries its `<!-- generatedBy -->` marker on the **last** line, so stale model files were never detected and never cleaned up. Fixed: read the whole file.

**Neither was found by reading the code. Both were found by diffing what a clean `init` produces against what an `update` leaves behind.** That check is the one worth keeping, not the code review.

**The lesson, written down so §12 does not repeat it: a rule that is only in chat is not a rule, and a deletion path must be tested against a clean reference, never against itself.**

**Honest note on the earlier overclaim.** `om.mjs` claims it copies OpenSpec "exactly, sharp edge
included." True of the **rules** — version-gated skip, destructive overwrite. False of the
**writing mechanism**, which is what produced the F1 bug. One section of the report has been
corrected; the rest needs checking.

## 9. DONE — the implementation report

`openspec/tasks/TASK-020/implementation-report.md` **rewritten from scratch**, not patched. The old
one described a rejected design end to end — `ontology.yaml`, `permanent-rules.md`, the cycle skill,
`openspec/` as the data folder, 573 files — and patching it would have left the old shape readable
underneath. It now records:

| section | what it says |
|---|---|
| the four things | engine, instructions, model, empty data workspace — and that the old scaffold is gone |
| the three skills | the install rule, the naming rule, and the rule I invented in chat |
| the identity | MOBMAS from the thesis; 0 agent names, 0 judge names, 0 "by a person" claims about our system |
| the engine work | the path guard, the deletion, and **both bugs I wrote into the deletion** |
| testing | the manual checks, plus the two bad checks of my own that produced numbers I did not earn |
| deviation | the appended model note, and that 15 evidence files carry none — not claimed as met |
| open | the two §11 questions, and the four things not done |

**The two destructive bugs are written into the report, not just the plan.** They are the most
useful thing in it: 22 current model files deleted by a stale-set built from the wrong list, and a
1 KB read window that could never see a last-line marker. Neither was found by reading code.

**`testing-report.md` — untouched**, as instructed. It is stale and the report says so.

### 9.1 Stale items, and their final state

| what | why it is not fixed |
|---|---|
| `intent/knowledge-base/SOURCES.md` | points at the deleted `ontology/ontology.yaml` and `permanent-rules.md`. Wrong, but it is the knowledge base the model was built from — the owner's call, not mine to prune. |
| `openspec/tasks-registry.md` | TASK-020 not ticked. Do not tick without being asked. |
| `testing-report.md` | owner said do not touch. |

## 10. NOT DOING, and why

- **No test suite.** Owner directive, standing. A hand-run `om init` was used to read the output
  of §4 and §7 — reading what the program wrote, not testing it.
- **Mental model untouched** — 568 files, verified. Never read by its own agent (v9:48).
- **`openspec/` in the mirror** — owner neutral; left in place; untouchable by the CLI.
- **Task registry** — still unticked.

## 11. The two questions — BOTH answered from the plan, 2026-09-29

I handed both of these back to the owner as unanswerable. **Both were answered by v9, which I had
not read carefully.** That is the same failure as §12 twice over: I substituted my own conclusion
for the material already in front of me.

### 11.1 Commands — the layer is part of the design. We have no commands yet.

Owner: "there should be a command layer but what i mean we have no current commands so there should
be a command layer."

I first misheard this as *"no command layer"*, and wrote that down as the owner's ruling. Wrong.
The ruling is: **build the layer, ship it empty.** v9:8 "The instructions — the skills and
commands"; v9:18 "sets up the skills, commands, and mental model"; v9:65 "Skills and commands:
linking is fine." Three separate lines put commands in the design. "No current commands" is a fact
about today's content, not about the shape — the same distinction as an empty `ontology/`.

**BUILT.** `om init` creates `.opencode/commands/` empty; `om update` creates it if an older
workspace lacks it, on the no-op path as well as the force path; `removeStaleManagedFiles()` now
walks it, so a future `om` that ships a command gets its cleanup for free. The ported
`removeCommandFiles` / `removeUnselectedCommandFiles` are no longer dead weight — they are live
requirements. Tested: an un-stamped command survives, a stamped stale one is removed, the layer is
restored when missing.

**The one wrinkle: git cannot track an empty directory.** A clone would silently lose the layer and
the workspace would stop matching the v9 shape. Solved the standard way — a `README.md` in
`.opencode/commands/` explaining that the emptiness is deliberate and recording the file shape. It
is **not** a command, carries no instructions, is not shipped into workspaces by `om init` (a
workspace's layer is genuinely empty), and `isOurs()` is hard-wired never to remove it, even if
someone stamps it by hand.

**So the workspace is five parts, not four:**

| part | where | content now |
|---|---|---|
| identity | `.opencode/agent/ontology-manager.md` | 1 |
| skills | `.opencode/skills/` | 3 |
| **commands** | **`.opencode/commands/`** | **0 — the layer exists, empty** |
| mental model | `mental-models/ontology-manager/` | 568 |
| data workspace | `ontology/` | empty |

**The command file shape is borrowed from OpenSpec, so I do not design one from scratch:**
`commands/<name>.md`, `description` in frontmatter, instructions in the body. The live reference is
`~/.config/opencode/commands/` — six `opsx-*.md` files, same level as `agent/`, `skills/`,
`mental-models/`.

**What this means for the engine:** `om init` must create `.opencode/commands/` as an empty
directory, `om update` must not delete anything in it, and `removeStaleManagedFiles()` must gain a
command branch so that a future `om` shipping a command can clean up after itself. The ported
`removeCommandFiles` / `removeUnselectedCommandFiles` were left out earlier as dead code — with a
command layer they become live requirements.

### 11.2 Its own model — install it, never let it read it. Not a contradiction.

v9:18 installs the mental model "if the agent has one". v9:48: "Nobody reads their own. An agent
never loads its own mental model — too much content, it bloats the agent's own work."

**These are not in tension and there is no question to ask.** The Ontology Manager has a model, so
the engine installs it. §4 then decides who may read one, and the Ontology Manager is not on the
list — only the Decision agent and the three judges. The files are present so those two kinds of
agent can find and consult them when they are called.

**Ruling: the model ships, and the Ontology Manager never reads it.** `om init` keeps writing all
568 files, unchanged. No owner decision is needed and none was required — I should have read §4
instead of asking.

---

## 12. DONE — the skills rule, written down because I invented one in chat

**What happened.** I told the owner "the decision skill is the only one you invoke by name, so it
is the only one installed globally." **That rule existed nowhere.** Not in this plan, not in the
README, not in the code. I made it up mid-conversation and presented it as settled design. The
owner caught it. It was also backwards: `ontology-validation` is the *most* shareable of the three,
and it was the one left out.

**The real rule, which the plan and README now both carry:**

> **All three skills install together, in the same places, with the same shape. The mirror is the
> single source of truth.** No skill is a favourite. Nobody picks one out.

**Naming rule, added after the same conversation:**

> **A skill is named for what it is, not for who may call it.** `ontology-validation` is the
> ontology's validation skill. "Anyone may run it" is a fact about permission, not about identity.
> Do not rename a skill after its callers.

### 12.1 The four changes

| # | Change | Why |
|---|---|---|
| 1 | all three skills → `~/.config/opencode/skills/` | they are one set; no favourites |
| 2 | CLI keeps writing all three into a workspace too | a project carries its own copy |
| 3 | `build-master.mjs` reads all three **from the mirror** | **inverts the defect below** |
| 4 | this rule + the naming rule into the plan and README | so it is never re-invented |

### 12.2 The real defect found while doing this

`build-master.mjs` read the decision skill from **`~/.config/opencode/skills/`** — the live copy —
while it read the other two from the mirror. That makes live the source of truth for one file, which
inverts v9 §2 (*design and edit in the mirror, copy back when it changes*). Worse, it means editing
the live copy alone would silently ship a change the mirror does not have. Change 3 fixes it: the
mirror is the only input.

### 12.3 Checks to run after the four changes

| # | Check | Pass when |
|---|---|---|
| 1 | all three skills exist globally | `ls ~/.config/opencode/skills/` shows all three `ontology-*` |
| 2 | mirror and live byte-identical | `diff` clean for each of the three |
| 3 | `build-master.mjs` has no live path | no `~/.config/opencode/skills/` in its SOURCES |
| 4 | mirror program has no absolute path in the 4 stamped files | 0 hits (model content is exempt — it is data) |
| 5 | fresh `om init` | 3 skills, empty `ontology/`, no `openspec/`, 572 files |
| 6 | frontmatter on all 4 | one `generatedBy`, closes properly, no glued `---` |
| 7 | re-init is idempotent | file count stable, no duplicated keys |
| 8 | names are their own | every `name:` equals its directory, none named after a caller |
| 9 | the installed skills carry §0c | both directions present in the installed validation skill |
| 10 | identity names no agent | 0 hits in the installed identity |

---

## 13. The decision skill named a file that no longer exists

Found by the owner, 2026-09-29. Two lines in
`.opencode/skills/ontology-decision-making/SKILL.md` still pointed at `permanent-rules.md`, which
TASK-020 deleted (1,872 bytes):

| line | what it said |
|---|---|
| 3 | a judgement call "it cannot settle from the ontology and **the permanent rules** alone" |
| 46 | the material the decision is made against — "the ontology, **the permanent rules**, the knowledge base, the passage, the proposed change" |

**Why it was missed.** When the deletions were made I swept `.opencode/`, `program/` and `README.md`
for references to the removed files, and I checked the identity — but **not the skills**. The files
I was deleting were described in the skills that ship beside them. A deletion pass that does not
sweep the skills that describe the deleted thing is not finished.

### 13.1 What the skill should say — the owner's ruling

The skill's whole job is to tell the Ontology Manager to **consult the Decision agent**. It does not
prescribe anything the Decision agent should do. The Decision agent knows how to decide and what to
decide against; that is its own business.

**It does not name the mental model, the knowledge base, or any other agent's material.** A skill
that told the Decision agent what to consult would be doing the Decision agent's job in the wrong
place.

**It does send two things, and both are the Ontology Manager's to own:**

1. **The question**, as a real question — not an instruction, and not one with the answer already
   built into it.
2. **The context of the work the question is about** — the architecture being built from, the
   passage being read, the change being proposed, the ontology as it stands. This is not prescribing
   the Decision agent's reasoning; it is what makes the question answerable *here* rather than in the
   abstract.

**I got this wrong on the first pass and the owner corrected it.** I read "no mention of what the
Decision agent should use" as "cut the context item out too", and deleted all four items. That is
not what was meant — the owner was ruling out the Decision agent's *material*, not the ontology's
*context*. Restored on the second pass.

### 13.2 The pattern, stated because it has now happened three times

| # | I did this | How it was caught |
|---|---|---|
| 1 | stated a skill-installation rule that existed nowhere (§12) | owner |
| 2 | recorded a ruling on commands as the opposite of what was said (§11.1) | owner |
| 3 | read "no mention of X" as "delete the whole section" (§13) | owner |

**The common shape: I resolved an ambiguity in the direction of my own conclusion instead of
asking, and the ambiguity was the owner's to resolve.** The first two produced a wrong artefact. The
third nearly deleted correct content.

**What to do instead, written down so it survives this session:**

- When the owner says "no X", establish whether they mean *remove X* or *do not add X about something
  else* before acting. If the sentence is short and the file is large, that is the moment to ask.
- A deletion pass must sweep **every** place the deleted thing is described — not just the ones I
  remember editing. Run the grep over skills, identity, README, program and data docs together.
- Never record an owner ruling in the plan in my own words without keeping their sentence close to
  it. Two of the three errors above were paraphrases that inverted the meaning.

### 13.3 The sweep, run

Skill synced to global and the master rebuilt: 572 entries, 18,032,152 bytes. Then every place the
deleted files are described, searched together rather than one at a time:

| searched | `permanent-rules` | `ontology.yaml` | `specs/` |
|---|---|---|---|
| `.opencode/agent/` | clean | clean | clean |
| `.opencode/skills/` (all 3) | clean | clean | clean |
| `.opencode/commands/` | clean | clean | clean |
| `README.md` | clean | clean | clean |
| `program/bin/om.mjs` | clean | 2 comment lines | 3 comment lines |
| `intent/knowledge-base/SOURCES.md` | records the deletion | records the deletion | — |

**Two stale comments in `om.mjs` were found and fixed** — the sweep's whole reason for existing:

1. A comment claimed `update` never touches `specs/`, `changes/`, `changes/archive/` and
   `config.yaml` "in the update path" — written when those were scaffolded, describing a register
   that no longer exists.
2. A comment claimed "the register's `config.yaml` is data, not an instruction file… written once
   at setup and never in the update path". There is no `config.yaml`. `om` writes no data file at
   setup at all.

Both now record the absence instead of describing a mechanism that is gone. The remaining hits are
those two comments, which is correct — a note saying a file is gone is not a reference to it.

**The mental model was not searched and did not need to be.** It is final and frozen; its 24
references to the deleted files are the model's record of the world as it was when built, and
rewriting them would falsify it. That is the one place in the sweep where a hit is left, and it is
deliberate.

---

## 14. The identity lives in exactly two places, and one folder is not one of them

Ruled by the owner, 2026-09-29.

**The rule:**

> **The Ontology Manager's identity exists in exactly two places — its own folder, and the global
> agent folder. Nowhere else.**
>
> | copy | path | why it exists |
> |---|---|---|
> | source of truth | `ontology/.opencode/agent/ontology-manager.md` | the agent's own workspace |
> | live | `~/.config/opencode/agent/ontology-manager.md` | so the agent is loadable everywhere |
>
> **`agentic-frameworks/.opencode/agent/` is NOT a permitted home for it.** The Ontology Manager does
> not belong in the shared agent folder alongside `cbr-subagent.md` and `documentation-agent.md`,
> because that folder is not its workspace and the agent is not a shared, project-wide one. The copy
> that was there has been deleted. The other two files in that folder are untouched.

**Why this is a rule and not a cleanup.** Until the deletion there were three copies and all three
were byte-identical, so no check would ever have caught the extra one — `diff` passes, the agent
behaves the same, and the payload is unchanged. The only way to catch it is to know the list, which
is why it is written here. A rule you can only keep in your head is not a rule.

**The consequence, stated rather than discovered later:** the Ontology Manager no longer loads as an
agent in the `agentic-frameworks` workspace itself. That is correct and intended — that is not the
agent's workspace. It still loads globally and in `ontology/`, which is where it works. If it ever
needs to run in another workspace, the answer is a real install in that workspace, not a copy left
in a shared folder.

**Verified after the deletion:** the two surviving copies are byte-identical (`ace9d16f…`),
`agentic-frameworks/.opencode/agent/` holds exactly `cbr-subagent.md` and `documentation-agent.md`,
and `om init` still writes the identity into a target workspace from the master.

---

## Order of work

1. ~~**§11** — the two questions only the owner can answer.~~ **DONE. Neither was the owner's to
   answer** — v9 answered both (§11). The command layer is built; the model installs and stays unread
   by its owner.
2. ~~Once answered: implement whatever they imply.~~ **DONE** — see §11.
3. **§13** — a skill named a file this task had deleted. **DONE** (§13).
4. **§14** — the identity was in three places. **DONE** (§14).


**Version-bump test — DONE.** 1.0.0 → 1.0.1, the real path, not a hand-edited stamp:

| step | result |
|---|---|
| bump `package.json` to 1.0.1, rebuild master | program reports 1.0.1 |
| `om init` | stamps `generatedBy: "1.0.1"` on all 4 instruction files |
| install at 1.0.0, move to 1.0.1, `om update` | prints `Updating 1.0.0 → 1.0.1`, writes 572 |
| re-read from disk | all 4 at 1.0.1, model marker also 1.0.1 |
| back to 1.0.0, full regression | 572 files, 3 skills, empty `ontology/`, no `openspec/`, idempotent |

The version lives in `package.json` and `om.mjs` reads it as `OM_VERSION` — bumping the file is the
whole procedure, and the master does not need editing. I originally edited `OM_VERSION` in
`om.mjs`, which did nothing, and the test reported 1.0.0. The version is not declared in the
program; it is read from the package.

**§0, §0b, §0c, §1-§7, §8a-§8d, §9, §11, §12 and the version-bump test are all done.**

**§13 is DONE — skill fixed, synced, and the full sweep run.**

**§14 is DONE — the identity is in two places only, and the third was deleted.**

**Every file this task can fix is fixed, built, and tested.** Both §11 questions were answered by
v9 once I actually read it. No live file points at anything that was deleted.

**The lesson across this task, stated once at the end:** three times I substituted my own
conclusion for material already in front of me — a skill-installation rule that existed nowhere
(§12), a ruling on commands that was the opposite of what was said (§11.1), and two "unanswerable"
questions that §4 and §8 answered directly (§11). Each was caught by the owner, not by me. The
check that works is reading the source before deciding, and writing any rule down the moment it is
stated rather than holding it in the conversation.

---

## 15. DONE — the installed mental model becomes a hidden `.mental-model`

**The owner's ruling, 2026-09-29:** the mental model the installer puts into a workspace must be a
hidden folder called `.mental-model`, not the visible `mental-models/ontology-manager`.

**The source does not move.** `ontology/mental-models/ontology-manager/` keeps its name and its
place, by the owner's instruction. `build-master.mjs` keeps reading from it. Only what gets
*installed* changes shape.

### The name is in two places in the code

| # | file:line | what it is | change |
|---|---|---|---|
| 1 | `program/build-master.mjs:51` | `walk(SOURCES.model, "mental-models/ontology-manager")` — the second argument is the relative path written into **every** `MODEL` entry of the payload | → `".mental-model"` |
| 2 | `program/bin/om.mjs:407` | `path.join(workspace, "mental-models", "ontology-manager")` — where stale model files are looked for inside a target | → `path.join(workspace, ".mental-model")` |

`program/build-master.mjs:20`, the `SOURCES` entry, **does not change.** The source keeps its name.

### Order of work

1. Change line 51 and line 407. Nothing else in the program refers to the installed name.
2. **Rebuild the master** — `build-master.mjs`, then copy to `program/lib/master.mjs` and
   `program/master.mjs`.
3. Move what is already on disk:
   - `~/.config/opencode/mental-models/ontology` → `~/.config/opencode/.mental-model`
   - `piper/mental-models/ontology-manager` → `piper/.mental-model`
   - `Documents/linkedin/mental-models/ontology-manager` → `Documents/linkedin/.mental-model`
4. Run the checks.

**Step 2 is the one that gets skipped, and skipping it is the whole failure.** The installed name is
baked into the 18MB payload. Change the two lines, do not rebuild, and the installer still creates
the visible folder — correctly, from its own point of view.

**Step 3 is done by hand, not by the installer.** Once `om.mjs:407` looks for `.mental-model` it no
longer finds the old visible folder, so any target not moved by hand keeps that folder forever.
There is no code path that removes a folder the program no longer knows the name of, and writing one
would be protection the owner did not ask for.

### Checks

| # | check | pass when |
|---|---|---|
| 1 | fresh `om init` in an empty folder | `.mental-model/` appears and `mental-models/` does **not** |
| 2 | the payload carries the new name | hits for `.mental-model/` present, hits for `mental-models/ontology-manager` are **0** in `program/lib/master.mjs` |
| 3 | the source is untouched | `ontology/mental-models/ontology-manager/` still 568 files, still its own name |
| 4 | `om init` over `piper` a second time | no second copy; 568 files under `.mental-model` |
| 5 | the version-bump test still passes | 1.0.0 → 1.0.1 → 1.0.0, file counts stable, 4 stamped files clean |

### NOT doing

- **Not moving `ontology/mental-models/ontology-manager/`.** The source keeps its name.
- **Not touching the 54 scratch folders under `/tmp/opencode/`.** They are disposable, but deleting
  them is the owner's call, not mine.
- **Not renaming anything else under `linkedin`.** `linkedin/mental-models/` also holds
  `self-taught-ai-builder` — a different agent's model. Only the ontology model is hidden; that
  folder keeps its name and stays visible.
- **Not adding cleanup code** for the old visible folder.

### Status

**DONE — 2026-09-29, on the owner's go.**

**One thing the plan did not foresee.** It named two code lines. There are **two copies of the
program** — the mirror at `agentic-frameworks/ontology/program/` and the global at
`~/.config/opencode/ontology-manager/` — so the two lines are **four edits**. Both copies were
changed and verified byte-identical to each other afterwards. Had only the mirror been changed, the
CLI the owner actually runs would have kept the old name.

**What was done, in the order set above:**

1. `build-master.mjs:51` and `om.mjs:407`, in **both** the mirror and the global — four edits.
2. `SOURCES.model` (`build-master.mjs:20`) left alone, as ruled. The source keeps its name.
3. Rebuilt the master. 572 entries, 568 model files, 18,022,496 bytes — 9,656 bytes smaller than
   before, because the path stored inside each entry is shorter.
4. Synced all three payload copies (mirror `lib/`, mirror top-level, global `lib/`) — identical
   MD5.
5. Moved the three copies on disk. `piper` and the global had their emptied `mental-models/`
   removed; `linkedin/mental-models/` was kept because `self-taught-ai-builder` still lives in it.

**Check results:**

| # | check | result |
|---|---|---|
| 1 | fresh `om init` in an empty folder | **pass** — `.mental-model/` with 568 files, **no** `mental-models/` created |
| 2 | payload carries the new name | **pass** — 568 entries on `.mental-model/`, **0** on the old path. The 150 remaining textual hits are the model's own prose citing the *source* path, which was deliberately not renamed |
| 3 | the source is untouched | **pass** — `ontology/mental-models/ontology-manager/` still 568 files, still its own name |
| 4 | `om init` over `piper` a second time | **pass** — no second copy, still 568 files, no visible folder |
| 5 | rewrite path still sound | **pass**, with a substitution worth naming: the plan said a version bump (1.0.0 → 1.0.1 → 1.0.0). Editing the shipped `OM_VERSION` constant to test it would have left the released version changed if anything went wrong, so `om update --force` was used instead — it drives the same rewrite path. Counts stable at 568 across init and update, no visible folder either time |

**Also verified:** content is byte-identical to the source apart from the pre-existing
`generatedBy` stamp — 0 non-stamp line differences across 553 files. And the old-shape case behaves
as this section predicted: given a workspace that still has a visible `mental-models/ontology-manager/`,
the installer creates `.mental-model/` correctly and leaves the old folder alone, because the new
`om.mjs:407` no longer knows that name.

**The 54 scratch folders under `/tmp/opencode/` are still there, untouched**, as this section said
they would be. Deleting them is the owner's call.

**Documentation, on the owner's instruction.** The mirror `README.md` now says the installed model
is hidden. Three lines were changed and two were deliberately left alone:

| line | was | now | why |
|---|---|---|---|
| 19 | `mental-models/ontology-manager/` (568 files) | `.mental-model/` (568 files) — a **hidden** folder | the shape-of-a-workspace table describes an **installed** workspace |
| 31–33 | — | a new paragraph, **the installed model is hidden** | the owner's instruction |
| 34–38 | — | a new paragraph, **the mirror keeps the visible name** | needed, or lines 58 and 161 read as contradictions |
| 128 | `find mental-models/ontology-manager …` | `find .mental-model …` | the check block runs after `om init`, so it is an installed workspace |
| 130 | — | `test -d mental-models && echo "VISIBLE — wrong" \|\| echo "hidden — correct"` | first written as `ls -d mental-models`, which **exits 2 with an error** — a reader would have read the absence as a failure |
| 58 | `mental-models/ontology-manager/` | **unchanged** | inside "What is in this mirror" — the mirror's own tree |
| 161 | `mental-models/ontology-manager/` | **unchanged** | the maintainer rebuild sources — the mirror's own tree |

Every line of the check block was then run verbatim against a real install, and all pass.

`openspec/README.md` and `openspec/specs/agent/ontology-manager/spec.md` also mention
`ontology/mental-models/ontology-manager/`, and both were left alone on purpose: they carry the
`ontology/` prefix and describe the **mirror's** source, which this change did not touch.

### Amendment — one level deeper, `.mental-model/ontology/`

**The owner caught this on review.** The first version put the 568 files **directly** at the root of
`.mental-model/`. The owner asked for `.mental-model/ontology` and was right: `~/.config/opencode/`
is shared by **all 12 agents**, so a flat `.mental-model/` means every agent's install overwrites
every other agent's model. v9 §4 also has the Decision agent reading **two** models at once, which
needs a folder each.

| | before | after |
|---|---|---|
| `build-master.mjs:51`, both copies | `walk(SOURCES.model, ".mental-model")` | `walk(SOURCES.model, ".mental-model/ontology")` |
| `om.mjs:407`, both copies | `path.join(workspace, ".mental-model")` | `path.join(workspace, ".mental-model", "ontology")` |

Rebuilt: 572 entries, 568 model files, 18,027,608 bytes. All three payload copies re-synced. The three
existing installs were re-nested by moving the contents down one level, each verified at 568 inside
and **0** loose at the top. Checks re-run and all pass — fresh `init` puts 568 in
`.mental-model/ontology/` and creates no visible folder; `update --force` holds at 568; an old-shape
workspace still gets the hidden one and is left alone.

**One stumble, recorded because it is the kind that repeats.** The first re-nesting attempt did
`mkdir .mental-model/ontology` and then `find .mental-model -maxdepth 1 -mindepth 1 -exec mv -t ...`,
and `find` listed the directory it had just created, so it tried to move the destination into itself
and aborted. The global had already moved before the error, so the run stopped with the three
installs in **mixed shapes** — the global nested, the other two not. Fixed by excluding the
directory by name (`! -name ontology`). The lesson: when a move creates the directory it is moving
into, exclude the destination explicitly.

### v9 — the live shape, as an example

On the owner's instruction, v9 §2 gained **two `tree`-command-style trees**: the global and the live
one, with the data workspace in neither. Written with an `<agent>` placeholder so it reads as **the
shape, not one agent's layout** — the first draft named Ontology throughout and was corrected for
exactly that. The prefix rule and the hidden dot are both explained in v9 now, with the reason:
the global is shared, so anything an agent owns is named for its owner or filed under it.

**A consequence of editing v9, handled.** v9 grew from 70 to 125 lines, so every line citation into it
moved. `v9:8` is unaffected. **`v9:48` ("Nobody reads their own") is now `v9:103`**, and the three
citations to it in `TASK-021/task.md` and `TASK-021/testing.md` were corrected. Verified by reading
the target lines: 8 and 103 now both hold what the citations claim they hold.
