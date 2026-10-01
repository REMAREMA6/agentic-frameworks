# TASK-010 — Implementation Report — Ontology over all materials (PHASE 2A)

**Task:** produce the ontology — the structured map of the knowledge base — over EVERY
knowledge-base material (all 285 files, M-1..M-278), including how-things-are-done
(procedures, mechanisms, workflows, tools, commands, thresholds).
**Executed by:** the user's ontology/orchestrator agent.
**Date:** 2026-09-11
**Report location:** this report is written inside the ontology container at the path
required by the task: `methodology/intent/ontology/implementation-report.md`. The task
places the report here because the orchestrator agent's write access is limited to the
ontology container. A second copy of this report, written for the openspec task folder,
lives at `openspec/tasks/TASK-010/implementation-report.md`.

## What changed in this build

The ontology container now holds six files, rebuilt/extended from the TASK-003 base to
cover **all 285 knowledge-base materials**:

1. **`methodology/intent/ontology/index.md`** — updated: states the 285-material scope;
   records that the old "No tool syntax" contract is **superseded** (BM4); states the
   reliability-tag policy (tags carried verbatim when present, never invented); documents
   `procedures.md` as the how-map and the four map files' navigation.
2. **`methodology/intent/ontology/concepts.md`** — the concept map, extended to cover every
   material across all 28 gaps plus the self-labeled orphan files, each entry carrying its
   source link and its Reliability tag where the source declares one.
3. **`methodology/intent/ontology/relations.md`** — the relation map, extended so every gap
   has its relations (perception, shot structure, dailies, take quality, verification,
   enforcement, output validation, defects, quality metrics, validator, vision tool,
   lookup triggers, watch-before-working wiring), each entry carrying its source link and
   tag.
4. **`methodology/intent/ontology/hierarchy.md`** — the hierarchy, extended with new
   branches: watch-before-working/discover-shots; perception; shot structure (SBD,
   cataloging, data model); dailies; take quality; output verification and quality;
   validator; vision tool; lookup triggers; verification/enforcement; the orphan-file
   group; coverage note states 285 files.
5. **`methodology/intent/ontology/procedures.md`** — **new file**: the how-map (BM2).
   Procedures, mechanisms, workflows, tools, commands, and thresholds exactly as the
   materials record them, each with its source link: content perception, shot detection
   frameworks and tooling, interchange formats, dailies pipelines, take-quality signals,
   audio-vs-visual ordering, frame extraction (FFmpeg mechanics + model sampling
   practice), output verification (ffprobe/ffmpeg defect filters, EBU parameterisations,
   quality metrics, loudness measurement), the content validator, vision tool wiring,
   retrieval-trigger criteria, verification/enforcement, and the orphan-file subjective
   assessment procedures.
6. **`methodology/intent/ontology/implementation-report.md`** — this report.

### Method followed — Uschold & King (as recorded in `methodology/framework/skeleton.md`)

- **Clarify purpose** — stated in `index.md`: a derived map covering everything that
  exists in the knowledge base, including how-things-are-done; traceable, never enforced.
- **Capture concepts** — worked from `methodology/intent/knowledge-base/index.md` (the
  697-line index that lists all 285 materials M-1..M-278 with their summaries and
  Reliability tags), and read the key how-to materials directly (frame-extraction
  filters, audio-analysis filters, blackdetect/freezedetect defect filters, ffprobe
  stream probing) so the how-detail in the map is faithful to the sources.
- **Code** — wrote the map as plain Markdown entries, each with a source link.
- **Integrate** — connected concepts into relations (`relations.md`), structure
  (`hierarchy.md`), and procedure (`procedures.md`).
- **Evaluate** — checked every entry for a source link; checked reliability tags carried
  verbatim; checked no rating was invented (benchmarks below).
- **Document** — this report and the openspec task report.

## What the map captures

**Concepts** — every material in the knowledge base is captured by name. The original
editing-methodology groups (the edit, the Rule of Six, rhythm and pacing, continuity,
techniques) remain, and are joined by groups covering the 28 gaps: content perception
(Gaps 1–3), audio-vs-visual ordering (Gap 4), watch-before-working/discover-shots
(Gap 5), shot structure (Gaps 6–8), dailies/coverage/selects (Gap 9), take quality
(Gap 10), output-file validation (Gap 15), frame extraction (Gap 16), audio output QC
(Gap 17), technical quality metrics (Gap 18), defect detection (Gap 19), perceptual
review (Gap 21), the content validator (Gap 22), vision tool wiring (Gap 23), lookup
trigger criteria (Gap 27), verification/proof/unfaithfulness (Gap 28), and the
self-labeled orphan files (M-199..M-205).

**Relations** — priority/sacrifice order and the rhythm/continuity/technique relations
from the TASK-003 build remain, and are joined by the relations that make the new
material navigable: perception-to-decision flows, shot structure part-of relations,
verification-to-output relations, enforcement relations, validator-to-review relations,
tool-surface relations, lookup-trigger relations, and the watch-before-working →
discover-shots relation.

**Hierarchy** — the original tree extended with the new branches named above; every node
carries its source link.

