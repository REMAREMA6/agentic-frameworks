# TASK-011 Testing Report — Mental-Model Build (independently verified)

- **Tester:** Software Assurance Agent (independent verification session)
- **Methodology:** TASK-011 prescribed verification (checks C1–C9 per `testing.md`)
- **Date:** 2026-09-11 (report written after build completion)
- **Evidence base:** files on disk (the report under review is the build's own `research/build-report.md` and `research/work-report.md`)
- **Overall verdict: FAIL** (checks C1, C4, C5, C8, C9 fail; C2, C3, C6, C7 pass — any failing check ⇒ FAIL per `testing.md`)

---

## C1 — Implementation report exists and covers every benchmark — **FAIL**

**Observed:**
- Required path `openspec/tasks/TASK-011/implementation-report.md` **does not exist** (checked via directory listing and file enumeration).
- The build's report content lives under `openspec/tasks/TASK-011/research/build-report.md` (19:40) and `openspec/tasks/TASK-011/research/work-report.md` (19:46).
- The mental-model folder (`methodology/intent/mental-model/`) contains `index.md` and `implementation-report.md` but both are **stale TASK-004-era files** (Sep 6 mtimes, unchanged by this build) — they do not describe TASK-011.
- The build-report does substantively cover the six benchmarks, but under a **mismatched numbering**: build-report BM3 = four categories, BM4 = sequential numbering, BM5 = reliability tags, BM6 = Gap 5 wiring. The task.md numbering is BM3 = reliability tags, BM4 = full-set scope, BM5 = Gap 5 wiring, BM6 = navigation/pipeline. The report therefore does not cleanly "cover every benchmark BM1–BM6" as numbered in the task.

**Verdict:** FAIL — report absent at the required path; covers benchmarks only under a renumbered scheme and from a non-required location.

---

## C2 — Full coverage of all materials (BM1) — **PASS**

**Observed:**
- 288 physical KB material files (284 root + 4 under `techniques/`, excluding the folder `index.md` in both cases) — matches the TASK-010 testing-report count convention and the KB structure on disk.
- Exhaustive name-based grep across the four category files (`priorities.md`, `tradeoffs.md`, `technique-choice.md`, `validation-thinking.md`): **288/288 files traceable** into at least one file by material file name. No material name had zero hits.
- All 288 hits are semantic references (Source trace, wiring notes, or pattern literals), not artifact titles only.

**Verdict:** PASS — every physical material is covered.

---

## C3 — Reasoning intent present (BM2) — **PASS** (sampled 4/4)

**Observed (4 samples, one per reasoning mode):**
| Material | Found in | Reasoning present? |
|---|---|---|
| `shot-boundary-detection-lienhart.md` | T007 (tradeoffs) — "benchmark succession / runtime-accuracy trade-off" | ✅ decision logic, not title |
| `ebu-tech-3341-recommendations.md` | V043 (validation-thinking) — black-level/legalizer reasoning | ✅ |
| `self-rag-reflection.md` | V076 (validation-thinking) — retrieval-trigger as learned decision | ✅ |
| `llm-as-a-judge-zheng.md` | T021 (tradeoffs) — judge-based evaluation trade-offs | ✅ |

All four carry actual reasoning from the material, not just the material name. (Note: the stricter cognitive-content bar is checked separately in C9, where 2/2 sampled patterns fail — see C9.)

**Verdict:** PASS (on the title-vs-reasoning criterion, as the task defines it).

---

## C4 — Reliability tags carried, none invented (BM3) — **FAIL**

**Observed:**
- **Tags exist upstream:** 163 knowledge-base materials carry a `Reliability tag` header. In `candidates.md` (291 candidates), ~197 carry real tag values (HIGH 95, MEDIUM 29, MEDIUM-HIGH 22, plus other values) and 94 are "no tag"; extractions E1–E18 likewise carry the tags.
- **Tags are absent downstream:** the four final mental-model pattern files contain **zero** tag-like fields (grep for `Reliability|R: HIGH|tag` across `priorities.md`, `tradeoffs.md`, `technique-choice.md`, `validation-thinking.md` returns nothing).
- **Report claims are false for the final artifacts:**
  - `research/build-report.md` BM5: "Reliability tags … preserved from material headers where present; 'no tag' otherwise."
  - `research/work-report.md` BM5: same claim.
  - `methodology/intent/mental-model/README.md` benchmark table: BM5 "Satisfied" (two rows: "tag carried into the derived pattern entry" / "materials without a tag are captured as they are").
  - The four final files on disk contradict all three claims.

**Per-bullet assessment:**
1. Tagged materials' mental-model patterns show the same tag → **FAIL** (patterns show no tag at all).
2. Untagged materials get no invented rating → **PASS** (no fabricated tags anywhere in the model files).
3. Report lists sampled tags verified against headers → **vacuous/false**: the report cites no specific tags to verify; the general "preserved" claim is false.

**Verdict:** FAIL — BM3's first clause ("every mental-model pattern derives[d] from a material that carries a Reliability tag shows the same tag") is not met; tags were captured in extraction but systematically dropped in the final patterns.

---

## C5 — Full-set scope reflected (BM4) — **FAIL**

**Observed:**
- ✅ Full-set scope **is** reflected: new `README.md` explicitly states the model is derived from the full KB material set; the four category files cover all 288 materials (see C2).
- ✅ No leftover text claims the model covers only the original editing-methodology set (searched the mental-model folder for "original"-scoped claims; only `build-artifacts/source-map.md` mentions the original set, in the accurate context of extending it).
- ❌ Navigation criterion **not met in full**: the navigation order (mental model → ontology → knowledge base) is described abstractly (README.md:5, stale `index.md`:33), but **no file points to the ontology at `methodology/intent/ontology/`** — neither README.md nor index.md nor any category file references the ontology folder by path (`grep` for `methodology/intent/ontology` = 0 hits in the mental-model folder).
- The `index.md` is the stale TASK-004 file; its scope/navigation contract was not refreshed for the full-set build.

**Verdict:** FAIL on the navigation-with-path sub-clause; scope itself is properly reflected.

---

## C6 — Gap 5 wiring, reasoning side (BM5) — **PASS**

**Observed:**
- `priorities.md` **P002 "Watch before working"** (line 18): pattern states the watch-before-working priority; **Source excerpt** is a verbatim quote of `wikipedia-rhythm.md` line 24 ("…such an editor must studiously watch the footage covered before working"); **Source trace** = `wikipedia-rhythm.md`.
- P002 explicitly wires the Gap 5 capability: names `vidi-multimodal.md` (temporal retrieval), `azure-video-indexer-shot-detection.md`, `google-video-intelligence-shot-change.md`, `shot-boundary-detection-survey.md` as supporting the "discover shots from raw footage" capability.
- `wikipedia-rhythm.md:24` verified verbatim.

**Verdict:** PASS — the reasoning-side wiring exists, is sourced, and connects to the perception/shot-discovery materials.
*(Side note, not a mental-model failure: `wikipedia-rhythm.md:74` still carries a KB-side wiring note dated 2026-09-11 stating the line "is referenced by no derived ontology concept or mental-model pattern" — now stale given P002; the note is in the untouched KB, so flag for the KB side, not this build.)*

---

## C7 — Navigation, scope, and pipeline (BM6) — **PASS**

**Observed:**
1. **Source links:** all **291/291** patterns across the four files carry a `**Source trace**` line (priorities 61/61, tradeoffs 53/53, technique-choice 90/90, validation-thinking 87/87); every unique trace value resolves to an existing file under `methodology/intent/knowledge-base/` (0 unresolved).
2. **Knowledge base untouched:** 0 files under `methodology/intent/knowledge-base/` modified after build start (first dispatched research note 17:24); newest KB file is `wikipedia-rhythm.md` 09:45 (pre-build). Spot-checked headers of 6 KB files — content consistent with their KB-index descriptions.
3. **Ontology untouched:** 0 files under `methodology/intent/ontology/` modified after 16:00 (ontology mtimes all 11:27–11:58, pre-build).
4. **Write discipline:** all files written after 16:00 are confined to `methodology/intent/mental-model/` (README + 4 category files + `build-artifacts/source-map.md`) and `openspec/tasks/TASK-011/` (task.md/testing.md at 17:43–17:44, research notes 17:24–19:46, reports 19:40–19:46). The single external write on the scan — `openspec/tasks-registry.md` at 17:43 — coincides exactly with task-file authoring and records the Architect's TASK-011 registration (lines 1044–1073), i.e., the task-authoring step, not a write by the build team (coordinator reads nothing, writes nothing; only General writes).

**Verdict:** PASS — pipeline discipline holds; no stray writes attributable to the build team.

---

## C8 — Verdict honesty — **FAIL**

**Observed:**
- The build's reports claim all six benchmarks hold: build-report "Benchmark verification" lists BM1–BM6 satisfied; work-report concludes "All six benchmarks hold and the build is complete"; README benchmark table marks each "Satisfied".
- Independent reproduction contradicts **two** of the claims:
  1. **Reliability-tag preservation (task BM3 / build BM5): reproduces as FAIL** — no tags exist in the four final pattern files (see C4). The README statement "tag carried into the derived pattern entry" is false.
  2. **Judge-gate passes (build-report § judges): not reproducible** — both sampled patterns fail the cognitive-content gate in isolated re-runs (see C9). The claim that "completed patterns were checked at every gate" does not hold on re-run for the cognitive-content criterion.
- A report claiming PASS for a reproducibly-failing check is a failure per `testing.md`'s honesty requirement, independent of whether the underlying build has other merits.
- Additionally, the build-report renumbers the task's benchmarks (see C1), which obscures rather than verifies the task's BM1–BM6.

**Verdict:** FAIL — report verdict is not consistent with independent observation on tags and judge gates.

---

## C9 — Judge gates independently re-run on samples (spot-check) — **FAIL**

**Method:** two patterns sampled (one priority, one technique-choice); each of the three judge subagents given ONLY the pattern text plus its source excerpt (isolated context, no other model files).

| Pattern | Cognitive-content | Domain-relevance | Traceability |
|---|---|---|---|
| **P002** (priorities) "Watch before working" → `wikipedia-rhythm.md:24` | **RESTATED-FACT (FAIL)** — restates the source's declarative instruction; "mental model" framing is editorial gloss, not a decision/judgment/strategy | RELEVANT (PASS) | TRACEABLE (PASS) |
| **TC001** (technique-choice) "Rhythm Two-Layer Decomposition" → `wikipedia-rhythm.md:14,52` | **RESTATED-FACT (FAIL)** — declarative two-layer model stated verbatim; "choose which layer" is a tautological goal-statement with no decision rule; the source's actual judgment (contrast layers for tonal discrepancy, e.g. Psycho; match to pinpoint tone, e.g. There Will Be Blood — `wikipedia-rhythm.md:26`) is **not captured** | RELEVANT (PASS) | TRACEABLE (PASS) |

**Verdict:** FAIL — 2/2 sampled patterns fail the cognitive-content gate. Domain-relevance and traceability pass both; TC001's `Source excerpt` field is a paraphrase rather than a verbatim material line (the underlying claim still traces to lines 14/52).

---

## Overall verdict

**FAIL** — C1, C4, C5, C8, C9 fail; C2, C3, C6, C7 pass.

The build is genuinely strong on coverage (C2), reasoning presence (C3), Gap 5 wiring (C6), and write/pipeline discipline (C7), and its working-material scope is honestly reflected (C5 scope sub-part). It fails on: the implementation report being at the required path (C1); the Reliability tags not being carried into the final patterns while the report claims they were (C4, C8); navigation not pointing at the ontology path (C5); and — most materially for the "mental model" claim — both sampled final patterns failing the cognitive-content judge gate in isolated re-runs, contradicting the report's gate-pass claims (C9, C8).

## Evidence location
- `.saa/strategy/TASK-011-test-strategy.md` — written test strategy
- `.saa/plans/TASK-011-execution-plan.md` — execution plan with step checkboxes
- This report — observed → pass/fail record per check; the folder's `research/` files are the build's own reports under review

## User decisions required (follow-up, do not change the verdict)
1. **C1** — should the implementation report be re-placed at the required path `openspec/tasks/TASK-011/implementation-report.md` (build fix), or is the `research/build-report.md`/`work-report.md` location acceptable?
2. **C4/C8** — should the Reliability tags be re-added to the final mental-model patterns and the README/report tag claims corrected (build fix), or is the tag drop an accepted design choice to be documented as such?
3. **C5** — should the navigation text point to `methodology/intent/ontology/` explicitly (and refresh the stale `index.md`)?
4. **C9/C8** — should the build team re-run its judge gates and correct the report's gate-pass claims, or accept the two sampled restated-fact patterns as written?