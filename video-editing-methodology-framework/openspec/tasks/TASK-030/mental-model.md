# TASK-030 — File 1 of 3 — CBR mental model (for the mental-model agent)

This is the **first build step** of the CBR ERROR CASE BANK work. Nothing else
in this task is built before this file's work is done. The Builder's task
(`task.md` in this folder) and the tester's task (`testing.md`) start only after
this step produces its report.

## Your job (the whole job)

Read the CBR research stored in the knowledge base and turn it into the CBR
**mental model** — the reasoning brain for case-based reasoning. Papers → mental
model, **nothing else**.

**Input — read only these:**
- `methodology/intent/knowledge-base/case-based-reasoning-methodology.md`
  (the CBR material, 2026-09-23)
- `methodology/intent/knowledge-base/index.md` (the CBR navigation section only)

Do not go fetch other material. Do not browse the web. Do not build anything
else. This step is deliberately simple.

## Where the output goes

The CBR reasoning patterns join the existing mental model at
`methodology/intent/mental-model/`, following this folder's established
conventions: the four categories (priorities, tradeoffs, technique-choice,
validation-thinking), each pattern traceable to a material file/line, and the
folder's index updated so the CBR material is reachable through the entry point
(exactly as the existing 259 patterns from the full set are handled).

## What the mental model must contain (from the papers, nothing invented)

- The CBR cycle: retrieve → reuse → revise (adapt) → retain.
- Cases are structured episodes: problem / solution / outcome / metadata.
- Retrieval is by similarity with a threshold — no match below the threshold is
  reported as "no similar precedent" (a knowledge gap), never a forced match.
- Reuse presents the nearest case **plus an explicit difference statement**
  (trust-maximising report format).
- Adaptation is implicit — give the model the case and the difference, let it
  adapt; no rule engine.
- Retention is gated: verified fixes only, novelty-gated, append-only, raw
  verified episodes stay first-class — never LLM-consolidated.
- A stored case is usable immediately, with no training or re-indexing step.
- Metacognition: distinguish retrieval failure (no similar case / wrong match)
  from adaptation failure (right case, wrong fix); surface gaps as known
  unknowns.

Every claim must trace to the material file (or be flagged as your inference,
as the mental-model folder's convention requires). Do not import the workflow
rules (1st/2nd/3rd occurrence, 3+ failures, per-workspace banks) — those are the
owner's operating rules, recorded in the change, not paper-derived reasoning.

## Benchmarks — the tester will check these

After this work is done:

1. When someone reads `methodology/intent/mental-model/`, they can find CBR
   reasoning patterns covering the cycle, the case schema, thresholded
   retrieval, the difference statement, implicit adaptation, verified+novel
   retention, no-consolidation, and zero-training ingestion.
2. Each CBR pattern traces to a line/section in the CBR material — nothing
   invented, inferences flagged.
3. The mental-model index navigates to the CBR patterns.
4. Nothing else changed — no code, no skill file, no agent file, no bank, no
   consumer workspace.
5. Your report names the files changed, the pattern counts per category, and
   which patterns are traced vs inferred.

## Report

Write your report to `openspec/tasks/TASK-030/mental-model-report.md` — what you
built, where, the trace list, and the verification you ran.