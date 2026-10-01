# TASK-012 — Testing: mental model → ontology connection (one-way wiring)

**Addressed to: a separate tester session.** You did NOT do the build. You verify the
landing of `openspec/tasks/TASK-012/task.md` against the checks below, using only the
files listed. You do not fix anything — you report PASS or FAIL per check, and explain
why on any FAIL.

## What was supposed to happen (context)

The mental-model pattern files gained an `**Ontology concept(s)**` line after each
pattern's `**Source trace**` line, naming the ontology concept(s) that pattern reasons
over. The ontology must be completely untouched (one-way rule). The build was executed
via the tiny-chunk delegation mechanism (`openspec/working-procedures/tiny-chunk-delegation.md`):
a thin coordinator dispatched ~8–10-pattern chunks to fresh sub-agent sessions, tracked
progress in files, and never let any session approach compaction. The prep step
(Step 0) was headings-only: a pattern index (ID + title + file + line, no bodies) and a
concept cheat sheet (ontology section headings + line numbers, no bodies).

Files under test:
- `methodology/intent/mental-model/priorities.md` (P001–P050)
- `methodology/intent/mental-model/tradeoffs.md` (T001–T042)
- `methodology/intent/mental-model/technique-choice.md` (TC001–TC081)
- `methodology/intent/mental-model/validation-thinking.md` (V001–V086)
- `methodology/intent/ontology/` — must be unchanged
- `architecture-design-pack.txt` — pre-task snapshot of the repo (incl. ontology),
  generated 2026-09-12 — your reference for BM4 (and C7's no-rewrite check)
- Task folder `openspec/tasks/TASK-012/` — pattern-index.md, concept-cheat-sheet.md,
  progress.md, pattern-to-concept-map.md, implementation-report.md

## Checks — the tester knows it passed when …

- **C1 (BM1):** In each of the four mental-model files, every pattern entry that has a
  matching concept carries an `**Ontology concept(s)**` line directly after its
  `**Source trace**` line. *How:* read every pattern entry (all 259).
- **C2 (BM2):** Every concept name that appears in a pattern's
  `**Ontology concept(s)**` line resolves to a real section/entry in
  `methodology/intent/ontology/` (a heading in concepts.md, or a named entry in
  relations.md / hierarchy.md / procedures.md / index.md). *How:* for each distinct
  concept name used, locate it in the ontology. Spot-check every distinct name — a
  single fabricated name fails this check.
- **C3 (BM3):** Every pattern with a matching concept is linked. *How:* count pattern
  entries per file (must be 50/42/81/86) and count patterns lacking the new line — a
  pattern may lack it only if the implementation report / progress file lists it as
  orphaned. Cross-check: (linked + orphans) per file = patterns per file.
- **C4 (BM4):** The ontology is byte-identical to the pre-task snapshot. *How:*
  extract `methodology/intent/ontology/` from `architecture-design-pack.txt` and diff
  each file (concepts.md, relations.md, hierarchy.md, procedures.md, index.md,
  implementation-report.md) against the current files; also confirm no new files were
  added to the ontology folder. Any difference = FAIL.
- **C5 (BM5):** The chain is real, not a generic tag. *How:* sample **at least 10
  patterns across the four files**; for each, follow pattern → named concept →
  pattern's `**Source trace**` knowledge-base file, and check the concept's section
  genuinely covers the source material's topic (findable content match, not
  coincidence).
- **C6 (BM6):** If the implementation report lists orphaned patterns, confirm each
  orphaned pattern truly has no matching concept section in the ontology (a concept
  that exists but was skipped = FAIL), and confirm no ontology file was touched to hide
  the gap (already covered by C4). If the report says "no orphans", confirm no pattern
  lacks the line (already covered by C3).
- **C7 (no-rewrite):** The pattern text itself (pattern, source excerpt, source trace,
  reliability lines) was not altered by the build. *How:* sample — for at least 5
  patterns across the files, verify against the pre-task snapshot
  `architecture-design-pack.txt` content line-by-line that only the new line was added
  and existing lines are unchanged. (If the snapshot makes this impractical, verify
  against `mental-model-pack.txt` instead, and note what you used.)
- **C8 (BM7 — mechanism discipline):** The mechanism artifacts exist, are coherent,
  and prove NO corpus-wide read happened. *How:*
  (a) `pattern-index.md` exists and is **headings-only** — it contains ID + title +
      file + line numbers for all 259 patterns, and contains NO pattern bodies (any
      pattern-body prose in the index = FAIL);
  (b) `concept-cheat-sheet.md` exists and is headings-only (section headings + line
      numbers, no ontology body content = FAIL otherwise);
  (c) `progress.md` contains per-chunk one-line summaries in sequential order, each
      naming its pattern range and outcome, sized ~8–10 patterns per chunk (smaller
      ranges allowed; a chunk claiming 30+ patterns or a corpus-wide read = FAIL);
  (d) `pattern-to-concept-map.md` exists and was built incrementally (its progress
      lines align with the chunk summaries in progress.md — an entry for a chunk that
      left no progress line = FAIL);
  (e) `implementation-report.md` exists and states counts, agents used per chunk, and
      the orphan list;
  (f) nothing in the artifacts claims a sub-agent read the whole ontology or whole
      pattern files at once; chunks editing the same file appear sequential (never
      overlapping ranges that would imply parallel edits to one file).

## Verdict

- PASS only if **all** checks pass.
- FAIL if **any** check fails — list which checks failed and exactly what you found,
  so the build can be corrected and re-tested.
- If you cannot complete a check (e.g. snapshot unavailable), mark the check
  **INCONCLUSIVE** with the reason — that is not a PASS, and the overall verdict is
  FAIL until it can be run properly.

## Deliverable

A `testing-report.md` in this task folder: verdict, per-check result (PASS / FAIL /
INCONCLUSIVE + why), the list of concepts you verified in C2/C5, and your sample sizes
for C5/C7.