# Working procedure — tiny-chunk delegation (fresh-session isolation)

## When this applies

Whenever a task must process a large amount of material (many files, many patterns,
a big knowledge base, a long list of items) through agents, and the work risks drowning
a single agent's context window. Use this whenever the coordinator's job is to
transform/classify/link a large corpus item by item.

**Known failure this prevents:** an agent is given too much material at once, burns
60–70% of its context just reading and reasoning, then hits compaction (memory
squeezed) before it does the actual work. Compaction = forgetting = worthless report.
The rule: no agent ever approaches compaction.

## The three rules

1. **The coordinator stays thin.** It never reads the raw material, never holds it in
   its context. It only ever holds: the chunk plan (tiny), one dispatch instruction
   (tiny), and short per-chunk summaries (tiny). It dispatches, collects, moves on.
2. **Fresh session per chunk.** Each chunk is executed by a sub-agent in its own fresh
   session. After it reports, its context is discarded — nothing carries forward to the
   next chunk. No accumulation, no forgetting.
3. **Just-in-time context.** Give the sub-agent only what THIS chunk needs, pre-sliced:
   the few items to process (inline, or by exact line range) plus the few reference
   sections relevant to those items. Never point it at the whole corpus.

## Token budget (the ceiling)

Every sub-agent call must be self-contained at roughly **15–20k total context**, so that:

| What | Tokens |
|---|---|
| System prompt (agent definition) | ~3,000 |
| Chunk instruction (budget + rules + expected output shape) | ~1,000 |
| The items to process (inline) | ~1,000 |
| The reference cheat sheet (headings + line numbers) | ~150 |
| The 1–3 reference sections actually read (by line range) | ~1–2,000 |
| Reasoning + work + report | ~4,000 |
| **Total before report** | **~10–12,000** |

Comfortably inside the window: the sub-agent reasons at ~20–30%, works, reports, done —
before compaction ever triggers. If a chunk's material would exceed the budget, cut the
chunk smaller (fewer items per chunk).

## Procedure

### Step 0 — Prep the index (run once, tiny, headings-only)

Dispatch ONE read-only session (e.g. the explore agent) to build a lightweight
identifier index of the corpus. **The only extraction tool allowed is a line-numbered
search** (`grep -n '<heading pattern>' <file>` or the harness's equivalent that returns
matches with line numbers). No full-file open is permitted in this step — that makes
pulling in bodies structurally impossible, not merely discouraged.

1. Extract item headings only: ID + title + file + start line for every item.
2. Extract the reference headings only: section headings + line numbers, plus named
   entries by heading.
3. Save to an index file and a cheat-sheet file. Both are pointers, not authorities.

This session is ~5–7k and cannot compact.

### Step 1 — Dispatch chunks, one at a time, fully sequential

Chunk size is set by **estimate-then-split against the index before dispatch**
(hardening rules 3 and 5) — never by a flat item count; ~8–10 items is only a starting
appetite that the arithmetic may shrink. For each chunk:

1. **Pointers** — the item IDs and file:line ranges for this chunk (from the index),
   as a starting point to search near.
2. **Locate, don't trust** — line numbers go stale the moment an earlier chunk inserts
   a line and shifts everything below. Before editing, the sub-agent MUST re-locate each
   item by searching its heading text in the CURRENT file (e.g. `grep -n '### P031'`).
   Never edit at a raw line number without re-locating. Chunks editing one file run
   strictly sequentially, so each search reflects every prior chunk's edits.
3. **Cheat sheet inline** — the reference headings + line numbers (~150 tokens).
4. **The instruction** — do X for each item, write the result to file Y, report back
   one paragraph.
5. **Budget hint** — "your budget is ~15–20k tokens; finish and report, don't roam."
6. **Write target** — after re-locating (per 2), verified against current file state,
   plus the one-line progress append.

The sub-agent works, writes its result, appends its one-line summary, reports back a
short paragraph. **Session ends, context discarded.**

### Step 2 — Track progress in FILES, never in context

After each chunk, append a one-line summary to a progress file, and append the chunk's
results to the accumulated output record (e.g. item → decision → reference:line). The
record is BUILT UP chunk by chunk — nobody ever reads the whole thing at once. The
coordinator's context never grows with the work.

### Step 2.5 — The 50% checkpoint (mandatory per job, not per chunk)

After **half the planned token budget** for the job is spent, the coordinator
STOPS — not to rest, but because half the money is gone and it is time to look
at what that half actually bought **before** spending the rest. This is
estimation-based, not a wall: the stop turns "we'll find out at the end" into
"we know now."

1. **When it fires.** Sum the real token use of the dispatched chunks so far.
   When it reaches ~50% of the total estimate made in Step 1 (e.g. 4 of 8
   planned chunks, or ~62k of a ~124k job), the coordinator MUST stop: no
   further chunk is dispatched until the checkpoint document below is written.
