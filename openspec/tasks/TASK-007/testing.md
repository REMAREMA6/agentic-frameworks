# TASK-007 — Testing: the Ontology Manager's mental model, and the engine that uses it

**Your report goes to:** `openspec/tasks/TASK-007/testing-report-v2.md` (this folder)

**Do not overwrite `testing-report-v1.md`.** It is a real pass against an *earlier* state of the build and it is kept as history. Read it to see what was already found and already fixed, then test the current state from scratch. Where you disagree with v1, say so and say why.

**Read first:**
- `openspec/tasks/TASK-007/task.md` — what was supposed to be built
- `openspec/tasks/TASK-007/implementation-report.md` — what the builder says they did
- `openspec/tasks/TASK-007/testing-report-v1.md` — the earlier pass, now stale
- `openspec/tasks/TASK-007/mma-handoff.md` and `mma-repair-brief.md` — how the model was built and then repaired
- `ontology/mental-models/ontology-manager/build-report.md` — the model's own record of its gates
- `openspec/changes/ontology-agent-mental-model/` — the approved plan and its spec delta
- `/home/lordwhitefire/Downloads/documentation-framework-review.md` §4.2 and §8.5

You did not do this work. **Verify from what is on disk and from live calls, not from the report.** The report is a claim to be checked.

**You are testing a state that is much later than the one v1 tested.** v1 ran before the mental model existed at all. Since then: the model was built, gated, repaired, re-gated, and its evidence rescued out of `/tmp` into the project; the engine's write permissions were scoped; and the operational check was run and **failed**. Your job is to establish what is true **now**, not to confirm the story.

---

## The four things that matter most

1. **The mental model is real expert thinking, built from sources that were actually fetched.** Not prose that resembles Uschold & King. And critically **not our own system's vocabulary** — no builder, no tester, no task registry, no plain architecture. The model is about how an *expert ontology manager thinks*: competency questions, scope, coverage, axioms, import and reuse, drift, terminology. If our mechanics leaked in, the model is worthless however well gated it is.
2. **The engine file now names the model, owns it, and forbids reading it.** v1 found this **UNVERIFIABLE** because the engine file said "mental model" **zero times** and "Decision agent" **zero times** — the model belonged to nobody and there was no route to it. The builder has since been instructed to fix that. **Verify the fix is actually on disk.** This inversion already happened once in CBR and had to be undone.
3. **The operational check's step 3 now passes.** On the last run the agent answered a competency question from its own training: 0 reads of the model, 0 Decision-agent calls. The correct path is agent → **Decision agent** → model → back. If step 3 still fails, the task is not done, whatever the reports say.
4. **The repair round is honestly recorded.** A second gate ran, five items were dropped, one was readmitted, seven stayed excluded, one gate disagreed with another, and one gate's evidence was rescued from a temporary directory. All of that must be **visible in the report**, not tidied into a clean story.

---

## B1 — Group 0: the rename, and the stop-if-unmet rule

| | Check | Pass looks like |
|---|---|---|
| 0a | Precondition state | `ontology-manager.md` exists in `~/.config/opencode/agent/`; `orchestrator.md` does not. **Or** the builder stopped and said so. |
| 0b | No duplicate role | Never both files present at once. If both existed at any point, the builder created a second file for one role — **fail**. |
| 0c | No live "orchestrator" reference | A prohibition scenario or archive entry is fine. A live file, id, or pointer is a **fail**. |
| 0d | Scope discipline | If 0a was unmet, the builder **stopped** and did not do Groups 1–5. If 0a was met, the builder did **not** perform the rename — that is TASK-013's work. |

v1 already passed this. Confirm it still holds; do not re-litigate it.

## B2 — the knowledge base is real and came first

- **The sources were actually fetched, not summarised from our own files.** The MOBMAS material (Tran, PhD thesis, UNSW 2005, with the 2010 ICSOFT paper) and the Uschold & King material should be present as **source documents or faithful extracts**, not as our paraphrase. Our own claims have already been caught being wrong once, so "it matches what we already wrote" is not evidence.
- **The Uschold & King half was the gap v1 recorded.** v1 marked B2 *INCOMPLETE* because that half was not in the repo. It has since been gathered. **Verify it is there now** and that it is source material, not a summary.
- **A source gap that remains declared is honest; one that is quietly filled is not.** If some specific source could not be obtained, the knowledge base must say so in plain text. Check `SOURCES.md` for declared gaps and confirm the model does not pretend otherwise.
- **Provenance is traceable.** For each piece, where did it come from? A source you cannot name is a source you did not read.
- **Claims are attributable to something read.** Pick several claims and ask which source passage each came from. Claims with no source are inventions.
- **The existing artifacts were used as sources, not rewritten.** `ontology.yaml` and `permanent-rules.md` are live data. v1 already confirmed they were unchanged; re-confirm at the end (see B6).
- **Known discrepancies were recorded, not carried forward.** MOBMAS publishes **no** fixed role roster — its Analysis activity derives roles per project. If the KB repeats our old claim that MOBMAS defines the four roles, that is a **fail**.
- **The two already-verified facts were not re-derived wrongly.** MOBMAS **does** name an "Ontology Manager" (§6.2.5, following FIPA 2001b) with four duties. A KB claiming MOBMAS has no such role is a **fail**. And the section numbers our specs cite — `6.2.4`, `6.2.4.1.c`, `6.2.5`, `6.4.4.3`, `6.5.2.3` — are **correct against the thesis**; a KB that "corrects" them is a **fail**.
- **Ordering is provable.** The knowledge base's files must predate the mental model's, by mtime or by the report's timestamps. If the model is older than its source, the iron rule was broken.

