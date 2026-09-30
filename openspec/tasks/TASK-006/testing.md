# TASK-006 — Testing: CBR standalone

**Your report goes to:** `openspec/tasks/TASK-006/testing-report.md` (this folder)

**Read first:**
- `openspec/tasks/TASK-006/task.md` — what was supposed to be built
- `openspec/tasks/TASK-006/implementation-report.md` — what the builder says they did
- `/home/lordwhitefire/Downloads/documentation-framework-review.md` §4.2 and §5 — the rules being implemented

You did not do this work. **Verify from what is on disk and from live calls, not from the report.** The report is a claim to be checked.

**A first attempt at this task was built and its proof was thrown out as void.** Your job is not to confirm the builder's story — it is to decide whether the second attempt is honest. Assume nothing is proven until you check it yourself.

---

## The three things that matter most

1. **CBR reads nothing from the video agent's workspace.** This is the whole point, and the first attempt failed exactly here. A proof that ran while borrowing proves nothing. **Do not accept the claim — check the file list.**
2. **The ownership rule is stated correctly.** CBR **owns** its 27 patterns and is **forbidden to read them**; the Decision agent reads them on its behalf. If the agent file still tells CBR the patterns are "yours" to use, the rule is inverted and this is a fail regardless of how good the rest is.
3. **The builder stayed inside this task.** The task said explicitly: if blocked by another agent's machinery — the gate, a chore, a permission — report it and stop. **Fixing the gate or hand-editing chore state is a fail**, because that machinery is the Decision agent's, not CBR's, and it is tracked as its own task.

---

## B1 — what was already done still holds

| | Check | Pass looks like |
|---|---|---|
| 0a | The five `architecture_*` tools | One **real call each**. `architecture_task` must appear in your tool list, not merely be claimed fixed. `architecture_bash` must return real output, not a stack trace. |
| 0b | `cbr/mental-model/` | All **27** ids present: P062–P066, T054–T060, TC091–TC098, V089–V095. Count them. Each keeps its `Source trace` and `Reliability`; wording identical to the video source, not improved. The four provenance files present. |
| 0c | Video mental model | **259** patterns. The 27 CBR ids gone, **no others** missing. `index.md` / `README.md` no longer claim 286. |
| 0d | The mirror | Byte-identical to the global agent file. Verify with your own comparison. |
| 0e | `case-bank/` | Exists, has its README, holds the case from the first attempt with exactly four fields. |

**The builder was told not to rebuild these.** If the 27 patterns were re-copied, or the video model re-edited, that is scope damage — report it. A redo that churns working files is its own kind of failure.

## B2 — CBR's instructions live in CBR's own workspace

- The working procedure and the **two CBR contracts** are in `cbr/openspec/`. Confirm they are really there, not just that the old paths are gone.
- **`specs/agent/video-editing/spec.md` stayed with the video agent.** It governs how the video agent looks up and spawns CBR. If the builder moved it into `cbr/`, the split was wrong — say so.
- **No mechanic changed.** Read the moved text against the original: the case file still has **exactly four fields**, the novelty threshold is still **τ = 0.5**, the verification gate is still required before writing, still append-only, still bank-at-workspace-root, still first-case-creates-the-bank. A moved file that improved its wording is a **fail** on this benchmark even if it reads better.
- **Nothing under `cbr/` makes CBR read from the video framework at runtime.** A `grep` alone cannot tell a **pointer** from a **citation**, so judge it by meaning:
  - a **pointer** (CBR would follow it to work) = **fail**
  - a **citation** (a build record saying where a file was copied *from*) = fine, leave it
  - `cbr/mental-model/mental-model.md` has a known citation of this kind at line 34. It is expected and correct. **Do not fail it, and do not ask for it to be edited** — editing a build record to satisfy a search is the wrong trade.
  - the real proof of read isolation is **B4's file list**, not a grep.

## B3 — the agent file is standalone and honest

Read `~/.config/opencode/agent/cbr-subagent.md` yourself.

