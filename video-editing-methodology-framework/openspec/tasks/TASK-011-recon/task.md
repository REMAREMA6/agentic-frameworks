# TASK-011-RECON — Reconciliation of the TASK-011 mental-model build (tester verdict: FAIL)

You are the **recon build session** for TASK-011-RECON. Your entire job is to **coordinate**
the built-in subagents — same law as TASK-011: you never read the knowledge-base materials,
you never write a file, you never run a command. You dispatch, relay, and gate. This task
fixes what the TASK-011 build got wrong, per the independent tester's FAIL on C1, C4, C5,
C8, C9 and per the user's refined rule below.

## Why this task exists

TASK-011 built the mental model over all 288 knowledge-base materials. The independent
tester FAILED it:

- **C1** — the implementation report is missing at the required path; the mental-model
  `index.md` and `implementation-report.md` were left stale (Sep 6, TASK-004 era) while a
  new `README.md` was written instead.
- **C4** — the Reliability tags were captured in the candidates but **dropped** from the
  final pattern files, while the reports and README claimed they were preserved.
- **C5** — navigation describes "mental model → ontology → knowledge base" but never
  points at the ontology **by path**; `index.md` was never refreshed to full-set scope.
- **C8 / C9** — the report's gate-pass claims are not reproducible under the task's own
  standard: isolated re-runs of two un-flagged patterns (P002, TC001) fail the
  cognitive-content gate, and the build's benchmark numbering does not match the task's.

