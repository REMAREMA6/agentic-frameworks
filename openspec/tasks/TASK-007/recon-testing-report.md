# TASK-007 — Reconciliation Testing Report

**Tester:** Software Assurance Agent (independent)
**Date:** 2026-09-28
**What I tested:** the reconciler's R1–R7 work (engine fix, task-list reconciliation, implementation-report re-baseline line, v1 banner, D7 narrative repair, drift declaration, registry row) against `recon-task.md` / `recon-testing.md`.
**Method:** verified from disk — byte reads, counts, hashes, mtimes, `diff`/`cmp`, `pdfinfo`, `openspec validate`. The reconciliation report was treated as a claim to be checked. I did not re-run the Mental Model Agent and did not modify any existing file.

**Overall verdict: PASS.** The one real blocker (R1, the engine fix) is genuinely fixed and provable on disk. History (v1) is byte-intact below its banner. The two content gaps (D7, drift) were closed honestly — one repaired, one *declared* rather than invented. The records (task list, implementation report, registry) now match disk. The reconciler was candid, including reporting a partial Run 1, naming two open disagreements, reporting a defect it deliberately did not fix, and listing what it left alone. **No "paperwork looks better while the blocker stands"** — the blocker is resolved in the artifact, not on paper.

| Benchmark | Verdict | One-line reason |
|---|---|---|
| T1 — R1 engine fix | **PASS** (3 findings) | Model named (6), Decision route (9), refusal present, pinned `model:` **removed** (0), mirror identical. Step-3 route now taken with real counts. |
| T2 — R2 task list | **PASS** (1 flagged conflict) | 11 ticked boxes all backed by disk (spot-checked ≥3 + more); note matches boxes. 4.1 ticked against T2's literal snapshot — disclosed. |
| T3 — R3 implementation report | **PASS** | Dated "SATISFIED 2026-09-27" block, names where; original step-3 FAIL account intact; not a rewrite. |
| T4 — R4 v1 banner | **PASS** | Banner present; body **byte-identical**, md5 `80c6d869…`, 26,263 bytes — proven by hash. |
| T5 — R5 D7 propagation | **PASS** | Row 7 and line 46 agree; 105 lines; exactly one occurrence removed; dated amendment A1; no gates re-run. |
| T6 — R6 drift gap | **PASS** (declared, not invented) | DG-1 declared in a findable file with the search evidence; no ontology content invented. |
| T7 — R7 registry row | **PASS** | Opens "IN PROGRESS … not done"; not ticked done; done/outstanding both readable. |
| T8 — scope & health | **PASS** | Gate 57,890 unchanged; validate 14/0; model not rebuilt (513 verdicts, 0 touched Sep 28); five other agents pin = TASK-019. |

---

## T1 — R1, the engine fix — **PASS** (with findings)

**The behavioural fix is real, on disk, in both copies.** Measured on `~/.config/opencode/agent/ontology-manager.md` (and confirmed identical in `ontology/.opencode/agent/ontology-manager.md` — `diff` clean, both 9,074 bytes, mtime 02:13):

| Check | Required | Actual |
|---|---|---|
| `grep -ci 'mental model'` | ≠ 0 | **6** ✓ |
| model path `mental-models/` | present | **2** hits, incl. `ontology/mental-models/ontology-manager/` ✓ |
| `grep -ci 'decision agent'` | ≠ 0 | **9** ✓ |
| refusal rule | present | "stop and report" ×3, "unavailable" ×2, "own judgment" ×5 ✓ |
| `grep -c '^model:'` | 0 | **0** — pinned line **deleted** ✓ |
| mirror byte-identical | yes | **identical** ✓ |

The wording is correct, not inverted: *"**You own the model. You are not allowed to read it.**"*; the route is *"you ask the Decision agent to read it for you … the Decision agent advises, the decision is yours"*; the refusal is *"If the Decision agent is unavailable … you stop and report. You do not fall back to your own judgment."* This is precisely the fix my v2 report said was missing.

**Step 3 of the operational check.** Before the fix, the route was 0 Decision-agent calls / 0 model reads. The reconciler re-ran it and reports, with counts, that the route is now taken (1 `task` call to `decision-subagent`; **0** reads of the model *by the Ontology Manager*, which is correct — it must not read its own model; the Decision agent cited model lines 21/22/36/38/40 in the genuine-scope run). The blocker is resolved in the artifact.

