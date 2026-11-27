# Architect's plan — the Decision agent

**Registry entry 9.** One agent, one plan, one build kit, one live setup.

This plan is complete on its own. Everything needed to build the Decision agent is written here. It
does not depend on any other plan.

**Plan of record:** `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md`, carried by
`openspec/specs/agent-workspace/spec.md`. If an older document disagrees, v10 wins.

**The `task.md` and `testing.md` in this folder are old and should not be used.** They are dated
2026-09-28. They call this agent "entry 3 of 12" and point at a design document that is no longer the
plan of record. They are kept only so the record is not lost.

---

## 1. What this agent is

It is the consultant. When another agent faces a decision it should not make by itself, it hands the
whole question over. This agent looks at the right material, works out the answer, and hands the
decision back.

**It has no mental model of its own, and that is deliberate.** It owns none of what it reads. Its
authority comes from somewhere else, never from itself. A decision that cites nobody is just a guess
said confidently. **It is not missing something. It is not getting a mental model.**

Its design is already finished, and this build does not redo it.
`decision/openspec/changes/generic-decision-consultant/` holds the proposal, the design (D1–D6) and
the tasks, all closed out.

**It is standalone and knows no domain.** It does not know or care where the work came from. Nothing
written in this build may mention a video file, a video frame, or a video idea — see section 8.

## 2. What it has now, and what is missing

**It has:**

- The workspace `decision/`.
- Its identity file at `~/.config/opencode/agent/decision-agent.md` — already correct, left alone.
- Its two skills in `decision/.opencode/skills/`: `brain-precedence` and `decision-consultation`.
- Its finished openspec change, its plugins, and its habit of writing decision artifacts.

**What is missing — each of these is real work:**

- **No engine.** Nothing exists at `~/.config/opencode/decision/`.
- **No README** anywhere in the kit.
- **Not laid out like a build kit.** `decision/` is not in the finished kit shape.
- **No live setup.** Not one of its skills is installed under `~/.config/opencode/skills/`.
- **Blocked by `.gitignore`.** Checked: `decision/` is ignored right now, while `ontology/`,
  `product-management/` and `video-editing-methodology-framework/` are tracked. Build it and it never
  gets committed.
- **A second copy of the identity in the wrong place.** `decision/decision-agent.md` sits loose at the
  top of the workspace. Under v10 it belongs at `decision/live-global/agent/decision-agent.md`.
- **Its instructions do not carry the two-model rule.** `brain-precedence` states the rule. The
  identity file does not point at that skill or repeat the rule, and no engine installs anything
  today. See section 9.

**No knowledge base, and that is correct.** A kit gets a knowledge base when the agent's way of working
was built from real source material. The Decision agent has no method, no mental model and no domain —
it is handed a question and answers it. Nothing is gathered for it and **nothing is invented to fill
the gap.** A builder who finds no `knowledge-base/` folder has done it correctly.

## 3. What the kit looks like

Copied from the three kits that already exist (named in section 11).

```
decision/
├── engine/
│   ├── bin/dcon.mjs            the command-line tool
│   ├── lib/bake.mjs            builds the instruction file from the live setup
│   ├── lib/master.mjs          that instruction file — generated, never hand-edited
│   └── package.json
├── live-global/                a copy of this agent's live setup
│   ├── agent/decision-agent.md
│   └── skills/decision-brain-precedence/SKILL.md
│       skills/decision-consultation/SKILL.md
└── data-workspace/
    └── README.md               empty, with a README saying what belongs in it
```

Running `dcon init` on a project writes this:

```
<project>/
├── .opencode/
│   ├── agent/decision-agent.md
│   ├── skills/decision-brain-precedence/SKILL.md
│   ├── skills/decision-consultation/SKILL.md
│   └── commands/               created and left empty
└── decisions/                  one empty folder
```

**No `.mental-model/` folder is written.** See section 4.

## 4. The one real difference from the kits already built

The three existing engines expect a mental model folder. If it is missing, they stop with an error.
This agent has no mental model, on purpose, so that check has to change. Three edits:

1. Stop treating the mental model as something that must be there.
2. When building the instruction file, write an empty list where the mental model would normally go.
3. When setting up a project, do not create a `.mental-model/decision/` folder.

Everything else is copied as it is: the version stamp, running twice changing nothing, refusing to
downgrade, and a `check` command that only looks and never changes anything.

**Nothing is invented to fill the gap.** An agent with no mental model ships no mental model.

## 5. Four commands, not three