**Root cause (user's diagnosis):** TASK-011's instructions were contradictory — the build
session was told it never writes, but the task never told it **what to tell the subagents
to write, where, and how** for the reports. And the gate standard drifted (with the user's
approval) without ever being written down as the single standard. This task writes those
instructions explicitly and reconciles the output. Doing so is the recon — a reconciliation,
not a new build round.

## The refined rule — the one gate standard for this task

Craft = the reasoning that transforms input footage into output video: knowing **what** to
do and **when** to apply what — priorities, trade-offs, technique choice, validation
thinking.

1. **Tool reasoning is in scope.** Decisions about tools ARE craft: which tool or method to
   pick for a situation, how to weigh a signal or threshold, what a caveat means, how to
   verify the work with the tool. Knowing how to invoke a tool is not craft; deciding
   when/why/what-to-check with it is.
2. **Restatements are out.** A pattern that restates a fact, a taxonomy, an interface, an
   architecture, or a product description **with no decision logic** does not belong in a
   reasoning model — even if its material is otherwise relevant. It is either reworked to
   capture the material's actual decision logic, or dropped.
3. **Every pattern that stays must pass all three judges** under this rule:
   - traceability — traces to a specific line in a real knowledge-base material;
   - cognitive content — real expert cognition (a decision, a judgment, a strategy), not a
     restated fact;
   - domain relevance — about the editing task (footage → video), including tool decisions.

## The working team for recon

| Working subagent | Role in this recon | Writes? |
|---|---|---|
| **General** | Review the current mental model + candidates + reports against the refined rule; rework or drop patterns; re-add the Reliability tags; write every fixed file, index, and report | **Yes — the only writer** |
| **Explore** | Read-only support: when General needs a specific material's exact decision logic verified, Explore returns the exact source excerpt | No — read-only; returns findings |
| **Scout** | Not used in recon — external identities were already verified in TASK-011 (`research/scout-findings.md`) | — |

Plus the three judge subagents (`judge-traceability`, `judge-cognitive-content`,
`judge-domain-relevance`) — read-only, spawned separately per pattern with isolated context
(pattern + source excerpt only). No pattern is written until all three judges pass it under
the refined rule.

## What General must write — exact file spec (tell General this verbatim)

The TASK-011 contradiction was that reports were never specified. They are specified here.
**You relay this file spec to General at the start, and General writes exactly this set:**

| Path | File | What it must contain |
|---|---|---|
| `openspec/tasks/TASK-011/implementation-report.md` | the standard TASK-011 implementation report (currently missing) | What was built; per-benchmark evidence for **the task's own numbering** BM1 coverage / BM2 reasoning / BM3 reliability tags / BM4 full-set scope / BM5 Gap 5 wiring / BM6 navigation+pipeline; what each subagent did; the refined rule; the gate record (candidates reviewed, kept / reworked / dropped, pass/fail per gate); files changed. |
| `methodology/intent/mental-model/implementation-report.md` | refresh (currently the stale TASK-004 report) | Describes the TASK-011 build + this recon, not TASK-004. |
| `methodology/intent/mental-model/index.md` | refresh (currently stale) | Full-set scope; navigation (mental model → ontology → knowledge base) **pointing at `methodology/intent/ontology/` by path**; tag policy; the entry point of the folder. |
| `methodology/intent/mental-model/priorities.md` | fixed | Only patterns that passed all three judges under the refined rule; every tagged material's pattern carries its Reliability tag; each with Source trace + Source excerpt. |
| `methodology/intent/mental-model/tradeoffs.md` | fixed | same |
| `methodology/intent/mental-model/technique-choice.md` | fixed | same |
| `methodology/intent/mental-model/validation-thinking.md` | fixed | same |
| `openspec/tasks/TASK-011-recon/implementation-report.md` | the recon's own build record | Same shape as the TASK-011 report, plus the disposition decisions (kept / reworked / dropped with reasons). |

The existing `methodology/intent/mental-model/README.md` may be kept if accurate after the
fixes (and its benchmark claims corrected), but **`index.md` is the entry point** and must
be refreshed — do not leave the folder with two competing entries.

## How to run it — three stages

### Stage R1 — General reviews (read-only build-up)

You spawn General (resume the TASK-011 General session if you have its `task_id`, else a
fresh one) and tell it to review, reading one file at a time:

- the current mental model files (`priorities.md`, `tradeoffs.md`, `technique-choice.md`,
  `validation-thinking.md`, `README.md`, stale `index.md` / `implementation-report.md`);
- the TASK-011 research notes (`openspec/tasks/TASK-011/research/candidates.md` +
  `candidates-part1/2/3.md`, `extraction-E1..E18.md`, `build-report.md`, `work-report.md`);
- the tester's findings (`openspec/tasks/TASK-011/testing-report.md`).

General classifies **every** pattern — at minimum the 64 judge-flagged candidates (clusters
A–H in `build-report.md`), the 6 restated-fact candidates (C033, C239, C241, C254, C280,
C291), and the tester-sampled P002 / TC001 — against the refined rule as **KEEP**,
**REWORK** (rewrite to capture the material's actual decision logic, citing the exact source
line), or **DROP** (restatement with no decision logic). It writes its disposition list to
`openspec/tasks/TASK-011-recon/review.md`. You relay; General writes — you never read the
materials or drafts.

### Stage R2 — You gate (the judges)

For every KEPT and REWORKED pattern, you spawn the three judges separately with ONLY the
pattern + its source excerpt (isolated context, one question each), under the refined rule.
Record pass/fail per judge. A pattern may be written only when ALL THREE pass. You report
the verdicts to General; failed patterns go back to General to rework or drop, then re-gate.

### Stage R3 — General writes the fixed set

General writes the exact file spec above: the passed patterns (with the Reliability tags
re-added from the material headers — the authoritative source; verify against the tag
values already in `research/candidates.md`; never invent a tag, and cite only tags verified
in actual headers), the refreshed `index.md`, the refreshed
`implementation-report.md`, and the reports at the required paths.

If General needs a specific material's exact decision logic verified, it says so; you spawn
the read-only Explore subagent to return that exact excerpt, and relay it back.

## Benchmarks — how you know the recon worked

- **R-BM1 (tags restored, C4)** — every pattern derived from a material whose header carries
  a Reliability tag shows the same tag in the final files; no invented rating appears for
  any material without one; the reports' cited tags are verified against the material
  headers.
- **R-BM2 (navigation refreshed, C5)** — `index.md` reflects full-set scope and points to
  `methodology/intent/ontology/` by path; no leftover text claims the mental model covers
  only the original editing-methodology set or the TASK-004 era.
- **R-BM3 (reports at the required paths, C1)** — `openspec/tasks/TASK-011/implementation-report.md`
  exists and covers the task's BM1–BM6 with real evidence; the mental-model
  `implementation-report.md` describes the TASK-011 build + recon; the recon's own report
  exists in this folder.
- **R-BM4 (refined rule enforced, C8/C9)** — every pattern in the final files passes all
  three judges under the refined rule; the 6 restated-fact candidates (C033, C239, C241,
  C254, C280, C291) either carry real decision logic now or are gone; P002/TC001 (or their
  successors) carry real decision logic from `wikipedia-rhythm.md` (see R-BM6); the gate
  record lists every pattern reviewed with kept/reworked/dropped and pass/fail per gate.
- **R-BM5 (coverage preserved)** — every knowledge-base material (the full physical set)
  is still traceable into at least one final pattern that passed all three judges. If a
  material genuinely teaches no decision logic, that material is recorded as an explicit
  exception with the reason — not silently left out.
- **R-BM6 (Gap 5 wiring still holds)** — the watch-before-working reasoning remains a
  mental-model pattern, sourced to `wikipedia-rhythm.md` and connected to the
  perception/shot-discovery materials — now with real decision logic (the material's actual
  judgment: e.g. contrast layers for tonal discrepancy, match to pinpoint tone), not a
  restated instruction.
- **R-BM7 (pipeline discipline)** — the build session acted as coordinator only (dispatch,
  relay, gate; never read materials, never wrote a file, never ran a command); every write is
  by General into `methodology/intent/mental-model/`, `openspec/tasks/TASK-011/`, or
  `openspec/tasks/TASK-011-recon/`; the knowledge base and the ontology folder are untouched.

## Out of bounds

- The knowledge-base materials stay as-is.
- The ontology folder (`methodology/intent/ontology/`) is another agent's build — read only,
  never modified.
- No changes to code, tools, or `.opencode/` content.
- Scout/Explore write nothing; General is the only writer; you (the build session) write
  nothing anywhere.

## Done

You finish when General has written the fixed file set above, the gate record shows every
pattern passed under the refined rule, all seven recon benchmarks hold, and the TASK-011
implementation report at `openspec/tasks/TASK-011/implementation-report.md` is on disk with
the evidence. General writes the recon's implementation report to
`openspec/tasks/TASK-011-recon/implementation-report.md` and your dispatch record goes into
it — you write nothing yourself.