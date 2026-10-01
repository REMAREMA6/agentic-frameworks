# Plan — Make the CBR and Decision agent files visible, rename the Decision one

**Written in simple terms on the owner's instruction.** Build kits must not hide things. The live
global hides files on purpose, because OpenCode needs it that way to load them. The build kit is for
a human to read, so the same file must also exist somewhere you can see it.

**We are not building the CBR or Decision agent now.** This is only about putting the file where you
can see it, and fixing one wrong name. No engine. No skills. No other folders.

---

## Why this is being done

Two problems, both found by reading the files:

1. **The CBR and Decision files are hidden.** They sit in dot-folders, so you cannot see them when
   you open the build kit folder. The v10 plan says the kit keeps a plain visible copy.
2. **The Decision file has the wrong name.** Every skill now says **Decision agent**, but the file is
   called `decision-subagent.md`. The name does not match. The CBR file was already fixed this way
   earlier — it is called `cbr-agent.md`.

---

## The rule this follows

From `/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md`, lines 45 to 49:

> The mirror and the live global are not byte-identical, on purpose … the live global may be hidden
> per platform convention while the mirror keeps a plainly-named, visible copy for a human to read.
> Compare the two by content and intent, not by diffing paths.

In plain words: the hidden live copy stays where it is, because that is what makes it work. We add a
visible copy beside it in the build kit. Both hold the same words.

---

## The two visible paths

```
/home/lordwhitefire/agentic-frameworks/cbr/cbr-agent.md
/home/lordwhitefire/agentic-frameworks/decision/decision-agent.md
```

## The live copies, which stay hidden and keep working

```
/home/lordwhitefire/.config/opencode/agent/cbr-agent.md
/home/lordwhitefire/.config/opencode/agent/decision-agent.md      <- renamed from decision-subagent.md
```

---

## The steps

1. **CBR — make it visible.** Copy the live file to the visible path. Same name, same words, nothing
   changed. `cp` is enough.
2. **Decision — rename in the live global.** Rename `decision-subagent.md` to `decision-agent.md`.
3. **Decision — fix the name inside the file.** Change the words so the file calls itself
   **Decision agent**, the same name the skills use. This is an owner's decision and it is part of
   this plan. The exact spots are listed below under "The name mismatch, fixed".
4. **Decision — make it visible.** Copy the renamed and corrected live file to the visible path.
5. **Delete the old name.** Remove `decision-subagent.md`. This happens **after** steps 2, 3 and 4, so
   the Decision agent is never missing. If anything fails, stop and put the old name back.
6. **Nothing else changes.** The live CBR file is not touched. No skills are edited. Nothing inside
   any `openspec/` folder is renamed, moved, or edited.

---

## The name mismatch, fixed

Renaming the file is only half the job. The file still described itself as "Decision sub-agent"
after the rename, so the file and the skills would still disagree. The words are corrected too.

Three spots inside `decision-agent.md`:

| Spot | Now | Becomes |
|---|---|---|
| Frontmatter `description`, opening | "The Decision sub-agent — the generic decision consultant…" | "The Decision agent — the generic decision consultant…" |
| Frontmatter `description`, mid | "it spawns the Decision sub-agent, hands over the whole package" | "it spawns the Decision agent, hands over the whole package" |
| Frontmatter `description`, mid | "The Decision sub-agent consults the relevant framework…" | "The Decision agent consults the relevant framework…" |
| Opening line | "You are the **Decision sub-agent**" | "You are the **Decision agent**" |
| The rule it enforces | "Only the Decision sub-agent consults frameworks and mental models" | "Only the Decision agent consults frameworks and mental models" |

Five spots in total. One word **"sub-agent"** is deliberately left in place, at the end of the
description: *"Usable as a sub-agent or as a primary agent."* That sentence names the two ways the
agent can be **run**, not the agent's name. It is not a name mismatch and stays.

This is what was already done for CBR: its text now reads "The CBR agent". The two agents are left
in the same shape.

**The file's job does not change.** It stays a reader, a reasoner, and the recorder of one decision
artifact. Only the words naming it change. No rule, permission, or behaviour is altered. The
permission block is left exactly as it is, because that is the read-only design the agent depends on.

---

## What is deliberately not done

| Thing | Why not |
|---|---|
| Build the CBR or Decision agent | Owner said not now |
| Add `engine/` or `data-workspace/` to either folder | Neither agent has a live engine yet, so there is nothing to copy |
| Make the two hidden Decision skills visible | Not part of this work |
| Touch any `openspec/` file | Standing rule: architecture is not renamed or edited by this work |

---

## How we will know it worked

1. Both visible files exist at the two paths above.
2. `cmp` says each visible file is identical to its live copy.
3. `find . -name 'decision-subagent.md'` finds **no** identity file. Copies inside `openspec/`
   folders are architecture and are allowed to stay.
4. The CBR file still exists in both places with the same name.
5. The Decision agent still loads. Its name is now `decision-agent`, taken from the file name.
6. `grep 'Decision sub-agent' decision-agent.md` returns **nothing**. The file no longer calls
   itself by the old name. The one surviving "sub-agent" is the sentence about how the agent can be
   run, and that is correct.
7. The permission block is unchanged. The agent is still read-only apart from its one decision
   artifact.
8. No `openspec/` file was changed.
