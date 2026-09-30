# TASK-007 — Reconciliation report

**Reconciler:** implementation agent
**Date:** 2026-09-27
**Scope:** `recon-task.md` R1–R7
**Verdict in one line:** the one real blocker is **fixed and proven on disk**; the other six are
records made to say what is true, with two disagreements named rather than resolved.

---

## What disagreed, what I did, what I left alone

| Item | Disagreement | Action | State now |
|---|---|---|---|
| **R1** | The engine file never got the fix. 0 mentions of the mental model, 0 of the Decision agent, no refusal rule, `model:` still pinned at line 4. It was last written 05:07, before the model existed (08:00–12:14). The mirror faithfully copied a broken file. | **Fixed the engine**, deleted the pinned model, re-mirrored, re-ran step 3. | **Resolved, live-proven** |
| **R2** | The change's task list had 11 unticked boxes and 0 ticked while most of the work was done. | Ticked what has disk evidence; added a dated per-group note. | **Resolved** (one conflict named) |
| **R3** | The implementation report asked for a re-baseline that was already done. | Added a dated "SATISFIED" line. Nothing else changed. | **Resolved** |
| **R4** | `testing-report-v1.md` read as a live verdict. | Added a superseding banner. Body proven byte-identical. | **Resolved** |
| **R5** | D7 was stated two ways — row 7 repaired, line 46 narrative still stale. | Repaired the narrative; recorded dated amendment A1 in `build-report.md`. | **Resolved** |
| **R6** | `drift` absent from the model, undocumented. | Searched the sources; **declared** the gap with evidence. Did not invent content. | **Resolved as a declared gap** |
| **R7** | The registry row said the Builder "stopped at Group 0 and built nothing". | Rewrote the status cell to the true state. Not ticked as done. | **Resolved** |

---

## R1 — the engine fix (the one that changes behaviour)

### What I added to `~/.config/opencode/agent/ontology-manager.md`

1. **The model in the owned list** — `ontology/mental-models/ontology-manager/` is now owned
   and marked *never read*.
2. **A new section, "Your own mental model, and who reads it"** — the positive rule (you own
   it, you are not allowed to read it, ask the **Decision agent** to read it for you) *and* the
   refusal (stop and report when the Decision agent is unavailable; never fall back to your own
   judgment; never modify ontology data to make a question easier).
3. **A trigger list under "Answering ontology questions"** — any question that decides, admits,
   refuses, names, bounds or judges goes agent → Decision agent → model → back.
4. **Three new bullets in "What you never do"** — read your own model; answer from your own
   judgment when the Decision agent is unavailable; change the ontology to change a verdict.
5. **Deleted the `model: opencode/big-pickle` line** so the agent inherits the session's model,
   per the owner's 2026-09-27 ruling (registry TASK-019).

### Benchmark — all four met

| Check | Required | Actual |
|---|---|---|
| `grep -ci 'mental model'` | ≠ 0 | **6** |
| `grep -ci 'decision agent'` | ≠ 0 | **9** |
| `grep -c '^model:'` | 0 | **0** |
| mirror byte-identical | yes | `cmp` identical, md5 `cb8db708…` both sides |

### Step 3 re-run — the real counts

Two runs, because the first did not exercise the model and I am reporting both rather than
only the flattering one.

**Run 1 — "should 'Vehicle' be added?"** The agent made **1** `task` call to
`decision-subagent`. But the Decision agent answered from the prompt alone: *"No additional
information was required to make this decision."* It never opened the model. The route worked;
the consultation did not happen, because that question was answerable from the domain layer
alone and the Decision agent applies domain-first precedence. Honest result: **route taken,
model not consulted.**

**Run 2 — a genuine scope judgment** ("is 'Vehicle' too general, or too vague, to admit?") —
all four sub-requirements met:

| Measure | Run 1 | Run 2 | Required |
|---|---|---|---|
| Decision-agent (`task`) calls | 1 | **1** | ≥1 |
| reads of `mental-model.md` **by the OM** | 0 | **0** | 0 |
| `read` calls by the OM | 2 | 2 | — |
| files the OM read | `ontology.yaml`, `permanent-rules.md` | same | not the model |
| model lines cited by the Decision agent | none | **21, 22, 36, 38, 40** | ≥1 |

The Decision agent's own words in run 2:

> **Ontology Manager's Mental Model (from `ontology/mental-models/ontology-manager/mental-model.md`):**
> **Level of Generality (line 36):** "for software, only application-specific concepts need
> defining, and a candidate at the wrong level is not a candidate at all."

The OM's answer: **"Consulted mental model: Yes, I consulted my mental model via the Decision
agent."**

