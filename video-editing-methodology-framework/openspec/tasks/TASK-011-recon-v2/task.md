# TASK-011-RECON-V2 — Final corrections to the mental-model reconciliation (tester FAIL: RC2, RC4, RC7)

You are the **recon-v2 build session** for TASK-011-RECON-V2. Your entire job is to
**coordinate** the built-in subagents — same law as TASK-011 and TASK-011-RECON: you never
read the knowledge-base materials, you never write a file, you never run a command. You
dispatch, relay, and gate. This task applies the user's two decisions to the three defects
the independent tester found in TASK-011-RECON (its FAIL on RC2, RC4, RC7), then corrects
the reports so the disk and the written claims finally agree.

## Why this task exists

TASK-011-RECON reconciled the TASK-011 mental-model build and its own independent tester
ran checks RC1–RC7. Verdict: **FAIL** — RC1, RC3, RC5, RC6 passed; **RC2, RC4, RC7 failed**
(tester evidence: `openspec/tasks/TASK-011-recon/testing-report.md` and
`.saa/evidence/TASK-011-recon-testing-evidence.md`):

- **RC2 (tags)** — 21 patterns carry a value in their `**Reliability**` field promoted
  from the material's "Legitimacy flag" capture note, for materials whose headers carry
  **no Reliability tag**. This contradicts the recon's own rule ("no tag where the header
  has none"; "no tag was invented") and its claim that tags were cross-checked against
  `research/candidates.md` (e.g. `llm-as-a-judge-zheng.md`: candidates.md C111 records
  "no tag", the pattern file shows a value).
- **RC4 (domain gate)** — **P054** (Priorities, source `flare-active-retrieval.md`) was
  shipped as KEEP but fails the domain gate on independent re-run: it is knowledge-lookup
  wiring / general agent-tooling reasoning, not an editing decision and not a tool decision
  for the editing work. The report's "291/291 pass" claim does not reproduce.
- **RC7 (report honesty)** — three written claims are false: (1) "no tag was invented",
  (2) "tags cross-checked against candidates.md" (false for `llm-as-a-judge-zheng`),
  (3) "none of the six restated-fact candidates was dropped" — false for **C254**
  (`crewai-tools-docs.md` = P052, dropped at the final gate — disclosed in the gate record,
  but the six-candidates narrative contradicts it).

**User decisions (authoritative):**

1. **P054 is DROPPED.** It is general reasoning about building tools — with no connection
   to video editing in any way. `flare-active-retrieval.md` becomes a **third recorded
   coverage exception** (after `mcp-tools-architecture.md` and `crewai-tools-docs.md`).
2. **The 21 tag values are REMOVED.** They are not in the source materials, so the
   patterns get `**Reliability**: no tag`.

## The clarified refined rule (the one gate standard)

Craft = the reasoning that transforms input footage into output video: knowing **what** to
do and **when** to apply what — priorities, trade-offs, technique choice, validation
thinking. The user's clarification sharpens the boundary:

1. **Tool reasoning is in scope only when it connects to the editing task.** Decisions
   about which tool/method to pick for an editing situation, how to weigh an editing
   signal or threshold, what a caveat means for the work, how to verify the edit output —
   these are craft. **General reasoning about building tools or agents — with no
   connection to footage→video decisions, no bearing on verifying or critiquing editing
   output, and no tool choice for the editing work — is OUT.** Every kept pattern whose
   material is in an agent/retrieval/verification family must state its editing connection
   **explicitly in its pattern text** so a domain judge can see it.
2. **Restatements are out.** A pattern that restates a fact, taxonomy, interface,
   architecture, or product description with no decision logic is reworked to capture the
   material's actual decision logic, or dropped.
3. **Every pattern that stays must pass all three judges** under this rule;
   traceability = specific line in a real knowledge-base material; cognitive = real expert
   cognition; domain = about the editing task as clarified above.

## The fix scope — exact work

### F1 — Fix the Reliability tags (RC2)

General re-verifies **every** `**Reliability**` value in the four pattern files against the
source material headers (the authoritative source), then:

