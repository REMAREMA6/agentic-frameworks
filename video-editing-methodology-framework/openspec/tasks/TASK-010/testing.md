# TASK-010 — Testing: ontology over all materials

You are the tester for TASK-010. The **ontology manager agent** built the derived
ontology over all 285 knowledge-base materials. You did NOT build it. Verify
independently: read the actual files, cross-check against the knowledge base, and judge
whether the implementation report is honest. The files on disk are the evidence.

Context: the implementation report is at `openspec/tasks/TASK-010/implementation-report.md`;
the task the agent was told to do is at `openspec/tasks/TASK-010/task.md` (read it — the
benchmarks BM1–BM6 are what you verify). The ontology lives at
`methodology/intent/ontology/` (index.md, concepts.md, relations.md, hierarchy.md,
implementation-report.md). The knowledge base lives at
`methodology/intent/knowledge-base/` — 285 files (M-1..M-278), all listed in
`methodology/intent/knowledge-base/index.md`.

## Checks

Run every check from the repo root. Record observed → Pass/Fail for each.

### C1 — The report exists and covers every benchmark
Read `openspec/tasks/TASK-010/implementation-report.md`:
- It exists, and reports each benchmark BM1–BM6 with actual evidence (file excerpts,
  counts, greps run) — not "looks fine".
- It states which files were changed.
Pass if the report exists and each BM is covered with real evidence; fail otherwise.

### C2 — Full coverage of all 285 materials (BM1)
- Read `methodology/intent/knowledge-base/index.md` to get the full material list
  (M-1..M-278).
- For EVERY material, verify the ontology mentions it — grep the ontology folder for
  each M-number and file name. Every material must appear in at least one ontology
  entry (concept, relation, procedure, or hierarchy placement).
- If the report claims a count (e.g. "285/285 covered"), reproduce that count yourself.
Pass if all 285 materials are traceable into the ontology; fail listing the missing
ones.

### C3 — Implementation intent present (BM2)
Pick 3–4 representative how-to materials (e.g. a shot-boundary-detection material, a
loudness/QC material, a retrieval-trigger material — your choice). For each:
1. Read the source material to establish what mechanism it records (procedure,
   thresholds, tool/command-level detail).
2. Find its ontology entry and confirm the mechanism is actually in the map — not just
   the title or a one-line definition.
Pass if the mechanism is really there for each sample; fail otherwise.

### C4 — Reliability tags carried, none invented (BM3)
- For materials that carry a Reliability tag in their header (Gap 21+ materials,
  M-206..M-278): sample several and confirm their derived entries show the same tag.
- For materials without a tag (earlier ones): confirm no entry fabricated a
  HIGH/MEDIUM/MEDIUM-HIGH rating for them.
Pass if tags match and nothing fabricated; fail with specifics.

### C5 — No-tool-syntax ban gone (BM4)
Read `methodology/intent/ontology/index.md`: the "No tool syntax" / "no engine
commands, flags, or tool names" prohibition must be gone or explicitly superseded, and
the index must reflect that the map covers implementation and tool knowledge from the
materials.
Pass if gone/superseded and the index says tools are in scope; fail otherwise.

### C6 — Gap 5 wiring (BM5)
In the ontology, an entry connects the wikipedia-rhythm watch-before-working line to the
**discover-shots** capability, with `wikipedia-rhythm.md` as the source. Read the actual
ontology entry and the material's line ("…such an editor must studiously watch the
footage covered before working") to confirm the connection is real, not nominal.
Pass if the connection exists and is traceable; fail otherwise.

### C7 — Navigation and scope (BM6)
1. Source links: spot-check entries across concepts/relations/hierarchy — each sampled
   entry that derives from a material carries its source (M-number or file name).
2. Knowledge base untouched: the materials at
   `methodology/intent/knowledge-base/` are still the same content described by the KB
   index (no rewriting; spot-check a few files for integrity).
3. Mental-model folder untouched by this build: `methodology/intent/mental-model/`
   content should not show new coverage of the 285-material set from this task.
Pass if all three hold; fail with specifics.

### C8 — Verdict honesty
- Confirm the implementation report's verdict matches what your independent runs show. A
  report that claims PASS with a check you can reproduce as failing is a
  report-honesty failure.
Pass if the report is consistent with your observations; fail otherwise.

## Verdict

- C1–C8 all pass → overall verdict: **PASS**.
- Any check fails → overall verdict: **FAIL**, listing exactly what failed with observed
  evidence.

## When you are done — WRITE THE REPORT FILE

Write the testing report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-010/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers:
for every check (C1–C8), what you ran, what you observed, Pass/Fail, and the overall
verdict. Hand the report back. The task is not finished without the report file on disk.