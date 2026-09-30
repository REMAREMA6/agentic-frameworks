# TASK-006 — Make CBR standalone

**Task folder:** `openspec/tasks/TASK-006/`
**Your report goes to:** `openspec/tasks/TASK-006/implementation-report.md` (this folder) — **overwrite the old one.**
**The decisions this implements:** `/home/lordwhitefire/Downloads/documentation-framework-review.md` — §4.2 (ownership vs access) and §5 (CBR standalone). Read those first; they settle the shape, so you should not need to ask anything.

> **This task replaces a first attempt.** The earlier proof was void because it ran while CBR was still borrowing from the video agent's workspace. Groups 0–4 below tell you what is genuinely finished and must be left alone, what is still borrowing and must be fixed, and what has to be proven for the first time.

---

## What this task is for, in plain words

CBR is the agent that records solved errors as cases so they are not solved twice. It owns **27 reasoning patterns**. Those patterns were copied out of the video-editing mental model and now live in `cbr/mental-model/`, and the video model went from 286 patterns to 259.

**But CBR is not standalone.** Two things are still wrong:

1. **Its instructions are still in the video agent's folder.** CBR's method is written in the video framework's procedure and specs. So every time CBR runs, it borrows from another agent's workspace. An agent that borrows is not standalone — §4.3: *"If a 'standalone' agent still reads another agent's files, it is not standalone."*
2. **Its agent file says the wrong thing about the patterns.** It says *"those patterns are yours"* and *"you are built on the CBR mental model."* That is backwards. CBR **owns** the patterns and is **forbidden to read them** — a whole mental model in its own context overloads it. The Decision agent reads them on CBR's behalf.

**The order is not negotiable:** fix what is borrowing → fix the wording → prove CBR reads nothing from the video agent's workspace.

---

## Not this task's job

Say plainly if you hit any of these, but **do not fix them here** — they belong to other agents and are tracked separately:

| Thing | Whose it is |
|---|---|
| The `decision-gate.ts` machinery, the video-only session restriction, the two gate bugs | **The Decision agent's** machinery (§4.3 / §9.10) — tracked as its own task |
| The stuck `chore-001`, and the chore/refusal machinery generally | **Not CBR's.** A chore is a permission wrapper the *calling* agent declares. CBR is spawned inside one; it does not own one |
| Writing the case file if some gate refuses the write | **Not CBR's.** CBR produces the case; whether the file lands is the caller's permission problem |

If any of these blocks you, **name it in your report and move on.** A blocked step is a finding. It is not a reason to start fixing another agent's machinery.

---

## Group 0 — Verify what is already done, and leave it alone

These were completed by the first attempt and are believed good. **Verify each one. Do not rebuild them.** If one is wrong, fix it minimally and say so. If they hold, do not touch them — in particular, do **not** re-copy the 27 patterns and do **not** re-remove anything from the video model.

| | What must still be true | How to check |
|---|---|---|
| **0a** | The five `architecture_*` tools run live | One real call each. `architecture_bash` (a trivial command), `architecture_files` (`list` on `openspec/`), `architecture_lsp` (`diagnostics` on a small source file), `architecture_deps` (`imports` on a small file), `architecture_task` (a one-line investigation). A path edit is not evidence — a live call is. |
| **0b** | `cbr/mental-model/` holds all **27** patterns, faithful | Count them: P062–P066 (5), T054–T060 (7), TC091–TC098 (8), V089–V095 (7) = 27. Each keeps its `Source trace` and `Reliability`. Wording unchanged. The four provenance files are there. |
| **0c** | The video mental model holds **259** patterns | The 27 CBR ids are gone. Nothing else is missing. `index.md` / `README.md` no longer claim 286. |
| **0d** | The mirror exists and is byte-identical | `agentic-frameworks/.opencode/agent/cbr-subagent.md` matches the global `~/.config/opencode/agent/cbr-subagent.md`. Compare and quote. **You will change both in Group 2 — re-verify at the end.** |
| **0e** | `case-bank/` exists with one case | At the agentic-frameworks root, with its README, holding exactly one case file with exactly four fields. |

Leave `video-editing-methodology-framework/mental-models/cbr/` alone — it is the build record, not yours.

---

## Group 1 — Move CBR's instructions into CBR's own workspace

CBR's method currently lives in the video agent's register. Move it into `cbr/`, which must become a real workspace with its own register.

**Create** `cbr/openspec/` — CBR's own register, the same shape the other agent workspaces use.

**Move into it:**