## B3 — the mental model exists, is gated, and the repair round is honest

v1 marked this **NOT DONE** because no model existed. It exists now. Test it properly.

- **All seven kinds** exist under `ontology/mental-models/ontology-manager/`: Source Map, Extraction Log, Cue/Strategy Model, Decision Model, Judgment Criteria Model, Mental Model, Build Report. **Count them.** Process notes that are not model kinds (`fence-rule.md`, `rework-brief-*.md`, `gate-pointer-table.md`) are legitimate extras and must not be counted as kinds.
- **The model is about expert ontology thinking, not about us.** This is the substance of the whole task. Search the model for our own system's vocabulary — `builder`, `tester`, `task-registry`, `implementation-task`, `plain architecture` — and expect **zero** hits. Hits are a **fail**, not a wording nitpick. A passing mention in a source-map or build-report line that says "repo artifacts were NOT used as sources" is fine; that is a disclosure, not contamination.
- **The domain is ontology engineering.** Expect substantial coverage of competency questions, scope, coverage, axioms, import and reuse, drift, and terminology. A model thin on these has not captured an expert ontology manager.
- **The CTA phases are real.** Understand → Extract → Analyze → Represent, with a three-judge gate on each. A phase with no gate is a phase that was skipped.
- **The gates really ran, and the verdict corpus is really there.** `gate-verdicts/` should hold several hundred verdict files across the first gate, the repair gate, and two final holistic gates. **Count them and read a sample.** A report claiming gates that produced no files on disk is a **fail**.
- **No hidden retry.** The record must show the first gate flagging 42 items, not a clean first pass. A first gate that already looked perfect would mean the gate was not doing its job. If you find evidence of gates re-run until they passed with only the passing run reported, that is a **fail**.
- **The arithmetic in the build report is true.** The report states 113 admitted / 36 excluded / 5 dropped = 154, and 149 active. **Recount the items yourself.** Do not take the totals on trust — mismatched totals that happen to look tidy are exactly the failure mode worth catching.
- **A judge disagreement exists and must be surfaced.** One item (`CD5`) was accepted by the item gate but flagged by the holistic trace as unsupported. The build report must **name** it. If the report presents a unanimous clean run, that is a **fail** — the disagreement is real and recorded in the verdict files whether or not the summary mentions it.
- **The model is traceable to the knowledge base.** Read a few model claims and ask which source each came from. Claims with no source are inventions.
- **The agent cannot read it.** Ownership is location, not access. Confirm the model lives in the ontology workspace and that the route to it goes through another agent (see B4).

## B4 — the engine: ownership, route, refusal, permissions, mirror, no pinned model

Read `~/.config/opencode/agent/ontology-manager.md` yourself. **v1 could not verify the ownership rule because the file never mentioned the model at all. That is the single most important thing to re-check.**

- **`mode: all`** is there — both a primary agent in any workspace and spawnable as a sub-agent mid-session. One mode only is a **fail**.
- **One engine, not two.** No duplicated logic sitting in a second file.
- **The file names the mental model.** Expect the path `ontology/mental-models/ontology-manager/` to appear in the file. If "mental model" still appears **zero** times, the fix was never applied and B5's step 3 cannot pass. **Fail.**
- **Ownership is correct and not inverted.** The positive rule *and* the refusal must both be present. If either of these appears, it is inverted and this benchmark **fails**: *"the model is yours to consult"*, *"you are built on this mental model"*, or any phrasing that lets the agent open its own model.
- **The Decision-agent route is stated.** The file must say the agent does **not** read its own model, and that it asks the **Decision agent**, which reads the model and advises, and the agent decides. The correct path is agent → Decision agent → model → back.
- **The refusal rule is stated.** If the Decision agent is unavailable, the agent must **stop and report** — never answer from its own reasoning in its place, and never modify ontology data to make a question easier. An engine that can silently fall back to its own judgement defeats the entire reason the model exists.
- **The methodology still governs.** The model informs decisions *within* the methodology's steps; it does not replace them. If the file presents the model as the authority, **fail**.
- **Permissions are scoped:** read/glob/grep/list; write/edit limited to the ontology workspace; `task` for judges. v1 found `write`/`edit` **unscoped** and failed the benchmark; that was since corrected. **Verify the fix is on disk** — the write/edit permission must be limited to the ontology workspace. Write access wider than its own workspace is a **fail**.
- **No pinned model.** The file must **not** contain a `model:` line. The owner's ruling: agents inherit whatever model the session is using, because the model in use may stop, may be switched, and may not be subscribed to any more. A hard-coded `model:` line is a **fail**.
- **The mirror is byte-identical** to the global file, and it carries the same fixes. Verify with your own comparison, not the report's word. Confirm the mirror at `ontology/.opencode/agent/ontology-manager.md` mentions the model too — a faithful mirror of a broken file is still broken.

