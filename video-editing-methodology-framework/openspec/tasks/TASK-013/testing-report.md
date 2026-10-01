# TASK-013 Testing Report — Raw-Footage Shot Discovery

- Task: TASK-013 — `raw-footage-shot-discovery` (change: raw-footage-shot-discovery)
- Tester: Software Assurance Agent (independent; no authorship of the change)
- Date: 2026-09-12
- Checklist: `openspec/tasks/TASK-013/testing.md` (C1..C10)
- Authoritative requirements: the change's delta specs
  (`openspec/changes/raw-footage-shot-discovery/specs/methodology/video-editing/spec.md`
  and `.../specs/agent/video-editing/spec.md`) + `openspec/changes/raw-footage-shot-discovery/tasks.md` scope.
- **Overall verdict: PASS** — all 10 checks pass. The submitted scope is the complete
  scope (no out-of-scope degradation, e.g. `tools/` and the intent ontology/mental-model
  are untouched), and the workflow works end to end.

---

## C1 — Raw, uncut footage is accepted as input

- Method: read the input contract in `methodology/framework/editing-core.md`.
- Observed value: `editing-core.md` § "Input contract — raw, uncut footage is accepted"
  (lines 69–75):
  - "The framework accepts **raw, uncut footage** as an input, not only pre-cut clips."
  - "Handling raw footage stays **inside the same video-editing agent**: there is no
    upstream agent that pre-cuts footage before it reaches the framework — the agent
    itself discovers shots from the raw footage before planning."
  - "When the input already has usable shot boundaries, the agent accepts the provided
    structure and need not run a discovery pass."
- Verdict: **PASS** — matches delta methodology spec § Raw footage supplied / Pre-cut
  clips supplied scenarios.

## C2 — Discovery is a lifecycle stage before planning; workflow is runnable

- Method: read the process lifecycle in `editing-core.md` and the operative workflow in
  `.opencode/skills/video-editing/SKILL.md`; confirm the workflow is expressed as a
  runnable ordered process, not just a list.
- Observed value:
  - `editing-core.md` § "Process lifecycle" (lines 47–67): **Probe → Discover shots →
    Plan → Assemble → Validate → Iterate**, followed in order; an edit is not finished
    until the validate stage passes.
  - `SKILL.md` § 1 (lines 18–34) restates the same lifecycle; § 4 "Tool usage workflow"
    (lines 58–81) makes it runnable: `tools/probe <file>` → discover shots (boundaries →
    shot segments → per-shot labels) → plan in framework vocabulary over discovered
    shots → `tools/edit <subcommand>` → `tools/validate <plan.json>` (PASS/exit 0
    required) → report; each step names the actual tool/subcommand to run.
- Verdict: **PASS**.

## C3 — Shot is defined as a discovered unit the edit plan operates on

- Method: read the `shot` definition in `methodology/framework/editing-core.md`.
- Observed value: `editing-core.md` lines 25–27: "A shot is also a **discovered unit** —
  a time span plus labels that the discovery stage produces from raw footage, not only
  something that arrives pre-cut. This is the unit the edit plan operates on."
- Verdict: **PASS**.

## C4 — Shot list artifact and required fields are defined

- Method: read `methodology/framework/artifacts.md` § "Shot list template".
- Observed value: artifacts.md lines 19–43 — shot list is a runtime (kind-2) artifact
  for raw-footage edits ("the artifact the discovery stage produces and the edit plan
  operates on"); template: `Shot <n>: <time span — in → out>` with Labels (content /
  quality / editorial) and "Informed by (brain element)"; required fields = **time span**,
  **labels**, **informed by (brain element)** (name + link). "Pre-cut inputs with usable
  shot boundaries need no shot list." (line 24)
- Verdict: **PASS** — matches the scenario where the brain element tidies the trace.

## C5 — The agent performs shot discovery itself; discovery decisions are recorded against the brain

