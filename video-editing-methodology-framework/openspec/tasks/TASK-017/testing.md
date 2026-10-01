# TASK-017 — Testing: Tiny-chunk 50% checkpoint

This is the testing task for TASK-017. It is written to be handed to a separate
tester session that did not do the building. The tester runs a fresh checkout /
clean go, executes the checks below, records evidence, and reports PASS/FAIL per
check with the evidence named.

The tester must not modify any built artifact. Record all evidence, then produce
the testing report.

## What was built (scope of this test)

TASK-017 makes the tiny-chunk 50% checkpoint real in
`openspec/working-procedures/tiny-chunk-delegation.md` (Step 2.5, refined to
final form with a fill-in checkpoint template — either inline or in a sibling
template file under `openspec/working-procedures/templates/`), and proves the
checkpoint by executing it once against a real-size sample job and recording
the real numbers in the implementation report.

The checkpoint rule: when a chunked job has spent ~50% of its planned token
budget, the coordinator stops, writes a `checkpoint-50.md` (what was done so
far / real numbers vs plan / re-estimate at the observed rate / decision
CONTINUE | SPLIT | STOP-AND-ASK), and dispatches further chunks only after the
re-estimate fits and names a revised chunk size.

## Checks

### C1 — Step 2.5 exists in final form

- Read `openspec/working-procedures/tiny-chunk-delegation.md`.
- Step 2.5 (or an equivalent clearly-named checkpoint step) exists and states
  the stop explicitly: at ~50% of the job's planned token budget, the
  coordinator MUST stop and write a checkpoint document before any further
  chunk dispatches.
- The four checkpoint parts are named: (1) what was done so far per chunk,
  (2) real numbers vs plan, (3) re-estimate at the observed rate, (4) decision.
- The three decision outcomes are named with what each means: CONTINUE /
  SPLIT / STOP-AND-ASK.
- The continuation rule is stated: a chunk dispatches after the checkpoint only
  if the re-estimate fits the remaining budget and names the revised chunk size.

### C2 — Checkpoint document template exists and is fillable

- A fill-in template exists (inline in the procedure or in a sibling file, e.g.
  `openspec/working-procedures/templates/checkpoint-50.md`).
- The template covers all four parts (done so far / real vs plan / re-estimate /
  decision) so a coordinator can copy it and fill it without inventing format.
- The template is consistent with the procedure's terms (chunk, budget,
  coordinator, sub-agent).

### C3 — Executed proof in the implementation report

- The implementation report contains a real checkpoint run with real numbers:
  - a real first-half chunk record (per-chunk items, clean/flagged/unresolved,
    real token use), and
  - a real `checkpoint-50.md` produced from it, and
  - a real re-estimate + decision (one of CONTINUE / SPLIT / STOP-AND-ASK)
    computed from the observed rate.
- A fictional "example" with invented numbers FAILS this check. A dry-run or
  simulation is acceptable only if the token counts and per-chunk results are
  real (from the sample job actually run), not fabricated.

### C4 — Benchmarks B1–B5

- **B1** — the procedure says the stop is MUST (explicit), at ~50% of planned
  budget, before further dispatches.
- **B2** — the four parts and three decision outcomes are named, and the
  continuation rule is stated.
- **B3** — the fill-in template exists covering all four parts.
- **B4** — the implementation report shows an executed checkpoint run with real
  numbers, not a fictional example.
- **B5** — the section reads plainly, in the same language as the rest of the
  procedure (chunk, budget, coordinator, sub-agent, veto).

### C5 — Scope held

- Only `openspec/working-procedures/tiny-chunk-delegation.md` (and the template
  sibling file, if used) changed.
- No change to: the decision-gate plugin, the specs, the ontology/mental model,
  any tool, any other working procedure, any built artifact from earlier tasks.
- The registry entry `TINY-CHUNK 50% CHECKPOINT` in `openspec/tasks-registry.md`
  is still UNCHECKED (ticking is architect's moment-three work, not the
  builder's).

### C6 — Mechanism discipline (the task used the checkpoint itself if chunked)

- If the builder delegated this task's own file-writing in chunks, a checkpoint
  was performed at the halfway point and its document is present in the evidence
  (per the mechanism mandate in task.md).
- If the builder did NOT delegate in chunks (the work fit one session), the
  report says so and that is acceptable — the mandate applies when chunking
  is used, not as a forced exercise.

## Reporting

Report per check: PASS or FAIL with the evidence named (file + line/region,
or the evidence path). Then give an overall verdict. Do not modify any built
artifact.