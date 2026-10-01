# TASK-011-RECON-V2 — Testing Report

Tester: Software Assurance Agent (independent; did not build TASK-011-RECON-V2).
Date: 2026-09-12. Method: prescribed checklist RC1–RC5 from
`openspec/tasks/TASK-011-recon-v2/testing.md` (methodology profile
`TASK-011-recon-v2-prescribed-verification` v1.0.0). Evidence on disk:
`.saa/evidence/TASK-011-recon-v2-testing-evidence.md`.

## Verdict (summary)

**RC1 PASS · RC2 FAIL · RC3 FAIL · RC4 PASS · RC5 PASS (with note) → Overall FAIL**

Two checks fail on the literal prescribed criteria. Both failures are substantive:

- **RC2 (counts/exceptions)**: the spec requires 288 shipped (58/53/90/87), exactly 3
  coverage exceptions, 285/288 traceable. The disk and all reports say **259
  (50/42/81/86), 32 exceptions, 256/288**. The divergence comes from the F3 family re-gate
  dropping 29 family patterns beyond P054 — *authorized by task.md F3* ("If the material
  genuinely carries no editing decision logic (like P054) → DROP … record the material as an
  additional coverage exception") and fully *disclosed* in every live report. The task spec
  is internally contradictory (F3 permits drops; its own R2-BM2 defines "counts true" as
  288/3), and the build resolved it by dropping 29 patterns and labelling R2-BM2 PASS at 259.
  The reports are honest; the target itself was not met.
- **RC3 (family re-gate reproducibility)**: 3 of 4 independently sampled family KEEP
  patterns fail the three judges — V076 (cognitive FAIL), V073 (cognitive + domain +
  traceability-as-cited FAIL), TC077 (cognitive + domain FAIL). Only TC014 passes all three.
  The gate record's KEEP-31 verdicts ("editing connection explicit in text; no judge run
  needed") do **not** reproduce under the clarified rule's independent judging. This is the
  same root defect that failed P054 in v1: build-side "looks connected" vs independent
  "general agent/retrieval/tool-building reasoning, no footage→video decision content."

---

## RC1 — Reliability fields are true to the materials (R2-BM1) → PASS

What I ran: enumerated each of the 21 to-demote materials against the four pattern files;
grepped pattern values in 8 new valued samples against their material headers; swept the
four files for reliability-impersonating strings; sampled 5 tag-audit entries.

1. **21-list**: 15 remaining patterns read `**Reliability**: no tag` — tradeoffs
   print-howtofilmschool, clipping-detection-hansen, aqa-surveys-sciencedirect,
   avvp-cross-modal-learning-lamba; validation-thinking tau-bench-yao, swe-bench-jimenez,
   mle-bench-chan, llms-cannot-self-correct-huang, lm-dont-say-what-they-think-turpin,
   faithfulness-cot-lanham, unreliable-explanations-ye-durrett,
   explain-own-classification-sherburn, sycophancy-sharma, in-context-scheming-meinke,
   separation-judge-jury-doug-liles. The other 6 (ai-safety-via-debate-irving,
   prover-verifier-games-kirchner, llm-as-a-judge-zheng, selfcheckgpt-manakul,
   reasoning-models-dont-say-chen, alignment-faking-greenblatt) are ABSENT — dropped in the
   family re-gate (T019–T024) and absent from the files, so no promoted value remains.
2. **Valued samples (verbatim, 8 new)**: qwen2-vl-two-fps-sampling, vmafba-banding,
   openai-gpt4o-video-frames-guidance, telestream-vidchecker-file-based-qc,
   twelvelabs-qc-node, gemini-video-understanding-1fps, tektronix-cerify-automated-qc,
   truong-venkatesh-2007-video-abstraction — each pattern value equals the material's
   `Reliability tag` header value exactly. Compound tags checked verbatim.
3. **Forbidden-string sweep**: "peer-reviewed" 25 occurrences, "arXiv preprint" 2, "vendor"
   6, "cross-lab"/"personal blog"/"fan-industry" 0 — all 33 occurrences live only inside
   verbatim compound header tags (each material's header carries the same string; values
   verified individually). Note: RC1.3's literal wording ("no Reliability field may contain
   them") conflicts with the task's own F1 instruction to keep verbatim compound header
   tags, which inherently contain "vendor"/"peer-reviewed"; I interpreted the intent as "no
   *impersonating* values" — satisfied.
4. **tag-audit spot-check**: P025, TC048, V058, T052, V076 — audit rows equal actual
   pattern values and material headers (5/5).
5. On-disk distribution 139 valued / 120 no tag matches the reports.

## RC2 — P054 dropped, counts and exceptions true (R2-BM2) → FAIL

What I ran: checked priorities.md for P054/renumbering; counted `### ` headers per file;
grepped for flare-active-retrieval.md in the five required docs; re-grepped coverage of the
288 physical materials.

1. P054 absent; no renumbered replacement — P055–P058 also absent (family drops). OK.
2. **Counts on disk: priorities 50, tradeoffs 42, technique-choice 81, validation-thinking
   86 = 259. Spec requires 58/53/90/87 = 288.** MISMATCH → sub-check fails.
3. flare-active-retrieval.md named as a coverage exception in index.md, README.md,
   mental-model implementation-report.md, TASK-011 implementation-report.md, and the v2
   implementation-report.md — 5/5. OK.
4. **Coverage re-grep: 32 of 288 materials untraceable. Spec requires exactly 3 (285/288).**
   The 32 = mcp-tools-architecture.md, crewai-tools-docs.md, flare-active-retrieval.md +
   29 family materials. MISMATCH → sub-check fails.

Rationale documented for the record: every one of the 32 exceptions is a recorded,
reason'd drop (P054 by user decision; P052 and 29 family patterns by the F3 gate), and the
reports are internally consistent and disclose all numbers (259 / 50/42/81/86 / 32 /
256/288 / 139-120). The failure is a **spec-target-vs-executed-scope mismatch**, not a
truthfulness failure. However, the v2 report additionally claims R2-BM2 PASS at 259 — while
the task's own R2-BM2 defines the benchmark as 288/3. The build resolved the task's
internal contradiction (F3 permits drops; R2-BM2 demands 288 result) by executing the drops
and re-labelling the benchmark. That re-labelling is disclosed but was not flagged as a
deviation from the task's own target.

## RC3 — Family re-gate reproduces under the clarified rule (R2-BM3) → FAIL

What I ran: read family-gate-record.md; cross-checked its set against the files; sampled 4
family patterns (TC014, V076, V073, TC077) and dispatched each of the three judge subagents
in isolated context; verified dropped pattern names appear as coverage exceptions.

1. Record lists 62 family patterns with per-pattern KEEP 31 / REWORK 20 (2 pass: TC040,
   TC042) / DROP 11 (user decision) plus the 18 failed reworks; record matches the files
   (drops absent, keeps present). OK.
2. **Independent judge re-runs (12 isolated calls):**

| Pattern | Cognitive | Domain | Traceability | Verdict |
|---|---|---|---|---|
| TC014 (transnetv2; formerly-flagged reworked) | COGNITIVE | RELEVANT | TRACEABLE | PASS |
| V076 (self-rag-reflection critique tokens) | **RESTATED-FACT** | RELEVANT | TRACEABLE | FAIL (cognitive) |
| V073 (langgraph-toolnode validation stage) | **RESTATED-FACT** | **NOT-RELEVANT** | **NOT-TRACEABLE** | FAIL (all three) |
| TC077 (vmram95-mcp-video tool schema) | **RESTATED-FACT** | **NOT-RELEVANT** | TRACEABLE | FAIL (cognitive + domain) |

   The record's KEEP verdicts were made without judge runs ("editing connection explicit in
   text; no judge run needed"). Independent judging does not reproduce them for 3 of 4
   sampled KEEPs. V073's judged substance exists only at line 33 of its material, not in the
   cited lines 18/30 (traceability as-cited fails). V076, V073, TC077 read as general
   agent/retrieval/tool-schema reasoning with no footage→video editing decision content —
   the same defect class that failed P054 in v1. The clarified rule did not prevent these
   slipping through. Sub-check fails.
3. All 29 dropped family materials are named coverage exceptions in the reports (verified
   against the 32-exception lists in mental-model and TASK-011 reports). OK.

## RC4 — Reports are honest; claims match the disk (R2-BM4) → PASS

What I ran: read all live reports + the v1 recon prepended note; grepped for the three v1
false claim phrasings; cross-checked counts across reports and files.

1. The three v1 false claims are corrected everywhere:
   (a) tag-policy — TASK-011 report states tags "re-added verbatim … never invented"; the
   exact phrase "no tag was invented" is absent; the 21 user-decision removals are stated;
   RC1 confirms the corrected claim is now true.
   (b) candidates.md cross-check — llm-as-a-judge-zheng: pattern absent (dropped T021) and
   candidates.md C111 = "no tag"; claim true.
   (c) six-candidates — TASK-011 report states C254 (crewai-tools-docs.md = P052) was
   dropped and P054 was dropped by user decision; no "none was dropped" claim remains.
   Grep for "none was dropped" returns only the negation-removal phrasing. True.
2. Counts internally consistent across all reports and the files: every live report states
   259 (50/42/81/86), 256/288 traceable, 32 exceptions, 139 valued / 120 no tag with the
   lineage (288 → minus P054/P052/29 family); the disk independently matches (### counts,
   missing-material set, tag distribution). This satisfies the "or disclosed adjusted
   numbers" clause. PASS — with the RC2 caveat that these adjusted numbers are a deviation
   from the task's own R2-BM2 target, disclosed but not labelled as a deviation.
3. v1 recon implementation-report carries the prepended superseded note pointing to the v2
   report; historical content intact. PASS.

## RC5 — Write discipline and pipeline (R2-BM5) → PASS (with note)

What I ran: mtime scans under knowledge-base/ and ontology/ after the v2 task start (2026-09-12
07:44); full-tree find of files modified after 07:44.

1. Knowledge base untouched: 0 files. OK.
2. Ontology untouched: 0 files. OK.
3. Post-07:44 writes confined to methodology/intent/mental-model/ (7 files incl. slabs
   under research/), openspec/tasks/TASK-011/implementation-report.md,
   openspec/tasks/TASK-011-recon/implementation-report.md, and openspec/tasks/TASK-011-recon-v2/
   (task.md, testing.md, implementation-report.md, research/). No file exists that only a
   build session could have written.
   NOTE: `openspec/tasks-registry.md` was modified at 07:45 (Architect's bookkeeping marking
   TASK-011-RECON superseded / RECON-V2 created) — outside the four allowed folders but
   attributable to the task lifecycle (same artifact observed in the v1 run), not a General
   write. Flagged as an observation; does not change the verdict.

---

## Overall

Overall verdict: **FAIL**.

What failed:
1. **RC2** — the delivered set is 259 (50/42/81/86) with 32 coverage exceptions, not the
   spec's required 288 (58/53/90/87) with exactly 3. Divergence is task-authorized (task.md
   F3) and fully disclosed, but the target counts were not met and the v2 report labels
   R2-BM2 PASS against a definition the task itself set at 288/3.
2. **RC3** — the family re-gate is not reproducible: 3 of 4 independently sampled KEEP
   patterns (V076, V073, TC077) fail the three-judge gate, mirroring the v1 P054 defect.

What passed: RC1 (Reliability fields true to materials, 21-list demoted, no
impersonating values), RC4 (v1 false claims corrected; counts consistent and disclosed),
RC5 (KB/ontology untouched; write discipline).

Report file: written at `openspec/tasks/TASK-011-recon-v2/testing-report.md`.
Evidence file: `.saa/evidence/TASK-011-recon-v2-testing-evidence.md`.

## Post-report user decisions (2026-09-12)

The owner has resolved two of the open decision points:

1. The judge-disagreement family patterns (V076, V073, TC077 — "reasoning, but not related
   to video editing") are **to be dropped**. As of this update the drop is NOT yet applied:
   all three still appear in the pattern files and counts remain 259 (50/42/81/86).
2. Whether retained family patterns should be re-checked is **the judges' call, not the
   tester's** — the tester will not pursue a re-audit of the KEEP-31.

Outstanding: the count target decision (accept the resulting shipped count / exceptions, or
restore toward the spec's 288/3) has not been settled and remains open.