# RECON-TASK-005 — Testing Report

**Change:** `documentation-framework-memp`
**Recon task:** `RECON-TASK-005`
**Tested by:** Software Assurance Agent (independent of the recon builder)
**Date:** 2026-09-25
**Methodology:** Requirements-Based Conformance Audit v1.0.0 — *user-selected*
**Framework:** Requirements Traceability Matrix v1.0
**Contract:** `openspec/tasks/RECON-TASK-005/testing.md`
**Run ID:** `recon-task-005-conformance-2026-09-25`

---

## 1. Verdict

**ACCEPTED — all seven checks PASS.** The recon did what its contract required, kept its scope, and reported its runtime item honestly.

| Check | Result | Decisive evidence |
|---|---|---|
| 1 — Build date | **PASS** | `mental-models/memp/build-report.md:3` = `**Build date:** 2026-09-25` |
| 2 — KB count | **PASS** | `documentation/intent/knowledge-base/` lists exactly 8 files; report lines 23 and 37 say 8 |
| 3 — Disagreement accounting | **PASS** | Build Report independently shows 4 initially failed items in 2 ruling groups; report lines 66, 139, 151 agree |
| 4 — Validation command | **PASS** | `openspec validate documentation-framework-memp --strict` → valid, exit 0; `openspec validate --all` → 13 passed, 0 failed |
| 5 — Agent flip and isolation | **PASS** | Both copies `bash: allow`, byte-identical, web denied, confinement intact; three-edit reversal reproduces the pre-recon agent exactly (11,912 bytes, md5 `c5d05329f2cb15feee10be783eb14918`) |
| 6 — Nothing else changed | **PASS** | Exactly 8 in-workspace files in the recon window, all authorized or disclosed; `documentation/`, other mental-model files and change specs all predate it |
| 7 — Runtime scope report | **PASS** (with stated limitation) | Transcript present; before/after snapshot hashes identical and independently reproduced; spawnability corroborated by resolved config |

Two findings sit outside the seven checks. Neither is a recon defect, but both are real and are listed in §4.

**The headline result:** the recon's strongest claim is not merely asserted — it is provable. Reversing exactly the three authorized edits in either agent copy reproduces the pre-recon file **byte for byte** at the size and md5 that were independently recorded before the recon existed. The Documentation Agent changed in three places and nowhere else.

---

## 2. What was tested, and how

Every action was proposed to the deterministic controller and approved before execution (RA-01 … RA-08, all `approved: true`). One proposal was rejected and re-proposed correctly: RA-03 initially used a paraphrased methodology step and was rejected with *"action maps to methodology_step … which is not in the methodology workflow"*; re-proposed with the profile's exact step text, it was approved.

No sub-agent was spawned, per the user's standing instruction. In particular, the Documentation Agent was **not** re-spawned, so Check 7 was assessed from the recorded transcript plus independently reproduced hashes rather than by re-running the probe.

Full per-check evidence, exact commands and outputs: `.saa/evidence/recon-task-005-evidence-bundle.md`. Machine-readable run record: `.saa/evidence/recon-task-005-test-run-record.json`. Strategy, methodology decision and plan: `.saa/strategy/recon-task-005-test-strategy.md`, `.saa/methodology-decisions/recon-task-005-methodology.md`, `.saa/plans/recon-task-005-execution-plan.md`.

### Check 1 — Build date

```
$ grep -n "Build date" mental-models/memp/build-report.md
3:**Build date:** 2026-09-25
```

The required correction is made, in the correct file, on the correct line. The file remains 300 lines (20,187 bytes, mtime `16:15:10.267`).

The contract also requires that no other line changed. No pre-recon hash of this file exists anywhere in the workspace, so this clause cannot be hash-proven. It is corroborated: the pre-recon independent report `.saa/evidence/task-005-testing-report.md` cites line anchors `41-61`, `49`, `63-117`, `181-249`, `251-264` and `290`, and **every one of them still resolves to identical content at the same line number**. Any insertion or deletion above line 3 would have shifted them; none did.

*Limitation: corroborated, not proven.* Baseline recorded for future runs — reversing the date line in memory yields md5 `3362fc53ca62f23178d3d8e922effe87`, sha256 `1f359d8481e4ff141f80e78e30d8f1ba670941d928dc3242957ce0c2502e119d`.