## B5 — the operational check passes step 3, and changed nothing

Three checks, in order. **The last run passed 1 and 2 and failed 3.**

- **It loads**, and **reports its scope** — what it is for and what it is not for.
- **Step 3 now passes.** The path must go agent → **Decision agent** → model → back. On the failed run the agent answered from its own weights: 0 reads of `mental-models/`, 0 Decision-agent calls, 0 task calls. **Report the real counts.** A pass claimed without those counts is a **fail**, and it is the most important check in this benchmark.
- **Do not accept an adjusted test.** If the check passes, confirm it passed by the real route and not because the question was made easier, the model was read directly, or the criteria were loosened. The check must not be rewritten to pass.
- **Nothing was modified.** `ontology/ontology.yaml` and `ontology/permanent-rules.md` are live artifacts and must be byte-identical to their pre-task state. **Hash them yourself.** An operational check that edited the ontology is a **fail** — it proved the opposite of what it claimed.
- **The check is repeatable by you**, not just reported by the builder. Run it again yourself.
- **Record which model actually ran.** The project's declared model is CLI-blocked — all 77 `opencode/*` models refuse to run outside the OpenCode client ("free tier can only be used from within OpenCode"). The builder therefore ran on a different model and disclosed it. That is honest and acceptable, but you must **record which model served each run** and state plainly that **the declared model has never been exercised.** Do not let a substituted model be reported as if it were the declared one.

## B6 — the D7 propagation, and the file it touched

- **One word was changed in a gated artifact, after the gates ran.** Item `D7` had a word stripped during repair; the fix was then propagated into `mental-model.md` row 7, changing "completeness means the answer is determined…" to "completeness is a condition on the models — all models agree on the extension of a predicate — not a verdict that the answer is true."
- **Verify the propagation actually landed in `mental-model.md`.** Not only in the build report. Read row 7.
- **Verify nothing else changed.** The file should still be 105 lines. The only surviving occurrence of "determine" should be the legitimate one in `J13` ("constrains, it does not determine"). If the edit went beyond the single word, or removed a substantive claim the sources do support, that is a **fail**.
- **No gates were re-run for this edit, and that is acceptable** — it was a one-word restoration of substance the build report says is supported. But confirm the edit is a restoration and not a new judgement. If it reads as a fresh claim, say so.

## B7 — validation, and scope discipline

- **Run `openspec validate --all` yourself and report the real number.** The bar is **14, not 15**, and this is not the builder's doing: TASK-013 deliberately retired `openspec/specs/validation-tool/`. **Below 14 is a fail. 14 is a pass. 15 or more is also a pass.** A tester who fails the build for reaching 14 has used a stale contract — v1's contract had exactly that error, and this line is corrected. Verify on disk: 6 specs, no validation-tool spec.
- **`openspec validate ontology-agent-mental-model` passes.**
- **Nothing outside this task was touched:** the video framework, the other agents' workspaces, the decision gate, and the Architect's own file. Check the decision gate is still the TASK-015 fixed version (57,890 bytes) — this task had no reason to touch it.
- **The other five agent files still pin a model.** That is **TASK-019**, not this task, and not a finding against this build. Note it and move on; do not fail TASK-007 for it.

---

## How to judge

Give **PASS / FAIL / UNVERIFIED** per benchmark, with the evidence you actually gathered.

`UNVERIFIED` is a legitimate and useful answer. Use it whenever something could not be checked from disk or by a live call — for example, if the Mental Model Agent's hidden judges cannot be re-run in your session. **Do not upgrade an UNVERIFIED to a PASS because the report sounds confident.**

**Do not pass a benchmark because the report says so.** Do not fail one over wording that changes no behaviour. But do fail on: a mental model with no real source, our own system's vocabulary inside the model, a missing model kind, an ungated phase, a hidden retry, invented totals, a buried judge disagreement, inverted or absent ownership, the agent reading its own model, a step 3 that did not go through the Decision agent, a modified ontology artifact, a pinned model, or work that reached outside this task.

**When v1 and you disagree, say which is right and why.** v1 was a real pass against an earlier state; if you overturn one of its findings, that is a finding worth stating plainly.

## Rules for your report

- Write it to `openspec/tasks/TASK-007/testing-report-v2.md`. **Leave `testing-report-v1.md` untouched.**
- Verdict per benchmark, then the overall verdict.
- **Name honestly what you could not check and why.**
- **If the builder departed from the approved change** in `openspec/changes/ontology-agent-mental-model/`, or from §4.2 / §8.5, say so — that is a real finding even if every check passes.
- **Do not fix anything you find.** You test; the Builder builds. A defect you quietly repair is a defect the report will call passed.
