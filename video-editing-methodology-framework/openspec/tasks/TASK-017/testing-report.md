# TASK-017 Testing Report — Tiny-chunk 50% checkpoint

- Run ID: TASK-017-testing-run
- Tester: separate verification session (fresh read; did not build this task)
- Date: 2026-09-17
- Evidence:
  - `openspec/working-procedures/tiny-chunk-delegation.md` (Step 2.5, lines 92–127)
  - `openspec/working-procedures/templates/checkpoint-50.md` (template)
  - `openspec/tasks/TASK-017/implementation-report.md`
  - `openspec/tasks/TASK-017/checkpoint-50.md` (executed checkpoint doc)
  - `openspec/tasks/TASK-017/chunk-progress.md` (chunk log + measuring convention)
  - `/tmp/opencode/task017/` (real dispatch packets + returned reports, `wc -m` countable)

## Verdict

**PASS** — C1–C6 all PASS, no defects found.

| Check | Verdict | Summary |
|---|---|---|
| C1 Step 2.5 exists in final form | **PASS** | `tiny-chunk-delegation.md:92–127`. Explicit MUST-stop: at ~50% of the Step 1 planned budget the coordinator MUST stop, no further chunk dispatches until the checkpoint doc is written (100–103). Four parts named (what was done / real vs plan / re-estimate / decision, 105–115). Three outcomes with meanings (CONTINUE / SPLIT / STOP-AND-ASK, 112–115). Continuation rule: dispatch only if the re-estimate fits the remaining budget AND names the revised chunk size (116–119). |
| C2 template exists, fillable, consistent | **PASS** | Sibling `openspec/working-procedures/templates/checkpoint-50.md` (48 lines). All four parts with blank table rows / `____` fields to fill; uses the procedure's own terms (coordinator, chunk, budget, clean/flagged/unresolved, sub-agent). Matches the procedure's canonical-format pointer (tiny-chunk-delegation.md:125–127). |
| C3 executed proof in impl report | **PASS** | `implementation-report.md:26–52` + `openspec/tasks/TASK-017/checkpoint-50.md:9–45`. Real first-half record (C1 4,267 / C2 4,093, each 1 clean, 0 flagged, 0 unresolved), real checkpoint-50.md produced from it, real re-estimate (~8.3k at observed rate) + decision CONTINUE. All numbers re-count from the real saved packets/reports — not a fictional example. |
| C4 Benchmarks B1–B5 | **PASS** | B1 explicit MUST at ~50% before further dispatch (100–103). B2 four parts + three outcomes + continuation rule (105–119). B3 fillable template covering all four parts. B4 executed run with real countable numbers, not fictional. B5 plain language, same terms as rest of procedure. |
| C5 Scope held | **PASS** | Only the procedure file (+37 lines, all within Step 2.5) and its template sibling changed, plus TASK-017 evidence files. No change to decision-gate plugin, specs, ontology/mental model, tools, other procedures, or earlier artifacts. Registry `TINY-CHUNK 50% CHECKPOINT` still `- [ ]` UNCHECKED (`tasks-registry.md:163`; git diff adds it only as a pending registration). Pre-existing working-tree items (`tasks-registry.md`, `route-file.md`, `framework-repomix-nokb.txt`) disclosed as untouched in implementation-report.md:96–98. |
| C6 Mechanism discipline | **PASS** | Builder delegated in chunks and performed the checkpoint itself: `chunk-progress.md:36–38` records C1/C2 dispatch, the stop at the ~50% point, checkpoint-50.md written, and C3 dispatched only after. The checkpoint document is present in the evidence. |

## Confirmed findings

- F-TASK017-1 — CONFIRMED (no defect): Step 2.5 in final form states the explicit
  MUST-stop at ~50% of planned budget before further dispatches, four parts, three
  decision outcomes with meanings, and the continuation rule (C1, B1, B2).
- F-TASK017-2 — CONFIRMED (no defect): fill-in template exists covering all four
  parts and is consistent with the procedure's terms (C2, B3).
- F-TASK017-3 — CONFIRMED (no defect): the implementation report shows an executed
  checkpoint run with real, re-countable numbers — first-half record, real
  checkpoint-50.md, real re-estimate + CONTINUE — not a fictional example (C3, B4).
- F-TASK017-4 — CONFIRMED (no defect): scope held; registry entry still UNCHECKED
  (C5, B5).
- F-TASK017-5 — CONFIRMED (no defect): mechanism mandate honored — the builder
  chunked the task's own delivery and ran the checkpoint at halfway (C6).

## Notes for the architect's confirmation gate

- The registry entry `TINY-CHUNK 50% CHECKPOINT` (`openspec/tasks-registry.md:163`)
  is intentionally left UNCHECKED — ticking is the architect's moment-three work,
  not the builder's. The git diff shows it added only as a pending (`- [ ]`)
  registration.
- Token measuring convention used in the proof: `tokens = ceil(chars / 4)` on the
  real text of each dispatch packet/report + the procedure's 3,000-token system
  constant, recorded once in `chunk-progress.md:42–48`. Verified: C1 = 921 + 346 +
  3000 = 4,267; C2 = 830 + 263 + 3000 = 4,093; half total 8,360; mean 4,180; ratio
  0.363 → re-estimate ~8.3k; C3 actual 4,281; job total 12,641 vs 46k planned.

## Scope of this test / untested areas

- The checkpoint was proven on the job that builds this checkpoint (the task's own
  deliverable writing — 3 chunks). Its three-outcome machinery is verified for the
  CONTINUE path; the SPLIT and STOP-AND-ASK paths are specified but were not
  exercised with real numbers on a sample job (CONTINUE was the correct decision
  for the observed underrun). The decision-gate plugin and other framework layers
  were out of scope and unchanged.

No check failed; no fix is required from the builder.