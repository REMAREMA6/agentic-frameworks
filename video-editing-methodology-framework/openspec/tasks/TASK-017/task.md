# TASK-017 — Tiny-chunk 50% checkpoint: estimation-based mid-chunk stop

## What and why

The tiny-chunk delegation procedure
(`openspec/working-procedures/tiny-chunk-delegation.md`) already enforces
estimate-before-dispatch (hardening rule 5): chunk size is arithmetic against
the index before any sub-agent runs. But after the dispatch, the chunk runs to
its ceiling — a wrong estimate is only discovered when the session compacts or
dies at the end, with no budget left to fix anything.

The owner's rule (2026-09-17): editing work is "completely too much" for the
current chunking. When a chunked job has spent ~50% of its planned token
budget, the coordinator must **stop**, look at what the first half actually
bought (real tokens per chunk, real clean/flagged/unresolved counts), write a
checkpoint document, **re-estimate the remaining work at the observed rate**
(not the hoped rate), and only then continue — with the revised chunk size.
Estimation-based, not a fixed wall: the checkpoint turns "we'll find out at
the end" into "we know now, while there is still budget to react."

The procedure's Step 2.5 section already exists in draft (added by the
Architect 2026-09-17). This task makes it real and proves it:

1. Verifies/refines the draft Step 2.5 so it is unambiguous and complete.
2. Gives the checkpoint a concrete **document template** (`checkpoint-50.md`
   shape) so any coordinator can fill it without inventing the format.
3. **Proves the three decision outcomes are operational** — CONTINUE / SPLIT /
   STOP-AND-ASK — by executing the checkpoint against a real-size sample job
   and recording the actual numbers, not just describing them.

**Mechanism mandate (owner-confirmed):** the 50% checkpoint is itself part of
the tiny-chunk mechanism — the builder SHALL apply it while working this task
(e.g. if this task's own file-writing work is delegated in chunks, run the
checkpoint at its halfway point and record the checkpoint document).

## What to change

**1. `openspec/working-procedures/tiny-chunk-delegation.md` — Step 2.5, refined
to final form:**

The existing draft section stays in spirit. Final form must make explicit:

- **When it fires**: after ~50% of the job's planned token budget is spent
  (sum of dispatched chunks' real token use ≈ half of the Step 1 total
  estimate). Example: 4 of 8 planned chunks, or ~62k of a ~124k job.
- **The stop**: no new chunk is dispatched until the checkpoint document is
  written. The checkpoint is a measurement with a written consequence, not a
  pause to think.
- **The checkpoint document** (`checkpoint-50.md`, in files, never in the
  coordinator's context) — must contain exactly four parts:
  1. **What was done so far** — per chunk: items processed, clean/flagged/
     unresolved, real token use.
  2. **Real numbers vs plan** — planned vs actual items and tokens so far.
  3. **Re-estimate** — remaining work at the *observed* rate (clean items per
     chunk, real tokens per chunk), including follow-ups the first half
     generated (flagged redos, unresolved retries).
  4. **Decision** — one of CONTINUE / SPLIT / STOP-AND-ASK, with the revised
     chunk size named when continuing/splitting.
- **The continuation rule**: a chunk dispatches after the checkpoint only if
  the re-estimate fits the remaining budget and names the revised chunk size.
- **Per job, not per chunk**: a job whose first half underran its estimate
  still checks at halfway, because a wrong estimate is caught when there is
  still budget to fix it.

**2. Checkpoint template.** Add to the procedure (or as a sibling file
`openspec/working-procedures/templates/checkpoint-50.md`) a fill-in template
with the four parts and blank lines for per-chunk rows. The template is the
thing a coordinator copies at the halfway point.

**3. One executed proof.** In the implementation report, show a **real
checkpoint run**: take a real-size sample job (e.g. the mental-model wiring
job shape from TASK-012, or a representative subset of a past chunked task),
run the first half under the procedure's rules, write its actual
`checkpoint-50.md` with real numbers, and record the re-estimate + decision.
This is the evidence that the three outcomes are operational, not literary.
A dry-run simulation is acceptable if it uses real token counts and real
per-chunk results; a fictional "example" with invented numbers is not.

## Benchmarks

- **B1** — After this change, when the coordinator of a chunked job has spent
  ~50% of the planned token budget, the procedure says it MUST stop and write a
  `checkpoint-50.md` before any further chunk dispatches, and the procedure text
  states the stop explicitly (not implied).
- **B2** — After this change, when a reader opens
  `openspec/working-procedures/tiny-chunk-delegation.md`, Step 2.5 names the
  four checkpoint parts (done so far / real vs plan / re-estimate / decision)
  and the three decision outcomes (CONTINUE / SPLIT / STOP-AND-ASK) with what
  each means, and states the continuation rule (re-estimate must fit + revised
  chunk size named).
- **B3** — After this change, when a coordinator needs the checkpoint format,
  a fill-in template exists (in the procedure or the sibling template file)
  covering all four parts so no format has to be invented.
- **B4** — After this change, when someone reads the implementation report,
  it contains an executed checkpoint run with real numbers: a real first-half
  chunk record, a real `checkpoint-50.md` produced from it, and a real
  re-estimate + decision (CONTINUE, SPLIT, or STOP-AND-ASK) — not a fictional
  example.
- **B5** — After this change, when the owner reads the section, it is in plain
  language a smart newcomer can follow, consistent with the rest of the
  procedure (same terms: chunk, budget, coordinator, sub-agent, veto).

## Scope

- Change the procedure file (and add the template) only.
- Do NOT touch: the decision-gate plugin, the specs, the ontology/mental model,
  any tools, any other working procedure, or any built artifact from previous
  tasks.
- The registry entry `TINY-CHUNK 50% CHECKPOINT` stays UNCHECKED until the
  work is confirmed in moment three.