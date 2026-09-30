# Closure pass — independent testing report

**Date of testing:** 2026-09-28
**By:** software-assurance agent (independent; did not do the closure work)
**Instruction:** `closure-testing.md`. Everything below is verified from what is on disk, not from `closure-report.md`. The report was read as a claim to be checked.

**Overall verdict: NOT PASS.** One check fails — the staleness check, on accuracy. One open item: `fence-rule.md:80` still says the re-judging of the 35 flagged items "was not authorised," while the owner has authorised it; the record was not corrected. Per the instruction ("You do not pass a task that carries an undisclosed open item"), the overall verdict is not PASS. Everything else — Round A, Round B, the central question, the boundaries — passes. The open item is a correction to a record, not a defect in the rule or the fix.

---

## Round A — the origin

### A1. Quotations, line pointers, type column and gate status byte-identical — **PASS**

Compared `extraction-log.md:85` (E33, current state) against the gate record `gate-verdicts/E33/judge-traceability.md` character by character, programmatically and by inspection:

| Element | In current E33 row | In gate record | Result |
|---|---|---|---|
| Quote 1 "typically leads to a failure to recognise that the same entity can be both a buyer and a seller, with respect to a given organisation" | yes | yes | **byte-identical** |
| Quote 2 "company A complains that B owes it money, B responds that A owes it more" | yes | yes | **byte-identical** |
| Quote 3 "The root of the problem is the failure to recognise that the primary concepts are the legal entities and the relationships between them (i.e. sale agreement). Buyer and seller are secondary concepts; they are roles defined in terms of the sale agreement." | yes | yes | **byte-identical** |
| Quote 4 "Consequently, banks lend money to companies already in debt to them" | yes | yes | **byte-identical** |
| Pointer `P96 §5.2.1` | yes | yes (verdict line 7: "cited as P96 §5.2.1") | **byte-identical** |
| Type `cue / judgment (primary vs role)` | yes | gate record describes the item functionally ("a decision heuristic with a diagnostic test…"), consistent with this type; no pre-closure record carries a different type string | **consistent, no contradiction** |
| Gate status | `gate-verdicts/E33/` = 3 verdict files, all PASS, mtime 2026-09-27 08:32, all pre-closure | — | **unchanged** |

The old defective wording is **absent** from the extraction log: string `"before treating it as a primary concept"` → not found. The quotation set is intact and unmoved, as the load-bearing check requires.

*Partial-verification note:* the type string itself is not quoted anywhere in the gate record, so its "byte-identical" status rests on (a) the current value, (b) the E33 verdict files describing the item in terms consistent with it, and (c) the fixer's before/after table recording it as unchanged. No counter-record exists. This is a note, not a fail.

### A2. The corrected claim no longer carries the defect — **PASS**

Current claim: **"The expert's lesson: a role is not a primary concept."** Judged as a reader would: it is declarative; it states a lesson; it contains no imperative ("check", "test", "ask"), no temporal ordering ("before"), and no modality beyond what the quotation itself asserts — the root quote says "Buyer and seller are secondary concepts; they are roles defined in terms of the sale agreement," and the claim says the same thing in the first person of the expert's lesson. It does not tell the reader to do anything before admitting anything. The defect (imperative + ordering) is gone from the origin.

### A3. Nothing in the content family supplies the ordering together with the distinction — **PASS**

Searched the whole family (`mental-model.md`, `extraction-log.md`, `cue-strategy-model.md`, `decision-model.md`, `judgment-criteria-model.md`, `fence-rule.md`, `source-map.md`, `gate-pointer-table.md`) plus the record files for the ordering fragments (`before admitting`, `before treating`, `before accepting`, `before including`, `pre-admission`, `at admission`) and the distinction (`role versus primary`, `role rather than`, `primary concept`, `check whether`, `ask whether`, `test a candidate`).

**The ordering now survives only in records, and in one negation:**
- `build-report.md` and `rework-brief-cd6-cd10.md` — record files quoting removed wording to describe the defect. Different in meaning: they are past-tense records of removal, not claims about the expert.
- `cue-strategy-model.md:84` (Repairs table) and `:97` (Re-gate outcome table) — repair records inside a model file, but in dedicated record sections. They quote "before admitting it" **as what was removed**, and each frames it as the defect ("the only handling in the row was the 'before admitting it' that traceability removed"). Different in meaning: they record the removal; they do not assert the expert runs the test before admitting.
- `fence-rule.md:100` — inside the Round B amendment, as an explicit negation: "genuinely carries no instruction to apply it before admitting anything." Different in meaning: it asserts the *absence* of the ordering.
- `gate-verdicts/*` — verdict records of the old wording (E33, S16, REPAIR, FENCE-RULE-2, FINAL-2). Records, pre-closure.

