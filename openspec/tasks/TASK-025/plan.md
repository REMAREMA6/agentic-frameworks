# Architect's plan — Judge: traceability

**Registry entry 10.** One agent, one plan, one build kit, one live setup.

This plan is complete on its own. Everything needed to build this judge is written here. It does not
depend on any other plan.

**Plan of record:** `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md`, carried by
`openspec/specs/agent-workspace/spec.md`. If an older document disagrees, v10 wins.

**The `task.md` and `testing.md` in this folder are old and should not be used.** They are dated
2026-09-28 and describe an arrangement that has been retired. They are kept only so the record is not
lost.

---

## 1. What this agent is

It answers one question and nothing else:

> **Does the finished work trace back to a specific line in the material it was given?**

It answers **PASS** or **FAIL**, names the exact lines it traced to, and gives back the path.

**That behaviour is settled and this build does not change it.** What changes is that the agent gets
an engine, a README, a kit and a skill, so it can be installed and run anywhere.

**It is standalone and knows no domain.** It does not know or care where the work came from. It is
handed work and answers one question about it. Nothing written in this build may mention a video file,
a video frame, or a video idea — see section 8.

## 2. What it has now, and what is missing

**It has:**

- The workspace `judge-traceability/`.
- Its identity file at `.opencode/agent/judge-traceability.md`.
- The same identity file installed live at `~/.config/opencode/agent/judge-traceability.md`.
- Its habit of writing verdicts as artifacts.

**What is missing — each of these is real work:**

- **No engine.** Nothing exists at `~/.config/opencode/judge-traceability/`.
- **No README** anywhere in the kit.
- **Not laid out like a build kit.** `judge-traceability/` is not in the finished kit shape.
- **No skills at all.** Nothing exists under `judge-traceability/.opencode/skills/`.
- **No live setup.** Not one of its skills is installed under `~/.config/opencode/skills/`.
- **Blocked by `.gitignore`.** Checked: `judge-traceability/` is ignored right now, while `ontology/`,
  `product-management/` and `video-editing-methodology-framework/` are tracked. Build it and it never
  gets committed.

**No knowledge base, and that is correct.** A kit gets a knowledge base when the agent's way of working
was built from real source material. This judge answers one yes-or-no question. Nothing is gathered for
it and **nothing is invented to fill the gap.** A builder who finds no `knowledge-base/` folder has done
it correctly.

## 3. What the kit looks like

Copied from the three kits that already exist (named in section 11).

```
judge-traceability/
├── engine/
│   ├── bin/jtrace.mjs          the command-line tool
│   ├── lib/bake.mjs            builds the instruction file from the live setup
│   ├── lib/master.mjs          that instruction file — generated, never hand-edited
│   └── package.json
├── live-global/                a copy of this agent's live setup
│   ├── agent/judge-traceability.md
│   └── skills/judge-traceability-brain-precedence/SKILL.md
└── data-workspace/
    └── README.md               empty, with a README saying what belongs in it
```

Running `jtrace init` on a project writes this:

```
<project>/
├── .opencode/
│   ├── agent/judge-traceability.md
│   ├── skills/judge-traceability-brain-precedence/SKILL.md
│   └── commands/               created and left empty
└── judge-traceability/         one empty folder
```

**No `.mental-model/` folder is written.** See section 4.

## 4. The one real difference from the kits already built

The three existing engines expect a mental model folder. If it is missing, they stop with an error.
This judge has no mental model, on purpose — it is not a method, and it owns no model. It is handed one
to consult. So that check has to change. Three edits:

1. Stop treating the mental model as something that must be there.
2. When building the instruction file, write an empty list where the mental model would normally go.
3. When setting up a project, do not create a `.mental-model/judge-traceability/` folder.

Everything else is copied as it is: the version stamp, running twice changing nothing, refusing to
downgrade, and a `check` command that only looks and never changes anything.

**Nothing is invented to fill the gap.** An agent with no mental model ships no mental model.

## 5. Four commands, not three

