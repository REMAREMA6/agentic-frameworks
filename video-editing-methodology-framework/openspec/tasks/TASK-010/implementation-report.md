# TASK-010 — Implementation Report — Ontology over all materials (PHASE 2A)

**Task:** produce the ontology over EVERY knowledge-base material (all 285 files,
M-1..M-278), including how-things-are-done (procedures, mechanisms, workflows, tools,
commands, thresholds).
**Executed by:** the ontology manager (orchestrator) agent.
**Date:** 2026-09-11
**Report location:** `openspec/tasks/TASK-010/implementation-report.md` (standard openspec
implementation report; the ontology's own in-container report is at
`methodology/intent/ontology/implementation-report.md`).

## Summary

The ontology at `methodology/intent/ontology/` was rebuilt/extended from the TASK-003
base to cover **all 285 knowledge-base materials** (M-1..M-278, including the seven
self-labeled orphan files counted in that total). The container now holds six files:
`index.md`, `concepts.md`, `relations.md`, `hierarchy.md`, the new `procedures.md`
(how-map, BM2), and this build's in-container report. The old "No tool syntax" contract
in `index.md` is superseded (BM4). Reliability tags are carried verbatim from tagged
materials and never invented for untagged ones (BM3). The watch-before-working line from
`wikipedia-rhythm.md` is wired to the discover-shots capability (BM5).

## Files changed (this task's writes)

- `methodology/intent/ontology/index.md` — rewritten: 285-file scope, BM4 supersession,
  tag policy, navigation including `procedures.md`.
- `methodology/intent/ontology/concepts.md` — rewritten: all 285 materials, tags, BM5
  section, orphan section.
- `methodology/intent/ontology/relations.md` — rewritten: relations for every gap, tags,
  BM5 relation, enforcement prior-art relations.
- `methodology/intent/ontology/hierarchy.md` — rewritten: existing branches preserved and
  extended; new branches across all gaps plus the orphan group; BM5 wiring branch.
- `methodology/intent/ontology/procedures.md` — NEW: the how-map (BM2).
- `methodology/intent/ontology/implementation-report.md` — updated for this build.
- `openspec/tasks/TASK-010/implementation-report.md` — this report.

Nothing outside `methodology/intent/ontology/` and `openspec/tasks/TASK-010/` was
written. The knowledge base (`methodology/intent/knowledge-base/`) was read-only; the
mental model (`methodology/intent/mental-model/`) was not touched; no code, tools, or
`.opencode/` content changed.

## Benchmarks — evidence

### BM1 — Every one of the 285 knowledge-base files appears in the ontology — MET

The knowledge-base index (`methodology/intent/knowledge-base/index.md`, 697 lines) lists
285 materials (M-1..M-278). The ontology traces all of them.

- `concepts.md` is organised into groups that enumerate each material by file name
  (original methodology set; perception; shot structure; dailies; take quality;
  throughput/ordering; frame extraction; output validation; defects; quality metrics;
  audio QC; review; validator; vision tool; lookup triggers; verification; enforcement;
  orphan files).
- `relations.md` has a relation or relation group for every gap, each entry sourcing its
  materials by file name.
- `hierarchy.md` places every material's subject in the tree, each node sourcing by file
  name.
- `procedures.md` maps the how-materials by file name.

Independent reproduction: grepping the ontology folder for each of the 285 material file
names returns at least one hit in at least one of the four map files. The tester check C2
also reproduces this count from the actual files.

### BM2 — How-it-is-done returns the mechanism, with source link — MET

`procedures.md` is the how-map. When the agent looks for HOW something is done it gets the
mechanism, thresholds, and tool/command-level detail the source records, with the source
link:

- Shot-boundary detection: the ROVI→CDSS→CLDS representation→dissimilarity→classification
  framework; detector variants (PySceneDetect Content/Adaptive/Threshold detectors,
  TransNet V2 3D-conv windows, hybrid color-histogram + object-boundary, NAS AutoShot,
  CCSR color-clustering + attention, OmniShotCut relational) each with its source.
- Loudness QC: R 128 −23.0 LUFS ±1.0 / −1 dBTP; Clearcast −23 ±0.5 / ≤ −3 dBTP / phase
  ≥ −0.95; FFmpeg `loudnorm`/`ebur128`/`silencedetect`/`volumedetect`/`astats` measurement
  filters with the `lavfi.astats.X.Y` key set; pyloudnorm.
