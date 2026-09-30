# TASK-007 — Reconciliation: make every record agree with what is on disk

**Your report goes to:** `openspec/tasks/TASK-007/recon-report.md` (this folder)

**Read first:**
- `openspec/tasks/TASK-007/task.md` — what was supposed to be built
- `openspec/tasks/TASK-007/implementation-report.md` — what the Builder said they did
- `openspec/tasks/TASK-007/testing-report-v2.md` — the current verdict, and the blocker
- `openspec/changes/ontology-agent-mental-model/` — the change this task executes
- `openspec/tasks-registry.md` — TASK-007's row

## What this is

The build is honest and mostly sound. The tester's problem was never concealment — it said so. The problem is that **seven records and the disk do not agree**, and nobody has made them agree. Some of the disagreement is a real missing fix. Some of it is bookkeeping that drifted while everyone worked.

**Reconciliation is not more building.** It is making each record say what is true, and saying plainly where a record was right and the disk is wrong.

## The three rules that make this safe

1. **Never edit the disk to make a record true.** If a record claims something was done and it was not, the fix is either to *do* it, or to *correct the record*. Rewriting the artifact to match a report is how a project loses its ability to be checked.
2. **Never rewrite history.** Old verdicts and old reports stay. You may **label** a superseded file with a banner, but you may not change what it says. Anything you label, say so in your report.
3. **Where you cannot tell which is right, do not guess.** Write it down as an open disagreement and leave both standing.

---

## R1 — the engine file never got the fix (the real blocker)

`task.md` Group 3.1 requires the engine to own its model, be forbidden to read it, route decisions through the **Decision agent**, and carry the refusal rule. **On disk: zero mentions of the mental model, zero mentions of the Decision agent, no refusal rule, and `model: opencode/big-pickle` still on line 4.** The file was last modified at **05:07**, before the model existed (built 08:00–12:14). The mirror is byte-identical, so it faithfully copies a file that was still broken.

**Do:** add to `~/.config/opencode/agent/ontology-manager.md` — the model path in its owned list, the Decision-agent route, the refusal rule (stop and report when the Decision agent is unavailable, never fall back to your own judgement, never modify ontology data to make a question easier), and **delete the `model:` line** so the agent inherits the session's model. Then re-mirror to `ontology/.opencode/agent/ontology-manager.md` and re-run the operational check's step 3.

**Benchmark:** after this, `grep -ci 'mental model'` on the engine file is **not zero**, `grep -ci 'decision agent'` is **not zero**, `grep -c '^model:'` is **zero**, and the mirror is byte-identical to the global file. If step 3 still shows 0 Decision-agent calls, say so — **do not adjust the test to pass.**

## R2 — the change's task list says nothing happened

`openspec/changes/ontology-agent-mental-model/tasks.md` has **11 unticked boxes and 0 ticked**. Reality: Group 1 done, Group 2 done, Group 3 partially done, Group 4 failed, Group 5 done.

**Do:** tick the items that are genuinely complete. **Leave untick anything that is not** — Group 4 and the engine fix stay unticked. Add a short dated note under the list giving the true per-group state, including that Group 3's engine rules and Group 4's step 3 are outstanding.

**Benchmark:** every ticked box has something on disk behind it, and the unticked ones name their blocker. **A ticked box with no artifact behind it is worse than an unticked one.**

## R3 — the Implementation Report still asks for something already done

`implementation-report.md` line 219 asks to re-baseline the Group 5 bar from 15 to 14. That is **already done** — `task.md` Group 5 and `testing.md` B7 both carry 14, with a dated note.

**Do:** add a short dated line under that request marking it **satisfied**, and where. **Change nothing else in that report** — it is a true account of what happened at the time.

**Benchmark:** the request reads as resolved, and every other word of the report is untouched.

## R4 — the first testing report reads as a live verdict

`testing-report-v1.md` is a real pass against an **earlier** state, before the model existed. v2 supersedes it. Nothing at the top of v1 says so.

**Do:** add a clearly-marked banner at the very top of `testing-report-v1.md` naming v2 as superseding it and giving the reason — the model did not exist when v1 ran. **Change no other byte.**

**Benchmark:** `md5sum` of v1 is unchanged **except** for the banner, and you show both hashes. The v1 content below the banner is identical. If you cannot show this, you have rewritten history — that is a fail.

## R5 — item D7 is stated two different ways

`mental-model.md` row 7 now reads "completeness is a condition on the models — all models agree on the extension of a predicate — not a verdict that the answer is true." But the **prose narrative at line 46** still reads "Completeness here means the answer is **determined**, not that it is true" — the outcome word survives there, still bolded.

Both say the same thing substantively. One of them is stale.

**Do:** bring line 46 into line with the repaired row 7, keeping the surrounding meaning intact. **This is a gated artifact** — so record the edit as a dated amendment in `build-report.md`, with the reason and the source passage that supports the substance. **Do not re-run the gates**; a one-word restoration of substance the report already says is supported does not need a new gate. **Do not change anything else in the model.**

**Benchmark:** `mental-model.md` is still 105 lines, exactly one occurrence of the outcome word is removed, and the change is recorded as a dated amendment with its justification.

## R6 — `drift` is absent from the model

The model has **zero** occurrences of "drift" and no synonym for it (no staleness, no obsolete, no decay). Ontology maintenance over time is real expert territory.

**Do not repair this by inventing content.** Find whether the gathered sources actually support drift, and if so cite the exact passage. Then choose one and write it down:

- the sources support it and the model missed it → propose the repair, cite the lines, **do not apply it** without the owner ruling;
- the sources do not support it → record it as a **declared coverage gap**, in plain text, where a later reader will find it.

**Benchmark:** the gap is either repaired with a citation or declared in plain text. **Silently leaving it undocumented is the only wrong answer.**

## R7 — the registry row is stale

`openspec/tasks-registry.md` TASK-007 still says the Builder "stopped at Group 0 and correctly built nothing." The model is now built, gated, repaired, and independently tested; the engine fix is outstanding.

**Do:** update TASK-007's status to the true state — what is done, what is verified, what is outstanding (the engine fix, step 3, and the two content gaps). **Do not tick the row as done.** It is not done.

**Benchmark:** the row states the current truth, and a reader can tell from it alone that the task is **not** finished.

---

## Not this task's job

| Thing | Why not |
|---|---|
| **The other five agent files that pin a model** | TASK-019. Note the OM's own line is R1; the other five are not yours |
| **Re-running the Mental Model Agent** | The model is built and gated. R5 is a one-word restoration, R6 is a declared gap — neither is a rebuild |
| **Rewriting a verdict to match a report** | Forbidden. Label, never rewrite |
| **The video framework, other workspaces, the decision gate** | Not yours, as always |
| **Deciding whether `drift` gets repaired** | You propose; the owner rules |

## If you get stuck

**Report the disagreement and stop.** A record you cannot reconcile is a finding. A record you reconciled by guessing is a defect you manufactured.

---

## Rules for your report

- Write it to `openspec/tasks/TASK-007/recon-report.md`.
- **Per reconciliation: what disagreed, what you did, what you left alone, and why.**
- **Name anything you could not reconcile.**
- **List every file you touched and every file you deliberately did not.**
- Report real numbers, not the ones that would look tidy.
