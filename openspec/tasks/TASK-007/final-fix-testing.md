# TASK-007 — Final fix: testing it

**Your report goes to:** `openspec/tasks/TASK-007/final-fix-testing-report.md` (this folder)

**Read first:**
- `openspec/tasks/TASK-007/final-fix-task.md` — what the fixer was told to do
- `openspec/tasks/TASK-007/final-fix-report.md` — what they say they did
- `ontology/mental-models/ontology-manager/mental-model.md` — the artifact under test

You did not do this work. **Verify from what is on disk, not from the report.** The report is a claim to be checked.

## What you are testing

Two rows in a gated mental model were corrected. That is all. The failure modes are narrow and each has a benchmark:

- **A row changed beyond its brief** — a correction that quietly rewrites the insight it was supposed to preserve.
- **A row changed without the record** — an edit to a gated artifact with no dated amendment.
- **A rebuild disguised as a fix** — new gates, new verdicts, or a changed model.
- **The other 103 admitted rows quietly disturbed.**

---

## The two things that matter most

1. **Only the two named fragments moved.** Line 25 loses four words. Line 29 loses one clause. Everything else — the insight, the sources, the reasoning — must be **identical**. A correction that improves the row beyond its brief is a **fail**, not extra credit.
2. **The model was corrected, not rebuilt.** Line count unchanged, no new verdicts, no gate re-run, and **all 513 verdict files untouched**.

---

## T1 — line 25, the removed fragment

- The gloss reads `S16 (test role versus primary concept)`.
- The words **"before admitting"** are gone from that row.
- **The rest of the row is byte-identical** — order by overlap, middle-out, pricing both roads, stability. Compare it against the original text and show the difference is only those words.
- The row still cites its sources: C4, C5, S14–S18, U96 §2 (§5.1), P96 §5.2.1/§5.3/§5.4.

## T2 — line 25, the widened evidence fence

- The line-level fence now actually reaches **lines 903–904** of the cited source, or the fixer **stopped and said so** because reaching them would breach the 80-line cap in `fence-rule.md`.
- **A citation left short without comment is a fail.** A reported refusal to widen is a pass.

## T3 — line 29, the cut checklist

- The clause **"non-circular, with relationship to similar terms indicated, clarification carried as separate notes, and examples given"** is gone.
- **These three survive, intact and unweakened:**
  - a definition is **normative, not descriptive**
  - it is judged **only beside its siblings**, so the dictionary sense is suspended
  - where it feeds code it is **written twice** — informal for non-technical readers, and at meta-ontology precision beside the code
- The row still cites C17, S12, S13, U98 §4, P96 §5.2.2. **If the fixer cut the source citations along with the checklist, that is a fail** — the evidence was sourced and stays.

## T4 — nothing else moved

- **`mental-model.md` is still 105 lines.**
- **No other row changed.** Check the other 103 admitted items and the 12 declared gaps are untouched.
- **All 513 verdict files untouched** — check modification times. If any verdict file was rewritten after the fix, the gates were re-run and this is a fail.
- **`ontology.yaml` and `permanent-rules.md` are byte-identical.** Hash them yourself. They are live data and this task had no reason to touch them.

## T5 — the record

- `build-report.md` carries a **dated amendment** saying what changed, at which lines, that gates were not re-run, and why a correction to an admitted row needs no new gate.
- **Both rows are off the "awaiting rework" list.**
- The amendment is honest about scope. An amendment that describes more than the task did is a finding.

## T6 — the rows are findable now

- `build-report.md` and `rework-brief-cd6-cd10.md` each give the **line number** alongside the gate label.
- **The codes `CD6` and `CD10` were not deleted** — the verdict files are indexed by them, and deleting the label would break the trail back to the evidence.

## T7 — the framework's health

- `openspec validate --all` passes at **14 or more.** 14 is a pass; below 14 is a fail.
- The engine file still grants `bash`, still names the mental model, still routes through the Decision agent, and its mirror is still byte-identical. The fixer had no reason to touch it — confirm they did not.
- The other five agents still pinning a model is **TASK-019**, **not a finding against this task.** Note it and move on.

---

## How to judge

**PASS / FAIL / UNVERIFIED** per benchmark, with the evidence you gathered.

`UNVERIFIED` is legitimate. **Do not upgrade an UNVERIFIED to a PASS because a report sounds confident.**

**Do not pass a benchmark because the report says so.** Do not fail one over whitespace. But do fail on: a row changed beyond its brief, source citations cut along with copied text, a rebuilt or re-gated model, an unrecorded edit, a modified ontology artifact, or the tick confirmed without evidence.

## Rules for your report

- Write it to `openspec/tasks/TASK-007/final-fix-testing-report.md`. **Leave every other file untouched.**
- Verdict per benchmark, then the overall verdict.
- Show the before/after diff of the two rows. That is the core evidence of this pass.
- **Name honestly what you could not check and why.**
- **Do not fix anything you find.** You test. A defect you quietly repair is a defect your report will call passed.
