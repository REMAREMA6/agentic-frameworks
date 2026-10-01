---
description: Record a checkpoint so a long edit survives a context reset.
---

# video-checkpoint

Write a checkpoint before a context reset, a compaction, or a hand-off, so the work can be
picked up without re-deriving it. This is written guidance — a tool you run, not a watcher that
fires on its own.

## When to checkpoint

- the edit is too big for one context
- you are about to hand the work to another session
- a long deterministic step (a probe sweep, a render) is about to run

## What to write

A checkpoint file in the workspace, carrying:

1. **Where the work stands** — what is done, what is not.
2. **The open declaration**, verbatim, including any amendments. It is the scope in force.
3. **The next concrete action** — one, specific enough to start on cold.
4. **What is already known not to need redoing** — probed files, verdicts, failed approaches and
   why they failed. This is the part that saves the most.
5. **Anything unverified** — stated as unverified, not assumed.

## Rules

- A checkpoint is a **handoff**, not a completion. It never closes a declaration and never
  substitutes for a verdict.
- Do not summarise away the failed attempts. A later session that does not know which
  approaches were already ruled out will try them again.
- Do not write conclusions the evidence does not carry. If the last `video-validate` was a FAIL,
  the checkpoint says FAIL.

## After a reset

Read the checkpoint, then read the open declaration, then continue at the next concrete action.
`video-amend` before going beyond the declared scope — the scope in the checkpoint is the scope
that was in force when the work stopped.