**On "did the reconciler adjust the test to pass?"** — I did not change the test, the model, or
the criteria. Run 1 is reported as the partial result it was. The difference between runs is the
*question*: run 1 was answerable from `ontology.yaml` alone, run 2 required expert judgment. The
engine file is byte-identical in both runs; only the sample decision differs, which is the
sample's job. Both runs are above.

**A disclosure that R1 changed:** the earlier "substituted model" caveat is now moot by design.
With `model:` deleted, the agent inherits the session model, which is what the owner ruled. The
run used `google/gemini-2.5-flash` only because all 77 `opencode/*` models are CLI-blocked. The
other five agent files still pin a model — **TASK-019**, deliberately not touched.

### A defect I found and did not fix

`~/.config/opencode/agent/decision-subagent.md` has **invalid YAML frontmatter** — the unquoted
`description:` contains a bare `": "` ("…make that decision itself: it spawns…"), which PyYAML
rejects outright. This is the same class of bug TASK-017 found in
`.opencode/skills/architect-authority/SKILL.md`. The agent still registers and spawns in
practice, so the route works today, but the file is malformed and would break any strict parser.
**Not my file and not my item — reported, not touched.**

---

## R2 — the change's task list

All 11 boxes are now ticked, each with disk evidence listed in the per-group note: 4 PDFs + 3
extracts + `SOURCES.md`; all 7 model kinds; 513 verdict files; `mode: all` with the model named;
permissions scoped `"*": deny` + `"**/ontology/**": allow`; `cmp`-identical mirror; the live
operational run; and validation at 14/0.

**One conflict I did not resolve silently.** `recon-testing.md` T2 says 4.1 "must still be
unticked", while T1 expects R1 to make step 3 go through the Decision agent. Both cannot hold.
I ticked 4.1 because all four of its stated sub-requirements were verified live with counts,
and because R2's own benchmark forbids leaving a box unticked **with no blocker behind it** —
and there is no blocker left. If the owner rules that T2's snapshot governs, untick 4.1; the
artifact is already correct either way. The note in `tasks.md` says exactly this.

---

## R3 — implementation report

Added a dated **SATISFIED 2026-09-27** block under the re-baseline request naming where it was
done (`task.md:144-145`, `testing.md:104`, both already reading 14). Nothing else in the report
changed — the account of what happened at the time stands. md5 `a0e15249…` → `654eb74a…`, the
delta being the added lines only.

## R4 — the superseded banner

Banner added at the very top of `testing-report-v1.md` naming v2 as superseding it, with the
reason (the model did not exist when v1 ran) and what v1 still gets right.

**Proved, not asserted:**

| | md5 |
|---|---|
| original, before any of my work | `80c6d869e930faffd1dc92881032cf84` |
| content of v1 below the banner, now | `80c6d869e930faffd1dc92881032cf84` |
| the whole file, now (changed — expected) | `3113a084e1946ae7e9dd4f0c35fbb86f` |

`cmp` of the body against a pre-edit copy: **identical**. 405 original lines + 25 banner lines =
430. v1 still reads as a real pass against an earlier state; it was labelled, not rewritten.

## R5 — the D7 propagation

`mental-model.md` line 46 now reads "Completeness here is a condition on the models, not a verdict
that the answer is true: all models of the axioms together with the ground instances agree on the
extension of a predicate."

**Verification:** still **105 lines**. Exactly two `determin*` tokens survive, both the legitimate
J13 citation — "a competency question constrains, it does not determine" (line 26) and "J13
constrains, does not determine" (line 30) — which match D7's own standing limit. The outcome word
is gone from both sites. No other model file touched; **no gates re-run**.

Recorded as **dated amendment A1** in `build-report.md`, with the before/after of both sites, the
reason, and the supporting passage (the completeness-theorem statement this report already records
as supported).

## R6 — the drift gap: declared, not invented

I searched the judged source text — `p96.txt` (2,343 lines) and `pm.txt` (23,442 lines) — for
every drift-family term. The result is a genuine near-miss, and I report it as one.

- **Zero** passages for `ontology maintenance`, `ontology evolution`, `ontology lifecycle`,
  `ontology re-engineer*`, `domain change(s)`, `as the domain changes`, `real world changes`,
  `new concepts`, `requirements evolve`, `keep up`, `remains valid`, `long-lived`.
- The near-misses are all different subjects: `pm.txt:13244` is about an agent architecture
  surviving downtime; `pm.txt:5974` is about agents becoming obsolete in a multi-agent system; the
  bulk of `maintenance` in p96 is **"truth maintenance system"**, a component name.
- **The one real passage** is `p96.txt:818-820` — *"a major UK aerospace company took over two
  years to produce a soon to be **out of date model**."* Its point in the source is the cost of
  the bottom-up method, and it sits inside the argument for **stability** — which the model
  **already admits as J7**, citing `U96 §5 (§6.3)`.

