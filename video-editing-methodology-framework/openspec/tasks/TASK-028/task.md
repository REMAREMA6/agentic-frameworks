# TASK-028 — Workspace brain + entry file: unconditional brain check (gate-enforced), per-workspace `ENTRY.md` as mandatory first read

## What and why

Two enforcement gaps share one root cause: the architecture says things about
workspace-specific knowledge, but nothing forces the agent to actually do them.

1. **The workspace-brain check is conditional in practice.** The decision
   sub-agent is told to consult the workspace's declared domain brain first —
   but only "when the dispatch names a workspace and that workspace has a
   declaration". Nothing forces the check for every decision, so a workspace
   brain can silently go unconsulted.
2. **Nothing tells an entering agent what mechanisms live in a workspace.**
   Every session re-explains them verbally (brain paths, databases,
   catalogues, procedures, plugins, rules); a fresh session simply does not
   know.

The owner's ruling (2026-09-18, decisions D1–D5 in the change's design.md)
settles the shape of this change:

- **(D1) Gate-enforced like `informed_by`**: `decide_validate` rejects a
  declaration whose record lacks the `Domain consulted` evidence — the field
  already exists in the sub-agent's decision document template. Either it names
  the workspace brain elements that were consulted, or it explicitly states
  the workspace was checked and none found ("workspace absent — checked, none
  found"). Missing or empty → rejected.
- **(D2) Unconditional check lives in the sub-agent**: for EVERY decision,
  FIRST determine whether the current workspace has a workspace-specific
  mental model; consult it first, the framework general model second; record
  the checked-none-found evidence when absent. The conditional "when the
  dispatch names a workspace" language is removed.
- **(D3) Entry file = `ENTRY.md`** at each workspace root — a live index of the
  workspace's mechanisms and locations. The **framework's** entry file is its
  existing `methodology/manifest.md` (no second front door). Consumer
  workspaces (e.g. the shorts workspace) create their own `ENTRY.md` in their
  own workspace cycle — **nothing is configured from inside this repo**.
- **(D4) The entry-file read is procedural, deliberately** — awareness, not
  governance. It is enforced by instruction (video agent, sub-agent, skill
  step 0), NOT by the gate. The governed brain check (D1) is where mechanical
  enforcement lives.
- **(D5) Update discipline is manual** — the entry file is updated whenever a
  mechanism in the workspace changes; "re-read the entry file" is the single
  pointer for communicating a change to future sessions. Recorded in the new
  working procedure, not in a plugin.

This change covers the brain check + entry file only. The checkpoint-50 plugin
(separate change) is already done — do not touch it. The decision lifecycle,
the judges, and the declared-brain tool block are unchanged.

## What exists today (ground truth, verified 2026-09-19)

- **The gate** (`plugins/decision-gate.ts`, 776 lines) — `decide_validate`
  (around line 454) builds a `missing` array from the args (`decision_id`,
  `scope`, `scope_spec`, `goal`, `reason`, `informed_by`, `stage`,
  `record_path`, `session_id`) and then `brainResolves(args.informed_by)`
  rejects uninformed entries. The new `Domain consulted` check goes in the
  same style. The gate binds ONLY video-editing sessions
  (`isVideoEditingSession`, line 415; guarded at lines 694/748) — non-video
  sessions pass untouched, so the new required field cannot break the
  tester/SAA flows.
- **Sync convention for the gate (TASK-015 correction — IMPORTANT)**: the
  GLOBAL copy `~/.config/opencode/plugins/decision-gate.ts` is the LOADED
  plugin and is authoritative; the repo copy `plugins/decision-gate.ts` is a
  mirror that carries a 7-line MIRROR header (lines 4–10) saying "Change the
  GLOBAL copy first, then mirror it here." The established parity proof is
  `sed '4,10d' plugins/decision-gate.ts | sha256sum` == global sha (both are
  currently `5e4b8557…`). The repo copy can never be literally byte-identical
  to the global because of that header. (Change tasks 1.3's wording
  "byte-identical (verify with diff)" is shorthand — the real convention is
  global-first + mirror + `sed '4,10d'` parity, per TASK-015/022/026.)
- **The sub-agent** (`decision-subagent.md`, 135 lines; repo == global
  byte-identical today) — the conditional language is at lines 68–69
  ("(when the dispatch names a workspace and that workspace has a
  declaration)") and line 84 ("If the named workspace has no declaration, use
  only the framework brain (unchanged)."). The `Domain consulted:` field is
  already in the decision document template (around line 97).
- **The video agent** (`video-editing-agent.md`; repo == global byte-identical
  today) — has a "Read the manifest first" section (line 25), the T0 scout
  section (lines 142–149), and the craft-delegation steps. Its dispatches must
  always name the workspace so the sub-agent's unconditional check applies.
- **The skill** (`video-editing/SKILL.md`) — hosted by the framework repo,
  project-local only (no global copy). Header already says read
  `methodology/manifest.md` first; it needs an explicit step 0 naming the
  ENTRY.md convention.
- **The framework's manifest** (`methodology/manifest.md`, 6801 bytes) is
  already the framework's front door — untouched, confirmed as the framework's
  entry file.
- **The skeleton** (`methodology/framework/skeleton.md`) — the entry-file
  mechanism note belongs as the layer above both mental models (workspace
  front door / awareness layer).

## What to build

### 1. Gate enforcement of the domain-consulted evidence (`decide_validate`)

Extend the PDP in the decision gate:

1. Add a `domain_consulted` arg (string) to `decide_validate`'s schema,
   next to `informed_by`.
2. Require it: build the check so a missing or empty value lands in the
   `missing` array ("PDP incomplete: missing domain_consulted") — same style
   as the existing `informed_by` check.
3. Accept the two valid forms: (a) non-empty text naming the workspace brain
   elements consulted; (b) the explicit phrase "workspace absent — checked,
   none found". Both are non-empty strings — the mechanical rule is simply
   "present and non-empty"; do not over-constrain the wording beyond that.
4. Persist `domain_consulted` in the decision record JSON written by
   `decide_validate`, alongside `informed_by`.

Make the check easily provable: structure it as a small pure function (e.g.
`domainConsultedError(domainConsulted: string): string | null`) so the
deterministic harness can extract that function from the LIVE loaded plugin
and drive it, exactly like TASK-026 extracted `resolveIntoDeclaredBrain`.

### 2. Sub-agent: unconditional workspace-brain check + entry-file read

Rewrite the opening of `decision-subagent.md` so the FIRST step, for EVERY
decision dispatch, is:

- Determine whether the current workspace has a workspace-specific mental
  model (read the workspace's `.opencode/domain-brain.json` — path from the
  dispatch's workspace context).
- If present: consult it first (domain mental model → domain ontology →
  domain knowledge base), then the framework brain second. Workspace elements
  are cited before framework elements.
- If absent: record "workspace absent — checked, none found" and use the
  framework brain.
- Remove the conditional language: the parenthetical "(when the dispatch names
  a workspace and that workspace has a declaration)" and "If the named
  workspace has no declaration, use only the framework brain (unchanged)."
  No dispatch condition may skip the check.

Add the entry-file read step BEFORE brain navigation: read the workspace's
`ENTRY.md`, or the framework's `methodology/manifest.md` when the workspace is
the framework repo.

Keep the `Domain consulted:` field in the decision document template, with the
absent-case phrase as the recorded evidence when no workspace brain exists.

### 3. Video agent: entry file first read + always-named dispatch

Update `video-editing-agent.md`:

- On entering a workspace, BEFORE probing media, declaring decisions, or
  consulting the brain: read the workspace's entry file (`ENTRY.md` at the
  workspace root; the framework workspace → `methodology/manifest.md`). Use it
  to locate the workspace's mechanisms.
