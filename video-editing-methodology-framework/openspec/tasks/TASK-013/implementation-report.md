# TASK-013 Implementation Report — Raw-footage shot discovery

## Status

Complete. All 10 tasks (1.1–3.3) done; 0 remaining. The plan states that raw, uncut
footage is accepted input handled inside the same video-editing agent; the process gains a
shot-discovery stage between probe and plan; the shot list is now a kind-2 runtime
artifact; the agent definition and the video-editing skill say so; the knowledge-base
index gained a navigation-only pointer; and a dry-run of the updated workflow ran end to
end on a locally generated raw-footage case. `tools/` was not changed, no new material was
gathered, and the ontology / mental model were not touched.

## Scope

Exactly the five files named in the task — nothing else in the repo was changed:

- `methodology/framework/editing-core.md`
- `methodology/framework/artifacts.md`
- `.opencode/agent/video-editing-agent.md`
- `.opencode/skills/video-editing/SKILL.md`
- `methodology/intent/knowledge-base/index.md` (navigation pointer only)

Dry-run artifacts were kept out of the repo in `/tmp/opencode/dryrun-shot-discovery/`
(the repo ships no sample footage; the task allows a locally generated case).

## What changed, per task

### 1.1 — editing-core.md: lifecycle + input contract
- The process lifecycle is now `probe → discover shots → plan → assemble → validate →
  iterate`, with the discovery stage defined as structuring footage into discrete shots
  (time span + labels) and producing the shot list.
- New "Input contract — raw, uncut footage is accepted" section: raw footage is an
  accepted input; handling stays inside the same video-editing agent (no upstream
  pre-cut agent); the agent accepts provided structure when usable boundaries exist.

### 1.2 — editing-core.md: shot unit definition
- The `shot` building block now states it is also a **discovered unit** — a time span
  plus labels produced by the discovery stage from raw footage, not only something that
  arrives pre-cut — and that this is the unit the edit plan operates on.

### 1.3 — artifacts.md: shot list artifact
- New "Shot list template" section: a raw-footage edit is accompanied by a shot list
  (discovered shots in time order) whose per-shot entries carry the **time span**, the
  **labels** (content / quality / editorial status), and the **brain element** that
  informed the discovery/labeling decision. Pre-cut inputs with usable boundaries need no
  shot list. The file's intro now counts the shot list among the per-edit runtime
  artifacts for raw-footage edits.

### 2.1 — video-editing-agent.md: capability
- Frontmatter description and process section now include probing and shot discovery.
- New capability paragraph: shot discovery and labeling from raw footage **before**
  planning, run by the agent himself with the framework's own in-repo tooling; he never
  delegates shot-splitting to an upstream agent or external consumer tooling; pre-cut
  input with usable boundaries skips the discovery pass.
- Runtime-artifacts section now lists the shot list (for raw-footage edits) alongside the
  edit plan and validation report.

### 2.2 — SKILL.md: runnable workflow + pre-cut rule
- Section 1 (the process) and section 4 (tool usage workflow) now run
  `probe → discover shots → plan → edit → validate → report`.
- Pre-cut rule added: when the input already has usable shot boundaries, accept the
  provided structure and skip forced re-discovery.
- Report step now persists edit plan + shot list (raw-footage edits) + validation report.

### 2.3 — SKILL.md: discovery methodology
- New "The discovery step — knowledge-base materials to consult" subsection naming the
  material ranges: **Gap 7 — boundary detection (M-14..M-21)**, **Gap 6 — shot
  representation (M-22..M-30)**, **Gap 8 — shot definition / editorial semantics
  (M-31..M-40)**, **Gap 1 — content perception (M-1..M-4)**.
- Instructs recording, in the shot list, which material informed each decision, and
  states the materials are **never a gate**: a split differing from a material's
  suggestion is accepted unless it violates a mechanical invariant — only `tools/validate`
  can reject a split.

### 2.4 — knowledge-base/index.md: navigation pointer
- New "Raw-footage handling (shot discovery and labeling)" section — navigation-only
  pointer to the existing Gap 7 / Gap 6 / Gap 8 / Gap 1 sections (with their material
  ranges), noting the materials guide and never gate. No material file was touched.

## Verification — dry-run (task 3.1)

Ran the updated workflow end to end on a locally generated raw-footage case
(`ffmpeg` 6.1.1, no new tooling):

