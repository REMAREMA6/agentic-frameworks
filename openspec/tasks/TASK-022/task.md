> **SUPERSEDED — 2026-10-02. Do not build from this file.**
> This file is dated 2026-09-28 and describes a retired arrangement: it calls the Decision agent
> "entry 3 of 12" and points at a design document that is no longer the plan of record. It is kept
> for the record of what was believed then, and nothing in it is current.
>
> **The current plan is `TASK-022/plan.md`.** Where this file and that one disagree, the plan wins.

# TASK-022 — Decision agent

**Registry entry 3 of 12.**

## What this is part of

**Twelve agents are being made standalone, one at a time. This is entry 3.** Each is finished and independently checked before the next one begins.

**Read these first. They are the design, and they outrank anything in this task:**

- **The design** — `/home/lordwhitefire/Downloads/documentation-framework-review.md` — what this system is meant to be, and why.
- **The rules** — `agentic-frameworks/openspec/specs/roles-boundaries/spec.md` — how agents, their workspaces and their copies are meant to work.
- **This agent's own files** — everything already in `decision/`. They are correct and this task does not change them. Read them to understand what this agent is.

**If anything here looks different from the design, the design is right and this task is wrong. Say so and stop rather than guessing.**

## What this agent is

The Decision agent is the consultant. When an agent faces a decision it does not make it itself — it hands the whole package to this agent, which consults the relevant brains and hands the decision back. It is a helper and carries no brain of its own, because it reads everyone else's.

## What must be true when this is done

Every agent file has an exact copy in the one shared place. **For this agent specifically:** a copy exists there. It does not exist today, and the live file is the truth it must match.

Its file is already correct and must stay that way: it names no other agent, and it works as a plain standalone agent.

## Constraints

- **Do not invent content.** The live file is the source of truth. A copy means a copy, not a reconstruction, a summary, or a fresh write that happens to say the same thing.
- **Do not reformat or re-wrap.** Exact means exact.
- **Do not leave a second copy anywhere.**
- **Do not add a brain to it.** It is a helper and reads others' brains. It owns none, on purpose.
- **Do not touch** its workspace, its OpenSpec, or its decision artifact habit. They are not part of this.
- **Do not "improve" anything you notice.** Write it in your report and leave it alone.

## Behaviour to check afterwards

- The copy is byte-for-byte the live file, and loads and behaves the same.
- Exactly one copy exists anywhere in the project.
- Nothing that uses this agent can tell the difference before and after.

## Checklist for your own report

- [ ] Copy exists in `agentic-frameworks/.opencode/agent/`
- [ ] Hash of the copy and the live file are identical
- [ ] A search of the project finds exactly one copy
- [ ] The file's content is unchanged
- [ ] The file still loads and behaves the same
- [ ] No brain was added to it
- [ ] Anything you noticed and deliberately left alone is written down
