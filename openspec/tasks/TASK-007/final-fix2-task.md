# TASK-007 — Final fix 2: the residue at line 42

**Your report goes to:** `openspec/tasks/TASK-007/final-fix2-report.md` (this folder)

**Read first:**
- `openspec/tasks/TASK-007/final-fix-task.md` — the fix you already applied
- `openspec/tasks/TASK-007/final-fix-testing.md` — the independent check that passed 7/7
- `ontology/mental-models/ontology-manager/mental-model.md` — line 42 is the target

## What this is

Your two-row fix was correct and passed independent testing. **The tester then found something you disclosed honestly and did not fix:** the same bad wording is still in the model's prose at **line 42**.

I ruled that fragment out of the table at line 25. It is still standing here. **The defect is only half removed.**

## The target — line 42, verbatim

> That failure has a name he checks for: **before admitting a candidate, ask whether it is a role rather than a primary concept.** Buyer and seller are secondary; the legal entity and the agreement between them are primary.

**What is wrong:** "before admitting a candidate, ask whether…" states one past failure as a **standing admission test.** The published method does not prescribe that order. This is the identical objection that removed it from line 25.

**What is right and must survive:** the lesson underneath. A build admitted *buyer* and *seller* as separate primary concepts when both are **secondary roles**, while the **legal entity** and **the agreement between them** are the primary concepts. That is real expert cognition and it is the point of the paragraph.

## Fix 1 — line 42

**Remove the standing-test framing.** Reframe it as **a named past failure that taught him something**, not a procedure to run at admission time.

**Keep, untouched:**
- the buyer and seller example
- **buyer and seller are secondary; the legal entity and the agreement between them are primary**
- every other sentence in the paragraph

**Do not add new material. Do not improve the prose beyond removing the framing.** A correction that rewrites the insight it was asked to preserve is a fail.

**Make it read consistently with how line 25 now reads** after your first fix. The two must not contradict each other.

## Fix 2 — find out if it is the last one

**Search the entire model for this framing.** Report every hit.

**Fix only line 42.** If the same framing appears anywhere else, **report it and stop** — that is a new decision for the owner, not yours to take. The point is to know now, not to discover it in another round.

## Fix 3 — close the residue in the record

`build-report.md` currently carries a dated amendment that says **one residue is open** (around line 387). Add a **dated amendment A3** recording: what changed at line 42, that it is the same defect removed at line 25, that the gates were **not** re-run and why, and **whether the search found any further occurrence**. Then close the open-residue reference — it is no longer open.

## Not this task's job

| Thing | Why not |
|---|---|
| **Re-running the gates** | Correction, not a rebuild. Same judgement as before |
| **Any other line** | One line, 42 |
| **The engine, mirror, permissions, the model pins** | Unrelated and already handled or tracked |
| **`ontology.yaml`, `permanent-rules.md`** | Live data. Must not change at all |

## Rules for your report

- Write to `openspec/tasks/TASK-007/final-fix2-report.md`.
- Per fix: what changed, before and after text, how you verified it.
- **Line count before and after.** It should be unchanged at 105.
- **State plainly whether the search found further occurrences, with the line numbers.**
- Name anything you could not do, and anything you found but did not fix.
