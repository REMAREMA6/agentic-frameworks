# TASK-029 — CBR agent

**Registry entry 11 of 12.**

## What this is part of

**Twelve agents are being made standalone, one at a time. This is entry 11.** Each is finished and independently checked before the next one begins.

**Read these first. They are the design, and they outrank anything in this task:**

- **The design** — `/home/lordwhitefire/Downloads/documentation-framework-review.md` — what this system is meant to be, and why.
- **The rules** — `agentic-frameworks/openspec/specs/roles-boundaries/spec.md` — how agents, their workspaces and their copies are meant to work.
- **This agent's own files** — everything already in `cbr/`, including the complete 256-line method at `cbr/openspec/working-procedures/cbr-error-learning.md`. **That method is the truth for this task.** Read it, and read what runs today, so you can see the difference.

**If anything here looks different from the design, the design is right and this task is wrong. Say so and stop rather than guessing.**

## What this agent is

The CBR agent keeps the case bank — solved errors recorded so the same mistake is not repeated. It looks errors up there when something goes wrong. It is a helper: it is not in the lookup path, the working agent looks cases up itself, and it is spawned by the video editing agent only after an error has failed three times and been solved with a verified fix. It carries no brain of its own.

Its copy is already in the shared place and is correct. **No copy work in this task.**

## What must be true when this is done

**Two things.**

**1. This agent stands on its own.** Today its working methods are read from the video framework. That is the wrong direction — two agents pointing at each other's folders, and if the video framework moves or is replaced, this agent breaks. Its own folder must hold everything it needs.

**2. Its error-lesson method is the full one, and it works anywhere.** What runs today is a short 64-line summary. The complete 256-line version exists and is unused. The full version is the one that must run. **And it must be a skill this agent can use in any workspace, not one baked into the video framework** — because errors get solved in every workspace, and a case bank is per workspace. A method that only works inside the video framework cannot record an error solved anywhere else.

## Constraints

- **Do not invent the method.** The complete 256-line version is the truth. A copy of it, organised as a skill. If parts of it are unclear, report that — do not fill the gap with something plausible.
- **Do not shorten it back down.** The point is that the full version runs.
- **Do not point at the video framework from anything this agent uses.** Its files must resolve inside its own folder.
- **Do not hardcode the method to one workspace.** It must work in any workspace, because that is where errors get solved.
- **Do not move, merge, or rewrite the case banks.** They belong to their own workspaces and are not part of this.
- **Do not change the content of the agent file.** Its copy is already correct and is not part of this task.
- **Do not "improve" anything you notice.** Write it in your report and leave it alone.

## Behaviour to check afterwards

- Nothing this agent uses reaches into the video framework.
- The full 256-line method is what runs — not the 64-line summary.
- The method works when used from a workspace that is not the video framework.
- Its copy is still in the shared place, exact and untouched.

## Checklist for your own report

- [ ] This agent's files resolve entirely inside its own folder
- [ ] Nothing it uses points at the video framework
- [ ] The full method is what runs, not the short summary
- [ ] The method is not tied to the video framework and works from another workspace
- [ ] The 256-line source is still on disk, unchanged
- [ ] Case banks were not moved, merged, or rewritten
- [ ] The agent file's copy is untouched and still exact
- [ ] Anything you noticed and deliberately left alone is written down