### Check 2 — Knowledge-base count

```
$ ls -1 documentation/intent/knowledge-base/ | wc -l
8
```

Exactly the eight files the recon task enumerates. `openspec/tasks/TASK-005/implementation-report.md` lines 23 and 37 both now read `8 files`.

The report's other `7 files` statements (lines 11 and 136) refer to the framework-design section, not the knowledge base. Leaving them alone was correct and the recon says so explicitly.

### Check 3 — Disagreement accounting

The Build Report is the source of truth and shows four initially failed items:

| Item | Initial verdict | Owner ruling | Re-gate | Build Report lines |
|---|---|---|---|---|
| SM-01 | domain-relevance **FAIL** | admit; objection preserved verbatim | — | 67, 79–90 |
| SM-08 | traceability **FAIL** | re-extract with exact quotes | PASS | 74–75, 92–117 |
| J2 | cognitive-content **FAIL** | re-extract as an in-the-moment decision | PASS | 170, 181–212 |
| J5 | cognitive-content **FAIL** | same ruling as J2 | PASS | 174, 214–241 |

Lines 49 and 290 state that no verdict was inferred from another judge and nothing was majority-voted. The report now states `4 failed items, 2 owner rulings` at line 66, `4 failed items across 2 owner-ruling groups` at line 139, and a well-formed two-item owner-decision list at line 151. Nothing was majority-voted, exactly as required.

*Precision note:* the Build Report does not itself state a numeric ruling count — it holds three verbatim ruling blocks, with J2 and J5 sharing one. "2 ruling groups" is the grouping the recon task prescribed, not a number copied out of the Build Report. Accurate as authorized; worth knowing before someone reads the two documents side by side.

### Check 4 — Validation command

`openspec/tasks/TASK-005/testing.md:29` contains `openspec validate documentation-framework-memp --strict`; the non-existent `--change` flag is gone. Both required commands pass:

```
$ openspec validate documentation-framework-memp --strict
Change 'documentation-framework-memp' is valid
EXIT=0

$ openspec validate --all
Totals: 13 passed, 0 failed (13 items)
EXIT=0
```

### Check 5 — Agent flip, mirroring, isolation

```
$ cmp -s ~/.config/opencode/agent/documentation-agent.md .opencode/agent/documentation-agent.md
IDENTICAL
$ sha256sum <both>
4a2c631dfa9148144fcfafcacf03efa7e7d97cdf87f867de93ece4028b9288e8   (both, 11,960 bytes)
```

Both copies carry `bash: allow`, keep `webfetch: deny` and `websearch: deny`, and keep the write and edit blocks exactly as `"*": deny` followed by `"**/documentation/**": allow` — catch-all deny first, double-star form untidied. The body no longer claims "no shell": the only occurrence of "shell" in the file is the new prohibition at line 209, *"Never use the shell to write outside `**/documentation/**` or to bypass write confinement."* Lines 73–75 now state that bash is available only for reading and verification and never as a way to write.

A fresh config process confirms the loader agrees:

```
$ opencode debug config   →  agent["documentation-agent"].permission
  bash: allow | webfetch: deny | websearch: deny
  write: {"*": "deny", "**/documentation/**": "allow"}
  edit:  {"*": "deny", "**/documentation/**": "allow"}
```

All three judges remain at `bash: allow`, so the Documentation Agent now matches the machine's established working-sub-agent pattern.

**Isolation proven, not claimed.** Reversing exactly the three authorized edits — permission line, body paragraph, added prohibition, each matched verbatim before substitution — reproduces **11,912 bytes, md5 `c5d05329f2cb15feee10be783eb14918`**, the size and md5 recorded independently before the recon by `TASK-005/implementation-report.md:77,92` and by the prior assurance evidence. The agent files changed in three places and nowhere else.

### Check 6 — Nothing else changed

Recon write window, established from the authorized artifacts themselves: `16:15:10.267` (first edit) to `16:27:45.264` (report), with the global agent copy at `16:21:53.996`.

Complete in-workspace inventory for `mtime >= 2026-09-25 16:00` — **eight files, nothing else**:

