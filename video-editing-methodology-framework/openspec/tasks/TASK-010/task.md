# TASK-010 — Implementation: ontology over all materials (PHASE 2A)

You are the **ONTOLOGY MANAGER AGENT** for TASK-010. The Architect recorded this work as
PHASE 2A in `openspec/tasks-registry.md`. This task produces the ontology of the intent
brain over EVERY knowledge-base material.

## Who builds this

You — the ontology manager agent. Not the Architect, not the Builder, not the
mental-model agent (the mental model is a separate hand-off, PHASE 2B, for a different
agent). The Architect decides that this work exists and records the requirement; you
build the derived ontology.

## Why

The intent layer (`methodology/intent/`) is the agent's brain: `knowledge-base/` (as-is
sources) → `ontology/` (the map) → `mental-model/` (reasoning). Navigation order:
mental model → ontology → knowledge base. The ontology currently covers only the
original editing-methodology source set. The knowledge base has grown to **285
materials (M-1..M-278)** across all 28 gaps. If the map does not cover them, the agent
cannot locate what they teach. And the materials contain not only definitions but **how
things are done and implemented** — mechanisms, procedures, workflows, tools,
thresholds. The agent must be able to find that intent in the map.

## What to build

Rebuild/extend the ontology at **`methodology/intent/ontology/`** so it covers EVERY
knowledge-base material (all 285 files, M-1..M-278).

**Scope — the ontology is about EVERYTHING that exists in the materials:**
- Concepts and relations and hierarchy.
- How things are done and implemented: procedures, mechanisms, workflows, tools,
  commands, thresholds, step sequences, decision criteria — everything the materials
  record about doing the work.

Nothing in the materials is out of scope. No content restriction applies. Tools and
commands from the materials belong in the map — the old "No tool syntax" contract line
in `ontology/index.md` predates this decision and is **superseded** for this build.

**Reliability:** for each material that carries a Reliability tag (the Gap 21+ materials,
M-206..M-278, carry one in their header), the derived entries for that material carry the
same tag. Materials **without** a tag are captured as they are — do not invent ratings.

**Gap 5 wiring:** the wikipedia-rhythm material
(`methodology/intent/knowledge-base/wikipedia-rhythm.md`) has this line: *"In live
action, scenes are usually shot with extensive camera coverage; such an editor must
studiously watch the footage covered before working."* The perception/shot-discovery
materials (Gaps 1/2/3/6/7/8) are in the knowledge base. Connect this line as the sourced
justification for the **discover-shots** capability: an ontology entry that ties "watch
the footage before working" to the shot-discovery capability the perception materials
describe.

Also update the ontology's own report (`methodology/intent/ontology/implementation-report.md`)
to record what this build did.

**Files you build in:** `methodology/intent/ontology/` — `index.md`, `concepts.md`,
`relations.md`, `hierarchy.md`, `implementation-report.md`. Structure the map as the
materials require; nothing in that folder is off-limits for this build.

**Out of bounds:** the knowledge-base materials stay as-is (the map describes, never
rewrites). The mental-model folder (`methodology/intent/mental-model/`) is a different
agent's hand-off — do not build there. No changes to code, tools, or `.opencode/`
content.

## Benchmarks — how you know it worked

- **BM1** — After this build, for every one of the 285 knowledge-base files
  (M-1..M-278), the ontology contains at least one entry (concept, relation, procedure,
  or hierarchy placement) that traces to that file by name/number.
- **BM2** — After this build, when the agent looks in the ontology for HOW a thing is
  done (e.g. how shot-boundary detection is performed, how loudness QC is performed),
  the map returns the mechanism — the procedure, thresholds, and the tool/command-level
  detail the source material records — with the source link.
- **BM3** — After this build, every ontology entry derived from a material that carries
  a Reliability tag shows the same tag; no invented rating (HIGH/MEDIUM/…) appears for
  any material that has none.
- **BM4** — After this build, the ontology index no longer contains the "No tool
  syntax" prohibition; the index reflects that the map covers implementation and tool
  knowledge from the materials.
- **BM5** — After this build, the watch-before-working line from wikipedia-rhythm.md is
  connected to the discover-shots capability in the ontology, traceable to that file.
- **BM6** — After this build, the navigation still works: mental model → ontology →
  knowledge base. Every ontology entry that derives from a material points at that
  material; no entry floats without a source link. Nothing outside
  `methodology/intent/ontology/` was changed (except writing this task's report files
  under `openspec/tasks/TASK-010/`).

## Done

You finish when the ontology over all 285 materials is on disk in
`methodology/intent/ontology/`, its `implementation-report.md` records what you did, and
all six benchmarks hold. Write the standard implementation report at
`openspec/tasks/TASK-010/implementation-report.md`. Do not print the report in chat —
write the file.