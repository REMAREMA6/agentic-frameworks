# TASK-017 — chunk progress log (the job is TASK-017's own deliverable writing)

Mechanism: tiny-chunk delegation (`openspec/working-procedures/tiny-chunk-delegation.md`),
owned by the coordinator. Each chunk = one fresh sub-agent session, ~15–20k ceiling,
sequential. Progress tracked here, never in the coordinator's context. The job under
test IS this task's own file-writing work (mechanism mandate, task.md): the 50%
checkpoint is applied to the job that builds the 50% checkpoint.

## Index (Step 0, from line-numbered search — 2026-09-17)

| # | file | lines |
|---|------|-------|
| 1 | openspec/working-procedures/tiny-chunk-delegation.md | 180 (Step 2.5 draft at 92–122) |
| 2 | openspec/working-procedures/templates/checkpoint-50.md (NEW) | ~40 |
| 3 | openspec/tasks/TASK-017/implementation-report.md (NEW) | ~80 |
| 4 | openspec/tasks/TASK-017/checkpoint-50.md (NEW, coordinator-written at the stop) | ~45 |

## Step 1 — Estimate before dispatch (hardening rule 5, arithmetic against the index)

Per-chunk economics from the procedure's Token budget table: system ~3k + instruction
~1k + cheat sheet ~150 + report ~4k ≈ **8.15k fixed overhead** before content.

| Chunk | work | planned tokens | why |
|-------|------|----------------|-----|
| C1 | refine Step 2.5 to final form (edit procedure) | ~13k | 8.15k overhead + read target (180-line file ≈ 3k) + edit/reason ~2k |
| C2 | create template checkpoint-50.md | ~10k | 8.15k overhead + draft content ~1.5k |
| C3 | write implementation-report.md (reads checkpoint + procedure + template) | ~23k | 8.15k overhead + reads ~4k + report body ~5k + reason ~6k |
| total | | ~46k | continued job, not part of the pre-stop plan |

**Planned total ≈ 46k.** The stop fires after C1+C2 (≈23k planned ≈ 50%) — the job
is sized so the first half and second half are comparable.

## Chunk log

(append one line per chunk; coordinator never holds details)
- C1 dispatched (refine Step 2.5) → DONE: 1 item, 1 clean, 0 flagged, 0 unresolved (report in /tmp/opencode/task017/C1.report.txt)
- C2 dispatched (create template) → DONE: 1 item, 1 clean, 0 flagged, 0 unresolved (report in /tmp/opencode/task017/C2.report.txt) — this is the ~50% point; COORDINATOR STOPS, checkpoint-50.md follows (measure first)
- CHECKPOINT: /tmp/opencode/task017/measure.txt → openspec/tasks/TASK-017/checkpoint-50.md written below → DECISION CONTINUE, revised chunk size = C3 stays one chunk (name it)
- C3 dispatched after checkpoint (re-estimate ~8.3k fits; revised chunk size 1) → DONE: 1 item, 1 clean, 0 flagged, 0 unresolved. C3 actual real spend 4,281 (packet 968 + report 313 + system 3,000) — underran the ~8.3k re-estimate too; the checkpoint CONTINUE was the right call. Total job real spend ≈ 12,641 (8,360 first half + 4,281 second half) vs 46k planned.
- VERIFY (coordinator, read-only): Step 2.5 in final form (six points + template pointer, tiny-chunk-delegation.md:92–127); template covers all four parts (templates/checkpoint-50.md); checkpoint-50.md filled with real numbers; implementation-report.md covers B1–B5, executed run, scope held; only procedure + template (and TASK-017 evidence files) changed — tasks-registry.md/framework-repomix-nokb.txt/route-file.md are pre-existing and untouched; registry entry `TINY-CHUNK 50% CHECKPOINT` still UNCHECKED. Job closed.

## Real token measuring convention (recorded once, used for all numbers below)

`tokens = ceil(chars / 4)` applied to the REAL text of each dispatch packet,
reference material, and returned report (files saved under `/tmp/opencode/task017/`,
bytes counted with `wc -m`). Chunk real spend = 3k system constant (procedure's token
table) + packet tokens + report tokens. Every number is reproducible from the saved
packet/report files plus the procedure text.