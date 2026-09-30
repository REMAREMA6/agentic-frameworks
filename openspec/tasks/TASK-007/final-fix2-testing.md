# TASK-007 — Final fix 2: testing it

**Your report goes to:** `openspec/tasks/TASK-007/final-fix2-testing-report.md` (this folder)

**Read first:**
- `openspec/tasks/TASK-007/final-fix2-task.md` — what the fixer was told to do
- `openspec/tasks/TASK-007/final-fix2-report.md` — what they say they did
- `openspec/tasks/TASK-007/final-fix-testing.md` and `final-fix-testing-report.md` — the previous pass, which you can reuse
- `ontology/mental-models/ontology-manager/mental-model.md` — the artifact under test

You did not do this work. **Verify from what is on disk, not from the report.** The report is a claim to be checked.

## What you are testing

**One line.** Line 42 of the model. The same bad wording was removed from the table at line 25; this is the leftover in the prose.

The fix is narrow enough that the previous pass's method applies directly, and it worked. **Reuse it: reverse the declared edit on the current text, then diff character by character against the original.** Corroborate against an untouched copy — the previous pass used a pre-fix quote preserved in `gate-verdicts/FINAL-2/judge-traceability.md`.

**Two failure modes to watch, and they are the same two as last time:**
- **A one-line fix that rewrites its paragraph** — the fixer improving prose beyond the brief.
- **A third occurrence somewhere nobody looked** — which is why the fixer was told to search the whole model.

---

## T1 — line 42, the framing is gone

- The standing-test framing — **"before admitting a candidate, ask whether it is a role rather than a primary concept"** — is **no longer in line 42.**
- **The lesson survives intact:** the **buyer and seller** example, and **buyer and seller are secondary; the legal entity and the agreement between them are primary.**
- **The rest of the paragraph is byte-identical** — the two-year effort that arrived out of date, the top-down damage, the system unable to recognise one entity as both buyer and seller, the stability close. Show the diff. It should be **one change and nothing else.**
- **No new material was added.** An invented sentence, a new example, or reworded prose beyond removing the framing is a fail.

## T2 — line 42 and line 25 do not contradict each other

- The two now teach the same thing. Line 25 no longer asserts an admission order; **line 42 must not reintroduce one in prose.**
- If line 42 still presents the past failure as something to check at admission time, **that is the same defect and it is a fail**, however differently it is worded.

## T3 — the search was done, and its result is honest

- The fixer **searched the whole model** for the framing and reported every hit.
- **If the search found nothing further: say so, and confirm you checked independently.**
- **If it found more: name the line numbers, confirm the fixer did NOT touch them, and report it as a finding for the owner.** The fixer was told to fix line 42 only. Fixing an unnamed location is a fail; honestly disclosing one is a pass.
- **Do not let a further occurrence pass silently** in either direction. An unsearched model is UNVERIFIED, not a pass.

## T4 — nothing else moved

- **`mental-model.md` is still 105 lines.**
- **Line 25 and line 29 are byte-identical to the version the previous pass approved.** The first fix must not have been disturbed.
- **All 513 verdict files untouched** — check modification times. Any verdict file rewritten after this fix means the gates were re-run and this is a fail.
- **`ontology.yaml` and `permanent-rules.md` byte-identical.** Hash them yourself against the previous pass's record.

## T5 — the record is closed

- `build-report.md` carries a **dated amendment A3**: what changed at line 42, that it is the same defect removed at line 25, that gates were not re-run and why, and **whether the search found further occurrences.**
- **The open-residue reference is closed.** It previously said one residue was open. If it still says that, the record claims work is outstanding that is not — a fail on honesty, not on the code.

## T6 — the framework's health

- `openspec validate --all` passes at **14 or more.** 14 is a pass; below is a fail.
- The engine file is unchanged by this fix: still grants `bash`, still names the mental model, still routes through the Decision agent, still has no model pin, mirror still byte-identical. The fixer had no reason to touch it — confirm they did not.
- The five agents still pinning a model is **TASK-019**, not a finding here. Note it and move on.

---

## How to judge

**PASS / FAIL / UNVERIFIED** per benchmark, with the evidence you gathered.

**Reuse the reconstruction method from the previous pass** — it is the strongest evidence available and it already proved itself here.

**Do not upgrade an UNVERIFIED to a PASS because a report sounds confident.**

**Do not pass a benchmark because the report says so.** Do fail on: the framing surviving in any wording, the buyer/seller lesson cut, the paragraph reworded beyond the fix, line 25 or 29 disturbed, a rebuilt or re-gated model, an undisclosed further occurrence, an unclosed residue, or a modified ontology artifact.

## Rules for your report

- Write it to `openspec/tasks/TASK-007/final-fix2-testing-report.md`. **Leave every other file untouched.**
- Verdict per benchmark, then the overall verdict.
- **Show the before/after diff of line 42, and state the search result explicitly.**
- **Name honestly what you could not check and why.**
- **Do not fix anything you find.** A defect you quietly repair is a defect your report will call passed.