v10 names three: `build`, `init`, `update`. The three engines that already exist also have a fourth,
**`check`** — it looks at whether the installed files still match what the engine produced and reports
what it finds, changing nothing. The owner's ruling, 2026-10-02: **this engine gets it too.** So
`jtrace` has `build`, `init`, `update`, `check`.

## 6. The live setup

A build kit is the materials. A **live setup** is the agent actually running on this machine. The owner
asked for both, because the kit on its own is just the paper copy.

```
~/.config/opencode/
├── judge-traceability/         the engine
├── agent/judge-traceability.md already installed, left as it is
└── skills/
    └── judge-traceability-brain-precedence/
```

**One skill is created in the shared global folder.** That folder is shared by every agent, so every
skill in it starts with its owner's name — otherwise two agents could both have a skill called `build`
and clash.

**The live setup is the real one.** Exactly as with the three finished agents. The kit is kept matching
it by copying files across, never by comparing file lists.

## 7. The skill

| Skill folder | What it is for |
|---|---|
| `judge-traceability-brain-precedence/` | The rule for which mental model wins when two disagree |

**This judge consults a mental model it does not own**, so it needs that rule, and it carries **its
own copy** — owned and shipped under its own name. It is not a file any other agent points at.

**Nothing else is added.** No `declaration-check`, no `scope-check`, no `edit-validation` — those
belong to the video agent and stay with it. A judge is told what to check and answers the one question
it was asked. It is not given machinery it does not use, and **nothing is invented to fill the gap.**

## 8. No video anywhere

**No engine, identity file, skill or README written here mentions a video file, a video frame, or a
video idea.** The judge is general-purpose. If a reviewer finds `video`, `ffmpeg`, `remotion`, `clip`,
`shot` or `Shorts Studio` anywhere in this kit, that is a fault.

One place a video word is already correct and must be left alone: the video agent's own
`judge-traceability` skill, and the `video-editing-agent.md` identity file that refers to it. Those
belong to the video agent. **The identity file of this judge names no other agent**, so nothing points
there.

## 9. Where the work is written — the owner's ruling, 2026-10-02

**This judge writes its verdict into its own data folder and hands back the file path.**

It gets called again and again, so every judgment ends with the verdict written into
`judge-traceability/`, and the **path** given back to whoever called it. That caller reads the verdict
from there. It does not go looking anywhere else.

**The data folder is named after this agent, and no other agent may use that name.** When separate
agents share a folder name, nobody can tell later whose is whose. Three folders all called `verdicts/`
would leave nothing to tell them apart.

Its old habit of writing to `.opencode/artifacts/<check-id>/judge-traceability.md` is **gone.** The
owner's Rule 2 — the same one that settled the Decision agent — removed that folder completely: from
the write permission and from every sentence that mentioned it. `edit` and `write` now deny everything
and allow exactly `**/judge-traceability/**`. **An earlier draft of this plan claimed the judge already
wrote to its data folder while also saying this habit was left alone. Both could not be true, and
neither was** — the identity as it stood named the data folder zero times and its write was
unrestricted. The build corrected the plan, not the other way round.

## 10. The names — settled by the owner, 2026-10-02

The three existing kits are `vedit`, `om` and `pman`. Each has an environment variable that points its
engine at a config folder other than `~/.config/opencode`. This judge follows the same pattern.

| | |
|---|---|
| Command-line name | `jtrace` |
| Data folder | `judge-traceability/` |
| Environment variable | `JTRACE_LIVE_GLOBAL` |

## 11. Which existing engine this is copied from

**`decision/engine/`**, forked — **not** `product-management/engine/`, which an earlier draft of this
plan named. The Decision agent's engine *is* the product-management engine with the mental model already
cut and the missing-skill guard already added, so forking it inherited both fixes instead of redoing
them. Forking `pman` would have meant re-cutting seven skills down to one and hand-writing the guard
that F1 of TASK-022 proved necessary. Less work, and fewer places to get it wrong.

## 12. Git — the kit must actually get committed

`.gitignore` currently holds out `judge-traceability/`. That is why `product-management/` sat
uncommitted until somebody fixed it, and it is why this kit would be built and then lost.

