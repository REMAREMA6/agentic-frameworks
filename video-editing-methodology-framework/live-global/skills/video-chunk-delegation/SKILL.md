---
name: video-chunk-delegation
description: "Split large work into chunks and dispatch each in a fresh session, with the 50% context checkpoint at the halfway mark. Use for long edits or any work too big for one context, or when a session is approaching its context limit."
---

# Chunk delegation — long work, fresh sessions, checkpoint at 50%

Long work does not fit in one context. This is how it is split so each piece runs clean.

**This is a skill, not a scheduler.** Nothing counts your tokens for you unless you ask it to.
You decide when to start a chunk and when to stop.

## The three rules

1. **The coordinator stays thin** — it holds the index, not the content.
2. **Fresh session per chunk** — a chunk that inherits the previous chunk's context is not
   isolated, and isolation is the whole point.
3. **Just-in-time context** — each chunk gets the minimum it needs to do its work, handed to it
   at dispatch, not pre-loaded.

## Token budget

| | Tokens |
|---|---|
| **Per chunk** | ~15–20k |
| **Session overhead** | ~8.15k |
| **Checkpoint** | at **50%** of the context limit |

Plan chunks against the *usable* budget, not the window size.

## The steps

**Step 0 — build the index.** Grep only. Do not read file contents to build the index; the index
is filenames and locations, and reading them is the first chunk's job.

**Step 1 — dispatch sequentially, one chunk at a time.** Re-locate each chunk's material when
the chunk starts. **Do not trust a remembered location** — re-find it, because a previous chunk
may have moved or rewritten it.

**Step 2 — progress lives in files, not in context.** Where each chunk got to is written down.
The coordinator reads that, not the chunks.

**Step 2.5 — the 50% checkpoint. Mandatory.** At the halfway mark, stop and record a checkpoint
with `video-checkpoint`. Check the mark with `video-checkpoint-50` when you are mid-edit and want a
number rather than a guess. Fill in the form at the end of this skill — **The checkpoint form**:
what is done so far, the real numbers against the plan, a re-estimate, and a decision —
**CONTINUE / SPLIT / STOP-AND-ASK.** A checkpoint must also carry the open declaration verbatim
(including any amendments — that is the scope in force), the next concrete action, and what is
already known not to need redoing. Write the result to `<workspace>/.opencode/checkpoint-state.md`
and **stop for the owner.** Resume with the next chunk only on the owner's word.

**Step 3 — dispatch order matters.** Sequential, one at a time. Parallel chunks that write to
the same material will corrupt each other.

## The five hardening rules

These close the leaks that let a "safe" plan drift past the ceiling. Keep them in every
application of this procedure.

1. **Index with a search primitive, never a full-file open.** "Read only the headings" is a
   permission slip — the agent can still open the file. **Name the tool** — a line-numbered
   search (`grep -n` or equivalent) — and forbid `view`/`cat`/`read`/full-file opens in the
   index step. Make the step **structurally incapable** of pulling bodies in.
2. **Never trust a stale line number — re-locate by heading text.** The index is built before
   any edits; every later chunk shifts lines. A recorded `file:line` is **where to look near**,
   never a coordinate to edit at.
3. **A prose budget is a request, not a cap.** If the harness supports a real per-session limit
   (max tokens / max turns / max tool-calls) on dispatch, **set it** — don't rely on wording. If
   it doesn't, cap behaviour instead (rule 4).
4. **Strict veto: uncertainty = leave it, don't widen the read.** With no hard cap, a chunk may
   read **only** the sections it was pointed to — no others, under any circumstance. If the
   match isn't clear from those alone, the item is **left unprocessed** and reported as
   unresolved. Opening additional sections is itself a violation, even if it might find a
   better answer: a slightly wrong "unresolved" is acceptable; a session that goes looking for
   more context is not.
5. **Estimate before you dispatch — never dispatch to find out.** Size the chunk first.

## Also

- A chunk that fails goes back to the owner; do not retry it blind.
- The checkpoint is not advisory — skipping it means the second half runs on an estimate that was
  never checked.
- Write progress as you go, not at the end. A session that dies mid-chunk must not lose the chunk.

## What the coordinator never does

The coordinator does not do the work, does not hold the content, and does not decide craft. It
indexes, dispatches, and tracks. Anything that requires the content belongs in a chunk.

## Never

- **Never dispatch two chunks that write the same material.**
- **Never skip Step 2.5.**
- **Never start the next chunk before the owner has answered the checkpoint.**
- **Never load a chunk's content into the coordinator.**

## The checkpoint form

This is the form, in full. Fill it in.

# Checkpoint-50 — Halfway fill-in template

A coordinator copies this file at the ~50% stop of a tiny-chunk job and fills it in. This is a template: fill in every labeled field and blank line with real numbers; do not invent anything.

## 1. What was done so far

one row per dispatched chunk so far; real token use = measured, never estimated at this point.

| chunk id | items processed | clean | flagged | unresolved | real token use |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |
|  |  |  |  |  |  |
|  |  |  |  |  |  |
|  |  |  |  |  |  |

## 2. Real numbers vs plan

planned items so far: ____   actual items so far: ____

planned tokens so far (half of the Step 1 total estimate): ____   actual tokens so far: ____

divergence (≤ / ≈ / > plan): ____

## 3. Re-estimate

observed rate — clean items per chunk: ____
observed rate — real tokens per chunk: ____
follow-ups the first half generated — flagged redos: ____
follow-ups the first half generated — unresolved retries: ____
remaining work re-estimated at the observed rate: ____ tokens

the observed rate comes from section 1's real numbers, never from the original hope.

## 4. Decision

Select one of the three outcomes, with what each means quoted from the tiny-chunk procedure:

- CONTINUE — re-estimate fits the original budget.
- SPLIT — chunks were denser than estimated — cut chunk size, or send flagged items first to a dedicated read-only pass.
- STOP-AND-ASK — the job's shape was wrong; a human must decide.

Selected outcome: ____

Revised chunk size: ____

Remainder fits remaining budget: ____ (yes/no)

a new chunk dispatches after this only if the re-estimate fits AND the revised chunk size is named.
