# TASK-021 — Mental model agent

**Registry entry 2 of 12.**

## What this is part of

**Twelve agents are being made standalone, one at a time. This is entry 2.** Each is finished and independently checked before the next one begins.

**Read these first. They are the design, and they outrank anything in this task:**

- **The design** — `/home/lordwhitefire/Downloads/documentation-framework-review.md` — what this system is meant to be, and why.
- **The rules** — `agentic-frameworks/openspec/specs/roles-boundaries/spec.md` — how agents, their workspaces and their copies are meant to work.
- **This agent's own files** — everything already in `mental-model-agent/`. They are correct and this task does not change them. Read them to understand what this agent is.

**If anything here looks different from the design, the design is right and this task is wrong. Say so and stop rather than guessing.**

## What this agent is

The mental model agent builds brains. It is given source material and turns it into an expert brain, using a four-step method and hidden judges to keep itself honest. It is a helper, not a real agent — it carries no brain of its own, because it is the one that makes them.

## What must be true when this is done

Every agent file has an exact copy in the one shared place. **For this agent specifically:** its copy is in the shared place, and not inside its own workspace.

Its file is already correct and must stay that way. It is short, names no other agent, points at its own gate skill, and loads in one way only.

## Constraints

- **Do not change the content of the agent file.** Exact copy.
- **Do not reformat or re-wrap.** An exact copy means exact.
- **Do not leave a second copy.** Two copies drift apart and then nobody knows which is real.
- **Do not touch** its gate skill, its workspace, its OpenSpec, or the four-step method. They are not part of this.
- **Do not add a brain to it.** It is a helper. It carries none, on purpose.
- **Do not "improve" anything you notice.** Write it in your report and leave it alone.

## Behaviour to check afterwards

- The copy is byte-for-byte the live file, and still loads and behaves the same.
- Exactly one copy exists anywhere in the project.
- Nothing that uses this agent can tell the difference before and after.

## Checklist for your own report

- [ ] Copy exists in `agentic-frameworks/.opencode/agent/`
- [ ] Hash of the copy and the live file are identical
- [ ] No copy remains inside `mental-model-agent/`
- [ ] A search of the project finds exactly one copy
- [ ] The file's content is unchanged
- [ ] The file still loads and behaves the same
- [ ] No brain was added to it
- [ ] Anything you noticed and deliberately left alone is written down
