---
name: video-entry-file
description: Create or update a workspace entry file (ENTRY.md) — the owner's important notes for the video editing agent about a workspace. Use when the owner asks to create an entry file, add a note to ENTRY.md, or leave important workspace context for the agent; always ask the owner first.
metadata:
  generatedBy: "1.0.0"
---

# Entry file — the owner's notes for a workspace

## What an entry file is

An entry file (`ENTRY.md` at the workspace root) is the **owner's important
notes** for the agent about that workspace: the things the owner wants the
agent to know before it does anything else there — for example, "I changed X
here". It also carries enough identity to orient the agent: the workspace name
and a one-line purpose.

It is **not**:

- a catalogue of every mechanism in the workspace or the framework;
- a replacement for anything — it replaces nothing and duplicates nothing;
- the same thing as the build kit's own documents — those are a different thing;

Keep the file small. When it would grow into a full catalogue or a manual,
that is a signal to trim it back to the important notes only.

## The one rule: ask the owner first

- Name the exact workspace.
- **ASK THE OWNER FIRST.** Without the owner's approval, do nothing.
- Never create an entry file on your own, for the framework workspace, or for
  any unapproved workspace. No workspace gets an entry file automatically.

## Creating an entry file (only after the owner approves)

Minimal template — an identity line and dated owner notes:

```markdown
# <Workspace name>

Purpose: <one line — what this workspace is for>

## Owner's notes

- <date> — <short note the agent must know>
```

Steps:

1. Ask the owner, naming the exact workspace, and get explicit approval.
2. Declare a non-editing chore and write `ENTRY.md` at that workspace's root
   inside that chore.

## Updating an entry file (only after the owner approves)

Add a dated note; keep it short. Do not rewrite existing notes and do not let
the file grow into a catalogue or a manual.

## Why the write is governed

Writing an entry file is non-editing work, so the write happens **inside a
declared non-editing piece of work** (`video-declare-standard` → work →
`video-close` → the checking step). No separate carve-out is needed.