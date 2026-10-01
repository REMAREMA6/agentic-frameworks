# intent/ontology/ — the map of the knowledge

The ontology part of the intent brain: a **DERIVED** map of the knowledge-base (concepts,
relations, hierarchy, procedures), produced by the user's ontology/orchestrator agent on
hand-off from the knowledge-base task. This is the map the editing agent navigates to
locate knowledge.

## Scope

This map covers **every** material under `knowledge-base/` — all 285 files: the
knowledge-base index entries M-1..M-278 plus the seven self-labeled orphan files
(M-199..M-205), which live physically in the store and are therefore part of the map.
Each of the 285 files is referenced by name in at least one ontology entry (benchmark
BM1).

## What this ontology is

- **DERIVED.** Everything here is derived from the source materials under
  `knowledge-base/` (start with `knowledge-base/index.md`). Nothing is invented from
  outside those files: a concept that cannot be traced to one of them does not belong
  here.
- **Map, not rewrite.** This ontology captures concepts, relations, hierarchy, and
  procedures — it POINTS to the source materials and never replaces, summarizes-away, or
  commands them. Opening the ontology must lead a reader to the knowledge base, not
  substitute for it.
- **Guidance, never a gate.** The ontology guides the editing agent's reasoning.
  Validation sees only mechanical invariants; the ontology never gates. It is not a rule
  set and nothing is ever rejected for deviating from it.
- **Reliability tags.** Concepts, relations, and procedures carry their source material's
  own Reliability tag (`R: …`) verbatim where the material declares one. The ontology
  never invents or upgrades a tag; a missing tag means the material carries none. When a
  material's tag is split or mixed (e.g., `R: HIGH/MEDIUM`), the ontology carries the
  split exactly as written.
- **Tool knowledge is in the map (supersedes the earlier "No tool syntax" contract).** The
  knowledge-base index reached from *No Tool Syntax* in `knowledge-base/index.md` said
  tool syntax lives only in a tool-skill layer. That contract is superseded for this
  ontology by the knowledge-base task's own extension: the knowledge base deliberately
  collected procedural materials (FFmpeg/ffprobe mechanics, loudness parameters,
  defect-detection thresholds, MCP tool designs, objective-metric commands). Where a
  source material teaches a tool, a command, a flag, or a threshold, this ontology maps it
  — see `procedures.md`. Nothing here invents tool syntax; it only carries what the
  source materials state, each entry pointing back at its source file. The map still never
  commands or gates the editing agent; it supplies the how-detail the knowledge base
  teaches (benchmark BM2).

## Construction method — Uschold & King

This ontology was built following the **Uschold & King** method (*Towards a Methodology
for Building Ontologies*), as recorded in the framework skeleton
(`framework/skeleton.md`). The steps, and how this map followed them:

1. **Clarify purpose** — the ontology is the derived map of the knowledge base: what the
   editing agent navigates to locate knowledge. It is traceable, never enforced. (This
   file states the purpose.)
2. **Capture concepts** — read every knowledge-base material and captured the concepts
   each one teaches (see `concepts.md`).
3. **Code** — wrote the map in plain Markdown, each entry carrying a source link.
4. **Integrate** — connected the concepts into relations, structure, and procedure (see
   `relations.md`, `hierarchy.md`, `procedures.md`).
5. **Evaluate** — checked every entry for a source link; checked the map stays a map (no
   rewrites, no rules); checked reliability tags are carried verbatim.
6. **Document** — this index, the map files, and the implementation report
   (`methodology/intent/ontology/implementation-report.md`).

## The source-traceability rule

Every concept, relation, and procedure SHALL link to the source material(s) it comes from
(a file under `knowledge-base/`). **An entry with no source link is a defect.**

## Navigating the map

- `concepts.md` — the concepts: what exists in the knowledge, grouped by theme. Each
  entry names the concept and points to its source file(s), carrying its Reliability tag
  where the source declares one.
- `relations.md` — the relations: how the concepts connect (priority order, influence,
  boundary, technique-to-purpose, perception-to-decision, verification-to-output), each
  with its source link and tag.
- `hierarchy.md` — the hierarchy: the is-a / part-of structure of the concepts (for
  example, rhythm has two kinds; the Rule of Six is a list of six priorities). Each node
  carries its source link.
- `procedures.md` — the procedures: the how-detail the sources teach — mechanisms,
  workflows, tools, commands, and thresholds (shot detection, frame extraction, defect
  checks, loudness measurement, validator patterns, retrieval triggers, verification
  gates), each with its source link and tag.
- The source materials themselves: `knowledge-base/index.md` is the navigation index of
  the knowledge base; read it to reach the full materials.

Start with the knowledge-base index to read the materials; use this map to find a concept
and the material that teaches it.