v10 names three: `build`, `init`, `update`. The three engines that already exist also have a fourth,
**`check`** — it looks at whether the installed files still match what the engine produced and reports
what it finds, changing nothing. The owner's ruling, 2026-10-02: **this engine gets it too.** So `dcon`
has `build`, `init`, `update`, `check`.

## 6. The live setup

A build kit is the materials. A **live setup** is the agent actually running on this machine. The owner
asked for both, because the kit on its own is just the paper copy.

```
~/.config/opencode/
├── decision/                   the engine
├── agent/decision-agent.md     already installed, left as it is
└── skills/
    ├── decision-brain-precedence/
    └── decision-consultation/
```

**Two skills are created in the shared global folder.** That folder is shared by every agent, so every
skill in it starts with its owner's name — otherwise two agents could both have a skill called `build`
and clash. `decision-consultation` already starts with `decision`, so its name is already right. Making
it `decision-decision-consultation` would say the same thing twice.

**The live setup is the real one.** Exactly as with the three finished agents. The kit is kept
matching it by copying files across, never by comparing file lists.

**The loose identity copy is retired.** `decision/decision-agent.md` moves into the kit as
`decision/live-global/agent/decision-agent.md`, identical to the live file. After the move, the live
file is the only copy outside the kit.

## 7. The skills

| Skill folder | What it is for |
|---|---|
| `decision-brain-precedence/` | The rule for which mental model wins when two disagree |
| `decision-consultation/` | The requests it must accept, and how it answers |

**`brain-precedence` is a copy this agent owns.** It is not a file it shares with anyone. The same
skill exists in four separate agents, and each one carries its own.

**Nothing else is added.** No `declaration-check`, no `scope-check`, no `edit-validation` — those
belong to the video agent and stay with it. **Nothing is invented to fill a gap.**

## 8. No video anywhere

Both of this agent's skills already sit in `decision/.opencode/skills/`, not in the video framework.
That move was done during TASK-021 and is finished. The video agent keeps its sixteen `video-*` skills
and none of this agent's.

What this build must guarantee from here on: **no engine, identity file, skill or README written here
mentions a video file, a video frame, or a video idea.** The agent is general-purpose. If a reviewer
finds `video`, `ffmpeg`, `remotion`, `clip`, `shot` or `Shorts Studio` anywhere in this kit, that is a
fault, not a detail.

## 9. The one piece of genuinely new work

v10 says the Decision agent reads **two** mental models when it is consulted: the one belonging to the
agent that asked, and the one belonging to the workspace it is working in — and **the workspace's wins
when they disagree.**

`brain-precedence` already says that. The identity file does not yet point at the skill or repeat it,
and the engine installs nothing today. This entry is done when the identity file and the skills
together make the rule real, and the tester shows **the workspace's model winning a real disagreement.**

## 10. The names — settled by the owner, 2026-10-02

The three existing kits are `vedit`, `om` and `pman`. Each has an environment variable that points
its engine at a config folder other than `~/.config/opencode`. This agent follows the same pattern.

| | |
|---|---|
| Command-line name | `dcon` |
| Data folder | `decisions/` |
| Environment variable | `DCON_LIVE_GLOBAL` |

## 10a. Where the work is written — the owner's ruling, 2026-10-02

**This agent writes its output into its own data folder and hands back the file path.**

It gets consulted again and again, so every consultation ends with the decision written into
`decisions/`, and the **path** given back to the agent that asked. That agent reads the decision out
of `decisions/`. It does not go looking anywhere else.

Every exchange goes: **ask → decide → write into my data folder → give back the path → the caller reads
it there.**

An architect consults this agent, gets back a path, and reads the decision from `decisions/`.

**The data folder is named after this agent, and no other agent may use that name.** When separate
agents share a folder name, nobody can tell later whose is whose.

Its old habit of writing to `.opencode/artifacts/<decision-id>/decision.md` is **gone.** The owner's
ruling in `agreed-plan.md` Rule 2 removed that folder completely — from the write permission and from
every sentence that mentioned it. The agent writes one thing, the decision it hands back, inside its
own `decisions/` workspace, and returns the path. **An earlier draft of this plan said the old habit
was left alone. The owner overruled that, and the build followed the owner.** The closed `openspec/`
records keep their historical wording on purpose.

## 11. Which existing engine this is copied from

**`product-management/engine/`**, forked and changed.

By the owner's own chain — video for the ontology, the ontology for product management — the newest and
most worked-out mechanics is product management's. Its empty commands folder also suits this agent,
which has no commands of its own.

Ontology is closer on skill count, but it carries a 568-file mental model, which is the one thing this
agent does not have. Product management is the right donor, and the mental model is what gets cut out.