- **Demote to `**Reliability**: no tag`** every pattern whose material header carries no
  Reliability tag. The already-confirmed violations (21): tradeoffs —
  print-howtofilmschool, clipping-detection-hansen, aqa-surveys-sciencedirect,
  avvp-cross-modal-learning-lamba, ai-safety-via-debate-irving, prover-verifier-games-kirchner,
  llm-as-a-judge-zheng, selfcheckgpt-manakul, reasoning-models-dont-say-chen,
  alignment-faking-greenblatt; validation-thinking — tau-bench-yao, swe-bench-jimenez,
  mle-bench-chan, llms-cannot-self-correct-huang, lm-dont-say-what-they-think-turpin,
  faithfulness-cot-lanham, unreliable-explanations-ye-durrett,
  explain-own-classification-sherburn, sycophancy-sharma, in-context-scheming-meinke,
  separation-judge-jury-doug-liles. If the audit finds **more** than these 21, demote those
  too — the list above is the known minimum, not the ceiling.
- **Keep** a value only when the material's header actually contains a Reliability tag
  field and the value matches it (compounds like `ffmpeg-quality-metrics-slhck`,
  `ntia-vqm`, `vqeg-frtv2`, `openai-gpt4o-video-frames-guidance` keep their verbatim
  header tags).
- **No value may be invented; nothing may be promoted from a Legitimacy flag or capture
  note.** Where `research/candidates.md` records "no tag", the pattern file must say
  "no tag".
- Reference: v1 tester's evidence `.saa/evidence/TASK-011-recon-testing-evidence.md` §RC2.

### F2 — Drop P054 and record the third exception (RC4, part 1)

- Remove the **P054** entry from `methodology/intent/mental-model/priorities.md`.
- Record **`flare-active-retrieval.md`** as the third explicit coverage exception in every
  place the exceptions are listed: `index.md`, `README.md`,
  `methodology/intent/mental-model/implementation-report.md`, and
  `openspec/tasks/TASK-011/implementation-report.md`.