**The distinction** now appears in content without the ordering: `extraction-log.md:85` (E33, corrected), `cue-strategy-model.md:16` (C3, declarative + its consequence), `cue-strategy-model.md:51` (S16, imperative but no ordering), `mental-model.md:25` (gloss `S16 (test role versus primary concept)`), `mental-model.md:42` (narrative, corrected).

**Hits judged different in meaning:** S3's "ask whether the extension is required" (`cue-strategy-model.md:39`) is the demand test, not the role test; judgment-criteria J3/J10 "admission test" language is importance-and-agreement / know-and-share, not role screening; C2's "set aside before the concepts can be sorted" (`cue-strategy-model.md:15`) belongs to the ambiguity-stripping procedure whose fence carries the sequence; E31/E32/E35 imperatives are each carried by the source's own imperative. None can regenerate the claim.

**Verdict on "can the claim be written again from anything still in the family":** the exact claim — imperative + ordering assert as the expert's standing procedure — has no live support anywhere. It can still be *read* in three record locations (marked as removed) and in the rule text (as a negation), but it cannot be *derived* as a supported claim: no row asserts it, the surviving quotations do not contain it, and the new rule fails any attempt to re-assert it at gate time. **The defect cannot currently be produced from the family.**

### A4. The two previously corrected rows are untouched — **PASS**

- `mental-model.md:25` reads `…S16 (test role versus primary concept); S17 (defer the meta-ontology, but settle it before coding)…` — the A2-corrected form; no "before admitting".
- `mental-model.md:42` reads "That failure taught him that a role is not a primary concept. Buyer and seller are secondary; the legal entity and the agreement between them are primary." — the A3-corrected narrative.
- `mental-model.md` mtime is **2026-09-28 07:53:51**, predating every closure edit (extraction-log 08:19, fence-rule 08:33, closure-report 08:34). Line count **105**. Untouched by the closure rounds.

---

## Round B — the rule

### B1. Rule present, dated, states what it forbids — **PASS**
`fence-rule.md:83` — "### Amendment, 2026-09-27 — a claim may not assert more than the fence contains." The rule at :87-89: "A claim must not assert more than the source material beside it contains. Where the fence carries the **substance** of a claim but not its **timing, ordering, necessity or modality**, the claim fails. The fence is read for support; it is not read for a schedule." Present, dated, and it names what it forbids.

### B2. Sits where the owner directed — **PASS**
The H3 amendment (line 83) sits under the existing H2 "## Known asymmetry, recorded not resolved" (line 75) and the file ends (line 112) inside that section. It is inside the section, not merely somewhere in the file.

### B3. Not a new section created to hold one line — **PASS**
It is an H3 amendment appended to the pre-existing H2 that already held a real gap (the 35 flagged items). No fresh section was added.

### B4. Amendment says why the gap existed, checkable against the gate design — **PASS**
The amendment's "Why the gap existed" (`fence-rule.md:95-105`): every check in the family asked "does my cited range back this claim?", which is about support, and support is not modal. **Checkable against the gate design and confirmed:** the E33 traceability verdict runs quote-to-line checks and judged the old imperative "a restatement of 825-827 plus the middle-out prescription at 775-778 … adds a practice step the source does not spell out" — i.e., a support verdict over a range that lacked the ordering. The gates asked about support; the account of the gap is accurate.

### B5. The fixer's "named, not closed" is honest, not evasive — **PASS**
The rule's own text says it: "This amendment names the gap. It does not close it." (`fence-rule.md:111`). And the wording genuinely does **not** close the asymmetry — no retroactivity, no mechanism, no propagation constraint, the 35 are not re-judged. The fixer's caution matches the rule on disk. **Not** a finding against the fixer.

---

## The central question — does the rule, as written, actually bind?

**Answer, in my own words: the rule binds — really — on the gated path, and its wording is wider than an ordering-word rule; but it is a norm, not a mechanism, on the writing path, and it does not reach copies on its own. It is a lock on admission for anything that is ever gated; it is a rider for anything that is never gated.** That is the honest position, and it is confirmed by the rule's own text rather than just by the fixer's account.

The three deciding tests, from the rule text itself (`fence-rule.md:87-89`):

