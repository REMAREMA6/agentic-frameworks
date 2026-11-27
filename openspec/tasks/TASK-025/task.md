> **SUPERSEDED — 2026-10-02. Do not build from this file.**
> This file is dated 2026-09-28 and describes a retired arrangement. It is kept for the record of
> what was believed then, and nothing in it is current.
>
> **The current plan is `TASK-025/plan.md`**, with the shared mechanics in `TASK-022/plan.md`.
> Where this file and those disagree, they win.

# TASK-025 — Judge: traceability

**Registry entry 7 of 12.**

## What this is part of

**Twelve agents are being made standalone, one at a time. This is entry 7.** Each is finished and independently checked before the next one begins.

**Read these first. They are the design, and they outrank anything in this task:**

- **The design** — `/home/lordwhitefire/Downloads/documentation-framework-review.md` — what this system is meant to be, and why.
- **The rules** — `agentic-frameworks/openspec/specs/roles-boundaries/spec.md` — how agents, their workspaces and their copies are meant to work.
- **The judges as a group** — the three verdict writers in `video-editing-methodology-framework/.opencode/agent/`, and the gate skill that spawns them in `mental-model-agent/.opencode/skills/mental-model-gates/`. **This judge's own workspace does not exist yet — building it is part of this task.**

**If anything here looks different from the design, the design is right and this task is wrong. Say so and stop rather than guessing.**

## What this agent is

One of three judges. Each answers exactly one question about a decision and writes one verdict, nothing more. **This one answers: does the work trace back to a specific line in the source the decision came from?** It may read the decision, the work log, the work report, and the actual edit. It may not read the framework or edit anything. It is a helper and carries no brain of its own.

## What must be true when this is done

**Two things.**

**1. It has a workspace of its own.** The three judges have none today. Every agent in this system has its own, because agents are standalone — a shared folder would be a place where three agents are related to each other, and that is exactly what this system is trying not to have. So each judge gets its own, and this task covers only this judge.

**2. Its copy is in the shared place.** Its copy currently sits inside the video framework. That is the wrong place.

## Constraints

- **Do not change the content of the agent file.** It is correct — a verdict writer, whose only power is writing its own verdict file. A copy, not an edit.
- **Do not reformat or re-wrap.** Exact means exact.
- **Do not leave a second copy anywhere.** Two copies drift apart and then nobody knows which is real.
- **Do not touch** the other two judges. They have their own tasks. Do not create their workspaces, do not copy their files, do not "tidy" them.
- **Do not copy the gate skill into this workspace.** It belongs to the mental model agent, which is the one that spawns judges. Three copies of it would drift apart.
- **Do not give this judge a brain.** It is a helper and carries none, on purpose.
- **Do not "improve" anything you notice.** Write it in your report and leave it alone.

## Behaviour to check afterwards

- The copy is byte-for-byte the live file, and loads and behaves the same.
- The workspace exists and holds this judge's own things.
- Exactly one copy of this agent's file exists anywhere in the project.
- The judge still answers one question and writes one verdict — nothing more.

## Checklist for your own report

- [ ] Copy exists in `agentic-frameworks/.opencode/agent/`
- [ ] Hash of the copy and the live file are identical
- [ ] No copy remains inside the video framework
- [ ] A search of the project finds exactly one copy
- [ ] This judge has its own workspace
- [ ] The workspace holds this judge's own things and nothing borrowed
- [ ] The file's content is unchanged
- [ ] The file still loads and behaves the same
- [ ] The other two judges were not touched
- [ ] No brain was added to it
- [ ] Anything you noticed and deliberately left alone is written down