1. **Generate raw case** — 4 visually distinct segments (smptebars 3 s, testsrc2 2.5 s,
   rgbtestsrc 4 s, mandelbrot 2 s; 320×180, 30 fps, H.264/yuv420p) concatenated into one
   container `raw_clip.mp4` (11.5 s) via `tools/edit concat --reencode` → real hard cuts
   exist between segments.
2. **Probe** — `tools/probe raw_clip.mp4` → 11.5 s, 320×180, 30 fps, h264, audio null.
3. **Discover shots** — ffmpeg `scdet` (threshold 10; mechanical primitive documented in
   the KB material `ffmpeg-frame-extraction-filters.md`, following Gap 7 hard-cut
   methodology) found boundaries at t = 3.0 / 5.5 / 9.5 s (scores 29.5 / 28.9 / 37.3) →
   4 shots, matching the generated structure. Per-shot content = representative frame
   extracted at each shot's midpoint (distinct means/checksums). Wrote
   `shot-list.md` with time spans + content/quality/editorial labels + consulted-material
   notes per shot.
4. **Plan** — `edit-plan.json` expresses the edit over discovered shots 2 and 4 by time
   span (top-level `shots` array; per-element `shot_ref` + `source_in/out_seconds`),
   plus extra keys tolerated by `tools/validate`.
5. **Validate** — `tools/validate edit-plan.json` → **PASS**, exit 0 (I1–I5 all ok).
6. **Assemble** — `tools/edit trim` shot 2 (3.0 → 5.5 s) and shot 4 (9.5 → 11.5 s),
   `tools/edit concat` → `final.mp4` = 4.5 s (2.5 + 2.0), probe confirms.
7. **Report** — `validation-report.md` persisted alongside the output.

## Verification — pre-cut path (task 3.2)

`edit-plan-precut.json` plans directly over the provided pre-cut clips `seg2.mp4` +
`seg4.mp4` (usable boundaries). No discovery pass was run (no scdet, no shot list).
`tools/validate` → **PASS**, exit 0. This satisfies the spec scenario "Pre-cut input is
accepted" without forced re-discovery.

## Verification — scope (tasks 3.3)

- Only the five named files above were modified by this change.
- No knowledge-base **material** file was modified, added, or ranked — only `index.md`'s
  navigation changed. The pointer references existing material ranges (M-14..M-21,
  M-22..M-30, M-31..M-40, M-1..M-4); no new entries.
- `tools/` untouched (still exactly `probe`, `edit`, `validate`); probe/edit/validate run
  unchanged during the dry run.
- `methodology/intent/ontology/` and `methodology/intent/mental-model/` not touched by
  this change. (Two mental-model files carry mtimes from 21:07, before this session's
  first edit at ~21:47; they were not modified by this work.)
- Dry-run artifacts live in `/tmp/opencode/dryrun-shot-discovery/`, outside the repo.

## Benchmarks B1–B7

| Benchmark | Outcome |
| --- | --- |
| B1 — input contract visible in editing-core.md | PASS (see 1.1) |
| B2 — lifecycle + runnable workflow | PASS (1.1 lifecycle; 2.2 skill workflow) |
| B3 — shot is a discovered unit | PASS (1.2) |
| B4 — shot list kind-2 artifact + skill accompanies raw edits | PASS (1.3, 2.2/2.3) |
| B5 — KB methodology named, never a gate | PASS (2.3) |
| B6 — pre-cut path skips re-discovery | PASS (3.2 dry run) |
| B7 — raw-footage dry-run works end to end, tools unchanged | PASS (3.1 dry run) |

## Artifacts

- `openspec/tasks/TASK-013/implementation-report.md` (this file)
- `openspec/tasks/TASK-013/task.md`, `testing.md` (pre-existing)
- Dry-run evidence (outside repo): `/tmp/opencode/dryrun-shot-discovery/` — `raw_clip.mp4`,
  `seg1..4.mp4`, `shot1..4_frame.png`, `scdet.log`, `shot-list.md`, `edit-plan.json`,
  `edit-plan-precut.json`, `validation-report.md`, `pre-cut-validate.json`, `final.mp4`.

## Notes

- `editing-core.md` remained vocabulary-only (no craft rules, pacing numbers, or engine
  syntax added).
- The plan's source-window mapping (`shot_ref`, `source_in/out_seconds`) rides as extra
  JSON keys; `tools/validate` ignores unknown keys. Formalizing the plan schema is already
  recorded as Gap 13 (D7 in the change design) — out of scope here.