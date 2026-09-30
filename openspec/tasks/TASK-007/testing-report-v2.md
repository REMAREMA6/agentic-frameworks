# TASK-007 — Testing Report v2

**Tester:** Software Assurance Agent (independent)
**Date:** 2026-09-27
**State tested:** the build as it stands now — mental model built and gated, mirror created, D7 propagated, engine permissions scoped, operational check run (steps 1–2 pass, step 3 **FAIL**).
**Method:** verified from what is on disk (byte reads, counts, hashes, mtimes, PDF metadata, `openspec validate`) and from the builder's own recorded live runs. The implementation report was treated as a claim to be checked, not as evidence.

**Overall verdict: FAIL.** The two load-bearing requirements — the engine must name/own/route to the model (B4), and the operational check's step 3 must go agent → Decision agent → model (B5) — are both unmet. Per the contract: *"If step 3 still fails, the task is not done, whatever the reports say."* It does. The builder reported these failures honestly; the build is simply incomplete on the two things that matter most.

| Benchmark | Verdict | One-line reason |
|---|---|---|
| B1 — rename / stop-if-unmet | **PASS** | `ontology-manager.md` present, `orchestrator.md` gone, no duplicate, no live reference. |
| B2 — knowledge base real, came first | **PASS** | Real U&K + MOBMAS PDFs; KB predates the model; MOBMAS role stated correctly both ways. |
| B3 — model exists, gated, repair honest | **PASS** (2 findings) | 7 kinds, 513 verdict files, contamination-free, arithmetic independently true, CD5 disagreement surfaced. *Finding: no "drift" coverage.* |
| B4 — engine ownership / route / refusal / pinned model | **FAIL** | Model never named (0 hits), no Decision-agent route, no refusal, `model:` pinned. v1's defect, unfixed. |
| B5 — operational check step 3 / nothing modified | **FAIL** (step 3) / **PASS** (unmodified) | Step 3 reads the model 0 times, calls the Decision agent 0 times. Ontology files untouched. |
| B6 — D7 propagation | **PASS** (1 finding) | Fix landed in row 7; 105 lines; restoration not new judgment. *Finding: narrative line 46 keeps the old "determined" wording.* |
| B7 — validation & scope discipline | **PASS** | 14/0 = the bar; change valid; decision gate unchanged; 6 specs, no validation-tool. |

---

## B1 — Group 0: the rename and the stop-if-unmet rule — **PASS**

Re-confirmed, not re-litigated:

- **0a** `~/.config/opencode/agent/ontology-manager.md` exists; `orchestrator.md` does not. ✓
- **0b** No duplicate role — the only `ontology-manager.md` files on disk are the global file and its project mirror (one engine). No `orchestrator.md`. ✓
- **0c** No live "orchestrator" reference in the engine file (0 hits). ✓
- **0d** 0a was met, so the builder correctly did **not** perform the rename (that was TASK-013's work). ✓

## B2 — the knowledge base is real and came first — **PASS**

v1 marked this *INCOMPLETE* because the Uschold & King half was absent. It is now present and is genuine source material.

- **Sources actually fetched, not paraphrased from our files.** The U&K PDFs are the real papers: `uschold-gruninger-1996-ker.pdf` = *Ontologies: principles, methods and applications*, 44 pages; `uschold-king-moralee-zorgios-1998-enterprise.pdf` = *The Enterprise Ontology*, 59 pages (both confirmed via `pdfinfo`). The MOBMAS material is the real thesis + ICSOFT paper (v1-verified). Faithful extracts accompany them.
- **U&K gap filled** — 2 PDFs + 2 extracts (`uschold-gruninger-1996-method.md`, `uschold-king-moralee-zorgios-1998-enterprise.md`).
- **Declared gaps are honest.** The discrepancy table (D1–D6) and a noted 1995 gap are recorded in plain text; the model does not pretend otherwise.
- **Provenance is traceable and claims are attributable.** The verdict corpus shows judges doing quote-to-line checks against specific line fences (e.g. S1 → U96 §5/§6.3 lines 129–137; E49 → lines 9710–9733). Claims that did not trace (X1–X12) were flagged and excluded, never admitted.
- **MOBMAS role stated correctly, both ways.** `SOURCES.md`:27 asserts the Ontology Manager **is** MOBMAS's own (§6.2.5, following FIPA 2001b) and quotes the OM-controlled ontology server; `SOURCES.md`:55 states roles are **elicited per project, not fixed**. Both are true and neither is dropped.
- **Old false claim corrected, not carried forward.** `SOURCES.md`:121 (discrepancy D1) explicitly corrects the old "MOBMAS publishes a four-role model" claim. ✓
- **Section numbers are correct** against the thesis (`6.2.4`, `6.2.4.1.c`, `6.2.5` all verified in `SOURCES.md`). ✓
- **Repo artifacts used as disclosure, not as sources.** `SOURCES.md`:141 states `ontology.yaml`/`permanent-rules.md` were NOT used as sources. This is the allowed kind of mention.
- **Ordering provable.** `SOURCES.md` (06:01) predates `source-map.md` (10:36) and `mental-model.md` (20:18). The knowledge base came first; the iron rule held. ✓

## B3 — the mental model exists, is gated, and the repair round is honest — **PASS** (with findings)

v1 marked this **NOT DONE** because no model existed. A real, gated, honestly-recorded model exists now. v1 was a correct pass against its earlier state; I overturn its B3 only because the world changed.

- **All seven kinds present** under `ontology/mental-models/ontology-manager/`: Source Map, Extraction Log, Cue/Strategy Model, Decision Model, Judgment Criteria Model, Mental Model, Build Report. Process extras (`fence-rule.md`, `gate-pointer-table.md`, `rework-brief-*.md`, `gate-evidence/`, `gate-verdicts/`) are legitimate and were **not** counted as kinds. ✓
- **Not contaminated by our system's vocabulary.** Zero hits across all model kinds for `builder`, `tester`, `task-registry`, `task registry`, `implementation-task`, `plain architecture`. The only `Architect` hits are repair-brief section headers (process metadata, not model content), and the one `opencode`/repo-artifact mention is the allowed "not used as sources" disclosure. ✓
- **The domain is ontology engineering.** Coverage across the model kinds: competency questions 17, scope 27, coverage 11, axioms 12, import 15, terminology 8. The cognitive-demands table is recognisably expert (level of generality, ambiguous-word test, two-part adequacy, core/extension, method-as-situated-choice). ✓
- **CTA phases real, each with a three-judge gate.** ✓
- **Gates really ran; the verdict corpus is really there.** 513 files. Exactly 462 per-item verdicts — every one of the 154 items has all three judges — plus two holistic gates (`FINAL`, `FINAL-2`, 3 judges each), a repair gate (`REPAIR`, 24) and a fence-rule gate (`FENCE-RULE-2`, 21). A report claiming gates that produced no files would fail; here the files are real and were read. ✓
- **No hidden retry.** The first gate flagged **42** items, not a clean pass. ✓
- **The arithmetic is true — independently recounted.** I parsed all 462 first-gate verdict files and classified each item:
  - items with all three judges PASS (admitted): **112**
  - items with any FAIL (flagged): **42**
  - PASS verdicts: **415**; FAIL verdicts: **47**; total **462**.
  These match the report's first-gate figures (112 admitted / 42 flagged / 415-of-462 PASS) exactly. *(My first automated pass undercounted by 7 because some verdict files use formatting variants — `**verdict: FAIL**`, `VERDICT: PASS`, etc. I read all 7 and they resolve the difference exactly; the totals are honest, not invented.)* The post-repair reconciliation is also sound: 154 items = 113 admitted + 36 excluded + 5 dropped; 149 active = 154 − 5; 42 flagged = 5 dropped + 1 re-admitted (CD5) + 36 left excluded. ✓
- **Judge disagreement surfaced, not buried.** The report names **CD5** explicitly (`build-report.md`:66, 136, 144): the item gate accepted it after narrowing, and the holistic trace had flagged "all three cases" as unsupported. It also records, unfixed, that D3 now contradicts an admitted demand row, and three findings on admitted rows (CD4/CD10/CD5). No unanimous-clean story. ✓
- **Traceable to the knowledge base.** ✓

**Finding B3-1 (domain coverage gap): "drift" is entirely absent.** The contract names drift as expected coverage. `drift` has **0 occurrences** in the model content (the single hit is `source-map.md`:13 describing the knowledge-base index). Synonyms are also zero: *evolve, stale, outdated, maintenance, obsolete, versioning, change-over-time*. The model covers six of the seven named topics thoroughly but has no treatment of ontology drift / evolution / maintenance. I did **not** fail B3 on this — the model is demonstrably expert, not thin — but the owner should know the gap is real.

## B4 — the engine: ownership, route, refusal, permissions, mirror, no pinned model — **FAIL**

This is the single most important re-check, and **the fix was never applied.** The global engine file was last modified **05:07** — *before* the mental model existed (built 08:00–12:14; D7 at 20:18). The mirror was created at 20:19 as a byte-identical copy of that same untouched file. Measured on the global file `~/.config/opencode/agent/ontology-manager.md` (sha256 `60609bb4…`):

- **`mode: all`** — present. ✓ (both primary and spawnable)
- **One engine, not two** — a single global file plus its mirror. ✓
- **The file names the mental model** — ✗ **FAIL.** `mental model` = **0 hits**; `mental-models/` path = **0 hits**. The model is never mentioned. Per the contract, *"If 'mental model' still appears zero times, the fix was never applied and B5's step 3 cannot pass. Fail."* It was never applied.
- **Ownership correct and not inverted** — not *inverted* (0 hits for the forbidden phrasings), but the **positive ownership rule is absent** too. The model is owned by nobody.
- **Decision-agent route stated** — ✗ **FAIL.** `Decision agent` / `Decision-agent` = **0 hits**. The correct path (agent → Decision agent → model → back) is absent.
- **Refusal rule stated** — ✗ **FAIL.** Absent. (The file's two "stop and report" clauses concern permanent rules and architectural change, not an unavailable Decision agent.)
- **Methodology still governs** — moot; the model is never mentioned, so it neither informs nor replaces anything.
- **Permissions scoped** — ✓ **PASS.** v1's finding is genuinely fixed: `write`/`edit` are `"*": deny` + `"**/ontology/**": allow`; `read`/`glob`/`grep`/`list`/`task` allowed. v1 was right that this was a fail; it is now correct.
- **No pinned model** — ✗ **FAIL.** Line 4 is `model: opencode/big-pickle`. The owner's ruling is explicit: a hard-coded `model:` line is a fail. The builder neither removed nor flagged this line.
- **Mirror byte-identical** — ✓ byte-identical (identical sha256 to the global file) — **but**, in the contract's own words, *"a faithful mirror of a broken file is still broken."* The mirror faithfully mirrors a model-unaware, model-pinned file, so it carries every defect above.

The builder's own report confirms this independently: the file *"contains zero occurrences of 'mental model' or 'Decision agent'"* and *"the mental model is owned by nobody and consulted by nobody … neither half is present"* (`implementation-report.md`:135, 148–150), listing "add the ownership + refusal rule" as outstanding work (`:214–216`).

## B5 — the operational check passes step 3, and changed nothing — **FAIL** (step 3) / **PASS** (unmodified)

- **Loads; reports its scope** — builder's live run steps 1–2 PASS. Corroborated. ✓
- **Step 3** — ✗ **FAIL.** The two recorded live runs both read the model **0** times and called the Decision agent **0** times (expected ≥1); the table at `implementation-report.md`:123–127 reports `Decision-agent / subagent calls | 0 | 0 | ≥1`. Run 1 answered a competency question from the agent's own reasoning after reading `ontology.yaml`/`permanent-rules.md`; Run 2 likewise. The correct route is not taken. A pass without these counts would be a fail; here it is a clean, honestly-counted **FAIL**.
- **No adjusted test.** The competency question was the real one and the criteria were not loosened; the failure is structural, not manufactured. ✓
- **Nothing modified** — ✓ **PASS.** `ontology/ontology.yaml` (sha256 `d090be06…`, 4124 bytes) and `ontology/permanent-rules.md` (sha256 `452f9f7e…`, 1872 bytes) both carry mtimes of **2026-09-26 20:50**, predating the entire Sep-27 task window (08:00–20:41). Neither was touched. (No pre-task hash was supplied; mtime is the evidence. The operational check did not edit the ontology.)
- **Repeatable by me** — **not independently repeatable in this session.** `ontology-manager` is not in my spawnable-agent registry, and the engine's declared model (`opencode/big-pickle`) is CLI-blocked per the contract. I therefore establish the failure **structurally**: the engine file contains no Decision-agent route and no model reference, so the agent cannot route to the model by construction. This is convergent with the builder's two honest live runs. I did not fabricate a re-run.
- **Which model ran** — the builder ran on a **substituted** model (disclosed) and is honest about it. **The declared model (`opencode/big-pickle`, pinned in the engine) has never been exercised in any run** — and per B4 it should not be pinned at all.

## B6 — the D7 propagation, and the file it touched — **PASS** (with a finding)

- **The propagation landed in `mental-model.md` row 7** (line 26): *"completeness is a condition on the models — all models agree on the extension of a predicate — not a verdict that the answer is true."* Verbatim, one occurrence, cited to **D7**. Not just in the build report — verified in the artifact. ✓
- **File still 105 lines.** ✓
- **Only a restoration, not a new judgment.** The edit restores the source-supported formal meaning (all models agree on an extension) without adding a fresh claim. ✓
- **The legitimate "determine" survives** as the J13 citation in the table (`… a competency question constrains, it does not determine`, line 26; `J13 constrains, does not determine`, line 30). ✓

**Finding B6-1 (incomplete propagation): the integrated narrative still carries the old wording.** At line 46 the narrative reads: *"Completeness here means the answer is **determined**, not that it is true."* The fix reached the table row but not this restatement of the same claim, so "determine" survives here too — the contract's literal check ("the only surviving occurrence of 'determine' should be the legitimate J13 one") is not met. The surrounding clause preserves the same correct meaning, so this is a consistency defect rather than a wrong claim, but the model now states D7 two different ways. (The J13 "constrains, it does not determine" phrase is *not* present in `judgment-criteria-model.md`; it appears only as table citations — cosmetic.)

## B7 — validation, and scope discipline — **PASS**

- **`openspec validate --all` → 14 passed, 0 failed.** The bar is 14 (not 15): TASK-013 deliberately retired `openspec/specs/validation-tool/`. 14 is reached and is a pass. On disk: **6 specs**, no `validation-tool`. v1's contract was wrong to fail at 14; the corrected line is right. ✓
- **`openspec validate ontology-agent-mental-model` → valid.** ✓
- **Nothing outside this task touched.** Decision gate `decision/plugins/decision-gate.ts` = **57,890 bytes**, mtime Sep 26 12:36 — the TASK-015 fixed version, unchanged. The Architect's file (`openspec-architect.md`, 13,312 bytes, Sep 26 18:18) is untouched by the Sep-27 work. ✓
- **The other five agent files pin a model** — `judge-cognitive-content`, `judge-domain-relevance`, `judge-traceability`, `mental-model-agent`, `openspec-architect`. That is **TASK-019**, noted, not a finding against this build. (`ontology-manager.md` also pins one, but that is counted under **B4** as a TASK-007 defect, not TASK-019.)

---

## Agreement / disagreement with v1

- **v1's central B4 finding was right and still stands.** v1 said the engine file said "mental model" and "Decision agent" zero times and the model belonged to nobody. I re-confirm both as **zero** today. The instructed fix was never applied. v1 wins this one.
- **v1's B4 permissions finding is now resolved** (write/edit scoped to the ontology workspace). v1 was right that unscoped was a fail; it is fixed.
- **v1's "no mental model exists" (B3) is overtaken by events** — a real, gated, honestly-recorded model now exists. I overturn v1's B3 only because the state changed, not because v1 was wrong at the time.
- **v1's validation bar was the error.** v1 failed the build for reaching 14 against a stale "15/16" requirement; 14 is correct. I confirm the current contract's correction.

## Findings (not fixed — the Builder builds, the Tester tests)

1. **B4 (blocking).** The engine file never names the mental model, states no ownership, gives no Decision-agent route, and has no refusal rule; the model is owned and consulted by nobody. The fix was instructed but never applied (file untouched since 05:07).
2. **B4 (blocking).** The engine pins `model: opencode/big-pickle` (line 4) against the owner's explicit no-pinned-model ruling. Neither removed nor flagged by the builder.
3. **B5 (blocking, follows from 1).** Operational check step 3 does not go through the Decision agent — 0 model reads, 0 Decision-agent calls. The task's core runtime behaviour is absent.
4. **B3 (minor).** No coverage of ontology drift / evolution / maintenance in the model content.
5. **B6 (minor).** Integrated narrative (line 46) retains the old "determined" wording, stating D7 two different ways.

**Honour credit where due:** the builder reported the step-3 failure, the zero Decision-agent calls, the absent model-naming, and the "owned by nobody" conclusion themselves, with accurate counts, and listed the outstanding fix rather than tidying it. B3's honesty and B2/B7's correctness are genuine. The failures above are honest, documented incompleteness — not concealment. The mirror is faithful, but it mirrors a file that still needs the fix.

## What I could not verify, and why

- **The Mental Model Agent's hidden judges could not be re-run in my session** (the gates are `Subagent depth`-limited / not spawnable here), so I verified the gate **verdicts on disk** (462 + holistic) rather than re-running the judges themselves. B3's arithmetic and corpus are confirmed; the judges' own reasoning was read, not reproduced.
- **I could not independently re-run the operational check (B5).** `ontology-manager` is not in my session's agent registry and the declared model is CLI-blocked. The step-3 failure is established structurally (no route in the file) and from the builder's two honest live runs, not from a fresh run by me.
- **"Departure from the approved change"** (`openspec/changes/ontology-agent-mental-model/`, and §4.2/§8.5 of the documentation-framework review) is **UNVERIFIED** in this pass — I did not re-read those documents line-by-line here. The blocking B4/B5 findings stand independently of that check, so it does not change the overall FAIL, but it is honestly unchecked rather than assumed-clean.

*Verification hashes: engine global & mirror `60609bb42fb6e991…` (identical); `ontology.yaml` `d090be0613f1d582…`; `permanent-rules.md` `452f9f7e8faaa274…`; `mental-model.md` `d4a73011f31ae65f…`.*