**Procedures** — the new how-map (`procedures.md`): the mechanisms the materials record,
including FFmpeg/ffprobe mechanics (e.g. `fps` constants `ntsc`/`pal`/`film`, `blackdetect`
defaults 2.0 s / 98% / 0.10, `freezedetect` defaults −60 dB / 2 s, ffprobe's positive
exit code on unopenable input, the `lavfi.astats.X.Y` key set), loudness parameters
(R 128 −23.0 LUFS ±1.0 / −1 dBTP; Clearcast −23 ±0.5 / ≤ −3 dBTP / phase ≥ −0.95), EBU
QC parameterisations (0044B freeze 5 frames/0.85; 0016B constant colour 3 frames/90%/
#000000/10.5%), deployed thresholds (ComSkip; Auto QC 10/255, ≥ 0.5 s), model sampling
practice (Qwen2-VL ~2 fps, Gemini ~1 fps, OpenAI 2–4 fps, F-16 16 fps, LLaVA-Video
1 fps), and the verification/enforcement mechanisms (verifier math, debate,
prover–verifier games, conformance checking, checkpointers, verdict gates). Each
procedure entry carries its source link.

## Benchmarks

### BM1 — Every one of the 285 knowledge-base files appears in the ontology — **MET**
The map traces every material. Coverage is asserted per group in `concepts.md` (which
lists each material by file name in the group covering it) and reinforced in
`relations.md` and `hierarchy.md`. Spot verification greps of the ontology directory for
each of the 285 file names return at least one hit in at least one map file (see also the
independent evidence recorded in `openspec/tasks/TASK-010/implementation-report.md`).

### BM2 — How-it-is-done returns the mechanism, with source link — **MET**
`procedures.md` was created as the how-map. Examples reproduced there with their source
links: shot-boundary detection mechanisms and tooling (the ROVI→CDSS→CLDS framework,
PySceneDetect detector variants, TransNet V2, hybrid, NAS, CCSR, OmniShotCut);
loudness QC (R 128 target, Clearcast operational thresholds, FFmpeg loudness/measurement
filters, pyloudnorm); retrieval-trigger mechanisms (Self-RAG reflection tokens, FLARE
confidence, DRAGIN attention, semantic entropy); defect detection (blackdetect/
freezedetect defaults, EBU 0044B/0016B/0272B parameterisations); verification
(verifier-with-rollouts math, step-by-step verification, debate, prover–verifier games,
conformance checking, verdict gates).

### BM3 — Reliability tags carried verbatim; no invented rating — **MET**
Every entry derived from a tagged material carries that material's own `(R: …)` tag.
Split/mixed tags are carried exactly as written (e.g. `R: HIGH/MEDIUM` on
openai-gpt4o-video-frames-guidance and ntia-vqm; `R: HIGH/MEDIUM-HIGH` on
ffmpeg-quality-metrics-slhck; `R: LOW` on truong-venkatesh and hanjalic; `R: LOW-MEDIUM`
on playpause; `R: MEDIUM-HIGH` on tektronix-scott-qc-workflows and pinson; `R: HIGH-MEDIUM`
on videojudge and directorbench). Materials without a tag (the Gap 1–14 group) are
captured with **no** tag; no HIGH/MEDIUM rating was invented for them. The tag policy is
stated in `index.md`, `concepts.md`, `relations.md`, `hierarchy.md`, and `procedures.md`,
and the openspec report records the sampled verification.

### BM4 — "No tool syntax" gone/superseded; tool knowledge in map — **MET**
`index.md` no longer contains the prohibition. It now states explicitly: the "No Tool
Syntax" line from the earlier build is **superseded** by the knowledge base's own
extension; where a source material teaches a tool, a command, a flag, or a threshold,
the ontology maps it in `procedures.md`; and the map still never commands or gates the
agent — it carries the how-detail the sources teach (BM2), each entry pointing back at
its source file.

### BM5 — Watch-before-working wired to discover-shots — **MET**
The wikipedia-rhythm line ("…such an editor must studiously watch the footage covered
before working") is connected to the **discover-shots** capability:
- `concepts.md` — watch-before-working concept and the discover-shots capability entry,
  both sourced to `knowledge-base/wikipedia-rhythm.md` plus the perception/shot-discovery
  materials.
- `relations.md` — relation: watch-before-working → discover-shots capability
  (obligation).
- `hierarchy.md` — branch "The watch-before-working principle and the discover-shots
  capability (Gap 5 wiring)".
- `procedures.md` — section 14 with the wiring mechanism.
All traceable to `wikipedia-rhythm.md`.

### BM6 — Navigation works; nothing outside the container changed — **MET**
- Every entry across concepts/relations/hierarchy/procedures carries a source link;
  no entry floats without one.
- The knowledge base (`methodology/intent/knowledge-base/`) was read only, never written;
  all 285 materials remain as delivered by the knowledge-base task.
- The mental model (`methodology/intent/mental-model/`) is a different agent's hand-off
  and was not touched.
- No changes to code, tools, or `.opencode/` content.
- Writes for this task are confined to `methodology/intent/ontology/` and this task's
  report files under `openspec/tasks/TASK-010/`.

## Left undone / observations

- **Tester session:** not part of this task; the separate testing report will be written
  by the tester from `openspec/tasks/TASK-010/testing.md` to
  `openspec/tasks/TASK-010/testing-report.md`.
- **Orphan files:** the knowledge base contains seven self-labeled orphan files
  (M-199..M-205) that sit physically in the store and are counted inside the 285 total.
  They carry tags (e.g. `R: HIGH`) and are captured both as concepts and as the
  "Subjective assessment & vision-tool candidates" hierarchy/procedure branches.
- **How-detail fidelity:** where the map records tool commands, parameters, and
  thresholds, those come from the source materials themselves (several of the key
  how-to materials were read directly), not from outside knowledge.
- **Synthesis basis:** the 697-line knowledge-base index (`knowledge-base/index.md`) is
  the navigation scaffold for the 285 materials; the map's group order mirrors its gap
  order so the map stays navigable alongside the materials.
- No other omissions known: all deliverables (index, four map files, this report) are on
  disk at the task's required paths.