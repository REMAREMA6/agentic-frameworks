# TASK-011-RECON-V2 — Testing: final corrections to the mental-model reconciliation

You are the tester for TASK-011-RECON-V2. TASK-011-RECON was independently tested and
FAILED (RC2: 21 tag values not in the source materials; RC4: P054 fails the domain gate;
RC7: three report claims false). This task applies the user's two decisions — **P054
dropped**, **the 21 tag values removed** — re-verifies the Reliability fields, re-gates the
agent/retrieval/verification families, and corrects the reports so claims match the disk.
You did NOT build it. Verify independently: read the actual files, run the checks, and
judge whether the reports are honest. The files on disk are the evidence.

Context: the task is at `openspec/tasks/TASK-011-recon-v2/task.md` (read it — its
benchmarks R2-BM1..R2-BM5 are what you verify). The v1 recon it corrects is at
`openspec/tasks/TASK-011-recon/` (task.md, testing-report.md, implementation-report.md).
The v1 tester evidence is at `.saa/evidence/TASK-011-recon-testing-evidence.md`. The
mental model lives at `methodology/intent/mental-model/` (index.md, priorities.md,
tradeoffs.md, technique-choice.md, validation-thinking.md, implementation-report.md,
README.md). Materials are at `methodology/intent/knowledge-base/` (288 physical files, the
authoritative source for Reliability tags).

## Known facts to verify against (from the v1 tester plus the user's decisions)

- The 21 to-demote materials (tag value was promoted from a Legitimacy flag; header has no
  Reliability tag): tradeoffs — print-howtofilmschool, clipping-detection-hansen,
  aqa-surveys-sciencedirect, avvp-cross-modal-learning-lamba, ai-safety-via-debate-irving,
  prover-verifier-games-kirchner, llm-as-a-judge-zheng, selfcheckgpt-manakul,
  reasoning-models-dont-say-chen, alignment-faking-greenblatt; validation-thinking —
  tau-bench-yao, swe-bench-jimenez, mle-bench-chan, llms-cannot-self-correct-huang,
  lm-dont-say-what-they-think-turpin, faithfulness-cot-lanham,
  unreliable-explanations-ye-durrett, explain-own-classification-sherburn,
  sycophancy-sharma, in-context-scheming-meinke, separation-judge-jury-doug-liles.
- P054 (priorities, source flare-active-retrieval.md) is dropped; flare-active-retrieval.md
  becomes a third coverage exception.
- Target counts: 288 shipped patterns (priorities 58, tradeoffs 53, technique-choice 90,
  validation-thinking 87); coverage 285/288 traceable with 3 recorded exceptions
  (mcp-tools-architecture.md, crewai-tools-docs.md, flare-active-retrieval.md);
  Reliability fields 154 valued / 134 no tag (± any additional audit findings, which must
  be disclosed in the reports).

## Checks

Run every check from the repo root. Record observed → Pass/Fail for each.

### RC1 — Reliability fields are true to the materials (R2-BM1)
1. For EVERY material in the 21 list, find its pattern(s) in the four pattern files —
   `**Reliability**` must read `no tag` (no value from any Legitimacy flag or capture
   note may remain).
2. Sample 6–10 patterns that still carry a value (spread across the four files, not all
   from the old verified sample) — each value must match a Reliability tag actually
   present in the material's header (grep the header for `Reliability`). At least one
   compound tag (e.g. ffmpeg-quality-metrics-slhck, ntia-vqm) must be checked verbatim.
3. Grep the four files for the reliability-impersonating strings used before
   ("peer-reviewed", "arXiv preprint", "vendor", "cross-lab") — no Reliability field may
   contain them.
4. Spot-check the audit record `openspec/tasks/TASK-011-recon-v2/research/tag-audit.md`:
   it lists every valued pattern with material + header state; sample 5 entries and
   confirm the audit's stated values match the actual files and headers.
Pass if all four hold; fail with specifics.

### RC2 — P054 dropped, counts and exceptions true (R2-BM2)
1. `methodology/intent/mental-model/priorities.md` contains **no** P054 entry (and no
   renumbered replacement — the gap may be left; nothing may magically reappear).