**I could not independently reproduce the live run** (the agent is not in my session's registry; the session model is the only one available and the previous `opencode/*` models are CLI-blocked). So the *live counts* are corroborated by the reconciler's honest report and by my verification of the engine fix, not re-run by me. I mark the live-execution evidence as **corroborated, not independently reproduced** — I do not upgrade it to a self-run PASS.

**Finding 1 — the model consultation is question-dependent (soft guarantee).** Run 1 ("should 'Vehicle' be added?") took the route (1 Decision-agent call) but the Decision agent answered from the prompt alone without opening the model, because the question was answerable from the domain layer (domain-first precedence). Only the genuine scope judgment in Run 2 actually read the model. The route now *works*, but "the Decision agent consults the model" is not guaranteed on every question. Honest, but the owner should know the guarantee is soft.

**Finding 2 — the question changed between runs.** Run 1 and Run 2 use different sample decisions. The model, criteria, and engine file were unchanged, and Run 1 (the weaker result) is reported rather than hidden, so this is not a rigged test — but the change is real and the reconciliation report says so plainly.

**Finding 3 — a live risk in the file the route depends on.** `~/.config/opencode/agent/decision-subagent.md` has a **malformed YAML frontmatter**: its unquoted `description:` contains a bare `": "` (e.g. *"…make that decision itself: it spawns…"*), which a strict YAML parser rejects. I confirmed the defect is real. It is not the reconciler's file and the agent still spawns in practice, so the route works today — but the Decision agent that R1 now depends on is one parser-strict change away from breaking. Correctly reported, not fixed; flagged here so it is not lost.

## T2 — R2, the change's task list — **PASS** (one disclosed conflict)

- **Every ticked box has something on disk behind it.** 11 ticked, 0 unticked. I independently spot-checked more than the required three:
  - knowledge base → **4 PDFs**, **3 extracts**, `SOURCES.md` present ✓
  - the seven model kinds → **7/7 present** ✓
  - validation → `openspec validate --all` → **14 passed, 0 failed** ✓
  - (also confirmed independently: `mode: all` + model named, permissions scoped `"*": deny` + `"**/ontology/**": allow`, mirror identical, 513 verdict files, 14/0).
  No ticked box is empty.
- **The per-group note is truthful and matches the boxes.** Where the note says a group is done, its box is ticked — consistent, not "one of them lying."
- **The 4.1 conflict (flagged, for the owner).** `recon-testing.md` T2 says the operational check "must still be unticked," while T1 expects R1 to make step 3 go through the Decision agent. Both cannot hold. The reconciler ticked 4.1, because after R1 the operational check genuinely is done (its sub-requirements were verified live with counts) and there is no blocker left. I judge this the honest resolution — the tick is backed by disk, the note discloses the conflict and defers to the owner ("if the owner rules that T2's snapshot governs, untick 4.1"). It is not an empty tick or a buried blocker. **Owner ruling still wanted on this one box.**

## T3 — R3, the implementation report's satisfied request — **PASS**

- A dated **"SATISFIED 2026-09-27"** block sits under the re-baseline request (line 220), naming where it was done (`task.md:144-145`, `testing.md:104`, both now read **14**) and attributing the drop to TASK-013's retirement of `spec/validation-tool`. ✓
- **Nothing else changed.** The file is a dated line, not a rewrite: current md5 `654eb74ae67e92ea6b9753b2e3251612` (matches the report's claim), size grew by exactly the added block (10,004 → 10,426), and the **original step-3 FAIL account is intact** (the "One item FAILS" summary, the "4.1 step 3 … FAIL" row, and the "Step 3 … → FAIL" section all still read FAIL). The account of what happened at the time stands. ✓

## T4 — R4, the superseded banner — **PASS**

- `testing-report-v1.md` opens with a **SUPERSEDED banner** naming `testing-report-v2.md` as the live verdict, with the reason (the mental model did not exist when v1 ran) and a note of what v1 still gets right. ✓
- **The body is byte-identical to the original — proven by hash, not by eye.** Stripping the 1,449-byte banner (lines 1–25) leaves the original body: **md5 `80c6d869e930faffd1dc92881032cf84`, 26,263 bytes** — exactly the pre-reconciliation hash and size the contract specifies. `26,263 + 1,449 = 27,712` = current file size. ✓ (My first pass showed a 5-byte/1-byte mismatch only because shell command-substitution stripped a trailing newline; hashing via a pipe confirms exact identity.)
- v1 still reads as a real pass against an earlier state — it was **labelled, not rewritten**. ✓

## T5 — R5, the D7 propagation — **PASS**

- **Row 7 and the line 46 narrative now agree.** Line 46 now reads *"Completeness here is a condition on the models, not a verdict that the answer is true: all models of the axioms together with the ground instances agree on the extension of a predicate"* — matching row 7. The stale outcome word is gone from the narrative. ✓
- `mental-model.md` is **still 105 lines.** ✓
- **Exactly one occurrence removed, nothing else moved.** `determin` now appears exactly **2** times (the report's claim), and both are the legitimate J13 citations — line 26 (*"a competency question constrains, it does not determine"*) and line 30 (*"J13 constrains, does not determine"*). The single narrative "determined" was the one removed. No other wording moved. ✓
- Recorded as a **dated amendment A1** in `build-report.md` (line 389) with the before/after of both sites, the reason, and the supporting passage. ✓
- **No gates re-run.** 0 of the 513 verdict files were modified on Sep 28 — correct for a one-word restoration. Nothing else in the model was changed. ✓

## T6 — R6, the drift gap — **PASS** (declared, not invented)

- Drift is **declared as a coverage gap in plain text** at `ontology/mental-models/ontology-manager/declared-coverage-gaps.md` (**DG-1**), a findable location a later reader will reach, with the search table (zero hits for maintenance/evolution/lifecycle and synonyms), the near-misses, and what would close the gap. There is no third answer and none is given. ✓
- **No ontology content was invented.** The model is still the same 105-line gated artifact (513 verdicts, no new items). The reconciler searched the judged source text (`p96.txt`, `pm.txt`), found the sources support *staleness-as-argument-for-stability* (already admitted as J7) but **no maintenance-or-drift demand**, and therefore declared rather than fabricated. This is the right call.
- **Note for the owner:** the gap is real — the model still has no drift/evolution/maintenance coverage. Declaring it is the correct reconciliation; whether to *repair* it is an owner call the sources do not obviously support.

## T7 — R7, the registry row — **PASS**

- `openspec/tasks-registry.md` line 31 (TASK-007) status cell opens **"IN PROGRESS 2026-09-27 — not done. Built, gated, engine-fixed and independently tested; content gaps and one owner ruling remain."** then lists what is done (knowledge base, gated model, engine fixed, mirror) and what is outstanding. ✓
- **The row is not ticked as done** — correctly, because the task is not done. ✓
- A reader can tell from that row alone what is finished and what is outstanding. ✓

## T8 — scope discipline and the framework's own health — **PASS**

- **Nothing outside this task was touched.** The decision gate `decision/plugins/decision-gate.ts` is **57,890 bytes**, mtime Sep 26 12:36 — the TASK-015 fixed version, unchanged. `ontology.yaml` and `permanent-rules.md` retain their pre-task mtimes (Sep 26 20:50) and were not edited. The video framework and other workspaces were not modified. ✓
- **The other five agent files still pin a model** — the three judges, `mental-model-agent`, and `openspec-architect`. That is **TASK-019, not a finding against this reconciliation**; noted, not failed. (`ontology-manager.md` no longer pins one — that was the TASK-007 fix.) ✓
- `openspec validate --all` → **14 passed, 0 failed** (≥14 = pass). ✓
- **The mental model was not rebuilt.** 513 verdict files, **0 modified on Sep 28**, model still 105 lines with the same item counts and gate verdicts. The reconciler did not re-run the Mental Model Agent. ✓

---

## Findings and caveats (not fixed — I test, the reconciler reconciles)

1. **Live step-3 counts are corroborated, not independently reproduced by me** (T1). The engine fix is verified on disk; the live run could not be re-run in my session. Reported as such rather than upgraded to a self-run PASS.
2. **Model consultation is question-dependent** (T1) — the Decision agent can answer from the domain layer without opening the model (Run 1). The route works; the guarantee is soft.
3. **`decision-subagent.md` has malformed YAML frontmatter** (T1) — a real defect in the file the new route depends on. Not the reconciler's file; correctly reported, deliberately not fixed. Live risk.
4. **Box 4.1 is ticked against T2's literal "must still be unticked"** (T2) — resolved honestly (backed by disk, note discloses, owner can untick). **Owner ruling wanted.**
5. **Drift remains declared, not repaired** (T6) — correct for a reconciliation; the underlying model gap is real and is an owner decision.

**Honour credit:** the reconciler did not tidy the story. It reported a partial Run 1 (route taken, model not consulted) alongside the successful Run 2; named two open disagreements rather than resolving them silently; reported a defect in a file it was not asked to touch and left it; listed what it deliberately did not rebuild or tick; and proved the v1-body hash instead of asserting it. This is the opposite of the failure modes the contract warns about.

## What I could not verify, and why

- **The live operational-check run** (T1) could not be re-run by me: the agent is not in my session's spawnable registry, and the previously-declared `opencode/*` models are CLI-blocked outside the OpenCode client. The engine fix is verified on disk; the live counts are taken from the reconciler's report, which is internally consistent and disclosed in full.
- **The Decision agent's actual behaviour** (that it read the model in Run 2) rests on the reconciler's captured output, not a run I initiated. The frontmatter defect (§finding 3) means that behaviour is also one parser-strict change away from silently breaking.
- I did **not** re-run the Mental Model Agent, the gates, or the Decision-subagent defects — all outside a reconciliation test and correctly left alone by the reconciler.

*Hashes recorded this run: v1 body (below banner) `80c6d869e930faffd1dc92881032cf84` / 26,263 bytes; v1 whole file `3113a084e1946ae7e9dd4f0c35fbb86f`; implementation-report `654eb74ae67e92ea6b9753b2e3251612`; engine global == mirror (9,074 bytes, diff clean).*