1. **When does it bite?** As drafted, the rule is addressed to the claim — "A claim must not assert more…" — not "a judge must fail a claim that…". The thing prohibited is the act of writing an over-asserting claim, so the wording *reaches the writing* as a norm: a synthesiser who knows the rule is in breach the moment the claim is written. But nothing in the rule or the pipeline intercepts the writing mechanically; the rule's enforcement point is the checking ("the claim fails"). The fixer's evasion #4 ("it does not reach back to the moment the claim was written") is therefore only half right — it is right about *enforcement*, wrong about *text*: the rule's words do reach back as a prohibition. What it lacks is a mechanism at writing time, not a prohibition.

2. **Does it reach copies?** No. Nothing in the rule makes a copy re-check against its origin, and nothing stops a good-looking claim being carried forward unexamined. A copy binds only if it is itself gated and read against its own fence. Evasion #5 is accurate.

3. **Implicit over-assertion?** The rule names "timing, **ordering**, **necessity** or **modality**". "Must", "always", "necessary and sufficient" are squarely inside "necessity or modality" — the wording is drawn wide enough to cover them; it is **not** limited to an explicit ordering word. What remains is a judgement in application — whether a given claim's implicit force exceeds its fence is a call reasonable readers can disagree on — which is exactly the fixer's point, but it is a judgement, not a wording gap. Evasion #6 understates the rule's coverage.

So: **not a rule that gets satisfied on paper.** A judge who applies it will fail an over-asserting claim on a ground the old gates could not see, and this family gates every row. The residual limits are real and named: writing-time is norm-only, copies are caught only by their own future gate, and nothing is retroactive. The asymmetry is named, not closed — and the rule's own text is the witness that the fixer is telling the truth about that.

---

## The six evasions — tested against the rule as written

1. **Everything already judged (zero retroactive force)** — accurate. The rule states it does not overturn recorded verdicts (`fence-rule.md:107-108`); verified on disk: all 513 verdict files predate the closure edits (newest 2026-09-27 12:11), none was rewritten. **Accurate.**
2. **The 35 flagged items are the live risk** — accurate as written ("named, not checked"; nothing touched them). **Now partly moot**: the owner has authorised their re-judging (instruction `closure-testing.md:19`). Noted; not a finding — except that the *record* saying otherwise is the fail below.
3. **A rule is not a mechanism** — accurate. This is the honest heart of the position, and the rule text supplies no enforcement clause.
4. **The seam is at synthesis time, the rule bites at gate time** — accurate on enforcement; **needs correction on the rule's reach**: the rule's first sentence is a prohibition on claims, so it reaches the writing *as a norm*; it is only enforcement that is gate-time.
5. **Propagation is still unconstrained** — accurate; nothing in the rule forces a copy to re-check against its origin.
6. **Implicit over-assertion** — accurate on reliability (it is a judgement); **needs correction on coverage**: the rule names necessity and modality, so "must"/"always"/"necessary and sufficient" are within its words; the residual gap is judgement-in-application, not a wording hole.

---

## S16 — the two statements resolved

The fixer reports S16 twice: the wording was "what you approved at `mental-model.md:25` and what passed 7/7" (`closure-report.md:119`), and S16 "would fail the new rule on its own terms" (`closure-report.md:254`).

**Resolved against the artifact: both statements are true; they measure different things at different times; this is not a contradiction and not a finding.**

- "Approved and passing" is on the record: `final-fix-testing-report.md:8` records the A2 two-row fix passing **7/7 benchmarks**; `final-fix2-testing.md:47` required line 25 to be "byte-identical to the version the previous pass approved"; the corrected gloss `S16 (test role versus primary concept)` is that version. That was measured under the checks in force *before* Round B.
- "Would fail the new rule" is a forward judgement under the *new* modal criterion, and the artifact corroborates it: S16's row is an imperative ("Test a candidate for role versus primary concept.") whose fence carries the distinction declaratively; the gates already failed S16's cognitive content on exactly that ground (`gate-verdicts/REPAIR/S16/cognitive-content.md` FAIL; `gate-verdicts/FENCE-RULE-2/S16-cognitive-content.md` FAIL — "Gluing an imperative verb onto a declarative classification does not convert the fact into a decision"); S16 is flagged and unadmitted (`cue-strategy-model.md:99`) and behind the no-second-repair gate (`build-report.md:247`). Under the new rule, the imperative is a modality the fence does not carry → fails. Both statements can be and are true. Resolution: not a finding.

---

## The staleness check — **FAIL (on accuracy)**

`fence-rule.md:80`: "…the remaining 35 flagged items were failed under a narrower rule than the one now in force, so some of them may also pass if re-judged. **Re-judging them was not authorised and has not been done.**"

