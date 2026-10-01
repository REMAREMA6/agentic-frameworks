# TASK-003 — INTENT: Ontology (derived map) — executed by the user's ontology/orchestrator agent

## Who you are and what to build

You are the **ontology/orchestrator agent**. This task belongs to you — there is no Builder
in this loop. The knowledge base already exists (TASK-002): 10 source materials captured
as-is under `methodology/intent/knowledge-base/`. Your job is to produce the **ontology** —
the structured map of that knowledge (concepts, relations, hierarchy) — and stand up its
container in `methodology/intent/ontology/`. This is the second part of the intent brain:
the map the editing agent navigates to locate knowledge.

You are the owner of the ontology in this system. You author it — from the knowledge-base
materials, never from nothing.

## The knowledge-base materials you derive from (and ONLY these)

Everything in the ontology is derived from the source materials under
`methodology/intent/knowledge-base/` (start with `knowledge-base/index.md` as the
navigation index):

- `murch-rule-of-six.md` — Walter Murch, *In the Blink of an Eye*: the Rule of Six editing
  decision priorities (emotion, story, rhythm, eye-trace, 2D plane, 3D space) with the
  sacrifice-from-the-bottom understanding.
- `wikipedia-rhythm.md` — Wikipedia external/internal rhythm (micro vs macro pacing;
  shot-length baselines by era).
- `palomar-editing-primer.md` — Palomar College: continuity editing (180°/30°, matching
  action, eyeline), tempo/rhythm/pacing, soundtrack.
- `studiobinder-rhythm.md` — StudioBinder: average shot length data, variation principle.
- `editmentor-rhythm-pacing.md` — EditMentor: internal/external rhythm, timing
  (frame/duration/placement), micro vs macro pacing.
- `direct-paper.md` — DIRECT paper: intent-guided editing with a rejecting validator;
  reject-and-fix is normal.
- `techniques/filmdaft-techniques.md`, `techniques/miracamp-techniques.md`,
  `techniques/filmlifestyle-techniques.md`, `techniques/wacom-techniques.md` — editing
  technique references (techniques and when to use them).

Read them. Do not derive from anything outside `knowledge-base/`. If a concept cannot be
traced to one of these files, it does not belong in the ontology.

## The contract (what the ontology is, and is not)

1. **Derived.** The ontology is a map of the knowledge base. It SHALL be labeled
   "derived" in `intent/ontology/index.md` and in the map files.
2. **Map, not rewrite.** It captures concepts, relations, and hierarchy — it POINTS to the
   source materials and never replaces, summarizes-away, or commands them. Opening the
   ontology must lead a reader to the knowledge base, not substitute for it.
3. **Traceable.** Every concept and relation SHALL link to the source material(s) it comes
   from (reference the file under `knowledge-base/`, e.g.
   `knowledge-base/murch-rule-of-six.md`). **A concept with no source link is a defect.**
4. **No tool syntax.** No ffmpeg/Remotion commands, flags, or engine syntax anywhere.
5. **Never enforced.** The ontology guides the editing agent's reasoning; validation sees
   only mechanical invariants. The ontology SHALL NOT be written as a gate or rule set —
   it is guidance, not a check.

## Construction method (Uschold & King)

Build the ontology following the **Uschold & King** method, as recorded in the framework
skeleton (`methodology/framework/skeleton.md`): clarify purpose → capture concepts → code →
integrate → evaluate → document. Your `index.md` SHALL name this method and reflect that
you followed it.

## What NOT to do

- Do NOT rewrite or restate the source materials as new rules ("do X, do Y" commands).
- Do NOT invent concepts with no source in the knowledge base.
- Do NOT add tool syntax or engine commands.
- Do NOT reference any consumer project (e.g. shorts-studio) by name.
- Do NOT touch `methodology/intent/knowledge-base/` (the 13 files must stay as-is),
  `methodology/intent/mental-model/` (TASK-004's — leave the stub untouched),
  `methodology/framework/`, `methodology/tool-skill/`, `tools/`, or `.opencode/`.

## Deliverables

1. `methodology/intent/ontology/index.md` — the ontology index. It SHALL state, in plain
   language:
   - The ontology is **DERIVED** from the knowledge-base materials.
   - It is a **map, not a rewrite** — it points to the materials, never replaces or
     commands them.
   - Its construction method is **Uschold & King** (clarify purpose; capture concepts;
     code; integrate; evaluate; document).
   - The **source-traceability rule**: every concept/relation SHALL link to its source
     material(s); a concept with no source link is a defect.
   - It contains **no tool syntax** and is **never enforced** — validation sees only
     mechanical invariants; the ontology never gates.
   - How to navigate the map (which files hold what).

2. The map files — concepts, relations, hierarchy — your rendering (e.g. `concepts.md`,
   `relations.md`, or a structure you choose within the contract). Every concept/relation
   SHALL carry a source link pointing to a real file under
   `methodology/intent/knowledge-base/`.

## Benchmarks

These are concrete; the task is done only when they hold:

- **BM1 — Container and map exist:** `methodology/intent/ontology/index.md` is written
  (NOT the 7-line placeholder stub) and at least one concept/relation map file exists.

- **BM2 — Derived, map, method, traceability encoded:** When a person opens
  `intent/ontology/index.md`, they find all of: DERIVED label; map-not-rewrite; Uschold &
  King method named; source-traceability rule ("a concept with no source link is a
  defect").

- **BM3 — Contract encoded:** From the ontology files, a person can tell the ontology
  contains no tool syntax and is never enforced (validation sees only mechanical
  invariants; the ontology never gates).

- **BM4 — Map, not rewrite:** When a person opens the map files, the entries name the
  concept/relation and POINT to the knowledge-base source(s); the files do not restate the
  materials' substance as new framework-style rules or "do X, do Y" commands.

- **BM5 — Traceability:** Every concept/relation entry carries a source link; when a
  person spot-checks at least 5 entries, each link resolves to a real file under
  `methodology/intent/knowledge-base/`. Any concept without a source link is a defect.

- **BM6 — Scope held:** The knowledge-base files are unchanged (all 13 exist; at least two
  captures still contain their TASK-002-verified content). `mental-model/` is still a
  stub. `tools/` does not exist. No agent file was created. `methodology/framework/`,
  `methodology/tool-skill/`, and `.opencode/` were not touched.

- **BM7 — Layer discipline:** When a person greps `methodology/intent/ontology/` for tool
  syntax (`ffmpeg`, `npx remotion`, `-vf `, `-ss `, `remotion`) and consumer names
  (`shorts-studio`), they find zero matches — including in the implementation report you
  leave inside the ontology (see below): it must describe the map and the process, never
  engine commands or consumer names.

## When you are done — WRITE THE REPORT FILE

Your write access is limited to the ontology container, so write the implementation report
INSIDE it, at the exact path:

**`methodology/intent/ontology/implementation-report.md`**

Do NOT just print the report in chat — write the file at that path. The report covers: what
you built (the index + map files), what concepts/relations the map captures, how each
benchmark (BM1–BM7) was met (with evidence — file listings, grep results, example source
links), and anything left undone. Hand the report back. The task is not finished without
the report file on disk.

Because the report lives INSIDE the intent layer, it MUST itself respect layer discipline:
no tool syntax (no ffmpeg/Remotion commands), no consumer names (no shorts-studio). The
report describes the map and the process, not the engines.

The testing report (written by a separate tester session from `testing.md`) goes to:
**`openspec/tasks/TASK-003/testing-report.md`**