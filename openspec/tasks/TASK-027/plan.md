# Architect's plan — Judge: domain relevance

**Registry entry 12.** One agent, one plan, one build kit, one live setup.

This plan is complete on its own. Everything needed to build this judge is written here. It does not
depend on any other plan. **It is written to match `TASK-025/plan.md`, which has already been built
and independently checked.** Where the two differ in shape, the built one is right.

**Plan of record:** `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md`, carried by
`openspec/specs/agent-workspace/spec.md`. If an older document disagrees, v10 wins.

**The `task.md` and `testing.md` in this folder are old and should not be used.** They are dated
2026-09-28 and describe an arrangement that has been retired. They are kept only so the record is not
lost.

---

## 1. What this agent is

It answers one question and nothing else:

> **Is the work about the task it was declared for?**

It answers **PASS** or **FAIL**, writes the verdict as an artifact, and gives back the path.

**That behaviour is settled and this build does not change it.** What changes is that the agent gets
an engine, a README, a kit and a skill, so it can be installed and run anywhere.

**It is standalone and knows no domain.** This is the one thing worth stating carefully, because its
name suggests otherwise. **It does not know any particular subject matter.** It knows no video, no
trading, no editing. "Domain" here means *the task that was declared*, and nothing wider. It is handed
a declaration and a record of the work, and asks whether the work stays inside it.

**Nothing written in this build may mention a video file, a video frame, or a video idea** — see
section 8.

## 2. What it has now, and what is missing

**It has:**

- The workspace `judge-domain-relevance/`.
- Its identity file at `.opencode/agent/judge-domain-relevance.md`.
- The same identity file installed live at `~/.config/opencode/agent/judge-domain-relevance.md`.
- Its habit of writing verdicts as artifacts.

**What is missing — each of these is real work:**

- **No engine.** Nothing exists at `~/.config/opencode/judge-domain-relevance/`.
- **No README** anywhere in the kit.
- **Not laid out like a build kit.** `judge-domain-relevance/` is not in the finished kit shape.
- **No skills at all.** Nothing exists under `judge-domain-relevance/.opencode/skills/`.
- **No live setup.** Not one of its skills is installed under `~/.config/opencode/skills/`.
- **Blocked by `.gitignore`.** Checked: `judge-domain-relevance/` is ignored right now, while
  `ontology/`, `product-management/` and `video-editing-methodology-framework/` are tracked. Build it
  and it never gets committed.

**No knowledge base, and that is correct.** A kit gets a knowledge base when the agent's way of working
was built from real source material. This judge answers one yes-or-no question. Nothing is gathered for
it and **nothing is invented to fill the gap.** A builder who finds no `knowledge-base/` folder has done
it correctly.

## 3. What the kit looks like

**Exactly the shape `judge-traceability/` was built to**, because the three judges are siblings and
must not drift apart.

```
judge-domain-relevance/
├── engine/
│   ├── bin/jdom.mjs            the command-line tool
│   ├── lib/bake.mjs            builds the instruction file from the live setup
│   └── package.json
├── live-global/                a copy of this agent's live setup
│   ├── agent/judge-domain-relevance.md
│   ├── skills/judge-domain-relevance-brain-precedence/SKILL.md
│   └── README.md
└── data-workspace/
    └── README.md               empty, with a README saying what belongs in it
```

**One README, at the kit root.** Not one in `engine/` — all the finished kits keep it at the root, and
a kit whose instructions are buried in a subfolder is a kit nobody can use.

**No payload in the kit.** `engine/lib/master.mjs` is a build product. Shipping it would put a second
frozen copy of the truth inside the box, and two truths is one too many. The version number lives in
`package.json`, never in the payload.

Running `jdom init` on a project writes this:

```
<project>/
├── .opencode/
│   ├── agent/judge-domain-relevance.md
│   ├── skills/judge-domain-relevance-brain-precedence/SKILL.md
│   └── commands/               created and left empty
└── judge-domain-relevance/     one empty folder
```

**No `.mental-model/` folder is written.** See section 4.

## 4. The one real difference from the kits that carry a mental model

The engines that expect a mental model stop with an error if it is missing. This judge has none, on
purpose — it is not a method, and it owns no model. It is handed one to check against. So that check
has to change. Three edits:

1. Stop treating the mental model as something that must be there.
2. When building the instruction file, write an empty list where the mental model would normally go.
3. When setting up a project, do not create a `.mental-model/judge-domain-relevance/` folder.

Everything else is copied as it is: the version stamp, running twice changing nothing, refusing to
downgrade, and a `check` command that only looks and never changes anything.

**The guard against a missing skill must come along too.** If a skill is missing or half-copied, the
build must **refuse before writing anything**, name the skill, and **hold the version number**. This
is not optional: in the Decision agent's build this guard was missing, and a missing skill produced an
empty payload, moved the version forward, and left `init` crashing halfway through a real project. It
was found by an independent test, not by the builder. `decision/engine/` already has it — forking that
engine, as section 11 says, is how this judge gets it for free.

**Nothing is invented to fill the gap.** An agent with no mental model ships no mental model.

## 5. Four commands, not three

v10 names three: `build`, `init`, `update`. The engines already built also have a fourth, **`check`**
— it looks at whether the installed files still match what the engine produced and reports what it
finds, changing nothing. **This engine gets it too.** So `jdom` has `build`, `init`, `update`, `check`.

## 6. The live setup

A build kit is the materials. A **live setup** is the agent actually running on this machine. Both were
asked for, because the kit on its own is just the paper copy.

```
~/.config/opencode/
├── judge-domain-relevance/     the engine
├── agent/judge-domain-relevance.md   already installed, left as it is
└── skills/
    └── judge-domain-relevance-brain-precedence/
```

**Build the live setup first, then copy the kit from it by hand.** That is the order the finished kits
used. A copy taken the other way round is a copy of nothing.

**One skill goes into the shared global folder.** That folder is shared by every agent, so every skill
in it starts with its owner's name — otherwise two agents could both have a skill called `build` and
clash.

**The live setup is the real one.** The kit is kept matching it by copying files across, never by
comparing file lists. **When the build changes the live engine, the kit's copy must be updated in the
same pass** — in an earlier build they were left at different versions and the kit drifted.

## 7. The skill — copied, then adapted

| Skill folder | What it is for |
|---|---|
| `judge-domain-relevance-brain-precedence/` | The rule for which mental model wins when two disagree |

**This judge consults a mental model it does not own**, so it needs that rule, and it carries **its
own copy** — owned and shipped under its own name. It is not a file any other agent points at.

**Copying it is not enough. It has to be rewritten, and this is the part that is easy to get wrong.**
The copy this judge starts from — the one belonging to the Decision agent — says an agent *"carries
its own workspace's model with it"* and tells the reader to **spawn the Decision agent** to find a
workspace's thinking. **Both are wrong for a judge.** A judge owns no model at all; it is handed
material to check. And there is no Decision agent in its life to call.

So the adaptation is:

1. **The frontmatter `name:` is changed as well as the folder name.** opencode registers the
   frontmatter name, not the folder name. Renaming only the folder leaves the old name still
   registered.
2. **"Carries its own model" becomes "is handed material to check"** wherever it appears.
3. **The whole dispatch section goes** — the part telling the reader to spawn the Decision agent and
   follow `decision-consultation`. It is replaced by one line: if you were handed no basis, say so and
   stop, and never go and find a substitute.
4. **The rule itself must not move a single word.** The working workspace's model wins a clash. That
   sentence is the whole point of the skill and it is copied across exactly as it stands.
5. **Nothing from the Decision agent may survive** — not its name, not its skill names, not "only
   reader". Checked by search, and the count reported.

**And then someone reads it.** A search proves the right sentences are there. It does not prove the
result makes sense to the judge that will read it. In the last of these builds the finished skill was
never read by anything, and reading it afterwards found a leftover line about *"one, two, or all
three"* models in a table that now has two. **Read the finished skill before reporting the build
done.**

**One thing this judge's skill must not gain.** Its question is about staying on task, so it is the
judge most likely to be tempted into holding opinions about *what* the task should have been. **It
does not say whether the work was done well.** That is not its question, and its skill must not imply
otherwise — two other judges cover the other questions.

**Nothing else is added.** No `declaration-check`, no `scope-check`, no `edit-validation` — those
belong to the video agent and stay with it. A judge is told what to check and answers the one question
it was asked. It is not given machinery it does not use, and **nothing is invented to fill the gap.**

## 8. No video anywhere