## 12. Git — the kit must actually get committed

`.gitignore` currently holds out `decision/`. That is why `product-management/` sat uncommitted until
somebody fixed it, and it is why this kit would be built and then lost.

The build **removes that hold-out**, so `decision/` is tracked the same way the three finished kits
are.

- **Nothing else in `.gitignore` is touched.** Every other hold-out stays exactly as it is.
- **No commit is made without the owner asking.** The kit is prepared and tracked; the owner decides
  when it is committed. If asked, the commit uses `git commit -F` and never adds a `Co-Authored-By`
  line.
- **No secret, credential or generated file enters the repo** beyond what the three finished kits
  already keep.

## 13. Not part of this work

- **`decision/plugins/decision-gate.ts`.** The owner's ruling, 2026-10-02: the decision gate was a
  mechanism and **does not belong to the Decision agent.** It is not read, moved, converted, repaired
  or deleted here.
- **Mental models.** None is built, moved or edited. This agent owns none.
- **The other eleven agents.** The three finished kits are untouched, and nothing belonging to another
  entry is changed.
- **The Architect's own tools.** The `agentic-frameworks/tools/` row stays open and belongs to entry 7.
- **Task numbering.** This folder keeps its number.

## 14. What "done" means

1. **The mirror is a real build kit** — `live-global/`, `engine/`, and `data-workspace/` with a
   README. Not a second copy that is merely identical: it is checked by what it says and what it is
   for, not by comparing file lists.
2. **The engine works from nothing** — run in a brand-new empty folder, it writes the identity file
   and both skills ready to use, and creates one empty `decisions/`. **It writes no `.mental-model/`.**
3. **Running it twice changes nothing** — a hand edit is neither noticed nor overwritten at the same
   version; a version change rewrites the instruction files; `decisions/` is never touched.
4. **The README is well written** — someone who has never seen this project reads it and can install
   the engine and make the agent live.
5. **The three linking rules hold** — the identity file names no other agent, and any link between
   agents lives in a skill or a command, not in an identity file.
6. **Nothing leaked** — no other agent's engine, instructions, mental model or data was changed; the
   three finished kits are untouched, and `decision-gate.ts` is untouched.
7. **Two reports agree** — an implementation report and an **independent** testing report, written in
   different sessions, that agree with each other.

**And on top of those seven, for this agent specifically:**

8. **No mental model anywhere** — not in the kit, not in a set-up project, not in the built
   instruction file.
9. **No knowledge base is invented** — no `knowledge-base/` folder appears, and none is fetched or
   written. Its absence is correct, not a gap to fill.
10. **No video word anywhere** — section 8's rule, checked by searching and reported as a count.
11. **Four commands work** — `build`, `init`, `update`, `check`.
12. **The live setup exists** — `~/.config/opencode/decision/` is the engine, and both prefixed skills
    are under `~/.config/opencode/skills/`.
13. **The kit is tracked, not ignored** — `git check-ignore` does not report `decision/`, no other
    hold-out changed, and no commit was made without the owner asking.
14. **Exactly one copy of the identity inside the kit** — at
    `decision/live-global/agent/decision-agent.md`, identical to the live file, with nothing loose left
    at the top of the workspace.
15. **The data folder is `decisions/`, and no other agent shares that name.**
16. **Work goes into the data folder and the path comes back** — the file mechanics are proven by
    test: `init` creates `decisions/`, `update` never touches it, and the identity's write permission
    is `**/decisions/**` and nothing else. **Watching an agent actually consult, receive a path and
    read a file back is the owner's to confirm by use, not a file-level test.**
17. **The two-model rule is in place and the owner confirms it in use** — the identity carries the
    precedence at four points and names only its own two skills, both verified. **Showing the
    workspace's model winning a genuine disagreement requires running the agent, which the owner ruled
    out of this build's scope and will confirm by use.**

## Keeping the registry true

`openspec/tasks-registry.md` holds the state of all twelve and is the first file the next session
reads, so leaving it out of date is a fault. **Entry 9** is updated to record this plan's path, the
settled names, and that `TASK-022/task.md` and `TASK-022/testing.md` are superseded. The dated status
lines already in that file are **left alone** — an out-of-date line is marked, never deleted.

Nothing is **ticked** by this plan or by the build. An entry is ticked when an implementation report
and an independent testing report both exist and agree.

## What happens after the owner answers

1. The Builder builds this kit and its live setup — the mirror first, and nothing live until the
   mirror is right.
2. The implementation report is written.
3. A separate session tests against the list above and writes the testing report.
4. The entry is ticked only when both reports exist and agree.