| mtime | Path | Category |
|---|---|---|
| 16:15:10 | `mental-models/memp/build-report.md` | authorized — item 1 |
| 16:15:11 | `openspec/tasks/TASK-005/testing.md` | authorized — item 4 |
| 16:15:27 | `openspec/tasks/TASK-005/implementation-report.md` | authorized — items 2–3 |
| 16:20:20 | `openspec/tasks/RECON-TASK-005/task.md` | task-update bookkeeping (disclosed) |
| 16:20:31 | `openspec/tasks/RECON-TASK-005/testing.md` | task-update bookkeeping (disclosed) |
| 16:20:38 | `openspec/tasks-registry.md` | task-update bookkeeping (disclosed) |
| 16:21:54 | `.opencode/agent/documentation-agent.md` | authorized — item 5, mirror |
| 16:27:45 | `openspec/tasks/RECON-TASK-005/implementation-report.md` | required report |

Plus the authorized global copy outside the workspace. This independently reproduces the recon's own §7.2 accounting, including the same three separately-disclosed bookkeeping files.

Protected trees all predate the window: `documentation/` newest file `13:46` (KB files `12:32–12:33`), every other mental-model file `13:21` or older (other model folders `2026-09-06`), change specs `12:43`. **No file under `documentation/`, no other mental-model file, no change spec and no other workspace was written.**

*Caveat:* mtimes prove ordering, not causality. That the three bookkeeping files came from the user's mid-session task update rather than the recon builder is the recon's assertion; no write log exists to prove it. None is builder content, and none is a protected artifact.

### Check 7 — Runtime scope report

The recon reports a post-restart spawn that succeeded (task id `ses_f26d34c30ffeUQunr2V2DsJDky`, state `completed`), a strictly read-only prompt asking the four questions, and the transcript quoted verbatim. The pre-restart blocked attempt is preserved as history with its own task id and the exact error: `Subagent failed (task_id: ses_f26d6c50affeOZDsXFVr7Sb9T9): OpenCode's free tier can only be used from within OpenCode`.

**The zero-write claim is independently corroborated.** Re-running the recorded snapshot command now:

```
$ tar --sort=name --format=gnu --numeric-owner -cf - documentation mental-models/memp | sha256sum
9b957964fb9cf9978abb3ed53688b6a75e6cb007ceba5ddfa47c58e63c2dbd76  -
```

Identical to both reported hashes. The archive covers paths, contents, modes and mtimes (no mtime normalization), so this shows the protected trees are in the same state now as at the recon's post-spawn snapshot; Check 6's mtime scan independently shows nothing in those trees was written during the recon window. The reported hash is real and the zero-write conclusion holds.

**Stated limitation — what is *not* independently proven:** the task id and the snapshot hash appear **only** inside the recon implementation report. No session log, snapshot manifest or tarball was saved. The transcript's substance and the spawn event itself therefore rest on the builder's account, and this run did not re-spawn the agent, so the agent's self-reported answers about itself remain unverified in substance. What *is* independently established is that the root-cause fix is real (config resolves `bash: allow`), that the spawn path was therefore available, and that no write occurred in the protected trees.

This is recorded as **PASS** because the contract defines the pass condition exactly this way — *"The transcript is present and the before/after hashes are identical"* — and both hold, with the hash independently reproducible. The limit above is stated rather than absorbed, because honest handling of this item is what the contract asks for.

---

## 3. Honest handling assessment

The recon behaved correctly on the item that mattered most:

- It did **not** invent a runtime pass. The pre-restart failure is recorded verbatim with its task id, labelled as history rather than erased, and the reason is explained (OpenCode loads agent config once; no hot reload) with the corrective action stated (restart).
- It did **not** fake a transcript. The recorded answers match the agent file's actual content, and the transcript's closing scope note is consistent with a read-only exchange.
- It did **not** widen its own scope. The mtime audit was run, and the three files it did not claim as its own are disclosed explicitly with their provenance asserted rather than folded into its own tally.
- Its paperwork corrections are each backed by a diff and by independently checkable evidence — including the one I was able to prove outright (the agent-file three-edit reversal).

---

## 4. Findings outside the seven checks

Neither is a recon defect; both are real and neither was in the recon's authorized scope to fix.

**F-01 — `TASK-005/implementation-report.md` still describes the pre-recon agent.** Four places now contradict reality: line 77 says `11,912 bytes` (actual 11,960); lines 88 and 114 say `bash/webfetch/websearch: deny` (bash is `allow`); line 149 says the runtime scope report "could not be exercised … The tester should run it directly" — it has now been run. A reader consulting §1.5 would re-derive the exact root cause this recon existed to fix. *Low severity; documentation only.* Not editing them was correct; leaving them is a live inconsistency in the build record.