**No engine, identity file, skill or README written here mentions a video file, a video frame, or a
video idea.** The judge is general-purpose. If a reviewer finds `video`, `ffmpeg`, `remotion`, `clip`,
`shot` or `Shorts Studio` anywhere in this kit, that is a fault.

One place a video word is already correct and must be left alone: the video agent's own
`judge-domain-relevance` skill, and the `video-editing-agent.md` identity file that refers to it. Those
belong to the video agent. **The identity file of this judge names no other agent**, so nothing points
there.

## 9. Where the work is written

**This judge writes its verdict into its own data folder and hands back the file path.**

It gets called again and again, so every judgment ends with the verdict written into
`judge-domain-relevance/`, and the **path** given back to whoever called it. That caller reads the
verdict from there. It does not go looking anywhere else.

**The data folder is named after this agent, and no other agent may use that name.** When separate
agents share a folder name, nobody can tell later whose is whose. Three folders all called `verdicts/`
would leave nothing to tell them apart.

**Its old habit of writing to `.opencode/artifacts/<check-id>/judge-domain-relevance.md` is gone**,
exactly as it is gone from the Decision agent and from the traceability judge. The owner's Rule 2
removed that folder completely — from the write permission and from every sentence that mentioned it.
Concretely, the identity must end up with:

- `edit` denying everything and allowing exactly `**/judge-domain-relevance/**`
- `write` doing the same
- `task` denying everything, so the judge cannot spawn another agent
- the data folder **named in the body**, not only in the permission rule — an earlier identity named it
  zero times while claiming the judge wrote there

**Getting this wrong is the mistake this plan exists to prevent.** A plan that says the judge writes
to its data folder while also saying the old folder habit stays is saying two things that cannot both
be true. That was written here first, and the build had to correct the plan.

**One honest limit.** The shell is unrestricted, so `bash: allow` means the single write folder is a
rule the tools enforce, not a wall. All three judges carry this, and this one is built no worse than
its siblings. **Changing it here alone would make the three judges inconsistent**, so it is recorded
and left alone. Tightening it is the owner's decision, for all three at once.

## 10. The names — settled by the owner, 2026-10-02

The finished kits are `vedit`, `om` and `pman`. Each has an environment variable that points its engine
at a config folder other than `~/.config/opencode`. This judge follows the same pattern.

| | |
|---|---|
| Command-line name | `jdom` |
| Data folder | `judge-domain-relevance/` |
| Environment variable | `JDOM_LIVE_GLOBAL` |

## 11. Which existing engine this is copied from

**`decision/engine/`**, forked. **Not** `product-management/engine/`, which an earlier draft of this
plan named.

The Decision agent's engine *is* the product-management engine with the mental model already cut and the
missing-skill guard already added, so forking it inherited both fixes instead of redoing them.
Forking `pman` would have meant re-cutting seven skills down to one and hand-writing, by hand, the very
guard that an independent test proved necessary one build earlier. Less work, and fewer places to get it
wrong.

The three judges are siblings. `judge-traceability/` is already built this way, so **this kit must come
out the same shape** — same guard, same README position, same no-payload-in-the-kit rule.

## 12. Git — the kit must actually get committed

`.gitignore` currently holds out `judge-domain-relevance/`. That is why one kit sat uncommitted until
somebody fixed it, and it is why this kit would be built and then lost.

The build **removes that hold-out**, so `judge-domain-relevance/` is tracked the same way the finished
kits are.

- **Nothing else in `.gitignore` is touched.** Every other hold-out stays exactly as it is.
- **No commit is made without the owner asking.** The kit is prepared and tracked; the owner decides
  when it is committed. If asked, the commit uses `git commit -F` and never adds a `Co-Authored-By`
  line.
- **No secret, credential or generated file enters the repo** beyond what the finished kits already
  keep.

## 13. Not part of this work

- **The judge's behaviour.** Its one question and its pass/fail answer are not redesigned.
- **Its identity beyond the write rules.** It gets an engine and a locked-down write path, not a new
  opinion.
- **Mental models.** None is built, moved or edited.
- **The other agents.** The finished kits are untouched, and nothing belonging to another entry is
  changed — including the traceability judge, which is the closest sibling and stays exactly as built.
- **The shell permission.** Recorded in section 9, changed for all three judges or none.
- **Task numbering.** This folder keeps its number.

## 14. What "done" means

