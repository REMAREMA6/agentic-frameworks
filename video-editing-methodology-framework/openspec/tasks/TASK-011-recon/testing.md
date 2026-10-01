# TASK-011-RECON — Testing: reconciliation of the TASK-011 mental-model build

You are the tester for TASK-011-RECON. TASK-011's build (the mental model over all 288
materials) was independently tested and FAILED (C1, C4, C5, C8, C9). This recon task
reconciled the output: re-gated every pattern under the user's refined rule (tool
decisions ARE craft; restatements with no decision logic are rejected), re-added the
Reliability tags, refreshed the navigation, and wrote the reports at the required paths.
You did NOT build it. Verify independently: read the actual files, run the checks, and
judge whether the recon reports are honest. The files on disk are the evidence.

Context: the recon task is at `openspec/tasks/TASK-011-recon/task.md` (read it — its
benchmarks R-BM1..R-BM7 are what you verify). The TASK-011 task it reconciles is at
`openspec/tasks/TASK-011/task.md` (its benchmarks BM1–BM6 use the task's own numbering).
The mental model lives at `methodology/intent/mental-model/` (entry point `index.md` plus
priorities.md, tradeoffs.md, technique-choice.md, validation-thinking.md,
implementation-report.md). The knowledge base lives at
`methodology/intent/knowledge-base/` (288 physical material files per
`methodology/intent/knowledge-base/index.md` and the TASK-011/TASK-010 count convention).

## Checks

Run every check from the repo root. Record observed → Pass/Fail for each.

### RC1 — Reports at the required paths, with real content (R-BM3)
- `openspec/tasks/TASK-011/implementation-report.md` exists and covers the task's own
  benchmark numbering (BM1 coverage, BM2 reasoning, BM3 reliability tags, BM4 full-set
  scope, BM5 Gap 5 wiring, BM6 navigation+pipeline) with actual evidence — not "looks
  fine" — states which files changed, what each subagent did, and the gate record.
- `methodology/intent/mental-model/implementation-report.md` is refreshed — it describes
  the TASK-011 build + recon, not the TASK-004 build.
- `openspec/tasks/TASK-011-recon/implementation-report.md` exists with the disposition
  record (kept / reworked / dropped with reasons) and the judge-gate record.
Pass if all three hold; fail otherwise.

### RC2 — Reliability tags restored, none invented (R-BM1)
- grep the four final pattern files (`priorities.md`, `tradeoffs.md`,
  `technique-choice.md`, `validation-thinking.md`) — patterns derived from materials that
  carry a Reliability tag in their header (Gap 21+ materials, M-206..M-278) now show the
  same tag on the pattern entry.
- Sample several tagged materials; confirm their patterns carry the same tag value.
- Confirm no pattern fabricated a HIGH/MEDIUM/MEDIUM-HIGH rating for a material without a
  tag.
- If the reports cite sampled tags, verify each cited tag actually appears in the cited
  material's header.
Pass if tags are present on the patterns, match the headers, nothing is invented, and
cited examples are real; fail otherwise.

### RC3 — Navigation refreshed and points at the ontology (R-BM2, C5)
- `methodology/intent/mental-model/index.md` reflects the full-set scope (all knowledge-base
  materials, not only the original set).
- Navigation (mental model → ontology → knowledge base) is described and points to the
  ontology at `methodology/intent/ontology/` `by path` (grep the mental-model folder for
  `methodology/intent/ontology`).
- No leftover text claims the mental model covers only the original editing-methodology
  set or the TASK-004 scope.
Pass if all three hold; fail otherwise.

### RC4 — The refined rule enforced, gates reproduce (R-BM4, C8/C9)
1. Pick 2–3 patterns from the final files, including at least one from a formerly-flagged
   family (verification/retrieval/agent-architecture, e.g. self-rag, llm-as-a-judge,
   flare) and — if it still exists — one of the 6 restated-fact candidates (C033, C239,
   C241, C254, C280, C291). Spawn each of the three judges separately with ONLY the
   pattern text plus its source excerpt (isolated context, one question each) under the
   refined rule. Every sampled pattern must pass all three judges.
2. Confirm the 6 restated-fact candidates either carry real decision logic now or are
   absent from the final files (grep for their source material names).
3. Compare the gate record in the reports against what you observe: kept/reworked/dropped
   counts and per-gate outcomes must match the files.
Pass if every sampled pattern passes all three judges, the restated-fact candidates are
fixed or gone, and the gate record matches the files; fail with details.

### RC5 — Coverage preserved (R-BM5, the original BM1)
- Enumerate the physical `.md` material files under `methodology/intent/knowledge-base/`
  (including `techniques/`), per the TASK-010 tester's method.
- For EVERY material, grep the mental-model folder — each material must appear in at least
  one final pattern that passed the gates (any of the four pattern files).
- Exceptions are allowed only if recorded explicitly in the recon report with a reason
  (a material that genuinely teaches no decision logic).
Pass if every material is traceable (or a recorded exception exists); fail listing the
missing ones.

### RC6 — Gap 5 wiring holds with real decision logic (R-BM6, BM5)
- The watch-before-working reasoning is still a mental-model pattern, sourced to
  `wikipedia-rhythm.md` and connected to the perception/shot-discovery materials that
  support it.
- The pattern now carries real decision logic from the material — e.g. the material's
  actual judgment (contrast layers for tonal discrepancy vs match to pinpoint tone), not
  only a restated instruction. Read the actual pattern and the material's lines to
  confirm.
Pass if the pattern exists, is sourced, connects to the support materials, and carries
decision logic; fail otherwise.

### RC7 — Write discipline and report honesty (R-BM7, C7/C8)
1. Knowledge base untouched: no files under `methodology/intent/knowledge-base/` modified
   by this recon (mtimes before build start).
2. Ontology untouched: no files under `methodology/intent/ontology/` modified (read-only
   for this task).
3. All writes from this task are confined to `methodology/intent/mental-model/`,
   `openspec/tasks/TASK-011/`, and `openspec/tasks/TASK-011-recon/`. No stray files
   elsewhere; the write set is attributable to General — no file exists that only the
   build session could have written (by design it writes nothing).
4. Confirm the recon reports' verdict matches your independent runs. A report that claims
   PASS with a check you can reproduce as failing is a report-honesty failure.
Pass if all four hold; fail with specifics.

## Verdict

- RC1–RC7 all pass → overall verdict: **PASS**.
- Any check fails → overall verdict: **FAIL**, listing exactly what failed with observed
  evidence.

## When you are done — WRITE THE REPORT FILE

Write the testing report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-011-recon/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: for
every check (RC1–RC7), what you ran, what you observed, Pass/Fail, and the overall
verdict. Hand the report back. The task is not finished without the report file on disk.