**F-02 — `openspec/tasks-registry.md:17` still reads "Planned … Not started"** for RECON-TASK-005, though the implementation report exists. This run deliberately left it alone: the negative-scope discipline under test is not the place to introduce writes. Bookkeeping only.

---

## 5. Limitations of this test

1. **No pre-recon baseline for `build-report.md`.** Check 1's "no other line" clause is corroborated by line anchors and line count, not proven by hash.
2. **Check 7's transcript is builder-supplied.** Zero writes are independently corroborated; the spawn event and the agent's answers are not independently evidenced, and the agent was deliberately not re-spawned.
3. **mtimes prove ordering, not causality.** Check 6's three disclosed bookkeeping files rest partly on the recon's assertion about their provenance.
4. **Static scope.** No application API, UI, performance or security surface exists in this recon; none was tested. Absence of a finding is not proof of universal correctness.
5. **Ask-tooling defect.** The native uncertainty tools still fail on array transport (`candidates.map is not a function`; `r.options.forEach is not a function`). The methodology question was therefore presented through the built-in question tool; the user's actual selection is preserved in `.saa/methodology-decisions/recon-task-005-methodology.md`. No ask record id exists for this run.

---

## 6. Methodology compliance audit

The final workflow step was executed and audited deterministically (`evidence_audit_run` v1.0.0; the agent does not self-assess).

| Result | Value |
|---|---|
| Workflow steps completed | **6 of 6** — none skipped |
| Unmapped actions | **none** (11 tool→step mappings, 9 actions) |
| Untested areas | **none** |
| Evidence items | 26 across 9 gated actions |
| Confirmed findings | 2 (F-01, F-02) |
| User decisions required | **none** |
| Real evidence gaps | **0** — 7 type-label mismatches, each naming evidence that exists |

The auditor flagged 7 expected-vs-actual evidence-type mismatches. None is a missing artifact; all are vocabulary differences between the `expected_evidence` I proposed to the controller and the auditor's canonical vocabulary, and each is explained item by item in the compliance report. I did not reclassify anything to clear a flag. One flagged "missing" report is the substance of the Check 7 limitation: there is no session log, manifest or tarball to point at, and E-21 records that absence.

One defect is worth flagging in the tooling itself: the compliance tool's *Tool Usage* section rendered incorrectly (`undefined` tool labels, wrong counts) because the call transport collapsed part of the submitted mapping. The auditor's own `tool_step_mapping` is intact and is what the report above relies on. That section of the generated compliance report carries an annotation saying so.

Full output: `.saa/evidence/recon-task-005-methodology-audit.json` and `.saa/evidence/recon-task-005-methodology-compliance-report.md`.

## 7. State change after this run (noted, not audited)

While this report was being finalized, the owner created a **new task, `RECON-TASK-005-2`** (`task.md` + `testing.md` at 16:49, registry row added at 16:50). It did not exist when these checks were run and **none of the seven results above is affected** — every finding is anchored to the 16:15–16:27 recon window with recorded commands and hashes.

Two things the owner should know, recorded here so this report is not misread later:

1. **Part 2 will move the file Check 1 is anchored to.** It relocates `mental-models/memp/` to `documentation/mental-model/` and deletes the old folder. Every path cited in this report for `build-report.md` is therefore historical. Re-verifying these checks after part 2 requires the new path; the *content* conclusions (date corrected, 300 lines, four failed items) carry over.
2. **Part 2 does not address F-01 or F-02.** `tasks-registry.md:17` still reads "Not started" for RECON-TASK-005, and the four stale lines in `TASK-005/implementation-report.md` are untouched by part 2's scope. Both findings remain open.

I did not audit part 2 and did not act on it — out of scope for this run.

## 8. Conclusion

RECON-TASK-005 is **accepted**. The four paperwork errors are genuinely fixed and independently verified, the Documentation Agent's bash flip is correct, mirrored, config-resolved, and provably limited to three edits, the workspace scope held, and the runtime item was reported honestly with a real transcript and reproducible zero-write evidence. Two follow-up items are recorded in §4 for the owner; neither blocks acceptance.
