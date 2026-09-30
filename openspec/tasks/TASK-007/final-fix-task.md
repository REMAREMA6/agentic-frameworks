# TASK-007 — Final fix: the two rows the holistic gate rejected

**Your report goes to:** `openspec/tasks/TASK-007/final-fix-report.md` (this folder)

**Read first:**
- `openspec/tasks/TASK-007/task.md` — the task this finishes
- `ontology/mental-models/ontology-manager/rework-brief-cd6-cd10.md` — the earlier analysis of these two rows
- `ontology/mental-models/ontology-manager/build-report.md` — the model's own record, which you will amend

## What this is

The final holistic gate read the assembled model and **rejected two rows.** They are still sitting in the model as accepted. Nobody applied the fix. This task applies it, and then TASK-007 closes.

**The two rows are identified by line, not by the judges' codes.** The codes `CD6` and `CD10` exist in the gate verdicts and in two records — **nowhere in the model itself.** That is exactly why this slipped twice: anyone sent to fix it by code finds nothing. **Work from these locations:**

- **Row one → `ontology/mental-models/ontology-manager/mental-model.md` line 25**
- **Row two → `ontology/mental-models/ontology-manager/mental-model.md` line 29**

## The ruling you are implementing

**Apply the fix to both rows. Do not rebuild the model. Do not re-run the gates.** This is the same judgement already applied to the D7 restoration: a correction to a gated artifact, recorded as a dated amendment, not a new gate.

---

## Fix 1 — line 25

**The row is good. The body stays whole.** It answers *"where do we start, and how do we not pay for it twice?"* — order by overlap, most-overlapped first; middle-out within an area; price both the bottom-up and top-down roads; steer for stability. **Do not touch any of that.**

**Remove this one fragment.** The citation gloss currently reads:

> S16 (test role versus primary concept **before admitting**)

Delete the words **"before admitting"**, leaving `S16 (test role versus primary concept)`.

**Why:** the phrase turns one past failure into a standing rule — *check this before you admit that* — and the published method does not prescribe that order. A gate verdict at `gate-verdicts/FENCE-RULE-2/S16-cognitive-content.md` made exactly this point. Everything else the row says about testing a role against a primary concept is sourced and stays.

**Also widen the evidence fence.** The row carries a passage the source places at lines **903–904**, but the row's line-level fence does not reach them. Extend the range so it actually contains those lines. If reaching them costs more than the 80-line cap in `fence-rule.md`, say so and stop rather than silently leaving the citation short.

## Fix 2 — line 29

**Cut the copied checklist. Keep the two insights.**

**Remove** the run that transcribes the source's own guideline list: *"non-circular, with relationship to similar terms indicated, clarification carried as separate notes, and examples given."*

**Keep, untouched:**
- **a definition here is normative, not descriptive** — it settles how a limited set of terms may be used together
- **it is judged only beside its siblings, so the dictionary sense is suspended**
- **where it feeds code it is written twice** — informally for non-technical readers, and at meta-ontology precision beside the code

**Why:** the gate's job is to judge *how the expert decides*, and a transcribed list is not that. The three points above are judgement, and the brief itself notes that the evidence supplies more than a checklist.

## Fix 3 — make the rows findable

Two records refer to these rows by codes that exist nowhere in the model: `build-report.md` and `rework-brief-cd6-cd10.md`.

**Add the line number to each reference** so a later reader can find the row — e.g. *"the row at `mental-model.md:25` (gate label CD6)"*. **Do not delete the codes** — they are how the verdicts are indexed, and the verdict files are the record. Add the location; keep the label.

## Fix 4 — record it

**Amend `build-report.md` with a dated entry** stating: what changed, at which lines, that the gates were **not** re-run, and why a correction to an admitted row does not need a new gate. Then move both rows off the "awaiting rework" list, since after this they are no longer awaiting anything.

---

## Not this task's job

| Thing | Why not |
|---|---|
| **Re-running the Mental Model Agent or the gates** | This is a correction, not a rebuild. No new gate |
| **Changing any other row** | Two rows only. If you find a third problem, report it — do not fix it |
| **The engine file, permissions, the mirror** | Already fixed and independently verified |
| **Anything in the ontology data** | `ontology.yaml` and `permanent-rules.md` must not change at all |

## Rules for your report

- Write it to `openspec/tasks/TASK-007/final-fix-report.md`.
- Per fix: what you changed, the before and after text, and how you verified it.
- **Give the line count of `mental-model.md` before and after.** It should be unchanged.
- **Name anything you could not do, and anything you found but did not fix.**
