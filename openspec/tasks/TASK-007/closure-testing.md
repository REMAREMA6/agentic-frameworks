# TASK-007 — Closure pass: testing it

**Your report goes to:** `openspec/tasks/TASK-007/closure-testing-report.md` (this folder)

**Read first, in this order:**
- `openspec/tasks/TASK-007/closure-task.md` — the problem, and both rounds of the work order
- `openspec/tasks/TASK-007/closure-report.md` — what the fixer says they did
- `openspec/tasks/TASK-007/final-fix2-testing-report.md` — the previous pass, for method and for the 4.1 ruling
- `ontology/mental-models/ontology-manager/` — the artifacts under test

You did not do this work. **Verify from what is on disk, not from the report.** The report is a claim to be checked.

---

## The owner's rulings, recorded so you have them

**1. Box 4.1 is confirmed ticked and stays ticked.** The operational check was completed and proved after the test instructions were written. **Do not re-open it, re-test it, or treat it as outstanding.**

**2. The 35 already-flagged items are authorised for re-judging.** That is a separate piece of work and **is not part of this pass.** You are not testing whether it happened. **But see the staleness check below** — a record now misstates the owner's position on it, and that is yours to catch.

**3. A sweep of all admitted content is declined.** Not this pass, not on this evidence. It is not a finding against the work.

---

## What you are testing

One defect appeared at three sites across four passes. Each pass was given one site at a time; each cleared a copy; each time a further copy surfaced. The cause turned out to be structural rather than textual, and the work under test has two halves:

- **Round A** — the claim was corrected at the point where it entered the content family, rather than at its copies.
- **Round B** — a rule was added to the artifact that decides what counts as support, so the defect cannot be re-created by the same move.

**The corrections were never wrong. The scoping was.** That is why this pass was written without dictated wording: the last four passes each measured conformance to *my* instructions rather than to the requirement. **Test the requirement.**

---

## The central question

The fixer declined to call the asymmetry closed, on the grounds that closing it because one instance was fixed would be the exact error the whole pass existed to stop. They listed six specific ways the new rule can be evaded.

**Your job is to judge the rule as it now reads, not to accept their account of it.**

**Does the rule, as written, actually bind — or is it another rule that gets satisfied on paper?**

Three things decide that, and you must answer each from the text of the rule, not from the report:

1. **When does it bite?** The fixer's own admission is that the entry is written *before* any fence exists, so a rule about fences binds at gate time, not at writing time. **Does the rule as drafted reach the writing, or only the checking?** A rule that only constrains the reader is a rider, not a lock.
2. **Does it reach copies?** One claim became three by being cited. The rule prevents a bad claim being *created*. **Does anything in the rule make a copy re-check against its origin, or prevent a good-looking claim being carried forward unexamined?**
3. **What is its reach over language the fixer says it will not catch reliably?** They named implicit over-assertion — "must", "always", "necessary and sufficient" — as a judgement call where reasonable readers disagree. **Is the rule's wording drawn wide enough to cover them, or does it only bite on an explicit ordering word?** Test this against the actual rule text, not against their summary of it.

**If the rule cannot answer all three, say so plainly.** That is not a failure of the work — it is the finding, and it is more useful than a clean pass.

---

## Round A — the origin

**The claim is corrected at the point it entered the family.** Not at the copies, which are already corrected and verified.

- **The quotations, the line pointers, the type column and the gate status in `extraction-log.md` are byte-identical.** This is the load-bearing check. A single altered quotation invalidates the correction, however clean the claim now reads. Compare against the gate record, character by character, and show the comparison.
- **The corrected claim no longer carries the defect.** Judge it as a reader would: does it still tell the reader to do something **before admitting** something? Decide it on what it says, not on whether it differs from a phrase you expected.
- **Nothing in the content family now supplies the ordering together with the distinction it modifies.** Search the whole family and report what you find, including the hits you judge to be different in meaning and why.
- **The two previously corrected rows are untouched.** `mental-model.md:25` and `:42` are independently verified. If this pass disturbed either, closure has reopened something already closed — a fail.

## Round B — the rule

- **The rule is present, dated, and states what it forbids.**
- **It sits where the owner directed** — `fence-rule.md`, in the section that records unresolved asymmetries. Check it is in that section and not merely somewhere in the file.
- **It is not a new section created to hold one line.** That section exists to hold real gaps. If a fresh section was added, say so.
- **The amendment says why the gap existed**, and that account should be checkable against the gate design — the gates asked whether a cited range supported a claim, which is a question about support, not about modality or timing.
- **The fixer's own claim that the asymmetry is named but not closed is honest, not evasive.** If the wording of the rule *does* close it, that is a finding against the fixer's caution. Say which it is.

---

## The staleness check — a record now misstates the owner

`fence-rule.md` carries a statement that the re-judging of the 35 flagged items **was not authorised.** The owner has now authorised it. A record that says the opposite of the owner's position is inaccurate, and it will mislead the next reader.

**Check whether it was corrected. If it still says the re-judging was not authorised, that is a fail — on accuracy, not on the rule.** The fix is a correction to a record, not the re-judging itself, and it is inside this pass's scope.

---

## The six evasions — test, do not accept

The fixer listed six. **Do not verify that they listed them. Verify what is actually true of the rule as written.**

For each: is the evasion still available under the rule's current wording, and is the fixer's characterisation of it accurate? Correct them where they are wrong. They are your primary source and you check it as you check anything else.

**One of them is now partly moot** — the 35 flagged items are authorised for re-judging. Note that and move on; it is not a finding.

**One of them may now be inaccurate in the other direction:** the fixer reported S16 as the entry they would expect to fail the new rule, and also described its wording in the previous round as approved and passing. **Resolve that against the artifact.** If the two statements cannot both be true, that is a finding and you name it.

---

## The boundaries

- **`mental-model.md` is still 105 lines.**
- **All 513 verdict files untouched.** Check modification times. Any verdict file rewritten after this pass means a gate ran, which it was told not to do.
- **`ontology.yaml` and `permanent-rules.md` byte-identical.** Hash them yourself against the previous pass's record. Live data.
- **The engine agent file and its mirror untouched.** They were already fixed and verified; this pass had no reason to touch them.
- `openspec validate --all` at **14 or more.**
- The declined sweep is **not a finding.** The five agents still pinning a model is **TASK-019**, not a finding here.

---

## How to judge

**PASS / FAIL / UNVERIFIED** per check, with the evidence you gathered.

**Test the requirement, not the wording.** You were deliberately given no dictated text, because the last four passes measured conformance to my instructions rather than to the requirement. **Do not fail a pass because the wording differs from anything you expected. Do fail it if the defect can still be produced, or if the evidence moved.**

**You do not pass a task that carries an undisclosed open item.** Every previous pass returned PASS while something remained open, and each of those opens was found later, by the following pass. If you find an open instance, a stale record, a claim you cannot verify, or a scope question that should have been asked — **the overall verdict is not PASS.** Say what is open and where it lives.

**UNVERIFIED is honest and acceptable. PASS over an open item is not.**

## Rules for your report

- Write to `openspec/tasks/TASK-007/closure-testing-report.md`. **Leave every other file untouched.**
- Verdict per check, then the overall verdict.
- **Answer the central question directly and in your own words** — does the rule bind, or is it satisfied on paper? That is the most important thing in this report.
- State plainly whether the defect can still be produced from anything in the content family.
- **Name every open item, with file and line.**
- **Do not fix anything.** A defect you quietly repair is a defect your report will call passed.