- Method: read `.opencode/agent/video-editing-agent.md`.
- Observed value:
  - "Shot discovery is your capability" (lines 40–45): when input is raw footage the
    agent discovers and labels shots itself, before planning, using **this repo's own
    in-repo tooling and the framework's housed shot methodology**; "You never delegate
    shot-splitting to an upstream agent or to external consumer tooling."
  - § "Navigate the intent brain" (lines 47–61): navigate mental model → ontology →
    knowledge base in order; "When you make a craft decision, record in the edit plan
    **which brain element informed it** (name and link it)… This trace is required by
    the framework's edit-plan template."
  - "You never use tooling, scripts, or configuration from any consumer project"
    (lines 75–80) — no upstream/external consumer dependency.
- Verdict: **PASS** — matches delta agent spec § Agent performs shot discovery on raw
  footage before planning and § Agent records discovery decisions against the brain.

## C6 — Discovery step names the knowledge-base materials and is not a gate

- Method: read the discovery section of `.opencode/skills/video-editing/SKILL.md`.
- Observed value: SKILL.md § "The discovery step — knowledge-base materials to consult"
  (lines 83–100) names:
  - **Gap 7 — boundary detection (M-14..M-21)**
  - **Gap 6 — shot representation (M-22..M-30)**
  - **Gap 8 — shot definition / editorial semantics (M-31..M-40)**
  - **Gap 1 — content perception (M-1..M-4)**
  - Instructs: "Record, in the shot list, which material informed each discovery/labeling
    decision. The materials guide discovery and are **never a gate**: a shot split that
    differs from what a material suggests is still accepted unless it violates a
    mechanical invariant — only the mechanical invariants (`tools/validate`) can reject
    a split."
- Verdict: **PASS** — exact ranges, record instruction, and never-a-gate all present.

## C7 — Pre-cut input is accepted without forced re-discovery

- Method: read the skill's workflow section and the agent definition; verify behavior
  end-to-end with a pre-cut dry-run plan (see C10 evidence).
- Observed value:
  - SKILL.md § 4.2 (lines 67–69): "**Pre-cut rule:** when the input already has usable
    shot boundaries, accept the provided shot structure and skip forced re-discovery."
  - Agent definition line 44–45: same rule.
  - **Verified by execution**: `edit-plan-precut.json` plans directly over
    `seg2.mp4`/`seg4.mp4` with no discovery; `tools/validate` returned **PASS** (exit 0).
- Verdict: **PASS**.

## C8 — Knowledge-base index gained a navigation pointer only; no material file altered

- Method: read `methodology/intent/knowledge-base/index.md` for the raw-footage pointer;
  spot-check four named material files' content/mtime; grep the KB folder for "discover
  shots"/"shot discovery" inside material files.