2. Counts: priorities 58, tradeoffs 53, technique-choice 90, validation-thinking 87
   (total 288) — count the `### ` headers in each file.
3. `flare-active-retrieval.md` is named as a coverage exception alongside
   mcp-tools-architecture.md and crewai-tools-docs.md wherever exceptions are listed:
   index.md, README.md, mental-model implementation-report.md, TASK-011
   implementation-report.md, and the v2 implementation-report.md.
4. Coverage re-grep: exactly 3 of the 288 physical materials are untraceable —
   mcp-tools-architecture.md, crewai-tools-docs.md, flare-active-retrieval.md (285/288).
Pass if all four hold; fail otherwise.

### RC3 — Family re-gate reproduces under the clarified rule (R2-BM3)
1. Read `openspec/tasks/TASK-011-recon-v2/research/family-gate-record.md` — it must list
   the F3 family set (formerly-flagged clusters A–H candidates, P054's siblings
   P055/P056/P057, Gap 27/28 materials) with per-pattern KEEP/REWORK/DROP and per-judge
   outcomes. The listed set must match the pattern files' contents.
2. Sample 3–5 family patterns: at least P055, P056, P057 plus one formerly-flagged
   reworked pattern (e.g. TC014). For each, spawn the three judge subagents separately
   with ONLY the pattern text + its source excerpt (isolated context, clarified rule).
   EVERY sampled pattern must pass all three judges, and its pattern text must state the
   editing connection explicitly (a domain judge can see why it belongs).
3. Any family material recorded as DROP must be a named coverage exception in the
   reports (only allowed: mcp-tools-architecture, crewai-tools-docs, flare-active-retrieval
   plus any newly recorded drops with reasons).
Pass if all three hold; fail with per-pattern verdicts.

### RC4 — Reports are honest; claims match the disk (R2-BM4)
Read the live reports: `openspec/tasks/TASK-011/implementation-report.md`,
`methodology/intent/mental-model/implementation-report.md`, README.md,
`openspec/tasks/TASK-011-recon-v2/implementation-report.md`, and the v1 recon report's
prepended note. Verify:
1. The three v1 false claims are corrected everywhere they appear: (a) the tag-policy
   claim (no tag invented / no tag where the header has none) is now true — cross-check
   against your RC1 result; (b) the "cross-checked against candidates.md" claim is now
   true — where candidates.md records a tag, the pattern matches; (c) the six-candidates
   narrative now states that **C254 (crewai-tools-docs.md = P052) was dropped** and that
   P054 was dropped by user decision — no "none was dropped" claim remains.
2. Counts are internally consistent across all reports and the files: 288 shipped
   (58/53/90/87); 285/288 coverage; 3 exceptions; Reliability 154 valued / 134 no tag
   (or disclosed adjusted numbers).
3. The v1 recon implementation-report carries a prepended superseded note pointing to the
   v2 report; its historical content is intact otherwise.
Pass if all three hold; fail listing each false or inconsistent claim verbatim.

### RC5 — Write discipline and pipeline (R2-BM5)
1. Knowledge base untouched: 0 files under `methodology/intent/knowledge-base/` with mtime
   after the v2 task start.
2. Ontology untouched: 0 files under `methodology/intent/ontology/` after the same point.
3. All writes from this task are confined to `methodology/intent/mental-model/`,
   `openspec/tasks/TASK-011/`, `openspec/tasks/TASK-011-recon/`, and
   `openspec/tasks/TASK-011-recon-v2/`; the write set is attributable to General — no file
   exists that only the build session could have written (by design it writes nothing).
Pass if all three hold; fail with specifics.

## Verdict

RC1–RC5 all pass → overall verdict: **PASS** — TASK-011, TASK-011-RECON, and
TASK-011-RECON-V2 then stand as mutually consistent records, and the TASK-011 mental-model
build is complete. Any check fails → overall verdict: **FAIL**, listing exactly what failed
with observed evidence.

## When you are done — WRITE THE REPORT FILE

Write the testing report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-011-recon-v2/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: for
every check (RC1–RC5), what you ran, what you observed, Pass/Fail, and the overall
verdict. Hand the report back. The task is not finished without the report file on disk.