# TASK-001 — Foundation: manifest + framework layer (the container)

## What to build and why

This repo is the **video editing methodology framework**. Before anything else — before the
intent brain, the tool-skill library, the tools, the agent — the **container** must exist.
That container is the framework layer: a set of documents that any agent or pipeline can be
dropped onto, telling it *how to operate inside the framework* (not what edits to make).

This task builds:
- the `methodology/` workspace skeleton (all folders created, even ones filled by later tasks),
- the **manifest** (the front door: what this framework is, when it applies, and how an
  agent operates inside it),
- the **framework layer** documents (skeleton, vocabulary/process, artifact templates, and
  the construction record that proves the container was built by an explicit method).

The governing model you must write into the manifest: **video editing is not deterministic.**
The framework houses the *intent* of video editing, the way an LLM is placed inside an agent
— the agent is the framework, the LLM is the intent, and the intent is bound by the framework
just as the LLM is bound by the agent's capabilities. An agent moves around the intent
**inside** the framework; it cannot work outside it.

The intent itself is a **brain** of three parts, all housed inside the framework:
- **knowledge base** — the source materials, kept as-is (verbatim/faithful, never rewritten),
- **ontology** — the map of the knowledge (concepts, relations, hierarchy), derived from the
  knowledge base by the user's ontology/orchestrator agent,
- **mental model** — how an expert reasons on the map (priorities, trade-offs), derived from
  the knowledge base by the user's mental model agent.
An agent navigates *mental model → ontology → knowledge base* instead of reading every page.
This task creates the CONTAINERS for these three parts; the knowledge-base capture, the
ontology, and the mental model themselves come in later tasks.

## Scope of this task

Build ONLY the manifest and the framework layer. Do NOT fill `intent/` with content
(later tasks capture the knowledge-base materials and land the ontology/mental-model
artifacts). Do NOT build `tools/` (later task). Do NOT write the opencode agent definition
(later task). Do NOT write any craft rules, any "make edits like this" guidance, or any
ffmpeg/Remotion syntax — this layer is deliberately empty of craft and of tool knowledge.

## Deliverables

1. Directory skeleton under `methodology/`:
   - `methodology/manifest.md`
   - `methodology/framework/skeleton.md`
   - `methodology/framework/editing-core.md`
   - `methodology/framework/artifacts.md`
   - `methodology/framework/validation/` (empty folder — content comes with the tools task;
     create a placeholder `README.md` if needed so the folder exists on disk)
   - `methodology/intent/` with its three sub-containers `knowledge-base/`, `ontology/`,
     `mental-model/` (empty; placeholder `index.md` stubs acceptable so the structure is
     visible on disk)
   - `methodology/tool-skill/` (empty; placeholder `index.md` stub acceptable)

2. `methodology/manifest.md` — the front door. Must state:
   - the purpose of the framework (house the intent of video editing; bind it with
     mechanical validation edges),
   - the scope (when the methodology applies to an editing task, and when it does not),
   - the three strictly separated layers (framework / intent / tool-skill) and what each
     is for,
   - the agent = framework / LLM = intent model, and how an agent moves around the intent
     (the brain: mental model → ontology → knowledge base) inside the framework,
   - how an agent is supposed to operate (read manifest → follow process → navigate the
     brain → use tool-skill for engine usage → validate at the edge).

3. `methodology/framework/skeleton.md` — the six parts of the skeleton, each nameable and
   traceable:
   - **Principles** (the editing-priority understanding is housed as intent material —
     the skeleton points at it, the skeleton does not command it),
   - **Building blocks** (vocabulary: shot, beat, sequence, with plain definitions),
   - **Rules** (two kinds: deterministic mechanical invariants — the only enforced rules —
     and craft guidance that lives exclusively in the intent layer and never gates),
   - **Process** (ordered lifecycle: plan → assemble → validate → iterate; nothing is
     finished without passing validation),
   - **Artifacts** (two kinds: framework documents vs runtime artifacts),
   - **Validation** (deterministic checks that reject objectively broken output; never
     judges whether an edit is "good").
   Each part must reference which construction material shaped it: Gregor & Jones "Anatomy
   of a Design Theory" components (purpose/scope, constructs, principles of form/function,
   artifact mutability, testable propositions, justificatory knowledge, expository scope),
   Uschold & King "Towards a Methodology for Building Ontologies" steps (clarify purpose,
   capture concepts, code, integrate, evaluate, document), HowToFramework's steps, and the
   OpenSpec repo cited as the working specimen (with the critical adaption: OpenSpec
   content is machine-validatable, the intent here is not — so validation stays mechanical
   only, never craft).