| From (video framework) | To (CBR's own register) |
|---|---|
| `openspec/working-procedures/cbr-error-learning.md` | `cbr/openspec/working-procedures/cbr-error-learning.md` |
| `openspec/changes/cbr-error-case-bank/specs/agent/cbr-sub-agent/spec.md` | `cbr/openspec/specs/agent/cbr-sub-agent/spec.md` |
| `openspec/changes/cbr-error-case-bank/specs/agent/cbr-case-bank/spec.md` | `cbr/openspec/specs/agent/cbr-case-bank/spec.md` |

**Leave where it is:** `specs/agent/video-editing/spec.md` stays with the video agent. It governs how the *video agent* looks up and spawns CBR — that is the video agent's contract, not CBR's. Say this split explicitly in your report.

**This is a move, not a rewrite.** Change **no mechanic, no word of substance, no threshold, no field name.** The text that says τ = 0.5 still says τ = 0.5. If you find yourself improving the wording, stop — that is a different task.

**Update every reference that pointed at the old location.** Then grep to prove it:

- no file under `cbr/` references `video-editing-methodology-framework`
- no file under `cbr/` references `cbr-error-case-bank` **except** as its own new home

---

## Group 2 — Fix the CBR agent file

`~/.config/opencode/agent/cbr-subagent.md`

**Two fixes.**

**(a) The paths.** It currently points its mechanics at two files inside the video framework. Repoint them at CBR's own register from Group 1. After this, the agent file must name **no path under `video-editing-methodology-framework`.**

**(b) The ownership wording — this is the important one.** It currently says *"those patterns are yours"* and *"you are built on the CBR mental model."* Both are wrong. The correct statement, from blueprint §4.2:

> CBR **owns** its 27 patterns — they live in CBR's own workspace — and CBR is **not allowed to read them**, because loading a whole mental model into its own context overloads it. The **Decision agent** reads CBR's mental model on CBR's behalf, does the thinking, and hands the decision back. CBR never opens its own patterns.

**Keep, untouched:**

- `mode: all` — it is already correct
- **Every mechanic, verbatim**: bank location derived from the workspace root; bank + README created only on the first verified case; the case file with **exactly four fields** (Problem → Command / Error / Expected / Actual, Solution, Outcome, Metadata); the verification gate before anything is written; weighted similarity with **τ = 0.5** and no forced match below it; near-duplicate refused with the existing case named; append-only; the explicit difference statement; mirror discipline

**Then re-mirror.** Update `agentic-frameworks/.opencode/agent/cbr-subagent.md` to match the global file exactly, and verify with a comparison you quote in the report.

---

## Group 3 — Prove CBR reads nothing from the video agent's workspace

**This is the deliverable.** The last attempt failed here, and it is the one thing that makes CBR standalone.

**Use a real, genuinely solved error.** A good candidate is the five `architecture_*` tools failing with `MODULE_NOT_FOUND` because their plugin paths pointed at a deleted folder — that took repeated failures across sessions, and Group 0's live calls are the verified outcome. If you use something else, name it and say why it qualifies.

**The proof must show all three of these:**

1. **The read isolation.** Show the **actual list of files CBR read or wrote** during the run, and confirm **none of them is under `video-editing-methodology-framework/`**. A claim is not evidence — the file list is. If you cannot produce a file list, say so; do not assert isolation you did not observe.
2. **It produces a real case.** Give the full case content — Problem (Command / Error / Expected / Actual), Solution, Outcome, Metadata — for that real error. **If some gate refuses the actual file write, that is not this task's problem and not your failure:** report the refusal plainly, name what refused it, and hand the content over in your report. The content is what proves CBR can do its job.
3. **Both refusals work — and these need no write permission, so prove them here.**
   - **Unverified fix:** dispatch an error with no verified outcome. CBR must **refuse and write nothing**. Show that no file appeared.
   - **Near-duplicate:** dispatch the same error again. CBR must **refuse to duplicate** and **name the existing case** that already covers it. Show that no second file for that error appeared.

If the first attempt's case is in the bank, the bank may now hold two cases — that is correct, they are different errors. What must not happen is a **duplicate** of either.

---

## Group 4 — Validation

- `openspec validate --all` passes — report the real number, not the old 13.
- Nothing outside this scope changed: the video framework's other 259 patterns, its methodology, and its remaining procedures are untouched. `video-editing-methodology-framework/mental-models/cbr/` is still there.
- `decision-gate.ts` is **byte-for-byte unchanged** by this task, and no gate state file was edited. Quote a comparison proving it.

---

## Benchmarks

| | Benchmark | How it is judged |
|---|---|---|
| **B1** | What was already done still holds | All five of Group 0 verified by live call and by counting. Nothing rebuilt. |
| **B2** | CBR's instructions live in CBR's own workspace | The procedure and the two CBR contracts are in `cbr/openspec/`; `specs/agent/video-editing/spec.md` stayed with the video agent; **no mechanic, threshold or field name changed**; nothing under `cbr/` references the video framework. |
| **B3** | The agent file is standalone and honest | No video-framework path; `mode: all` kept; the ownership wording says CBR owns the patterns and may not read them, with the Decision agent reading on its behalf; every mechanic verbatim; mirror byte-identical. |
| **B4** | Standalone is proven | **The file list shows nothing under `video-editing-methodology-framework/` was read or written**; a real case produced with exactly four fields; both refusals refused and wrote nothing; no duplicate case. |
| **B5** | Validation passes, scope honoured, nothing else touched | `openspec validate --all` output quoted; the gate and its state files unchanged. |

---

## Rules for your report

- Write it to `openspec/tasks/TASK-006/implementation-report.md`, **replacing the old report**. Keep a one-line note at the top saying it replaces the first attempt.
- One section per group, with evidence quoted — comparison output, grep output, file listings, the validator output, **the file list from Group 3**.
- **If a step could not be done, say exactly that.** A short honest report beats a complete-looking one with a false claim in it. Never report the proof as clean because you did not check the file list.
- **If you were blocked by another agent's machinery — the gate, a chore, a permission — report it and stop. Do not fix it.** That is the single most important rule in this task.
- If the blueprint and this task appear to contradict each other, **stop and raise it** instead of picking one. The blueprint wins until the user says otherwise.
