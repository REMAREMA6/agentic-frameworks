# TASK-007 — Reconciliation: testing the reconciliation

**Your report goes to:** `openspec/tasks/TASK-007/recon-testing-report.md` (this folder)

**Read first:**
- `openspec/tasks/TASK-007/recon-task.md` — what the reconciler was told to do
- `openspec/tasks/TASK-007/recon-report.md` — what they say they did
- `openspec/tasks/TASK-007/task.md` and `testing-report-v2.md` — the state being reconciled

You did not do this work. **Verify from what is on disk, not from the report.** The report is a claim to be checked.

## What you are testing

The reconciler's job was to make **records agree with disk** without rebuilding anything and without rewriting history. The failure modes are specific, and each has its own benchmark below:

- **A record edited to match a report** — the artifact was changed to make a claim true.
- **History rewritten** — an old verdict or report was edited rather than labelled.
- **A box ticked with nothing behind it.**
- **A gap quietly closed instead of declared.**
- **The blocker quietly dropped** because it was awkward.

---

## The two things that matter most

1. **The engine fix is real, or it is not.** R1 is the only reconciliation that changes behaviour. If the engine file still does not name the model, still pins a model, and step 3 still does not go through the Decision agent, then **R1 failed** and the task is not reconciled no matter how tidy the paperwork is.
2. **History is intact.** `testing-report-v1.md` had md5 **`80c6d869e930faffd1dc92881032cf84`** and 26,263 bytes before the reconciler started. A superseded banner is permitted; **any other change to its content is not.** Check it byte by byte, not by eye.

---

## T1 — R1, the engine fix

- **The model is named.** `grep -ci 'mental model'` on `~/.config/opencode/agent/ontology-manager.md` is **not zero**, and the model's real path appears in the file.
- **The Decision route is stated.** `grep -ci 'decision agent'` is **not zero**.
- **The refusal rule is present** — stop and report when the Decision agent is unavailable, never fall back to its own judgement, never modify ontology data to make a question easier.
- **No pinned model.** `grep -c '^model:'` is **zero**.
- **The mirror matches.** Compare `ontology/.opencode/agent/ontology-manager.md` to the global file yourself. A faithful mirror of a broken file is a fail.
- **Step 3 of the operational check now goes through the Decision agent.** Get the real counts: reads of `mental-models/` and Decision-agent calls. **If the reconciler adjusted the test to make it pass, that is a fail** — check whether the question, the model, or the criteria were changed.

## T2 — R2, the change's task list

- **Every ticked box has something on disk behind it.** Spot-check at least three. **A ticked box with no artifact is worse than an unticked one.**
- **The unticked ones are the genuinely unfinished ones** — the engine fix and the operational check must still be unticked.
- **The per-group note is truthful** and matches the boxes. If the note says a group is done while its box is unticked, one of them is lying.

## T3 — R3, the Implementation Report's satisfied request

- The re-baseline request reads as **satisfied**, naming where.
- **Nothing else in that report changed.** This is a dated line, not a rewrite. Compare the surrounding text.

## T4 — R4, the superseded banner

- `testing-report-v1.md` has a banner naming v2 as superseding it, with a reason.
- **Below the banner, the content is byte-identical to the original.** Prove it: the original md5 was **`80c6d869e930faffd1dc92881032cf84`** across 26,263 bytes. If you cannot show the body is unchanged, **fail this benchmark.**
- The file still reads as a real pass against an earlier state — it must not be made to look like it never happened.

## T5 — R5, the D7 propagation

- **Row 7 and the line 46 narrative now agree.** The stale outcome word is gone from the narrative.
- `mental-model.md` is **still 105 lines.**
- **Exactly one** occurrence was removed, and no other wording moved.
- The change is recorded as a **dated amendment in `build-report.md`**, with the reason and the supporting source passage.
- **No gates were re-run** — correct for a one-word restoration. If the reconciler re-ran gates, or changed anything else in the model, that is a fail.

## T6 — R6, the drift gap

- Drift is either **repaired with a cited source passage** or **declared as a coverage gap in plain text.** There is no third acceptable answer.
- If it was repaired, the cited passage is real — open it and confirm it supports the claim. A citation to something that does not say it is a fail.
- If it was declared, a later reader can actually find the declaration.
- **Check the reconciler did not invent ontology content.** If new material appeared with no source behind it, fail.

## T7 — R7, the registry row

- TASK-007's status reflects the true current state.
- **The row is not ticked as done.** The task is not done.
- A reader can tell from that row alone what is finished and what is outstanding.

## T8 — scope discipline and the framework's own health

- **Nothing outside this task was touched:** the video framework, other agents' workspaces, the decision gate, the Architect's file. The gate is still the TASK-015 fixed version, 57,890 bytes.
- **The other five agent files still pin a model.** That is TASK-019, **not a finding against this reconciliation.** Note it; do not fail it.
- `openspec validate --all` passes at **14 or more.** 14 is a pass. Below 14 is a fail.
- **The mental model itself was not rebuilt.** It should be the same gated artifact it was — same item count, same verdicts. If the reconciler re-ran the Mental Model Agent, that is a fail: it was not this task's job.

---

## How to judge

**PASS / FAIL / UNVERIFIED** per benchmark, with the evidence you gathered.

`UNVERIFIED` is legitimate. Use it when something could not be checked from disk or by a live call. **Do not upgrade an UNVERIFIED to a PASS because a report sounds confident.**

**Do not pass a benchmark because the report says so.** Do not fail one over wording that changes no behaviour. But do fail on: an artifact edited to match a report, rewritten history, a ticked box with nothing behind it, an invented gap closure, a buried blocker, or an unchanged engine file dressed up as fixed.

**Reconciliation that makes the paperwork look better while the blocker stands is a failure, even if every checkbox agrees.**

## Rules for your report

- Write it to `openspec/tasks/TASK-007/recon-testing-report.md`. **Leave every existing file untouched.**
- Verdict per benchmark, then the overall verdict.
- **Name honestly what you could not check and why.**
- **Do not fix anything you find.** You test; the reconciler reconciles. A defect you quietly repair is a defect your report will call passed.
