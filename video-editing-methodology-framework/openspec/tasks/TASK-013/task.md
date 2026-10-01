# TASK-013 — Raw-footage shot discovery (change: raw-footage-shot-discovery)

## What this task is, and why

The framework never stated whether it expects pre-cut clips or raw, uncut footage as
input (Gap 11 of the framework gap analysis). The decision, already made: **Option A** —
raw footage is accepted input, and handling it stays inside the same video-editing agent.
There is no separate upstream agent that pre-cuts footage.

That decision creates a capability the agent must have: **discovering and labeling
individual shots from raw footage before planning an edit**. This task realizes the
decision in the framework: the process docs, the agent definition, and the video-editing
skill all say so, and the shot list becomes a real runtime artifact.

The methodology for shot discovery **already exists** in the knowledge base (Gap 7/6/8/1
materials, M-14..M-40 and M-1..M-4). This task does **not** gather new materials, does
**not** change `tools/`, and does **not** touch the ontology or the mental model. It is a
process/agent/skill documentation change plus a dry-run verification.

## What to build

Change exactly these files (nothing else):

1. **`methodology/framework/editing-core.md`** (vocabulary — keep it vocabulary only:
   no craft rules, no pacing numbers, no engine syntax)
   - The lifecycle gains the shot-discovery stage between probing the media and planning:
     `probe → discover shots → plan → assemble → validate → iterate`.
   - The shot unit definition gains: a shot is also a **discovered unit** (time span +
     labels) that the discovery stage produces from raw footage — not only a pre-existing
     input.
   - State the input contract: raw, uncut footage is an accepted input, and raw-footage
     handling stays inside the same video-editing agent (no upstream pre-cut agent).

2. **`methodology/framework/artifacts.md`**
   - Add the **shot list** as a kind-2 runtime artifact template, alongside the edit plan
     and validation report. Each entry records: the shot's time span, its labels
     (content / quality / editorial status), and the brain element (knowledge-base
     material, ontology concept, or mental-model pattern) that informed the discovery or
     labeling decision.

3. **`.opencode/agent/video-editing-agent.md`**
   - The capability list gains "shot discovery and labeling from raw footage before
     planning". The agent runs the discovery stage himself with the framework's own
     in-repo tooling and does not delegate shot-splitting to an upstream agent or
     external consumer tooling.

4. **`.opencode/skills/video-editing/SKILL.md`**
   - The runnable workflow becomes `probe → discover shots → plan → edit → validate →
     report`.
   - Pre-cut input rule: when the input already has usable shot boundaries, accept the
     provided structure and skip forced re-discovery.
   - The discovery step names the knowledge-base materials to consult:
     Gap 7 (M-14..M-21, boundary detection), Gap 6 (M-22..M-30, shot representation),
     Gap 8 (M-31..M-40, shot definition/editorial semantics), Gap 1 (M-1..M-4, content
     perception). It instructs recording the consulted material in the shot list. The
     materials guide discovery; a split is **never** filtered by a material's preference —
     only mechanical invariants gate.

5. **`methodology/intent/knowledge-base/index.md`**
   - Add a "raw footage handling" pointer row/note that references the Gap 7/6/8/1
     entries above — navigation only, no material content changes.

## Benchmarks — how you know it's done

These are the observable outcomes. All must hold after the change.

- **B1 (input contract):** after this change, when a reader opens
  `methodology/framework/editing-core.md`, they can see that raw, uncut footage is an
  accepted input and that it is handled inside the same video-editing agent — there is no
  upstream agent that pre-cuts footage.

- **B2 (process):** after this change, the lifecycle in `editing-core.md` runs
  `probe → discover shots → plan → assemble → validate → iterate`, and the skill's
  runnable workflow is `probe → discover shots → plan → edit → validate → report`.

- **B3 (shot unit):** after this change, the `shot` definition in `editing-core.md`
  says a shot is also a discovered unit — a time span plus labels produced by the
  discovery stage from raw footage, not only something that arrives pre-cut.

- **B4 (shot list artifact):** after this change, `artifacts.md` defines the shot list as
  a kind-2 runtime artifact (per-shot time span, labels, and the consulted brain element),
  and the skill says a raw-footage edit is accompanied by edit plan + shot list +
  validation report.

- **B5 (KB methodology, never a gate):** after this change, the skill's discovery section
  names the Gap 7/6/8/1 material ranges (M-14..M-21, M-22..M-30, M-31..M-40, M-1..M-4) as
  the methodology to reason with, and says a shot split that differs from what a material
  suggests is still accepted unless it violates a mechanical invariant.

- **B6 (pre-cut path):** after this change, when the agent receives pre-cut clips with
  usable boundaries, it plans directly over the provided shot structure — no forced
  re-discovery pass.

- **B7 (dry-run):** after this change, running the updated workflow on a small raw-footage
  case works end to end: probing produces ground truth, the discovery step produces a
  labeled shot-list artifact (time spans + labels + source-material notes), and the edit
  plan references the discovered shots by time span. `tools/` is unchanged.

## Constraints

- Do **not** change `tools/` (probe, edit, validate stay as they are).
- Do **not** change any knowledge-base material file — only `index.md`'s navigation.
- Do **not** touch `methodology/intent/ontology/` or `methodology/intent/mental-model/`.
- Do **not** gather or fetch new material.
- Keep `editing-core.md` vocabulary-only, matching its existing tone.
- The repo ships no sample footage; for the dry-run (B7) generate a small raw-footage case
  locally (ffmpeg is available on the system, e.g. a few distinct generated segments with
  hard cuts concatenated into one container). The dry-run may use existing in-repo tools
  and the tool-skill captures — no new tooling.

## Reference

- Design with decisions D1–D9 and the dependency-sorted gap inventory:
  `openspec/changes/raw-footage-shot-discovery/design.md`
- Delta specs (the exact SHALL requirements to realize):
  `openspec/changes/raw-footage-shot-discovery/specs/methodology/video-editing/spec.md`
  `openspec/changes/raw-footage-shot-discovery/specs/agent/video-editing/spec.md`
- Current process docs to update: `methodology/framework/editing-core.md`,
  `methodology/framework/artifacts.md`, `.opencode/agent/video-editing-agent.md`,
  `.opencode/skills/video-editing/SKILL.md`, `methodology/intent/knowledge-base/index.md`.