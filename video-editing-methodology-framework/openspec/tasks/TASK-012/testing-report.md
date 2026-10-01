# TASK-012 — Testing Report: mental model → ontology connection (one-way wiring)

**Tester:** separate session (did NOT do the build).
**Date:** 2026-09-12
**Reference:** `openspec/tasks/TASK-012/testing.md` (checks C1–C8), `architecture-design-pack.txt` (pre-task snapshot, 2026-09-12 13:24).
**Full evidence:** `.saa/evidence/TASK-012-testing-evidence.md`.

---

## Verdict: **FAIL**

Two checks fail (C5, C6). Per testing.md, PASS requires **all** checks to pass.

| Check | Result | One-line why |
| --- | --- | --- |
| C1 (BM1) | **PASS** | 253/253 concept lines sit directly after their `**Source trace**` line; 0 misplacements |
| C2 (BM2) | **PASS** | All 31 distinct concept name parts resolve to real ontology `## ` headings; 0 fabricated names |
| C3 (BM3) | **PASS** | Linked + orphans = patterns per file: 49+1=50, 42+0=42, 81+0=81, 81+5=86; totals 253+6=259 |
| C4 (BM4) | **PASS** | All 6 ontology files byte-identical to pre-task snapshot; 0 new files |
| C5 (BM5) | **FAIL** | V021's chain is interrupted: named concept does not genuinely cover the source material |
| C6 (BM6) | **FAIL** | All 6 declared orphans have an existing matching concept section that was skipped |
| C7 (no-rewrite) | **PASS** | Full-file check: only the new line was added; pattern text unchanged in all 4 files |
| C8 (BM7) | **PASS** | Mechanism artifacts coherent; headings-only prep; ~8–10-pattern sequential chunks; no corpus-wide reads claimed |

---

## C1 — PASS

Every one of the 253 wired patterns carries `**Ontology concept(s)**` on the line
immediately after its `**Source trace**` line (verified for all patterns in all four
files by parsing). Zero misplacements. The 6 patterns without the line are exactly the
report's orphan list.

## C2 — PASS

All distinct concept names used point at real ontology entries. 25 of the 28
`## ` concept headings are referenced. (Note: the implementation report's "26 of 28"
is actually 25 of 28 — minor factual slip; its own never-referenced list of 3 headings
implies 25. Not a check failure.) Never-referenced: "The edit and the editor",
"Continuity editing", "Visual content perception (Gap 1)".

Concepts verified in C2 (sample of the 31 distinct name parts, all resolved exactly):
Editing decision priorities — the Rule of Six; Technical quality metrics (Gap 18);
Shot classification & take quality (Gap 10); Dailies/coverage/selects/logging (Gap 9);
Verification, proof-of-process & unfaithfulness (Gap 28); Knowledge lookup trigger
criteria (Gap 27); Vision tool wiring (Gap 23); MLLM content validator (Gap 22) — all
resolved character-exact to `## ` headings in the ontology files.

## C3 — PASS

Counts verified per file: priorities 50 patterns / 49 linked / 1 orphan; tradeoffs
42/42/0; technique-choice 81/81/0; validation-thinking 86/81/5. (Linked + orphans)
always equals patterns. Totals 259 / 253 / 6.

## C4 — PASS

`methodology/intent/ontology/` extracted from `architecture-design-pack.txt` and
compared byte-for-byte with the current files: concepts.md, relations.md, hierarchy.md,
procedures.md, index.md, implementation-report.md are all identical. No new files in the
ontology folder.

## C5 — FAIL (V021 chain interrupted)

Deep chain checks (following pattern → named concept → concept's section → pattern's
`Source trace` KB file) passed genuinely for 11 of the 12 sampled patterns across the
four files (sample: P001, P025, P038, T001, T011, T030, TC001, TC031, TC056, V001,
V021, V051). **V021 fails:**

- V021 "MOS as shared quality language with standard lifecycle awareness" is wired to
  "Technical quality metrics (objective metrics for rendered video — Gap 18)".