The build **removes that hold-out**, so `judge-traceability/` is tracked the same way the three finished
kits are.

- **Nothing else in `.gitignore` is touched.** Every other hold-out stays exactly as it is.
- **No commit is made without the owner asking.** The kit is prepared and tracked; the owner decides
  when it is committed. If asked, the commit uses `git commit -F` and never adds a `Co-Authored-By`
  line.
- **No secret, credential or generated file enters the repo** beyond what the three finished kits
  already keep.

## 13. Not part of this work

- **The judge's behaviour.** Its one question and its pass/fail answer are not redesigned.
- **Its identity file.** Not edited. This build gives it an engine, not a new opinion.
- **Mental models.** None is built, moved or edited.
- **The other agents.** The three finished kits are untouched, and nothing belonging to another entry
  is changed.
- **Task numbering.** This folder keeps its number.

## 14. What "done" means

1. **The mirror is a real build kit** — `live-global/`, `engine/`, and `data-workspace/` with a
   README. Not a second copy that is merely identical: it is checked by what it says and what it is
   for, not by comparing file lists.
2. **The engine works from nothing** — run in a brand-new empty folder, it writes the identity file and
   its one skill ready to use, and creates one empty `judge-traceability/`. **It writes no
   `.mental-model/`.**
3. **Running it twice changes nothing** — a hand edit is neither noticed nor overwritten at the same
   version; a version change rewrites the instruction files; the data folder is never touched.
4. **The README is well written** — someone who has never seen this project reads it and can install
   the engine and make the judge live.
5. **The three linking rules hold** — the identity file names no other agent, and any link between
   agents lives in a skill or a command, not in an identity file.
6. **Nothing leaked** — no other agent's engine, instructions, mental model or data was changed, and
   the three finished kits are untouched.
7. **Two reports agree** — an implementation report and an **independent** testing report, written in
   different sessions, that agree with each other.

**And on top of those seven, for this judge specifically:**

8. **It still answers exactly one question**, and writes exactly one verdict — before and after the
   build, its behaviour is the same.
9. **Its identity file is untouched** — it names no mental model, no document section, and no other
   agent. The skill is what tells it what to check, every time.
10. **No mental model anywhere** — not in the kit, not in a set-up project, not in the built
    instruction file.
11. **No knowledge base is invented** — no `knowledge-base/` folder appears, and none is fetched or
    written. Its absence is correct, not a gap to fill.
12. **No video word anywhere in this kit** — section 8's rule, checked by searching and reported as a
    count.
13. **Four commands work** — `build`, `init`, `update`, `check`.
14. **The live setup exists** — `~/.config/opencode/judge-traceability/` is the engine, and its one
    prefixed skill is under `~/.config/opencode/skills/`.
15. **The kit is tracked, not ignored** — `git check-ignore` does not report `judge-traceability/`, no
    other hold-out changed, and no commit was made without the owner asking.
16. **The data folder is `judge-traceability/`, and no other agent shares that name.**
17. **Work goes into the data folder and the path comes back** — tested end to end: an agent calls
    this judge, receives a real path, and reads a real verdict out of `judge-traceability/`.
18. **The one question is not widened** — it does not start checking whether the thinking is real or
    whether the work is on topic. Those are two other judges, each with its own kit.

## Keeping the registry true

`openspec/tasks-registry.md` holds the state of all twelve and is the first file the next session
reads, so leaving it out of date is a fault. **Entry 10** is updated to record this plan's path, the
settled names, and that `TASK-025/task.md` and `TASK-025/testing.md` are superseded. The dated status
lines already in that file are **left alone** — an out-of-date line is marked, never deleted.

Nothing is **ticked** by this plan or by the build. An entry is ticked when an implementation report
and an independent testing report both exist and agree.

## What happens after the owner answers

1. The Builder builds this kit and its live setup — the mirror first, and nothing live until the
   mirror is right.
2. The implementation report is written.
3. A separate session tests against the list above and writes the testing report.
4. The entry is ticked only when both reports exist and agree.