## 1. Framework workspace, manifest, and construction record

- [x] 1.1 Create `methodology/` workspace: `manifest.md`, `framework/` (skeleton.md, editing-core.md, artifacts.md, validation/), `intent/` (index.md + knowledge-base/ + ontology/ + mental-model/ containers), `tool-skill/` (index.md + ffmpeg/ + remotion/)
- [x] 1.2 Write `manifest.md` (the framework's own document): purpose and scope, the container-houses-intent model (agent = framework, LLM = intent, intent bound by the framework), the three strictly separated layers, the brain (knowledge base + ontology + mental model), and how an agent moves around the brain (mental model → ontology → knowledge base) inside the framework

## 2. Framework layer (container, built from Group 1 construction materials)

- [x] 2.1 Write `framework/skeleton.md`: the six parts (Principles, Building blocks, Rules, Process, Artifacts, Validation) with each part traced to its design-theory component (Gregor & Jones anatomy) and the building-block vocabulary documented per Uschold & King, with evaluation evidence recorded
- [x] 2.2 Write `framework/editing-core.md`: vocabulary only — building blocks (shot, beat, sequence) with plain definitions and the process lifecycle (plan → assemble → validate → iterate). Explicitly contains NO craft rules, NO tool syntax, NO framework-authored "do X, do Y" guidance
- [x] 2.3 Write `framework/artifacts.md`: templates for the runtime artifacts (kind 2) — edit plan (what was built; which intent-brain elements informed each decision — mental-model pattern, ontology concept, or knowledge-base material; which technique was used; sacrifices) and validation report (each check, observed value, pass/fail, verdict)
- [x] 2.4 Record in the framework how it was built from Group 1 and how it was evaluated against it (design.md — D2)

## 3. Intent layer — knowledge base (Group 2 materials, housed as-is)

- [x] 3.1 Capture Murch "In the Blink of an Eye" (Rule of Six priorities) into `intent/knowledge-base/murch-rule-of-six.md` as-is with attribution
- [x] 3.2 Capture Wikipedia "External rhythm / Internal rhythm" into `intent/knowledge-base/wikipedia-rhythm.md` as-is with attribution
- [x] 3.3 Capture the Palomar College editing primer (continuity, shot-length-to-genre pacing) into `intent/knowledge-base/palomar-editing-primer.md` as-is with attribution
- [x] 3.4 Capture StudioBinder shot-length/rhythm data into `intent/knowledge-base/studiobinder-rhythm.md` as-is with attribution
- [x] 3.5 Capture EditMentor "Rhythm and Pacing" into `intent/knowledge-base/editmentor-rhythm-pacing.md` as-is with attribution
- [x] 3.6 Capture the DIRECT paper (rule + rejecting validator implementation) into `intent/knowledge-base/direct-paper.md` as-is with attribution
- [x] 3.7 Capture the editing-technique references into `intent/knowledge-base/techniques/` as-is with attribution: FilmDaft (filmdaft-techniques.md), Miracamp (miracamp-techniques.md), FilmLifestyle (filmlifestyle-techniques.md), Wacom (wacom-techniques.md)
- [x] 3.8 Write `intent/knowledge-base/index.md`: what each material teaches, where to look, how to navigate the knowledge base (a pointer, not a rewrite)
- [x] 3.9 Write `intent/knowledge-base/techniques/index.md`: technique → when to use it → source file map
- [x] 3.10 Write `intent/index.md`: the brain index — the three parts (knowledge base, ontology, mental model), and how an agent moves through them (mental model → ontology → knowledge base)

## 4. Intent layer — ontology (derived map, hand-off to the user's ontology/orchestrator agent)

- [x] 4.1 Create the ontology container `intent/ontology/` with `index.md`: states the ontology is DERIVED from the knowledge-base materials, names its construction method (Uschold & King: clarify purpose, capture concepts, code, integrate, evaluate, document), and defines the source-traceability rule (every concept/relation links to its source material; a concept with no source link is a defect)
- [x] 4.2 Write the ontology hand-off brief (stored with the task or in `intent/ontology/`): what to hand the user's ontology/orchestrator agent — the knowledge-base materials, the container, the contract (derived, traceable, map-not-rewrite, no tool syntax, never enforced), and the deliverable shape (`ontology/index.md` + concept/relation files)
- [x] 4.3 Land the ontology artifacts when the user's ontology agent delivers them (into `intent/ontology/`), and verify against the acceptance checklist: labeled derived; concepts/relations present; every concept/relation traceable to a knowledge-base source; no "do X, do Y" commands; no tool syntax; nothing in the ontology enforced by validation

## 5. Intent layer — mental model (expert reasoning, hand-off to the user's mental model agent)

- [x] 5.1 Create the mental model container `intent/mental-model/` with `index.md`: states the mental model is DERIVED from the knowledge-base materials, what it captures (how an expert reasons on the map — priorities like Murch's Rule of Six, trade-offs, when technique X beats Y), and the source-traceability rule (each reasoning pattern links to its source material)
- [x] 5.2 Write the mental model hand-off brief (stored with the task or in `intent/mental-model/`): what to hand the user's mental model agent — the knowledge-base materials, the ontology map, the container, the contract (derived, traceable, describes how an expert reasons, NEVER becomes "do X, do Y" commands, no tool syntax, never enforced), and the deliverable shape (`mental-model/index.md` + reasoning-pattern files)
- [x] 5.3 Land the mental model artifacts when the user's mental model agent delivers them (into `intent/mental-model/`), and verify against the acceptance checklist: labeled derived; reasoning patterns present; each pattern traceable to a knowledge-base source; describes reasoning, not commands; no tool syntax; nothing enforced by validation

## 6. Tool-skill layer (technical how-to for the engines, as-is)

- [x] 6.1 Capture ffmpeg references into `tool-skill/ffmpeg/` as-is: official docs (official-docs.md), FFmpeg Wiki (ffmpeg-wiki.md), awesome-ffmpeg (awesome-ffmpeg.md), man pages coverage (man-pages.md)
- [x] 6.2 Capture Remotion references into `tool-skill/remotion/` as-is: official docs (official-docs.md), API reference (api-reference.md), repo examples (repo-examples.md)
- [x] 6.3 Write `tool-skill/index.md`: task → reference map so the agent never guesses at syntax/flags/patterns (probe, cut, concat, seeking accuracy, encode, Remotion composition/render, stream copy vs re-encode)
- [x] 6.4 Verify layer separation: intent/ contains no tool syntax; tool-skill/ contains no craft; framework/ contains neither

## 7. Tools (the agent's own, built in this repo)

- [x] 7.1 Build `tools/probe` — media ground truth (durations, streams, dimensions, fps) via ffprobe; exit with structured output
- [x] 7.2 Build `tools/edit` — the agent's hands over ffmpeg + Remotion: trim/cut, concatenate (stream-copy safe), overlay text/images, mux audio, resize/crop, encode; and Remotion composition/render where a programmatic composition is the right tool
- [x] 7.3 Build `tools/validate` — the boundary: reads the machine-readable edit plan + media, checks the mechanical invariants from `framework/validation/rules.toml` (voiceover/narration fits its visual window; every scheduled element inside its window; no gap ≥1 frame with no visual; no zero-duration or static-zero-opacity elements; assets load), emits pass/fail report with specific feedback
- [x] 7.4 Create `framework/validation/rules.toml`: the machine-readable mechanical invariants (mechanical ONLY — no craft judgment, and explicitly nothing from the ontology or mental model)
- [x] 7.5 Write `framework/validation/invariants.md` and `README.md`: the capability-edge model (tools bind like agent capabilities), that these are the ONLY enforced rules, that the ontology and mental model inform reasoning but are NEVER promoted into gates, the validation algorithm (gather → probe → check structure → check invariants → verdict), and that tools never judge craft

## 8. The video editing agent (opencode custom agent)

- [x] 8.1 Write `.opencode/agent/video-editing-agent.md` — who he is, which framework he is in, that he reads the manifest first, follows the process, navigates the brain (mental model → ontology → knowledge base, not page-by-page), uses only in-repo `tools/`, treats consumers as external
- [x] 8.2 Write `.opencode/skills/video-editing/SKILL.md` — the operative knowledge: process (plan → assemble → validate → iterate), how to navigate the brain (mental model first for reasoning, ontology for locating knowledge, knowledge base for detail), tool-skill lookup discipline (consult before technical operations), tool usage workflow (probe → plan → edit → validate → report), runtime artifact requirements

## 9. Coherence check

- [x] 9.1 Self-check: every spec requirement in `specs/methodology/video-editing/spec.md` and `specs/agent/video-editing/spec.md` is covered by a task; every task traces back to a requirement
- [x] 9.2 Verify: three layers strictly separated; knowledge-base materials housed as-is (verbatim/faithful, attributed, not rewritten); ontology and mental model labeled derived with source traces and never enforced; no framework-authored craft rules anywhere; no consumer names (e.g. shorts-studio) anywhere; validation rules contain only mechanical invariants; tools never judge craft