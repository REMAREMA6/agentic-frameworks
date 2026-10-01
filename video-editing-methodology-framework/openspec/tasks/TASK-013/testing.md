# TASK-013 Testing — Raw-footage shot discovery

## Context for the tester

A change was implemented: the framework now states that raw, uncut footage is accepted
input; the process gains a shot-discovery stage between probe and plan; the shot list
becomes a kind-2 runtime artifact; the agent definition and the video-editing skill were
updated; the knowledge-base index gained a navigation pointer. `tools/` was NOT changed,
no material was gathered, and the ontology/mental model were NOT touched.

You did not build this. Verify it from the files and from a small dry-run.

The authoritative requirements are the delta specs:
`openspec/changes/raw-footage-shot-discovery/specs/methodology/video-editing/spec.md` and
`openspec/changes/raw-footage-shot-discovery/specs/agent/video-editing/spec.md`.

## Checks

For each check: record the method used, the observed value, PASS/FAIL, and a verdict.
Overall verdict is PASS only if every applicable check passes.

### C1 — Raw input contract is stated
- Method: read `methodology/framework/editing-core.md`.
- Passes when: the document states that raw, uncut footage is an accepted input and that
  raw-footage handling stays inside the same video-editing agent (no upstream pre-cut
  agent).

### C2 — Discovery stage is in the lifecycle and the runnable workflow
- Method: read `methodology/framework/editing-core.md` and
  `.opencode/skills/video-editing/SKILL.md`.
- Passes when: the lifecycle in editing-core.md names the discovery stage between probing
  and planning (`probe → discover shots → plan → assemble → validate → iterate`), and the
  skill's runnable workflow is `probe → discover shots → plan → edit → validate → report`.

### C3 — Shot is defined as a discovered unit
- Method: read the `shot` building-block entry in `methodology/framework/editing-core.md`.
- Passes when: the definition says a shot is also a discovered unit — a time span plus
  labels produced by the discovery stage from raw footage — not only a pre-existing input.

### C4 — Shot list artifact template exists
- Method: read `methodology/framework/artifacts.md` and the skill's artifact section.
- Passes when: artifacts.md defines the shot list as a kind-2 runtime artifact whose
  entries carry the shot's time span, its labels (content/quality/editorial status), and
  the brain element (knowledge-base material, ontology concept, or mental-model pattern)
  that informed the discovery/labeling decision; and the skill says a raw-footage edit is
  accompanied by edit plan + shot list + validation report.

### C5 — Agent definition gains the discovery capability
- Method: read `.opencode/agent/video-editing-agent.md`.
- Passes when: the capability list includes shot discovery and labeling from raw footage
  before planning, performed by the agent himself with the framework's in-repo tooling —
  no delegation of shot-splitting to an upstream agent or external consumer tooling.

### C6 — Discovery consults the housed KB methodology and never gates
- Method: read the discovery section of `.opencode/skills/video-editing/SKILL.md`.
- Passes when: it names the knowledge-base material ranges Gap 7 → M-14..M-21,
  Gap 6 → M-22..M-30, Gap 8 → M-31..M-40, Gap 1 → M-1..M-4, instructs recording the
  consulted material in the shot list, and states that a split differing from what a
  material suggests is still accepted unless it violates a mechanical invariant.

### C7 — Pre-cut input is accepted without forced re-discovery
- Method: read the skill's workflow section and `.opencode/agent/video-editing-agent.md`.
- Passes when: pre-cut clips with usable boundaries are planned over directly, without a
  forced re-discovery pass; raw or un-bounded input triggers discovery.

### C8 — Knowledge-base index gained a navigation pointer only
- Method: read `methodology/intent/knowledge-base/index.md` for the "raw footage
  handling" pointer to the Gap 7/6/8/1 rows. Then verify no knowledge-base **material**
  file was altered: each material file carries its own M- stamp/header and capture notes —
  spot-check several of M-1..M-40 (e.g. pyscenedetect-shot-detection.md,
  opentimelineio-editorial-interchange.md, shotstack-ai-video-agent.md,
  wikipedia-camera-coverage.md) for absence of added framework/process vocabulary, and
  grep the KB folder for any newly added "discover shots"/"shot discovery" text inside
  material files (index.md is the only allowed place).
- Passes when: the pointer exists in index.md and no material file contains added
  discovery/process vocabulary.

### C9 — Scope stayed put: ontology, mental model, tools untouched
- Method: compare against the documented scope of the change
  (`openspec/changes/raw-footage-shot-discovery/tasks.md`): only editing-core.md,
  artifacts.md, video-editing-agent.md, SKILL.md, and KB index.md were meant to change.
  Verify `tools/` still contains exactly `probe`, `edit`, `validate`, and that
  `methodology/intent/ontology/` and `methodology/intent/mental-model/` contain no shot-
  discovery additions (grep those folders for "discover shots" / "shot discovery": zero
  matches expected).
- Passes when: tools/ listing is unchanged and the grep finds no added discovery
  vocabulary in ontology/mental-model folders.

### C10 — Dry-run: the workflow works end to end on raw footage
- Method: generate a small raw-footage case locally (the repo ships no sample footage;
  ffmpeg is available on the system — e.g. produce 2–3 visually distinct segments of a
  few seconds each and concatenate them into one container so real shot boundaries exist).
  Run the workflow per the updated skill: probe the file, discover and label its shots
  (consulting the named KB materials), write the shot list, and write an edit plan that
  references the discovered shots by time span.
- Passes when: probing works; a labeled shot-list artifact exists with per-shot time
  spans, labels, and source-material notes; the edit plan references discovered shots by
  time span; no change to `tools/` was needed.

## Evidence

Record each check's observed values and verdicts in the testing report, and persist any
dry-run artifacts (probe output, shot list, edit plan) alongside the report where the
tester's session output goes. A FAIL means the task is not done — name exactly what is
missing.