- Every dispatch to the decision sub-agent (scout AND craft) always includes
  the workspace context, so the unconditional check applies.
- Keep the existing manifest-first instruction consistent with the entry-file
  rule (the framework's entry file IS manifest.md — one rule, not two).

### 4. Skill step 0

Update `video-editing/SKILL.md`: add an explicit step 0 — read the workspace
entry file before anything else (consumer workspace → `ENTRY.md`; framework →
`methodology/manifest.md`). Project-local only; no global skill copy.

### 5. Working procedure + skeleton

- Create `openspec/working-procedures/workspace-entry-file.md`: the mechanism —
  `ENTRY.md` at workspace root, live index of the workspace's mechanisms and
  their locations (declared brain paths, databases/catalogues, working
  procedures, plugins, rules), mandatory first read, manual update discipline
  co-landing with any mechanism change; the framework's entry file is
  `methodology/manifest.md`. An entry file points — it never copies mechanism
  content.
- Add a short mechanism note to `methodology/framework/skeleton.md`: the
  workspace entry file as the front-door/awareness layer above both mental
  models.
- `methodology/manifest.md` stays as-is (it already is the framework's entry
  file — confirm, do not rewrite).

### 6. Sync (mind the different conventions)

- **Gate**: edit the GLOBAL copy `~/.config/opencode/plugins/decision-gate.ts`
  FIRST (it is the loaded plugin), then mirror into `plugins/decision-gate.ts`
  keeping the MIRROR header. Prove parity: `sed '4,10d'` on the repo copy →
  sha256 equals global.
- **Sub-agent + video agent**: repo copies are authoritative; sync the global
  copies (`~/.config/opencode/agent/decision-subagent.md`,
  `~/.config/opencode/agent/video-editing-agent.md`) byte-identical — `diff`
  empty.
- **Skill**: project-local only, no global copy.

## Benchmarks — after this change

- **B1 (gate rejects missing evidence)**: a decision record submitted to
  `decide_validate` without a `Domain consulted` entry (or with an empty one)
  is rejected with a reason naming the missing field; a record carrying
  "workspace absent — checked, none found" passes; a record naming consulted
  workspace elements passes. Proven by the deterministic harness driving the
  extracted check logic from the LIVE loaded global gate (COPY CHECK), plus
  structural checks that the arg exists in the schema, the missing-check is
  wired into the `missing` array, and the record persists the field.
- **B2 (unconditional check + removed conditional)**: `decision-subagent.md`
  opens with the unconditional FIRST step (check for a workspace mental model;
  consult it first, framework second; record the checked-none-found phrase when
  absent), the conditional language is gone, and the entry-file read step
  precedes brain navigation. Global copy byte-identical.
- **B3 (entry file first read everywhere)**: the video agent, the sub-agent,
  and the skill each state the entry-file first read (`ENTRY.md`; framework →
  `methodology/manifest.md`); the video agent's every dispatch names the
  workspace. Global agent copies byte-identical.
- **B4 (working procedure + skeleton + manifest)**: the new working procedure
  exists and describes the mechanism (index, first read, manual update,
  framework = manifest.md); the skeleton carries the mechanism note;
  `methodology/manifest.md` is unchanged in content.
- **B5 (scope held + regressions)**: the decision lifecycle, the judges, the
  declared-brain block, the checkpoint-50 plugin, and the skill's sections 1–7
  are untouched; the gate still binds only video-editing sessions (non-video
  sessions pass untouched — structural check); `tsc --noEmit --strict` is
  clean on the gate; `openspec validate --all` and `openspec doctor` pass;
  `git status` shows only intended files plus pre-existing state; no consumer
  workspace name (e.g. the shorts workspace) appears in any created content;
  the existing procedure files (`tiny-chunk-delegation.md`,
  `templates/checkpoint-50.md`) are untouched.

## Proof harness (deterministic — follow the established pattern)

Same pattern as TASK-023/024/026/027: build under `/tmp/opencode/task028/` a
harness that extracts the check function and instruction literals from the
**LIVE loaded** global gate (`~/.config/opencode/plugins/decision-gate.ts`)
with EMBED markers, re-extracts at run time (COPY CHECK), runs the structural
checks (schema arg present, missing-array wiring, record persistence,
`isVideoEditingSession` guard intact, no compaction-hook changes) and the
behavioral checks (drive the extracted `domainConsultedError` with: missing,
empty, whitespace, the explicit absent phrase, named elements). Re-run fresh
for the report, exit 0.

**NEVER invent a fake counter or a copy of the check**: every figure and every
body comes from the live loaded file.

## Scope held

Only intended files: the gate (global + project mirror), the two agent files
(repo + global), the skill, the new working procedure, the skeleton mechanism
note, this task's report files. No spec (delta or main), no procedure file, no
registry checkbox, no consumer workspace configuration changes.

## Done when

This task is done when the implementation report shows each benchmark B1–B5
with its evidence and the harness output (`E2E VERIFY: ALL PASS`, exit 0),
the tooling checks in B5 are green, and the report says where the evidence
lives (`.saa/evidence/TASK-028-*` — non-/tmp). The testing task
(`openspec/tasks/TASK-028/testing.md`) is a separate session.