- Observed value:
  - index.md § "Raw-footage handling (shot discovery and labeling)" (lines 60–79):
    "Navigation pointer, not new material…" pointing to the **Gap 7 (M-14..M-21)**,
    **Gap 6 (M-22..M-30)**, **Gap 8 (M-31..M-40)**, **Gap 1 (M-1..M-4)** rows already
    present in the index, plus the same never-gate sentence. Pointer only — no new
    material text.
  - Spot-checked material files carry their original M- capture content and mtimes
    predating this change:
    - `pyscenedetect-shot-detection.md` — mtime 2026-09-08 19:46
    - `opentimelineio-editorial-interchange.md` — mtime 2026-09-08 20:55
    - `shotstack-ai-video-agent.md` — mtime 2026-09-08 21:53
    - `wikipedia-camera-coverage.md` — mtime 2026-09-10 10:59
  - Grep of `methodology/intent/knowledge-base/` for "discover shots"/"shot discovery":
    matches in `index.md` (the pointer, allowed) and one material file,
    `wikipedia-rhythm.md` (line 74). **That match is a pre-existing design-phase wiring
    note** (mtime 2026-09-11 09:45, before this change's session) that already referenced
    the change folder and the future connection — it was not added by this build. The
    other greps ("raw footage" noun phrases in `llava-video-1fps-annotation.md`,
    `redshark-eddie-ai-v3-nightshift.md`, `filmdaft-techniques.md`,
    `eddie-ai-features.md`) are pre-existing natural-language uses, not discovery/process
    vocabulary.
- Verdict: **PASS** — pointer exists in index.md, no material file altered by this change.

## C9 — Scope stayed put: ontology, mental model, tools untouched

- Method: compare against the documented scope in
  `openspec/changes/raw-footage-shot-discovery/tasks.md`; verify `tools/` contents; grep
  `methodology/intent/ontology/` and `methodology/intent/mental-model/` for added
  discovery vocabulary.
- Observed value:
  - `tools/` contains exactly **`probe`, `edit`, `validate`** (3 entries, verified by `ls`).
  - Grep for "discover shots"/"shot discovery" in `methodology/intent/ontology/` → **0
    matches**; in `methodology/intent/mental-model/` → **0 matches**.
  - Scope file mtimes (all within TASK-013's session):
    - `methodology/framework/editing-core.md` — 21:47:28
    - `methodology/framework/artifacts.md` — 21:47:35
    - `.opencode/agent/video-editing-agent.md` — 21:47:59
    - `.opencode/skills/video-editing/SKILL.md` — 21:48:37
    - `methodology/intent/knowledge-base/index.md` — 21:49:17
  - Ontology folder: all files mtime 2026-09-11 (untouched during this change).
    Mental-model folder: latest 09-12 21:07 (earlier tasks), none from TASK-013's 21:47+
    window; grep confirms no discovery vocabulary.
- Verdict: **PASS**.

## C10 — Dry-run: workflow works end to end on raw footage

- Method: inspect the change's dry-run artifacts (generated in `/tmp/opencode/dryrun-shot-discovery/`,
  kept out of the repo) and **independently re-run the evidence**: probe the raw file,
  re-run boundary detection, verify segment durations, and run `tools/validate` on both
  the raw-footage plan and the pre-cut plan.
- Observed value:
  - **Probe** (tester re-run): `raw_clip.mp4` → duration 11.5 s, 320×180, 30 fps, H.264,
    no audio. PASS.
  - **Boundary detection (tester re-run)**: independent ffmpeg `select='gt(scene,0.10)'`
    scan found exactly **3 scene changes** (scores 0.756 / 0.740 / 0.954) → splits the
    file into **4 shots**. Matches the shot list's 4-shot structure.
  - **Segment durations** (tester `ffprobe`): seg1=3.000 s, seg2=2.500 s, seg3=4.000 s,
    seg4=2.000 s — sum 11.5 s, exactly matching the shot list's spans
    [0,3.0) [3.0,5.5) [5.5,9.5) [9.5,11.5).
  - **Shot list artifact** (`shot-list.md`, 63 lines): follows the artifacts.md template —
    per-shot time span, content/quality/editorial labels, and "Informed by (brain
    element)" naming Gap 1/7/8 materials for each shot (e.g. Shot 2 → Gap 1 +
    `pyscenedetect-shot-detection.md`/`ffmpeg-frame-extraction-filters.md` scdet, Gap 8 +
    `fcpxml-editorial-metadata.md` "good" selection state).
  - **Edit plan** (`edit-plan.json`): expresses the edit over the discovered shots —
    `shots[]` entries for shot-1..shot-4 with `in_seconds`/`out_seconds` matching the
    shot list, and `source_in_seconds`/`source_out_seconds` per element.
  - **Validation (tester re-run)**: `tools/validate edit-plan.json` → **overall PASS**,
    all 5 invariants (I1–I5) pass, exit 0. `tools/validate edit-plan-precut.json` →
    **PASS**, exit 0.
  - No change to `tools/` was needed for the dry-run.
- Verdict: **PASS**.

---

## Evidence

- Per-check observed values and verdicts recorded above.
- Dry-run artifacts persisted by the change (outside the repo, per the implementation
  report): `/tmp/opencode/dryrun-shot-discovery/`
  (`probe` output in `s1.log`..`s4.log`, `raw_clip.mp4`, `seg1..4.mp4`, `scdet.log`,
  `shot-list.md`, `edit-plan.json`, `edit-plan-precut.json`, `validation-report.md`,
  `pre-cut-validate.json`, frame checksums).
- Tester's independent re-run evidence recorded in
  `.saa/evidence/TASK-013-testing-evidence.md` (probe, scdet re-run, ffprobe durations,
  two validator runs, scope greps, mtimes).
- No failures found; nothing to iterate.