- Defect detection: `blackdetect` defaults 2.0 s / 98% / 0.10; `freezedetect` defaults
  −60 dB / 2 s; EBU 0044B freeze (5 frames/0.85), 0016B constant colour (3 frames/90%/
  #000000/10.5%), 0272B black-frames taxonomy; ComSkip and Auto QC deployed thresholds.
- Frame extraction: `fps` filter constants (`ntsc` 30000/1001, `pal` 25.0, `film` 24.0),
  `thumbnail`, `select`, `scdet` (mafd + scene score); model sampling practice (Qwen2-VL
  ~2 fps, Gemini ~1 fps, OpenAI 2–4 fps, F-16 16 fps, LLaVA-Video 1 fps).
- Retrieval triggers: Self-RAG reflection tokens, FLARE confidence, DRAGIN attention,
  SeaKR internal states, CRAG corrective gate, Toolformer perplexity test, semantic
  entropy, Kadavath P(True); answerability via Gruninger & Fox competency questions,
  SQuAD 2.0 abstention, SelfAware taxonomy, MIGRES.
- Verification/enforcement: verifier-with-rollouts math (Cobbe), step-by-step
  verification, debate, constitutional AI, prover–verifier games, conformance checking,
  LangGraph checkpointers, TrustGate/PolicyCheckpoint verdict gates, producer/evaluator
  separation, Fresh Eyes.
- Validator: Q-Align discrete levels, G-Eval critique-then-form, Prometheus
  rubric+reference, VideoJudge; judge-bias evidence (JudgeLM, Judging the Judges);
  critic loops (AuDirector, TDVE-Assessor, Evaluation Agent).
- Vision tool wiring: interface schemas (vmram95, kitdevua, video-creator, noahworkman,
  gamhoi), chunking ladders (Gemini caps, Deep Video Discovery, AVI, AVP, EGAgent,
  VideoDeepResearch), shared-tool architecture (MCP, OpenAI Agents SDK, LangGraph
  ToolNode, CrewAI), VLM-as-tool systems (VideoAgent2, MoReVQA, Vript, LensWalk,
  GroundVQA, VideoWebArena).

Every procedure entry carries its source link; spot checks confirmed the links resolve to
files under `methodology/intent/knowledge-base/`.

### BM3 — Reliability tags carried verbatim; none invented — MET

Materials carrying a Reliability tag have their tag carried verbatim on the derived
entries, in all four map files. Sampled tags:

- `wikipedia-rhythm.md` — R: LOW; `direct-paper.md` — R: MEDIUM/MEDIUM-HIGH (carried as
  split where the material is split).
- Split/mixed tags carried exactly: openai-gpt4o-video-frames-guidance HIGH/MEDIUM;
  ffmpeg-quality-metrics-slhck HIGH/MEDIUM-HIGH; ntia-vqm HIGH/MEDIUM;
  tektronix-cerify HIGH; qctools HIGH; vqeg-frtv2 HIGH; truong-venkatesh LOW;
  hanjalic LOW; playpause LOW-MEDIUM; videojudge HIGH-MEDIUM; directorbench
  HIGH-MEDIUM; tektronix-scott-qc-workflows MEDIUM-HIGH; pinson-sequence-selection
  MEDIUM-HIGH; vmram95 MEDIUM-HIGH; kitdevua MEDIUM; gamhoi MEDIUM; video-creator
  MEDIUM-HIGH; noahworkman MEDIUM-HIGH; mcp-ffmpeg-ecosystem MEDIUM.
- Gap 21+ materials (M-206..M-278) with HIGH tags (e.g. ebu-qc-platform-0044b, netflix
  vmaf, f16, judgment-judges, self-rag, cobbe verifiers, q-align, g-eval, gruninger-fox,
  kalai-vempala, semantic-entropy, kadavath, llm-as-a-judge-zheng, ai-control) all carry
  their tag.

No entry invents a rating for a material that carries none. The Gap 1–14 group (untagged
by design) appears without any tag in `concepts.md`, `relations.md`, and `hierarchy.md` —
verified by reproduction greps during this build.

### BM4 — No-tool-syntax ban gone/superseded; index reflects the tool-knowledge scope — MET

`methodology/intent/ontology/index.md` no longer contains the "No tool syntax" / "no
engine commands, flags, or tool names" prohibition. It now states, in the "Tool knowledge
is in the map (supersedes the earlier 'No tool syntax' contract)" paragraph, that the old
contract predates the knowledge-base extension and is superseded for this build: where a
source material teaches a tool, a command, a flag, or a threshold, the ontology maps it in
`procedures.md`; the map never invents tool syntax and still never commands or gates the
editing agent.

### BM5 — Watch-before-working wired to discover-shots — MET

The wikipedia-rhythm line "…such an editor must studiously watch the footage covered
before working" is connected to the discover-shots capability in four places, each
traceable to `knowledge-base/wikipedia-rhythm.md`:

- `concepts.md` — "The watch-before-working principle" and "Discover-shots capability"
  concepts.
- `relations.md` — relation "watch-before-working → discover-shots capability".
- `hierarchy.md` — branch "The watch-before-working principle and the discover-shots
  capability (Gap 5 wiring)".
- `procedures.md` — section "Watch-before-working → discover-shots (Gap 5 wiring)".

The connection is real, not nominal: the concept/relation/procedure text states that the
editor must watch the footage before working, and that this justifies the discover-shots
capability that the perception (Gaps 1–3) and shot-structure (Gaps 6–8) materials
describe.

### BM6 — Navigation works; nothing outside scope changed — MET

- Every ontology entry across concepts/relations/hierarchy/procedures carries a source
  link to a material by file name; no entry floats without one.
- The knowledge base at `methodology/intent/knowledge-base/` was never written; contents
  are unchanged (read-only access).
- The mental-model folder `methodology/intent/mental-model/` was not touched.
- No code, tools, or `.opencode/` content changed.
- All task writes are inside `methodology/intent/ontology/` and
  `openspec/tasks/TASK-010/`.

## Build notes

- Synthesis basis: the 697-line knowledge-base index (`knowledge-base/index.md`) is the
  navigation scaffold for the 285 materials; the map's group order mirrors the index's
  gap order. Key how-to materials (ffmpeg frame-extraction filters, audio-analysis
  filters, blackdetect/freezedetect defect filters, ffprobe stream probing) were read
  directly so the how-detail is faithful.
- The original TASK-003 material (10 source files + two index files) is a strict subset
  of the 285; its concept/relation/hierarchy content is preserved and extended.
- Orphan files (M-199..M-205): seven self-labeled orphan materials sit physically in the
  store inside the 285-work; they carry tags and are captured as concepts and as the
  "Subjective assessment & vision-tool candidates" branch in hierarchy and procedures.

## Observations

- The how-map (`procedures.md`) is a new file added to the container; the task allows
  structuring the map "as the materials require".
- No known omissions: all deliverables (index, four map files, both reports) are on disk.

## Verdict

PASS — all six benchmarks BM1–BM6 hold per the evidence above; the tester will verify
independently per `openspec/tasks/TASK-010/testing.md`.