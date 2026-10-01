# TASK-004 — INTENT: Mental model (derived reasoning guide)

**Addressed to: the user's MENTAL MODEL AGENT** (there is no Builder in this loop — the
user hands this task to their mental model agent directly). A separate tester session
verifies the landing using `testing.md`; the Architect gates the final tick.

**Why this exists:** the ontology (TASK-003) mapped *what* the knowledge contains. This
task builds the third part of the intent brain: **how an expert reasons on that map** —
priorities, trade-offs, when one technique beats another. The editing agent navigates
mental model → ontology → knowledge base; the mental model is where it gets the
**reasoning**, not the facts.

## The container

Everything you produce goes in **`methodology/intent/mental-model/`** (exists today as a
7-line placeholder `index.md` — replace it). This is the ONLY directory you may write in.
Files you will create:

1. **`methodology/intent/mental-model/index.md`** — the reasoning-guide index (replaces
   the placeholder; a real file, not a stub).
2. **Reasoning-pattern files** — your choice of structure and number (e.g. `priorities.md`
   for how an expert weighs conflicting edit decisions, `tradeoffs.md` for rhythm vs
   continuity / external vs internal / micro vs macro / expansion vs compression,
   `technique-choice.md` for when technique X beats Y, `validation-thinking.md` for how an
   expert treats failed edits). Each file is a set of **reasoning patterns**, each with a
   source link.
3. **`methodology/intent/mental-model/implementation-report.md`** — the implementation
   report (this task's report-location rule, see below).

## What you must build

The mental model captures **how an expert reasons** on the knowledge in
`methodology/intent/knowledge-base/` (read the index at `knowledge-base/index.md` first,
then the 10 materials; the ontology map at `intent/ontology/` is your guide to the
concepts and relations, but the mental model is derived from the KNOWLEDGE-BASE materials,
not from the ontology — cite knowledge-base files).

Concretely, the mental model must answer, in the language of the sources:

- **Priorities** — how an expert resolves conflicting edit decisions (e.g. Murch's Rule of
  Six: emotion first, then story, rhythm, eye-trace, planarity, spatial continuity, with
  the sacrifice-from-the-bottom rule — as REASONING, not as a command list).
- **Trade-offs** — the expert's weighing of competing considerations (external vs internal
  rhythm; micro vs macro pacing; expansion vs compression of time; continuity constraints
  vs creative intent).
- **Technique choice** — the reasoning that selects one technique over another for a
  narrative goal (which source teaches the technique and what the source says it is FOR).
- **Dealing with failure** — the expert's orientation toward rejected/failed edits
  (the DIRECT paper's reject-and-fix, error adaptation, diversity protocol — as a habit of
  reasoning, not a pipeline spec).

## The contract (same family as TASK-003, one key difference)

Your deliverable must satisfy ALL of these. The contract for the mental model:

1. **DERIVED.** Everything is derived from the source materials under
   `methodology/intent/knowledge-base/`. Nothing is invented from outside those files: a
   reasoning pattern that cannot be traced to one of them does not belong here.
2. **Describes reasoning, NEVER commands.** This is the key difference from a rule set:
   the mental model says how an expert THINKS (weighs, prioritizes, trades off) — it NEVER
   becomes "do X, do Y" editing commands. No imperative editing instructions.
3. **Traceable.** Every reasoning pattern SHALL link to the source material(s) it comes
   from (a file under `knowledge-base/`). **A reasoning pattern with no source link is a
   defect.**
4. **No tool syntax.** No engine commands, flags, or tool names. No consumer project names.
5. **Never enforced.** The mental model informs reasoning only; validation sees only
   mechanical invariants and never gates on the mental model.

## Method to follow (as recorded in `framework/skeleton.md`)

The knowledge base used as-is (Group 2), the ontology used Uschold & King, the mental
model follows the same construction discipline:

1. **Clarify purpose** — state it in `index.md`: how an expert reasons on the map, so the
   editing agent can reason like one.
2. **Capture the reasoning the materials teach** — read the knowledge-base materials
   (and consult the ontology map for navigation); capture what each teaches about HOW to
   think (priorities, trade-offs, technique purpose), not just what exists.
3. **Code** — write the patterns in plain Markdown, each entry carrying a source link.
4. **Integrate** — connect patterns across files: how priorities relate to trade-offs,
   how technique choice follows from the pattern, how the validation loop closes.
5. **Evaluate** — check every pattern for a source link; check it reads as reasoning
   (never commands); check for tool syntax.
6. **Document** — this task's report goes to
   `methodology/intent/mental-model/implementation-report.md` (INSIDE the container).

## Benchmarks — after this task, when an agent uses the mental model:

**BM1 — Container and guide exist.** `methodology/intent/mental-model/index.md` is a real
reasoning-guide index (NOT the 7-line placeholder), and at least one reasoning-pattern file
exists beside it (pick your own structure; `priorities/tradeoffs/technique-choice/…` shapes
are suggestions, not requirements).

**BM2 — Derived, reasoning-not-commands, traceability encoded.** From `index.md` alone, a
reader can tell: (1) the mental model is **DERIVED** from the knowledge-base materials;
(2) it **describes how an expert reasons** and **never becomes "do X, do Y" commands**;
(3) the construction discipline (name the method lineage: same capture/code/integrate/
evaluate discipline the ontology used, per `framework/skeleton.md`); (4) the
**source-traceability rule** is stated (a pattern with no source link is a defect).

**BM3 — Contract encoded.** From the mental-model files, a reader can tell: (1) it contains
**no tool syntax**; (2) it is **never enforced** — validation never gates on it.

**BM4 — Reasoning, not commands.** The pattern files read as expert reasoning: they weigh
and prioritize and trade off ("when X conflicts with Y, the sources teach that an expert
leans on Z") — NOT as editing instructions ("do X", "always Y", "never Z"). No rule-ified
restatement of the materials.

**BM5 — Traceability.** Every reasoning pattern carries a source link; each link resolves
to a real file under `methodology/intent/knowledge-base/`.

**BM6 — Scope held.** Only `methodology/intent/mental-model/` was written. The knowledge
base, the ontology, the framework, the tool-skill layer, tools, and the agent were left
untouched.

**BM7 — Layer discipline.** Recursive grep across `methodology/intent/mental-model/`
(including the implementation report) finds zero tool syntax and zero consumer names.

## Report-location rule (this task)

- **Implementation report:** because your write access is limited to the container, the
  report goes INSIDE it at **`methodology/intent/mental-model/implementation-report.md`**.
- Because that report lives inside the intent layer, it MUST itself respect layer
  discipline: describe the guide and the process — no tool syntax, no consumer names.
- Say what you built (the files that exist), how each benchmark was met, example reasoning
  patterns, and anything left undone.
- The TESTER's report goes to `openspec/tasks/TASK-004/testing-report.md` — that is not
  yours to write.

## When you are done — WRITE THE REPORT FILE

Write the implementation report and STORE IT ON DISK at the exact path:

**`methodology/intent/mental-model/implementation-report.md`**

Do NOT just print it in chat — write the file at that path, inside the container. The task
is not finished without the report file on disk. Then hand the work back.