1. **The mirror is a real build kit** — `live-global/`, `engine/`, and `data-workspace/` with a README
   **at the kit root**. Not a second copy that is merely identical: it is checked by what it says and
   what it is for, not by comparing file lists.
2. **The engine works from nothing** — run in a brand-new empty folder, it writes the identity file and
   its one skill ready to use, and creates one empty `judge-domain-relevance/` and an empty
   `commands/`. **It writes no `.mental-model/`.**
3. **Running it twice changes nothing** — three consecutive runs produce byte-identical files; a hand
   edit is neither noticed nor overwritten at the same version; a version change rewrites the
   instruction files; the data folder is never touched.
4. **The README is well written and it is at the kit root** — someone who has never seen this project
   reads it and can install the engine and make the judge live. **No README is buried in `engine/`.**
5. **The three linking rules hold** — the identity file names no other agent, and any link between
   agents lives in a skill or a command, not in an identity file.
6. **Nothing leaked** — no other agent's engine, instructions, mental model or data was changed, and
   the finished kits are untouched.
7. **Kit and live match** — the three engine files are byte-identical on both sides and at the same
   version. A kit that has drifted from the live setup is a defect, not a detail.
8. **The skill was read, not just searched** — someone read the finished skill and confirmed it makes
   sense to the judge that will read it, and reported what they found. **No line is left over from the
   copy it came from.**

**And on top of those eight, for this judge specifically:**

9. **It still answers exactly one question**, and writes exactly one verdict — before and after the
   build, its behaviour is the same.
10. **No mental model anywhere** — not in the kit, not in a set-up project, not in the built
    instruction file.
11. **No knowledge base is invented** — no `knowledge-base/` folder appears, and none is fetched or
    written. Its absence is correct, not a gap to fill.
12. **No video word anywhere in this kit** — section 8's rule, checked by searching and reported as a
    count.
13. **Four commands work** — `build`, `init`, `update`, `check`.
14. **The guard is alive, not just present** — pull the skill out, half-copy it, or add an undeclared
    one, and the build refuses, names the problem, **holds the version**, and leaves the payload
    untouched.
15. **The live setup exists** — `~/.config/opencode/judge-domain-relevance/` is the engine, `jdom` is
    on `PATH`, and its one prefixed skill is under `~/.config/opencode/skills/`.
16. **The kit is tracked, not ignored** — `git check-ignore` does not report
    `judge-domain-relevance/`, no other hold-out changed, and no commit was made without the owner
    asking.
17. **The identity can write in exactly one place** — `edit`, `write` and `task` each deny everything,
    `edit` and `write` allow exactly `**/judge-domain-relevance/**`, and the body names that folder.
    The old `.opencode/artifacts/` path appears in **no** instruction file.
18. **The data folder is `judge-domain-relevance/`, and no other agent shares that name.**
19. **The one question is not widened** — it does not start checking where the work traces back to, or
    whether the thinking behind it was real. Those are two other judges, each with its own kit. **And it
    does not form opinions about the quality of the work.** Staying on task is its whole job.
20. **The name does not become the behaviour** — nothing in this kit teaches it any subject matter.
    "Domain" means the declared task and nothing beyond it.

**Two things this bar cannot settle, and does not pretend to.** Whether a consulted judge actually
writes into `judge-domain-relevance/` and hands back the path, and whether the workspace's model wins a
real disagreement. Both need the agent to be **run**, which the owner has settled is **confirmed by
use rather than by test**. The file-level facts behind them — the write permission, the data folder
named in the body, the rule stated in the skill and the identity — are all checked above. What is left
is the owner watching it work, and that is the owner's to do.

## Keeping the registry true

`openspec/tasks-registry.md` holds the state of all twelve and is the first file the next session
reads, so leaving it out of date is a fault. **Entry 12** is updated to record this plan's path, the
settled names, and that `TASK-027/task.md` and `TASK-027/testing.md` are superseded. The dated status
lines already in that file are **left alone** — an out-of-date line is marked, never deleted.

Nothing is **ticked** by this plan or by the build. An entry is ticked when the owner confirms it is
done, and the record states plainly what was machine-verified and what was not.

## What happens after the owner answers

1. The Builder builds the **live setup first**, then copies the kit from it by hand.
2. The implementation report is written, including what reading the finished skill found.
3. A separate session tests against the list above and writes the testing report.
4. The entry is ticked when the owner confirms it, with the record keeping the two kinds of evidence
   apart.