4. `methodology/framework/editing-core.md` — vocabulary ONLY:
   - the building blocks (shot, beat, sequence) with plain definitions,
   - the process lifecycle (plan → assemble → validate → iterate) with a one-line
     description of each stage.
   This file SHALL contain NO craft rules, NO pacing numbers, NO "do X / do Y" guidance,
   NO ffmpeg or Remotion syntax.

5. `methodology/framework/artifacts.md` — the runtime artifact templates (kind 2), the
   documents an agent must produce per edit:
   - **edit plan** template: what was built; which intent-brain elements informed each
     decision (mental-model pattern, ontology concept, or knowledge-base material); which
     technique was used and why; any sacrifices made,
   - **validation report** template: each check, observed value, pass/fail, verdict.
   These templates are the *empty forms*; the methodology stays stable while per-edit files
   change.

6. Construction record (can live in `skeleton.md` or as its own section): how the framework
   was built from the Group 1 materials and how it was evaluated against them.

## Benchmarks

These are concrete; the task is done only when they hold:

- **BM1 — Workspace exists:** After this change, from the repo root,
  `methodology/manifest.md` exists and the folders `methodology/framework/validation/`,
  `methodology/intent/knowledge-base/`, `methodology/intent/ontology/`,
  `methodology/intent/mental-model/`, `methodology/tool-skill/` exist on disk.

- **BM2 — Front door readable:** When a person who has never seen this repo opens
  `methodology/manifest.md`, they can state, from that file alone: what this framework is,
  when it does and does not apply, what the three layers are, what the intent brain is
  (knowledge base + ontology + mental model), and what "the agent is the framework, the LLM
  is the intent" means here.

- **BM3 — Six parts present and traceable:** When a person opens
  `methodology/framework/skeleton.md`, all six parts (Principles, Building blocks, Rules,
  Process, Artifacts, Validation) are present, each part names the construction material
  that shaped it, and a construction/evaluation record is present.

- **BM4 — Vocabulary-only editing-core:** When a person opens
  `methodology/framework/editing-core.md`, they find only building-block definitions and
  the process lifecycle. There is no craft guidance, no pacing number, no "do X, do Y"
  list, and no ffmpeg/Remotion command syntax anywhere in the file.

- **BM5 — Artifact templates exist:** When a person opens
  `methodology/framework/artifacts.md`, it contains both an edit-plan template (with the
  intent-brain-element/technique/sacrifice fields) and a validation-report template
  (with per-check observed-value and pass/fail fields).

- **BM6 — Layer separation holds:** When a person greps the `methodology/framework/`
  directory for craft vocabulary (e.g. "J-cut", "pace", "rhythm", "montage") and for tool
  syntax (e.g. "ffmpeg -", "npx remotion"), they find no advice/syntax content — only
  legitimate references like "the intent layer houses rhythm material" or the construction
  record citing public sources. No file in this layer tells the agent how to edit or how to
  run a command.

## When you are done — WRITE THE REPORT FILE

Write the implementation report and STORE IT ON DISK at the exact path:

**`openspec/tasks/TASK-001/implementation-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: what
was created, how each benchmark (BM1–BM6) was met (with evidence — e.g. file listings or
grep results), and anything left undone. Hand the report back. The task is not finished
without the report file on disk.

The testing report (written by a separate tester session from `testing.md`) goes to:
**`openspec/tasks/TASK-001/testing-report.md`**