2. **Write the checkpoint document** to files, never in the coordinator's
   context. Name it `checkpoint-50.md`. It has exactly four parts:
   - **What was done so far** — per chunk: items processed, clean/flagged/
     unresolved, real token use.
   - **Real numbers vs plan** — planned vs actual items and tokens so far.
   - **Re-estimate** — the remaining work at the *observed* rate (real clean
     items per chunk, real tokens per chunk), NOT the hoped rate. Include
     follow-ups the first half generated (flagged redos, unresolved retries).
   - **Decision** — one of: **CONTINUE** (the re-estimate fits the original
     budget), **SPLIT** (chunks were denser than estimated — cut the chunk
     size, or send the flagged items first to a dedicated read-only pass), or
     **STOP-AND-ASK** (the job's shape was wrong; a human must decide).
3. **Continue only after the re-estimate fits.** A new chunk dispatches after
   the checkpoint ONLY if the re-estimate fits the remaining budget AND names
   the revised chunk size. A checkpoint is a measurement with a written
   consequence, not a pause to think.

The checkpoint is mandatory **per job**, not per chunk: a job whose first half
underran its estimate still checks its numbers at the halfway point, because a
wrong estimate is caught when there is still budget left to fix it.

The canonical fill-in format is the sibling template file
`openspec/working-procedures/templates/checkpoint-50.md` — the coordinator
copies it at the halfway point.

### Step 3 — Dispatch order rules

- **Sequential only within one shared file target.** Two sub-agents never edit the same
  file at the same time. Chunks that write to the same file MUST run one at a time.
  (Parallelism is only safe for chunks that write to disjoint targets.)

## Hardening rules (learned 2026-09-12 — TASK-012 review)

These five guards close the leaks that let a "safe" plan drift past the ceiling. Keep
them in every application of this procedure.

1. **Index with a search primitive, never a full-file open.** "Read only the headings"
   is a permission slip; the agent can still open the file. Name the tool — a
   line-numbered search (`grep -n` or equivalent) — and forbid `view`/`cat`/`read`/
   full-file opens in the index step. Make the step structurally incapable of pulling
   bodies in.
2. **Never trust a stale line number — re-locate by heading text.** The index is built
   before any edits; every later chunk shifts lines. A recorded `file:line` is where to
   *look near*, never a coordinate to edit at. Every sub-agent re-locates its item by
   heading search in the current file state first.
3. **A prose budget is a request, not a cap.** If the harness supports a real
   per-session limit (max tokens / max turns / max tool-calls) on sub-agent dispatch,
   SET IT — don't rely on the packet's wording. If it doesn't, cap behaviour instead
   (rule 4).
4. **Strict veto: uncertainty = leave it, don't widen the read.** When the harness has
   no hard cap, the sub-agent may read ONLY the reference sections it was pointed to —
   no others, under any circumstance. If the match isn't clear from those alone, the
   item is left unprocessed (reported as unresolved), not researched further. Opening
   additional sections beyond the packet is itself a violation, even if it "might" find
   a better answer: a slightly wrong "unresolved" is acceptable; a session that goes
   looking for more context is not.
5. **Estimate before you dispatch — never dispatch to find out.** Chunk size is
   arithmetic against the index, not a flat item count; files with longer items need
   smaller chunks. The fixed per-chunk overhead is real and large — system prompt ~3k +
   instruction ~1k + cheat sheet ~150 + report back ~4k ≈ **8.15k before any content**.
   For a candidate slice: sum its estimated size from item start/end lines in the index
   (~7–8 tokens per line), add the ~8.15k overhead, and keep the total comfortably
   under ~15–18k (margin for the reference reads). Over it → halve the slice and
   re-sum; repeat until it fits. Do this before every dispatch, not as a live trial
   run — a chunk that turns out too big mid-session means the pre-check was skipped,
   not something to fix by adjusting mid-session.

## What the coordinator never does

- Never reads/holds the raw corpus in its own context.
- Never lets any sub-agent "explore" the whole corpus to find its own material — the
  packet already contains everything the chunk needs (roaming burns context and turns
  a 15k job into a compaction casualty).
- Never accepts a sub-agent's long report — summaries are capped (one paragraph / ~1–2k).

## Related

- Openspec change `decision-governance-enforcement` builds the enforcement layer whose
  decision-gate stops an agent before acting; this procedure is the execution-side
  discipline that keeps every delegated job inside a single comfortable context.
- Mental-model family tasks (TASK-011, TASK-011-RECON, TASK-011-RECON-V2, TASK-012)
  follow the coordinator-only law; this procedure is how that law is executed safely.