- The Technical quality metrics section (concepts.md:346+) covers objective *video*
  quality metrics (SSIM, VMAF, NIQE, …) but does **not** cover the speech-quality
  standard lifecycle the pattern reasons over (PESQ deleted Jan 2024 → POLQA current,
  MOS scale). The pattern's source `pesq-polqa-itu.md` is cited instead under
  "Shot classification & take quality (Gap 10)" (concepts.md:221, "Objective
  speech-quality predictors").
- So the named concept section does not genuinely cover the source material's topic — a
  broken chain, not a generic-tag coincidence.

A broader automated citation cross-check of all 253 wired patterns found 27 patterns
whose `Source trace` KB file is not cited inside the named concept section (cited
elsewhere in the ontology). 10 spot-checked: ~8 are genuine content matches (TC076
FLARE→Knowledge lookup trigger criteria; T009 shot-change→Scene/cut-boundary; V025
DOVER→Technical quality metrics; TC066 BRISQUE; T037 RAPIQUE); **borderline:** V072
(mcp-ffmpeg → Output-file validation), V005 (action-reasoning editing →
vision-tool candidates). 4 apparent "missing KB file" alarms were false (techniques/
subdirectory files exist).

## C6 — FAIL (all 6 declared orphans are false)

The implementation report declares 6 orphans. For each, the pattern's `Source trace`
KB file **is** cited in an existing ontology concept section whose content genuinely
matches the pattern's topic:

| Orphan | Existing matching concept (concepts.md) |
| --- | --- |
| P006 human-judgment bookends | "Production shot-length constraints" (Gap 8, line 177) — industry ~5 s/~10 s cap + "the judgment behind timing, rhythm, and storytelling still belongs to people" |
| V010 LLM-renderer separation | "Agent-decides / renderer-executes boundary" (Gap 8, line 173) — "split Claude … unit-test the LLM's structured output independently of the render pipeline"; "tool description is not documentation; it's prompting" (exact topic) |
| V023 action-valuation semantics | "Expressive action quality assessment" (Gap 10, line 226) — expressive vs functional actions (exact topic) |
| V073 validation as built-in tool-graph node | "Framework-agnostic state sharing" (Gap 23, line 414) — LangGraph ToolNode tools as graph nodes |
| V074 tool noise as failure mode | "Uncertainty-gated query loop" (Gap 23, line 416) — "treats tools as noisy" (exact topic) |
| V075 honest human baseline | "Behavioral reality check" (Gap 23, line 421) — 13.3% vs 73.9% (exact topic) |

This is precisely C6's fail condition: "a concept that exists but was skipped = FAIL."
All six concepts pre-existed in the snapshot (C4 proves the ontology was untouched), so
the gaps are real skips, not hidden by editing the ontology.

**Design-tension to note:** task.md's mechanism *condones* exactly this outcome — the
strict veto rule forbids sub-agents from searching beyond the 1–3 concept sections the
cheat sheet points them to ("a slightly wrong 'no match, orphan' is acceptable; a
session that goes looking for more context is not"). testing.md, however, is strict.
The tester applied testing.md as written: C6 = FAIL. The owner decides whether the
mechanism's tolerance overrides the test spec (Decision 1 below).

## C7 — PASS

Extracted all four mental-model pattern files from the pre-task snapshot and
byte-compared against the current files after stripping every added
`**Ontology concept(s)**` line: priorities (49 stripped), tradeoffs (42),
technique-choice (81), validation-thinking (81) — all identical. The check was run over
the full files rather than a 5-pattern sample, so this is a stronger result than
required. Only the new line was added; pattern body, source excerpt, source trace and
reliability lines are untouched.

## C8 — PASS

- (a) pattern-index.md: 259 entries, format `ID | title | line`, headings only, no pattern bodies.
- (b) concept-cheat-sheet.md: section headings + line numbers, no ontology body content.
- (c) progress.md: 28 sequential per-chunk one-line summaries, each naming range +
  outcome + agent + next; card ranges ~8–10 (small tails allowed); none claims 30+ or a
  corpus read. Mechanism note recorded: no hard per-session cap in harness; scout
  unavailable (general for work, explore for verification).
- (d) pattern-to-concept-map.md: 253 rows, all cross-checked to on-disk content
  (concept name + file:line correct), ordered by file then ID, aligned with progress.
- (e) implementation-report.md: states counts (259/253/6), agents per chunk (general;
  explore for verification), orphan list.
- (f) Nothing in the artifacts claims a sub-agent read the whole ontology or whole
  pattern files; chunks per file are sequential and non-overlapping.

---

## Sample sizes (deliverable requirement)

- C2: all 31 distinct concept name parts checked; 0 failures.
- C5: 12 patterns deep-checked across the four files (≥10 required) — 11 genuine, 1
  broken (V021); plus an automated full-coverage citation cross-check (253 patterns)
  with 10 follow-up spot checks.
- C7: full-file comparison of all 4 files (much stronger than the ≥5 sample required).
- C6: all 6 declared orphans individually checked against the ontology.

## User decisions required

1. **C6 outcome.** Accept the false orphans as the condoned by-product of the veto rule
   (task.md tolerance overrides the test spec), OR require a correction pass that wires
   P006 / V010 / V023 / V073 / V074 / V075 to their matching concepts and re-verifies.
2. **C5 cleanup.** Whether to fix the V021 mis-link (and revisit borderline V072 / V005)
   in the same pass, or leave as-is for the model's own audit.

If the owner accepts both FAILs as mechanism-tolerated, the verifiable contract parts
(C1–C4, C7–C8) are clean and the wiring is structurally sound; the FAILs are content
quality (mis-links and skipped concepts), not mechanism violations.