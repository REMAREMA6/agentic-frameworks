# TASK-023 — Software assurance agent

**Registry entry 4 of 12.**

## What this is part of

**Twelve agents are being made standalone, one at a time. This is entry 4.** Each is finished and independently checked before the next one begins.

**Read these first. They are the design, and they outrank anything in this task:**

- **The design** — `/home/lordwhitefire/Downloads/documentation-framework-review.md` — what this system is meant to be, and why.
- **The rules** — `agentic-frameworks/openspec/specs/roles-boundaries/spec.md` — how agents, their workspaces and their copies are meant to work.
- **This agent's own files** — everything already in `software-assurance/`. They are correct and this task does not change them. Read them to understand what this agent is.

**If anything here looks different from the design, the design is right and this task is wrong. Say so and stop rather than guessing.**

## What this agent is

The software assurance agent tests work. It reasons about software from established testing methods rather than guessing, and it works through a deterministic gate. It is one of the seven agents that carries a brain of its own.

## What must be true when this is done

Every agent file has an exact copy in the one shared place. **For this agent specifically:** a copy exists there. It does not exist today, and the live file is the truth it must match.

Its folder and its file are otherwise correct. The file is short, names no other agent, and works as a plain standalone agent.

## Constraints

- **Do not invent content.** The live file is the source of truth. A copy means a copy, not a rewrite that happens to say the same thing.
- **Do not reformat or re-wrap.** Exact means exact.
- **Do not leave a second copy anywhere.**
- **Do not touch** its brain, its testing method, its gate, or its workspace. They are not part of this.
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
- [ ] Anything you noticed and deliberately left alone is written down