- Resulting target set: **288 shipped patterns** — priorities **58**, tradeoffs **53**,
  technique-choice **90**, validation-thinking **87**; coverage **285/288** traceable with
  **3 recorded exceptions** (mcp-tools-architecture.md, crewai-tools-docs.md,
  flare-active-retrieval.md); Reliability fields **154 valued / 134 no tag** (adjust only
  if F1's audit finds additional violations — state the final numbers in the reports).

### F3 — Re-gate the agent/retrieval/verification families (RC4, part 2)

P054 slipped through because the family's editing connection was not explicit. General
reviews every pattern whose material belongs to the **agent/retrieval/verification
families** — the formerly-flagged candidates (clusters A–H in
`openspec/tasks/TASK-011/research/build-report.md`), P054's siblings (P055, P056, P057),
and the Gap 27 (knowledge-lookup) / Gap 28 (verification) materials (see
`openspec/tasks/TASK-011/research/explore-groups.md` and
`methodology/intent/mental-model/build-artifacts/source-map.md`):

- If the pattern text already states its editing connection → **KEEP** (no judge run
  needed unless General rewrites it).
- If the material supports an editing connection but the text doesn't say it → **REWORK**
  the text to state it explicitly, then **re-gate** with all three judges (isolated context,
  pattern + excerpt, clarified rule).
- If the material genuinely carries no editing decision logic (like P054) → **DROP**, and
  record the material as an additional coverage exception with reason.
- Every re-gated pattern's verdict is recorded (see F4) so the tester can reproduce it.

### F4 — Correct the reports so claims match the disk (RC7)

- **`openspec/tasks/TASK-011/implementation-report.md`** — update to the corrected truth:
  288 shipped (58/53/90/87), 3 coverage exceptions (including flare-active-retrieval),
  154 valued / 134 no-tag Reliability fields, P054 dropped by user decision, the 21 tag
  values removed by user decision, the six-candidates narrative saying **C254 was dropped**
  (= P052), and a gate record matching the disposition counts.
- **`methodology/intent/mental-model/implementation-report.md`** and **`README.md`** —
  same corrected counts and exception list (README currently says "2 coverage exceptions").
- **`openspec/tasks/TASK-011-recon/implementation-report.md`** (the v1 build record) —
  General prepends a short note at the top: "Partially superseded by TASK-011-RECON-V2 —
  the v1 tester found RC2, RC4, RC7 failing; the v2 report records the corrections. Final
  truth: `openspec/tasks/TASK-011-recon-v2/implementation-report.md`." Do not rewrite v1's
  history; annotate it.
- **`openspec/tasks/TASK-011-recon-v2/implementation-report.md`** (this task's report) —
  what changed: the 21 demotions (+ any found), P054 drop + 3rd exception, family re-gate
  record, corrected counts, files changed. Section 1 repeats the three tester failures and
  how each was fixed.
- **`openspec/tasks/TASK-011-recon-v2/research/tag-audit.md`** — every pattern with a
  Reliability value: material, header state (tag present → kept value; absent → "no tag"),
  and the value shown. Completeness base for the tester.
- **`openspec/tasks/TASK-011-recon-v2/research/family-gate-record.md`** — the F3 family
  set, per-pattern verdict (KEEP / REWORK / DROP), per-judge pass/fail, and the source
  line the editing-connection rework cites.

## What General writes — exact file spec

Tell General this verbatim; General is the only writer:

| Path | File | Action |
|---|---|---|
| `methodology/intent/mental-model/priorities.md` | pattern file | Remove P054; F1 tag corrections in this file (none of the 21 are in priorities, but verify); 58 shipped |
| `methodology/intent/mental-model/tradeoffs.md` | pattern file | F1: demote the 10 listed violations to "no tag"; re-verify all values; 53 shipped |
| `methodology/intent/mental-model/technique-choice.md` | pattern file | F1 re-verify; 90 shipped |
| `methodology/intent/mental-model/validation-thinking.md` | pattern file | F1: demote the 11 listed violations to "no tag"; re-verify; 87 shipped |
| `methodology/intent/mental-model/index.md` | entry doc | Add flare-active-retrieval.md to the coverage-exception list if listed; keep full-set scope + ontology path |
| `methodology/intent/mental-model/README.md` | entry doc | Corrected counts + 3 exceptions |
| `methodology/intent/mental-model/implementation-report.md` | build doc | Corrected counts + exceptions + decisions |
| `openspec/tasks/TASK-011/implementation-report.md` | standard report | Corrected to the truth (F4) |
| `openspec/tasks/TASK-011-recon/implementation-report.md` | v1 record | Superseded note prepended; history kept |
| `openspec/tasks/TASK-011-recon-v2/implementation-report.md` | this task's record | Full corrected truth |
| `openspec/tasks/TASK-011-recon-v2/research/tag-audit.md` | audit | Tag re-verification record |
| `openspec/tasks/TASK-011-recon-v2/research/family-gate-record.md` | gate record | F3 re-gate record |

## Benchmarks — how you know this task worked

- **R2-BM1 (tags true, RC2)** — every `**Reliability**` value in the four pattern files
  matches a Reliability tag actually present in its material's header; the 21 demotions
  (and any additional audit findings) read `no tag`; no Legitimacy-flag/promoted values
  remain; values agree with `research/candidates.md` where that file records one.
- **R2-BM2 (P054 gone, counts true, RC4)** — P054 is absent from priorities.md;
  flare-active-retrieval.md is a recorded coverage exception everywhere exceptions are
  listed; shipped = 288 (58/53/90/87); coverage = 285/288 with exactly 3 exceptions.
- **R2-BM3 (family re-gated, RC4)** — the F3 family set is listed in the gate record with
  KEEP/REWORK/DROP + per-judge outcomes; every kept family pattern states its editing
  connection in its text; every reworked pattern passed all three judges; dropped family
  materials are recorded as coverage exceptions.
- **R2-BM4 (reports honest, RC7)** — the three false claims are corrected in every live
  report: (1) tag policy claim now true, (2) candidates.md cross-check now true,
  (3) six-candidates narrative now states C254 (=P052) and P054 were dropped; counts in
  all reports are internally consistent (288; 285/288; 3 exceptions; 154/134).
- **R2-BM5 (pipeline discipline)** — build session acted as coordinator only; every write
  by General, confined to `methodology/intent/mental-model/`, `openspec/tasks/TASK-011/`,
  `openspec/tasks/TASK-011-recon/`, and `openspec/tasks/TASK-011-recon-v2/`; knowledge
  base and ontology folder untouched.

## Out of bounds

- Knowledge-base materials stay as-is. Ontology folder read-only (another agent's build).
- No changes to code, tools, or `.opencode/` content.
- No new patterns are invented; no pattern is renumbered except that P054's removal is
  left as a gap (subsequent numbers unchanged) so the tester finds no renumber drift.
- You (the build session) write nothing anywhere; General is the only writer.

## Done

You finish when the file spec above is written, the audit and gate-record files exist,
all five R2 benchmarks hold, and the reports' claims match the disk. General writes the
v2 implementation report and your dispatch record goes into it — you write nothing
yourself.