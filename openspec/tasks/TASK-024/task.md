# TASK-024 — Architect

**Registry entry 5 of 12.**

## What this is part of

**Twelve agents are being made standalone, one at a time. This is entry 5.** Each is finished and independently checked before the next one begins.

**Read these first. They are the design, and they outrank anything in this task:**

- **The design** — `/home/lordwhitefire/Downloads/documentation-framework-review.md` — what this system is meant to be, and why.
- **The rules** — `agentic-frameworks/openspec/specs/roles-boundaries/spec.md` — how agents, their workspaces and their copies are meant to work.
- **This agent's own files** — everything already in `openspec-architect/`. They are correct and this task does not change them. Read them to understand what this agent is.

**If anything here looks different from the design, the design is right and this task is wrong. Say so and stop rather than guessing.**

## What this agent is

The Architect owns the system's intent. It decides what should exist, and it owns the plain architecture, the codified architecture, the planning artefacts and the reports. It is the only agent that makes those decisions. Other agents build; it designs.

It is one of the seven agents that carries a brain of its own.

## What must be true when this is done

**Two things, both settled. I have decided both; neither is a question for you.**

**1. A copy exists in the shared place.** It does not today. The live file is the truth it must match.

**2. The Architect can be used the same way as the other eleven.** Today it can be spawned directly but cannot be called in as a helper. Every other agent can do both. The whole system treats a standalone agent as one that can be run on its own *or* borrowed by another agent that needs it. The Architect is a standalone agent like the rest, so it gets the same two ways in, like the other eleven. This is a uniformity decision, not a preference — a single agent that cannot be borrowed is a hidden link in the wrong direction.

## Constraints

- **Do not change the content of the agent file.** Only the `mode` line changes, because the design requires it. Everything else in that file is correct and was fixed earlier.
- **Do not reformat, re-wrap, or restructure the file.** It is a large, carefully built file.
- **Do not leave a second copy anywhere.**
- **Do not touch** the brain, the boundaries skill, the workspace, or the OpenSpec. They are not part of this.
- **Do not "improve" anything you notice.** Write it in your report and leave it alone.

## Behaviour to check afterwards

- The copy is byte-for-byte the live file.
- The file can be spawned directly, and can also be called in as a helper by another agent that needs it.
- Exactly one copy exists anywhere in the project.
- Everything the file says it may do still holds true. Changing the mode must not make any claim in the file false.

## Checklist for your own report

- [ ] Copy exists in `agentic-frameworks/.opencode/agent/`
- [ ] Hash of the copy and the live file are identical
- [ ] A search of the project finds exactly one copy
- [ ] The only content change is the `mode` line
- [ ] It can be spawned directly
- [ ] It can also be called in as a helper
- [ ] Nothing in the file's text contradicts its new mode
- [ ] Anything you noticed and deliberately left alone is written down
