# TASK-028 — Video editing agent

**Registry entry 10 of 12.**

## What this is part of

**Twelve agents are being made standalone, one at a time. This is entry 10.** Each is finished and independently checked before the next one begins.

**Read these first. They are the design, and they outrank anything in this task:**

- **The design** — `/home/lordwhitefire/Downloads/documentation-framework-review.md` — what this system is meant to be, and why.
- **The rules** — `agentic-frameworks/openspec/specs/roles-boundaries/spec.md` — how agents, their workspaces and their copies are meant to work.
- **This agent's own framework** — everything in `video-editing-methodology-framework/`. The conversion of its source documents into skills was deliberate and finished, and this task does not undo it. Read the skills to understand what this agent is and what it is told to open.

**If anything here looks different from the design, the design is right and this task is wrong. Say so and stop rather than guessing.**

## What this agent is

The video editing agent is the junior editor. It probes media, hands the facts to the Decision agent, receives the edit directive, and executes. It does not deliberate on craft — that is the Decision agent's job. It does the work like a junior following a senior's instruction. It is one of the seven agents that carries a brain of its own, and it is the largest of them.

## What must be true when this is done

**Two things.**

**1. Its copy is in the shared place.** It currently sits inside the video framework. That is the wrong place.

**2. Every path in its own instruction files points at something that exists.** Right now **17 paths point at a folder that is not there.** The files were written against a location the framework used to live at, and it has since moved one level deeper. So the instructions tell the agent to go and read files that are not there. An agent told to read something that does not exist stops. This is the difference between an agent that works and one that stalls halfway.

## Constraints

- **Do not change the content of the agent file.** It is correct. A copy, not an edit.
- **Do not reformat or re-wrap.** Exact means exact.
- **Do not leave a second copy anywhere.** Two copies drift apart and then nobody knows which is real.
- **Do not restructure, rename, or merge the framework's skills.** Fix the paths, not the structure. The conversion into skills was deliberate and finished.
- **Do not delete or rewrite a source document** to make a path work. If a path points at something that genuinely does not exist, that is a different problem — report it, do not invent a file.
- **Do not break the framework's own tools.** They must still run afterwards.
- **Do not "improve" anything you notice.** Write it in your report and leave it alone.

## Behaviour to check afterwards

- The copy is byte-for-byte the live file.
- **Every** path in **every** instruction file in the framework resolves to something real. Not the 17 that were reported — all of them. Look for others.
- The framework's tools still run.
- An agent following the instructions can actually get to every file it is told to read.

## Checklist for your own report

- [ ] Copy exists in `agentic-frameworks/.opencode/agent/`
- [ ] Hash of the copy and the live file are identical
- [ ] No copy remains inside the video framework
- [ ] A search of the project finds exactly one copy
- [ ] Every path in every instruction file resolves to a real file
- [ ] No path still points at the old location
- [ ] No file was invented, deleted, or restructured to make a path work
- [ ] The framework's tools still run
- [ ] The file's content is unchanged
- [ ] Anything you noticed and deliberately left alone is written down