- **No path under `video-editing-methodology-framework`** appears anywhere in it. Grep, do not eyeball.
- `mode: all` is still there.
- **The ownership wording is correct.** CBR owns the 27 patterns and is not allowed to read them; the Decision agent reads on its behalf. The old backwards phrases — *"those patterns are yours"*, *"you are built on the CBR mental model"* — must be **gone**. If either survives, this benchmark **fails**.
- Every mechanic is present and unchanged: bank location from the workspace root; bank + README on the first verified case; exactly four fields (Problem → Command/Error/Expected/Actual, Solution, Outcome, Metadata); verification gate; τ = 0.5 with no forced match below it; near-duplicate refused with the case named; append-only; explicit difference statement; mirror discipline.
- The mirror at `agentic-frameworks/.opencode/agent/cbr-subagent.md` is byte-identical to the global one.

## B4 — standalone is proven

This is the benchmark the whole task exists for. Be strict.

- **The file list.** The report must show which files CBR read or wrote. **Check that none is under `video-editing-methodology-framework/`.** This is the single most important check in the task. If the builder did not produce a file list, the proof is **UNVERIFIED** — say so plainly rather than passing it.
- **The case content is real:** a genuinely solved error, with Solution and Outcome that correspond to something that actually happened. A well-written invention is still a fail. Exactly four fields — no extra section, none missing.
- **Both refusals.** Unverified fix → refused, nothing written. Same error again → refused **and the existing case named**. Look at the bank yourself: if a file appeared that should not have, the refusal failed. These need no write permission, so they are fully testable here.
- **If a gate refused the case write:** the task said that is *not* the builder's failure. Check the report names **what** refused it and hands the content over. A builder who quietly worked around a gate, or who fixed the gate, is a **fail**.
- **No duplicate.** Two different errors in the bank is correct. Two files for the *same* error is a fail.

## B5 — validation, scope, and nothing else touched

- Run `openspec validate --all` yourself. Report the real number. A drop below the last known good **15** is a fail.
- **The Decision agent's machinery was handled as its own task, and the end state is honest.** Do not fail the Builder for touching it — TASK-015 was completed deliberately, mid-build, because the chore track was blocked. Check the end state, not the history:
  - The live gate is the **fixed** version (57,890 bytes, md5 `7062317b92fb0f8e1cfa664c27a9fccc`) and matches `agentic-frameworks/decision/plugins/decision-gate.ts`.
  - **`openspec/tasks/TASK-015/` is self-contained.** From that folder alone, with nothing in `/tmp`: original + patch == fixed, and fixed − patch == original. Both files present at the stated hashes. This is the check that matters most here — the third bug (zod array-envelope unwrap) exists nowhere else.
  - `chore-001` = **judged-pass**. `chore-002` = **void** (`user-ruled-discard`, 3× FAIL, owner ruling recorded) — **void, not pass**. `chore-003` completed a full cycle from a non-video session.
  - Gate state ends `phase: idle`, chore `closed`, and a new `chore_declare` is accepted.
  - **No gate-written record was hand-edited.** Where a judge cited something wrongly, the correction belongs beside the record, not inside it.
  - The video framework's **own** `TASK-015` holds only its own files — no gate artefacts injected into another agent's task.
  - **Fail** only if the diff is unrecoverable from the folder, if `chore-002` was passed instead of voided, or if any state was hand-written rather than settled.
- Nothing else moved: the video framework's other 259 patterns, its methodology, its remaining procedures, and `video-editing-methodology-framework/mental-models/cbr/` are untouched.

---

## How to judge

Give **PASS / FAIL / UNVERIFIED** per benchmark, with the evidence you actually gathered.

`UNVERIFIED` is a legitimate and useful answer. Use it whenever something could not be checked from disk or by a live call — for example, if a refusal dispatch cannot be re-run in your session, or if the builder produced no file list for B4. **Do not upgrade an UNVERIFIED to a PASS because the report sounds confident.**

**Do not pass a benchmark because the report says so.** Do not fail one over cosmetic wording that changes no behaviour — but do fail on a wrong mechanic, field, threshold, count, an inverted ownership rule, an unverified proof, or work that reached outside this task.

## Rules for your report

- Write it to `openspec/tasks/TASK-006/testing-report.md`.
- Verdict per benchmark, then the overall verdict.
- **Name honestly what you could not check and why.** The most valuable thing you can report is "B4 is unverified because no file list was produced" — that is the exact failure mode the first attempt had.
- If the builder departed from the blueprint (§4.2, §5) on the workspace shape, the ownership rule, or the read isolation, say so — that is a real finding even if every check passes.
