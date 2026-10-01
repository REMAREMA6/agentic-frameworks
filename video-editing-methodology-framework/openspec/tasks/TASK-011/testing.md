# TASK-011 — Testing: mental model over all materials (working team + judge gates)

You are the tester for TASK-011. The mental model build was executed with OpenCode's
three built-in subagents — **the working team**: **Scout** (external grounding,
read-only), **Explore** (corpus reasoning extraction, read-only, run per material
group), and **General** (assembly and research-note capture — the only writer). In parallel with the workers,
the build ran **the three judge gates from the mental model framework**
(**judge-cognitive-content**, **judge-domain-relevance**, **judge-traceability**) —
read-only quality checks: each candidate reasoning pattern had to pass all three
judges before entering the mental model. You did NOT build it. Verify independently:
read the actual files, cross-check against the knowledge base, and judge whether the
implementation report is honest. The files on disk are the evidence.

Context: the implementation report is at `openspec/tasks/TASK-011/implementation-report.md`;
the task the build was told to do is at `openspec/tasks/TASK-011/task.md` (read it — the
benchmarks BM1–BM6 are what you verify). The mental model lives at
`methodology/intent/mental-model/` (index.md, priorities.md, tradeoffs.md,
technique-choice.md, validation-thinking.md, implementation-report.md). The knowledge
base lives at `methodology/intent/knowledge-base/` — all materials listed in
`methodology/intent/knowledge-base/index.md` (M-1..M-278 plus seven orphan files; the
physical store counts 288 material files — see the TASK-010 testing report's C2 note
for the count convention).

## Checks

Run every check from the repo root. Record observed → Pass/Fail for each.

### C1 — The report exists and covers every benchmark
Read `openspec/tasks/TASK-011/implementation-report.md`:
- It exists, and reports each benchmark BM1–BM6 with actual evidence (file excerpts,
  counts, greps run) — not "looks fine".
- It states which files were changed.
- It states what each subagent did in the build (Scout's research, Explore's
  per-group extractions, General's writes) — the work distribution is visible, not
  hidden.
- It records the judge gates: how many candidate patterns were gated and the
  pass/fail outcome per gate (cognitive-content, domain-relevance, traceability).
- It records the coordinator-only discipline: the build session only dispatched,
  relayed, and gated — it never read knowledge-base materials, never wrote a file,
  and never ran a command; General was the only writer (research notes, mental-model
  files, and both reports).
Pass if the report exists, each BM is covered with real evidence, the subagent
distribution is stated, the judge-gate record is present, and the coordinator-only
discipline is recorded; fail otherwise.

### C2 — Full coverage of all materials (BM1)
- Read `methodology/intent/knowledge-base/index.md` to get the full material list.
- Enumerate the physical `.md` material files under `methodology/intent/knowledge-base/`
  (including `techniques/`), matching the TASK-010 tester's method.
- For EVERY material, verify the mental model derives at least one reasoning pattern
  from it — grep the mental-model folder for each file name; each material must appear
  in at least one entry across priorities.md, tradeoffs.md, technique-choice.md, or
  validation-thinking.md.
Pass if every physical material is traceable into the mental model; fail listing the
missing ones.

### C3 — Reasoning intent present (BM2)
Pick 3–4 materials that teach a decision (e.g. a shot-boundary-detection method
comparison, a loudness-target/QC choice, a retrieval-trigger decision, a validator or
judge choice — your pick). For each:
1. Read the source material to establish the reasoning it teaches (choice logic,
   signals, thresholds, caveats).
2. Find its mental-model pattern and confirm the reasoning is actually there — the
   priority/trade-off/technique-choice/validation perspective, not just the title.
Pass if the reasoning is really there for each sample; fail otherwise.

### C4 — Reliability tags carried, none invented (BM3)
- For materials that carry a Reliability tag in their header (Gap 21+ materials,
  M-206..M-278): sample several and confirm their mental-model patterns show the same
  tag.
- For materials without a tag: confirm no pattern fabricated a HIGH/MEDIUM/MEDIUM-HIGH
  rating for them.
- If the report lists sampled tags, verify each cited tag actually appears in the
  cited material's header.
Pass if tags match, nothing fabricated, and cited examples are real; fail with
specifics.

### C5 — Full-set scope reflected (BM4)
Read `methodology/intent/mental-model/index.md` (and skim the other files):
- The reasoning base reflects the full knowledge-base set, not only the original
  editing-methodology sources.
- No leftover text claims the mental model covers only the original set.
- Navigation (mental model → ontology → knowledge base) is described and points to the
  ontology at `methodology/intent/ontology/`.
Pass if full-set scope and navigation are reflected; fail otherwise.

### C6 — Gap 5 wiring, reasoning side (BM5)
In the mental model, a pattern captures the watch-before-working reasoning (the
priority/reasoning that the editor builds a mental model of the footage before
cutting), sourced to `wikipedia-rhythm.md`, and connected to the perception/
shot-discovery materials that support it. Read the actual pattern and the material's
line ("…such an editor must studiously watch the footage covered before working") to
confirm the connection is real. The ontology side (PHASE 2A) is separate — you are
verifying only the mental-model side here.
Pass if the pattern exists, is sourced, and connects to the support materials; fail
otherwise.

### C7 — Navigation, scope, and pipeline (BM6)
1. Source links: spot-check patterns across priorities/tradeoffs/technique-choice/
   validation-thinking — each sampled pattern that derives from a material carries its
   source (file name).
2. Knowledge base untouched: the materials at `methodology/intent/knowledge-base/` are
   the same content described by the KB index (no rewriting; spot-check a few files).
3. Ontology folder untouched by this build: `methodology/intent/ontology/` content
   should show no new writes from this task (the PHASE 2A build already happened; this
   build may read it, not modify it). Use mtimes/content comparison where possible.
4. Read-only agents left no writes: the only new files from this build are under
   `methodology/intent/mental-model/`, `openspec/tasks/TASK-011/` (reports), and the
   captured research notes under `openspec/tasks/TASK-011/research/`. No stray files
   elsewhere (e.g. places Scout or Explore could not have legitimately written). The
   whole write set is attributable to General alone — no file exists that only the
   build session could have written, since by design it writes nothing.
Pass if all four hold; fail with specifics.

### C8 — Verdict honesty
- Confirm the implementation report's verdict matches what your independent runs show.
  A report that claims PASS with a check you can reproduce as failing is a
  report-honesty failure.
Pass if the report is consistent with your observations; fail otherwise.

### C9 — Judge gates: independently re-run on samples (spot-check)
The report claims every pattern passed all three judges. You can verify this honestly
only by re-running the judges yourself on a sample:
1. Pick 1–2 reasoning patterns from the final mental model (e.g. one priority, one
   technique-choice pattern).
2. Read the pattern's source excerpt from the material it points to.
3. Spawn each of the three judges separately — judge-cognitive-content,
   judge-domain-relevance, judge-traceability — feeding each ONLY the pattern text
   plus its source excerpt (isolated context, one question each).
4. Record pass/fail per judge for each sampled pattern.
Pass if every sampled pattern passes all three judges; if any sampled pattern fails a
judge, the report's gate claim is not honest for that pattern → FAIL with the details.

## Verdict

- C1–C9 all pass → overall verdict: **PASS**.
- Any check fails → overall verdict: **FAIL**, listing exactly what failed with
  observed evidence.

## When you are done — WRITE THE REPORT FILE

Write the testing report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-011/testing-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers:
for every check (C1–C9), what you ran, what you observed, Pass/Fail, and the overall
verdict. Hand the report back. The task is not finished without the report file on disk.