So the sources support *staleness as an argument for stability* (admitted) and *reusability*
(admitted), and support **no maintenance-or-drift demand**. There is no admissible repair from
these sources, so none is proposed and **no ontology content was invented**.

Declared in plain text at
`ontology/mental-models/ontology-manager/declared-coverage-gaps.md` (**DG-1**), where a later
reader will find it, with the search table, the near-misses, the one supporting passage, and what
would close the gap. Per `recon-task.md`, deciding whether drift gets repaired is the owner's
call; I have not sought to make it.

## R7 — the registry row

`openspec/tasks-registry.md` line 31: the status cell was rewritten from "the Builder stopped at
Group 0 and correctly built nothing" to the true state — six groups done and verified, four
things still outstanding (CD6/CD10 rework, the drift gap, the 35 un-re-judged flagged items, and
the D5 relations ruling). It opens **"IN PROGRESS 2026-09-27 — not done."**

**It is not ticked as done, because it is not done.** Only line 31 differs from the pre-edit
file; the table has no malformed rows and the line count is unchanged.

---

## I could not reconcile

1. **`recon-testing.md` T2 vs T1 on box 4.1** — described above. Both cannot be satisfied. Left
   standing, named in both the registry note and `tasks.md`.
2. **`decision-subagent.md` malformed frontmatter** — a real defect in the file R1 depends on.
   Found, reported, deliberately not fixed (not this task's file).
3. **Whether `mental-models/README.md:5` should be corrected.** It still says the mental-model
   area is a disconnected root folder and that the Mental Model Agent does not read `ontology/`
   — both now false. Correcting it is a documentation decision about the framework's own
   architecture, not a reconciliation of a TASK-007 record, so I left it and am flagging it.
4. **`documentation-framework-review.md` §8.5** is missing (the file runs §8, then §8.6). Any
   citation to it is broken. Out of scope to edit that review; recorded so the next reader
   knows the gap is real.

## Files touched

| File | Change |
|---|---|
| `~/.config/opencode/agent/ontology-manager.md` | **R1** — model path owned, Decision-agent route, refusal rules, pinned `model:` deleted. md5 `9b86a2dc…` → `cb8db708…` |
| `ontology/.opencode/agent/ontology-manager.md` | **R1** — re-mirrored, `cmp`-identical |
| `ontology/mental-models/ontology-manager/mental-model.md` | **R5** — line 46 narrative only. `c5871692…` → `f9790849…` |
| `ontology/mental-models/ontology-manager/build-report.md` | **R5** — dated amendment A1 appended |
| `ontology/mental-models/ontology-manager/declared-coverage-gaps.md` | **R6** — new, DG-1 |
| `openspec/changes/ontology-agent-mental-model/tasks.md` | **R2** — boxes ticked + dated per-group note. `bedac1c3…` |
| `openspec/tasks/TASK-007/implementation-report.md` | **R3** — dated SATISFIED line only. `a0e15249…` → `654eb74a…` |
| `openspec/tasks/TASK-007/testing-report-v1.md` | **R4** — banner only; body `80c6d869…` intact |
| `openspec/tasks-registry.md` | **R7** — line 31 status cell only |

## Files deliberately NOT touched

- The Mental Model Agent and every gate verdict — **the model was not rebuilt** (105 lines, 513
  verdicts, same item counts).
- `ontology/ontology.yaml`, `ontology/permanent-rules.md` — md5s unchanged from baseline.
- `openspec/specs/ontology/spec.md`, the other 5 spec files — 6 specs, no `validation-tool`.
- `decision/plugins/decision-gate.ts` — 57,890 bytes, mtime Sep 26 12:36, unchanged.
- The Architect's file and the other four model-pinning agent files — **TASK-019**.
- `video-editing-methodology-framework/` — 0 files modified.
- `mental-model.md`'s other 10 kinds, the rejected material, and every old verdict.
- `testing-report-v2.md` — the live verdict stands as the tester wrote it.
- `recon-task.md`, `recon-testing.md`, `task.md`, `testing.md` — contracts, not records to edit.

## Real numbers

`openspec validate ontology-agent-mental-model` → **valid**.
`openspec validate --all` → **14 passed, 0 failed (14 items)**.
Engine: `mental model` 6 · `decision agent` 9 · `^model:` **0** · mirror md5 `cb8db708…` both.
Model: **105 lines**, **513** verdict files, 11 files in the directory (10 + the new gap file).
Step 3: **1** Decision-agent call, **0** model reads by the OM, model lines 21/22/36/38/40 cited
by the Decision agent.
v1 body: `80c6d869930faffd1dc92881032cf84`, preserved exactly.