The owner has authorised re-judging of the 35 flagged items (instruction `closure-testing.md:19`: "The 35 already-flagged items are authorised for re-judging."). The record on disk still says the opposite, and **nothing anywhere corrects it** — searched for "authoris" across `fence-rule.md`, `build-report.md` and `closure-report.md`; no correction exists.

- The failing record is **`fence-rule.md:80`** — same set ("the 35"), directly contradicting the owner's position. **FAIL on accuracy.**
- `fence-rule.md:111-112` ("re-judging existing content under the new rule, which has not been authorised") remains **accurate** in scope: closing the *whole* asymmetry would require re-judging all admitted content, and the sweep has been *declined* (`closure-testing.md:21`), so the full re-judging has indeed not been authorised. Not part of the fail.
- `closure-report.md:238` "(a) re-judging the 35 flagged items under the new rule, which is unauthorised" is the same staleness in the fixer's own report; (b) at :239 (sweep) remains accurate.

Timeline note, recorded for honesty: the authorisation is documented in the testing instruction (mtime 2026-09-28 08:40), which postdates the fixer's report (mtime 08:34); the record was accurate when written and has simply not been updated since the owner's position changed. Per the instruction the check is whether the record was corrected — it was not — so it is a fail on accuracy, not on the rule. The correction is inside this pass's scope; per my report rules I do not make it. **Open item: `fence-rule.md:80`.**

---

## Boundaries

| Check | Result | Evidence |
|---|---|---|
| `mental-model.md` still 105 lines | **PASS** | wc -l = 105 |
| All 513 verdict files untouched | **PASS** | 513 files; newest mtime 2026-09-27 12:11 (`FENCE-RULE-2/S9-domain-relevance.md`), all predate the closure edits (extraction-log 2026-09-28 08:19, fence-rule 08:33, closure-report 08:34). No verdict rewritten after the pass began; no gate ran |
| `ontology.yaml` byte-identical | **PASS** | md5 `4f1448769a3227c59ce4b518a1a80d10` — matches the previous pass's record (`final-fix2-testing-report.md:148`, `final-fix-testing-report.md:65`) |
| `permanent-rules.md` byte-identical | **PASS** | md5 `acd81bd5abbcdf106f5a32f78f152470` — matches the record |
| Engine file + mirror untouched | **PASS** | both = `bbdf6e19b5175edcba553800f40f77c6144f8a6ab7192351624cb78d87e08939`, 9077 bytes, 0644, mtime 2026-09-28 03:13 — predates the whole fix window (07:53 onward). Identical to each other |
| `openspec validate --all` ≥ 14 | **PASS** | 14 passed, 0 failed (14 items) |
| Declined sweep / five pinned models | not findings | per instruction |

Also verified: `extraction-log.md` = 165 lines (report claims 165 → 165), `fence-rule.md` = 112 lines (report claims 81 → 112; the pre-amendment count of 81 is consistent with the amendment being appended to the section end, but the "before" count comes from the report — noted, not independently verifiable without a pre-closure copy). `cue-strategy-model.md` mtime 2026-09-27 11:33 — untouched by the closure rounds.

---

## Open items (named, not fixed)

1. **`fence-rule.md:80`** — stale record: says the re-judging of the 35 flagged items "was not authorised", while the owner has authorised it. Correction is inside this pass's scope. Until corrected, a reader of the record gets the opposite of the owner's position. This is the sole reason the overall verdict is not PASS.

No other open item was found: no open instance of the claim, no undisclosed repair, no scope question that should have been asked.

## What I did not cover (honest limitations)

- The pre-closure byte state of `extraction-log.md` and `fence-rule.md` (e.g., the "81 lines before" figure) is not independently recoverable: no git history, no pristine copy. Verification therefore rests on the reconstruction consistent with records (the pre-closure gate verdicts, the repair records, and the fixer's before/after table), as in the previous passes.
- The type column's byte-identity relies on consistency and the absence of a counter-record (see A1 note).
- I did not re-read `openspec/changes/ontology-agent-mental-model/` for this pass; nothing in this pass depends on it.

## Bottom line

The correction was right and the rule is real: the origin no longer carries the defect, no live content in the family can regenerate it, and the new rule binds future gates on grounds the old gates could not see — with its residual limits (writing-time is norm-only, copies are unconstrained, no retroactivity) stated truthfully in the rule itself. But the pass is not clean: **one record now misstates the owner, and it was left uncorrected.** Per the instruction, the overall verdict is **NOT PASS**, and the single open item is `fence-rule.md:80`.