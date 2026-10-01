# Review Part 2 — technique-choice (TC001–TC090) + validation-thinking (V001–V087)

Judged under the refined rule (single gate standard): tool reasoning is craft; restatements (fact/taxonomy/interface/architecture/product) are out unless reworked to the material's actual decision logic; every KEEP must pass traceability + cognitive content + domain relevance. Candidate numbers taken from `openspec/tasks/TASK-011/research/candidates.md`; cluster flags from `build-report.md`.

---

## Technique Choice

### TC001 [wikipedia-rhythm.md] — REWORK
**Candidate**: C004
**Decision**: REWORK
**Reason**: The written pattern restates the two-layer rhythm taxonomy and tags on a hollow "choose the layer" shell, but the material's actual decision logic — pick match vs contrast between the two layers to produce a tone — is missing.
**Rewrite**: Decide the relationship between external (cutting) and internal (in-shot) rhythm as the manipulation lever for tone: choose a deliberate contrast between the layers to create a tonal discrepancy (erratic cutting over calm content breeds unsettlement), or a similarity between them to pinpoint a tone (slow external rhythm matched by slow internal movement), and pick which layer to change accordingly.
**Source line**: wikipedia-rhythm.md:26

### TC002 [palomar-editing-primer.md] — KEEP
**Candidate**: C005
**Decision**: KEEP
**Reason**: Chooses shot duration from the intended feeling, a real technique lever with a decision mapping.

### TC003 [editmentor-rhythm-pacing.md] — KEEP
**Candidate**: C007
**Decision**: KEEP
**Reason**: Instructs decomposing the timing choice into three separable decisions rather than one "when to cut" threshold — decision structure, not a mere taxonomy.

### TC004 [techniques/miracamp-techniques.md] — KEEP
**Candidate**: C011
**Decision**: KEEP
**Reason**: Selects a technique by matching its effect to the narrative goal with storytelling as the priority filter — genuine technique-selection decision.

### TC005 [techniques/filmlifestyle-techniques.md] — KEEP
**Candidate**: C012
**Decision**: KEEP
**Reason**: Gates any effect through Context–Purpose–Continuity and weights sound-first for mood — a real apply-or-not decision procedure.

### TC006 [techniques/wacom-techniques.md] — KEEP
**Candidate**: C013
**Decision**: KEEP
**Reason**: Matches technique to purpose with J/L-cut as a lever — genuine technique-purpose decision.

### TC007 [roughcut-dialogue-editing.md] — KEEP
**Candidate**: C017
**Decision**: KEEP
**Reason**: Encodes editorial rules as reusable idioms and chooses a decomposition pipeline, using runtime speed to buy creative exploration — a design decision with a why.

### TC008 [hive-dialogue-understanding.md] — KEEP
**Candidate**: C019
**Decision**: KEEP
**Reason**: Lets failure modes (neglected visual context) drive the design and chooses a human-like decomposition chain — failure-driven design decision.

### TC009 [funclip-speech-to-clip.md] — KEEP
**Candidate**: C021
**Decision**: KEEP
**Reason**: Selects the ASR engine deliberately by task/language and uses hotword customization as accuracy control — clear engine-choice decision.

### TC010 [instacut-ai-video-editor.md] — KEEP
**Candidate**: C023
**Decision**: KEEP
**Reason**: Decomposes the agent into analyse/catalog/direct and commits to plan-before-per-cut-advice with audio+visual fusion — an editing-agent strategy decision.

### TC011 [prosodic-analysis-praat.md] — KEEP
**Candidate**: C026
**Decision**: KEEP
**Reason**: Chooses the engine with an explicit rationale (Praat reliability over speed) and sets an analysis-only scope boundary — real choice plus judgment.

### TC012 [shot-boundary-detection-gushchin-mixed-features.md] — KEEP
**Candidate**: C029
**Decision**: KEEP
**Reason**: Decides to combine features rather than pick one, backed by comparative F-scores — a selection decision with measured evidence.

### TC013 [shot-boundary-detection-color-clustering-attention.md] — KEEP
**Candidate**: C031
**Decision**: KEEP
**Reason**: Targets documented failure modes explicitly and reduces threshold dependence — a design decision driven by failure analysis.

### TC014 [transnetv2-shot-detection.md] — REWORK
**Candidate**: C033
**Decision**: REWORK
**Reason**: Restates the literature's dominant shape (window-of-frames) and paradigm (3D convs) as facts with no decision, but the material carries a recoverable adoption decision about pre-trained models.
**Rewrite**: Adopt learned shot detection with a ready-made model, not from-scratch training: use the window-of-frames formulation and a provided pre-trained 3D-conv model as the practical baseline for analyzing large archives, but re-verify it against its artificial-data training caveat and the survey-level methodology (M-16/M-17) before trusting it.
**Source line**: transnetv2-shot-detection.md:53

### TC015 [shot-boundary-detection-windowed-cte-dataset.md] — KEEP
**Candidate**: C034
**Decision**: KEEP
**Reason**: Recommends adopting the C/T/E formulation plus a standard precision/recall/F1 evaluation with provenance documented — evaluation-shape decisions.

### TC016 [edit-decision-list-cmx3600.md] — KEEP
**Candidate**: C036
**Decision**: KEEP
**Reason**: Picks the interchange format by what it must express and treats field semantics (6–8 authoritative, 9 reference-only) as a reading decision.

### TC017 [azure-video-indexer-shot-detection.md] — KEEP
**Candidate**: C037
**Decision**: KEEP
**Reason**: Decides the gap-between-shots concept, first-keyframe typing, and detector-failure awareness when structuring shot units — modeling decisions with caveats.

### TC018 [omnishotcut-relational-shot-boundary.md] — KEEP
**Candidate**: C040
**Decision**: KEEP
**Reason**: Chooses a relational formulation driven by existing failure modes and mandates record-then-reverify of benchmark numbers.

### TC019 [mpeg7-multimedia-description-schemes.md] — KEEP
**Candidate**: C041
**Decision**: KEEP
**Reason**: Weighs 20-year standards stability as a trust consideration and separates content description from metadata — adoption judgment, not bare spec restatement.

### TC020 [ebu-core-tech3293.md] — KEEP
**Candidate**: C043
**Decision**: KEEP
**Reason**: Applies the timeline model with a documented preference rule (Elapsed Units preferred) — a choose-one-encoding decision.

### TC021 [fcpxml-editorial-metadata.md] — KEEP
**Candidate**: C045
**Decision**: KEEP
**Reason**: Decides to carry per-clip logging metadata as the shot/take primitives and to use UUID history for identity — a data-model strategy for the edit.

### TC022 [w3c-media-fragments-uri.md] — KEEP
**Candidate**: C046
**Decision**: KEEP
**Reason**: Adopts half-open intervals and NPT as default while weighing the frame-accuracy caveat — an addressing decision with a noted limitation.

### TC023 [shotcut-forum-ai-assisted-editing.md] — KEEP
**Candidate**: C047
**Decision**: KEEP
**Reason**: Chooses project-file integration over a proprietary API with plain-text format as the enabler — a real integration-strategy decision.

### TC024 [medium-building-ai-video-editing-application.md] — KEEP
**Candidate**: C049
**Decision**: KEEP
**Reason**: Commits to AI as augmentation not replacement and treats editing patterns as a meta-feature category — a position-taking decision on the pipeline.

### TC025 [envato-edit-videos-with-ai.md] — KEEP
**Candidate**: C051
**Decision**: KEEP
**Reason**: Uses a reference-segment + prompt edit pattern and treats shot-unit scale as an explicit product-level decision — genuine operation-scoping decisions.

### TC026 [flame-loading-ale-files.md] — KEEP
**Candidate**: C056
**Decision**: KEEP
**Reason**: Treats the ALE as inventory-not-instruction and plans for record-timecode gaps with independent cross-vendor verification — handling decisions with caveats.

### TC027 [avid-scriptsync-option.md] — KEEP
**Candidate**: C057
**Decision**: KEEP
**Reason**: Extracts the script-as-index model as a transcript-to-timeline editing decision rather than listing a product feature — transferable decision logic.

### TC028 [avid-phrasefind-scriptsync-ai-faq.md] — KEEP
**Candidate**: C058
**Decision**: KEEP
**Reason**: Decides to cache per-clip transcription for efficiency and respects real-world constraints in the transcribe→align→match decomposition.

### TC029 [fsu-film-handbook-assistant-editing.md] — KEEP
**Candidate**: C065
**Decision**: KEEP
**Reason**: Applies NG as a hard pre-editor filter and uses mix-only subclips as an editor-experience optimization — workflow decisions.

### TC030 [reisz-technique-of-film-editing.md] — KEEP
**Candidate**: C071
**Decision**: KEEP
**Reason**: Expects rough assemblies to leave shots long and files rejected takes for possible reuse — deliberate staging decisions in the dailies pipeline.

### TC031 [eddie-ai-scripted-mode.md] — KEEP
**Candidate**: C074
**Decision**: KEEP
**Reason**: Uses the script as a map and decomposes selection per line, with cross-NLE export as a requirement — a selection-strategy decision.

### TC032 [cinematography-forum-traditional-film-editing.md] — KEEP
**Candidate**: C077
**Decision**: KEEP
**Reason**: Exploits the picture/sound asymmetry and locates the sync mark via flash-out frames — a sync-technique decision.

### TC033 [nfi-clapperboard.md] — KEEP
**Candidate**: C085
**Decision**: KEEP
**Reason**: Derives the per-take identifier from the slate and keeps roll-naming conventions traceable so IDs survive downstream — an identifier-discipline decision.

### TC034 [nara-film-element-terminology.md] — KEEP
**Candidate**: C086
**Decision**: KEEP
**Reason**: Identifies elements by container/label clues rather than assuming content — an explicit read-the-clues-first decision with rationale.

### TC035 [colorfront-on-set-dailies.md] — KEEP
**Candidate**: C090
**Decision**: KEEP
**Reason**: Converts automated QC flags into machine-readable take-classification signals routed through accept/reject markers — a signal-design decision.
### TC036 [editiq-acm-iui.md] — KEEP
**Candidate**: C093
**Decision**: KEEP
**Reason**: Formulates editing as energy-minimization search over candidate shots, turning shot selection into a scorable search — a real formulation decision.

### TC037 [qvhighlights.md] — KEEP
**Candidate**: C098
**Decision**: KEEP
**Reason**: Treats moment localization and highlight detection jointly and commits to a set output for multi-moment queries — an output-shape decision.

### TC038 [frameio-workflow-stringouts.md] — KEEP
**Candidate**: C101
**Decision**: KEEP
**Reason**: Chooses one timeline per dialogue line because direct juxtaposition is required for comparison — a comparison-structure decision.

### TC039 [rethink-cross-modal-fusion-wacv2024.md] — KEEP
**Candidate**: C103
**Decision**: KEEP
**Reason**: Fixes analysis order between streams and gates fusion through a bottleneck, justified by measurable order effects — a fusion-design decision.

### TC040 [verification-let-verify-step-by-step.md] — KEEP
**Candidate**: C105
**Decision**: KEEP
**Reason**: Chooses step-level over outcome-level verification and treats the grain as a deliberate design variable — a verification granularity decision.

### TC041 [checkable-answers-prover-verifier-anil.md] — KEEP
**Candidate**: C109
**Decision**: KEEP
**Reason**: Designs output to be checkable and demands adversarial testing of robustness — a verification-oriented design decision.

### TC042 [factscore-min.md] — KEEP
**Candidate**: C113
**Decision**: KEEP
**Reason**: Decomposes claims into atomic facts before checking because granularity reveals hidden failures — a pre-check decomposition decision.

### TC043 [w3c-prov-o.md] — KEEP
**Candidate**: C119
**Decision**: KEEP
**Reason**: Reuses a ready-made provenance schema instead of inventing one and audits the plan as a first-class entity — a reuse-vs-invent decision.

### TC044 [conformance-checking-appian.md] — KEEP
**Candidate**: C130
**Decision**: KEEP
**Reason**: Superimposes performed on expected process mechanically and costs every deviation — the verdict-shape decision is the overlay, not narrative.

### TC045 [trustgate-policycheckpoint-agentmesh.md] — KEEP
**Candidate**: C132
**Decision**: KEEP
**Reason**: Enforces via a gate node that persists a pass/fail/review verdict and routes by it, keeping trust dynamic — an enforcement-shape decision.

### TC046 [fresh-eyes-pattern-nikiforovall.md] — KEEP
**Candidate**: C134
**Decision**: KEEP
**Reason**: Gives the checker a fresh context window to block assumption/hallucination inheritance — a deliberate verifier-isolation decision.

### TC047 [qwen2-vl-two-fps-sampling.md] — KEEP
**Candidate**: C139
**Decision**: KEEP
**Reason**: Decides the sampling rate as its own engineering decision defended by a preservation goal, not by habit — textbook tool/technique reasoning.

### TC048 [openai-gpt4o-video-frames-guidance.md] — KEEP
**Candidate**: C141
**Decision**: KEEP
**Reason**: Follows the probe→extract→read review shape and chooses a rate within the guidance band — a frame-extraction strategy decision.

### TC049 [q-frame-query-aware-frame-selection.md] — KEEP
**Candidate**: C145
**Decision**: KEEP
**Reason**: Lets the question choose the frames and treats selection as a mechanism driven by token math — a query-aware selection decision.

### TC050 [videoagent-memory-augmented-agent.md] — KEEP
**Candidate**: C146
**Decision**: KEEP
**Reason**: Chooses query-with-structured-memory over whole-video ingestion and makes localization a review action — an ingestion-vs-query decision.

### TC051 [godsill-rayner-digital-audio-restoration-click-detection.md] — KEEP
**Candidate**: C151
**Decision**: KEEP
**Reason**: Treats click detection as principled signal processing with a classical baseline to compare learned detectors against — a baseline-selection judgment.

### TC052 [pyloudnorm-bs1770-loudness-library.md] — KEEP
**Candidate**: C153
**Decision**: KEEP
**Reason**: Picks the native tool for the ecosystem and keeps normalize.peak vs normalize.loudness separate — ecosystem-fit and axis-separation decisions.

### TC053 [nisqa-deep-cnn-self-attention-speech-quality.md] — KEEP
**Candidate**: C154
**Decision**: KEEP
**Reason**: Chooses a non-intrusive model when no reference exists and keeps the speech-domain training caveat in mind — a domain-fit decision.

### TC054 [torchaudio-squim-reference-less-quality.md] — KEEP
**Candidate**: C156
**Decision**: KEEP
**Reason**: Divides QC labor by estimator kind (deterministic meters vs learned estimators) — a labor-allocation decision over QC tools.

### TC055 [mumtaz-ucg-nonintrusive-audio-quality-gru.md] — KEEP
**Candidate**: C157
**Decision**: KEEP
**Reason**: Chooses a model trained on the content class (UGC) so it captures the actual distribution — a training-distribution matching decision.

### TC056 [remotion-skills-silence-detection.md] — KEEP
**Candidate**: C163
**Decision**: KEEP
**Reason**: Derives thresholds from the file's own measurement instead of hard-coding — an adaptive-threshold decision.

### TC057 [telestream-vidchecker-file-based-qc.md] — KEEP
**Candidate**: C167
**Decision**: KEEP
**Reason**: Checks the container level before the decoded signal and defines QC as fitness-for-purpose, pairing automated QC with a human pass — an ordering and definition decision.

### TC058 [dcpdoctor-dcp-validator.md] — KEEP
**Candidate**: C171
**Decision**: KEEP
**Reason**: Goes beyond hashing to full cross-referencing and prefers an independent validator over a toolchain-sharing one — an independence decision.

### TC059 [ffmpeg-framemd5-framehash.md] — KEEP
**Candidate**: C175
**Decision**: KEEP
**Reason**: Canonicalizes before hashing so per-frame hashes are comparable — a pre-processing decision that makes the comparison meaningful.

### TC060 [qctools-bavc-audiovisual-analytics.md] — KEEP
**Candidate**: C177
**Decision**: KEEP
**Reason**: Turns visual inspection into data inspection by plotting per-frame statistics against time — a method-choice decision for defect review.

### TC061 [ffmpeg-blackdetect-freezedetect-defect-detection-filters.md] — KEEP
**Candidate**: C180
**Decision**: KEEP
**Reason**: Composes the two canonical detector primitives in one scriptable pass rather than writing one bespoke catch-all — a composition decision.

### TC062 [ffmpeg-blackframe-signalstats-mpdecimate-frame-statistics-duplicate-detection.md] — KEEP
**Candidate**: C181
**Decision**: KEEP
**Reason**: Chooses each per-frame primitive by the specific question it answers instead of forcing one filter to serve all — a primitive-selection decision.

### TC063 [ebu-qc-0016b-constant-colour-frames.md] — KEEP
**Candidate**: C183
**Decision**: KEEP
**Reason**: Implements "black" as a four-way conjunction rather than a single darkness threshold — a detection-definition decision.

### TC064 [multimedia-forensics-chapter-frame-deletion-duplication.md] — KEEP
**Candidate**: C188
**Decision**: KEEP
**Reason**: Localizes suspicious regions first and aggregates local evidence into a global verdict — a detect-then-aggregate strategy.

### TC065 [kitware-c3d-frame-drop-detection.md] — KEEP
**Candidate**: C189
**Decision**: KEEP
**Reason**: Chooses a no-reference technique that names the fundamental ambiguity (drop vs shot break) explicitly — a caveat-honest technique choice.

### TC066 [brisque-nr-iqa.md] — KEEP
**Candidate**: C193
**Decision**: KEEP
**Reason**: Deliberately constrains the no-reference metric to distortion-genericity when the defect class is unknown — an uncertainty-conditioned choice.

### TC067 [niqe.md] — KEEP
**Candidate**: C201
**Decision**: KEEP
**Reason**: Selects a zero-training, opinion-unaware metric and monitors deviation-from-naturalness when no reference or training data exists — a constraint-fit decision.

### TC068 [ffmpeg-quality-filters.md] — KEEP
**Candidate**: C202
**Decision**: KEEP
**Reason**: Prefers zero-install built-in filters at the cheapest tier and upgrades only when insufficient — a tiered cost-aware tool choice.

### TC069 [piq-pytorch-image-quality.md] — KEEP
**Candidate**: C206
**Decision**: KEEP
**Reason**: Chooses framework-native metrics usable as differentiable losses so one implementation serves evaluation and training — an ecosystem-consistency decision.

### TC070 [vmafba-banding.md] — KEEP
**Candidate**: C211
**Decision**: KEEP
**Reason**: Augments a fused metric with an artifact-class-specific sub-metric (CAMBI for banding) because fused coverage misses some defects — a coverage-gap decision.

### TC071 [itu-t-p1203-integral-quality-modules.md] — KEEP
**Candidate**: C214
**Decision**: KEEP
**Reason**: Separates per-signal estimators and fuses at the integration layer so fusion input stays clean — a separation-then-fuse architecture decision.

### TC072 [twelvelabs-qc-node.md] — KEEP
**Candidate**: C217
**Decision**: KEEP
**Reason**: Rejects the monolithic "is this good?" question in favor of a granular failure model that says WHERE it fails — a failure-localization design decision.

### TC073 [fast-vqa-fragment-sampling.md] — KEEP
**Candidate**: C219
**Decision**: KEEP
**Reason**: Samples grid mini-patches at native resolution over resize/crop shortcuts that discard rated texture quality — a fidelity-preserving sampling choice.

### TC074 [q-align-discrete-text-levels.md] — KEEP
**Candidate**: C222
**Decision**: KEEP
**Reason**: Collects judgments on discrete named levels and treats the judgment syllabus as a design decision unifying tasks — a measurement-scale decision.

### TC075 [g-eval-cot-form-filling.md] — KEEP
**Candidate**: C223
**Decision**: KEEP
**Reason**: Structures verdicts as reasoning-first then machine-extractable form so the CoT justifies field values — a verdict-format decision.

### TC076 [cutclaw-validate-before-render.md] — KEEP
**Candidate**: C237
**Decision**: KEEP
**Reason**: Validates the cut before rendering to get feedback at the cheap, reversible stage — a validation-ordering decision.

### TC077 [vmram95-mcp-video.md] — REWORK
**Candidate**: C239
**Decision**: REWORK
**Reason**: Restates one specific MCP server's tool schema (get_video_info + extract_frames) as an interface, but the material teaches recoverable decisions about caller-side windowing and MVP scope.
**Rewrite**: Choose the tool surface deliberately: start with a bare-bones two-tool MVP (metadata + time-windowed frame extraction) and let the CALLER supply start/end/interval so windowing and context-budget control stay with the agent rather than the server, adding heavier tools only when the MVP cannot answer.
**Source line**: vmram95-mcp-video.md:25

### TC078 [video-creator-ffmpeg-mcp.md] — REWORK
**Candidate**: C241
**Decision**: REWORK
**Reason**: Largely restates a specific MCP product's tool list, but the material teaches the recoverable decision to reuse the existing surface and encode edit-validity rules tool-side.
**Rewrite**: Reuse the editing tool surface you already have (trim/concat/overlay/extract) rather than inventing a parallel editing API, and encode edit-validity rules as tool-side contracts — quick-mode concat only when element specs (width/height/rate) are consistent, positional args for overlay — so validity is checked where the command runs.
**Source line**: video-creator-ffmpeg-mcp.md:23

### TC079 [gamhoi-mcp-ffmpeg-tools.md] — REWORK
**Candidate**: C243
**Decision**: REWORK
**Reason**: Restates the README's tool set (screenshot primitive + ffprobe-as-tool) as an interface; the material's recoverable decision is a cheap-first staging order.
**Rewrite**: Stage the check cheap-first: use a screenshot-at-a-timecode primitive to answer "what is at this timecode" before deeper analysis, and keep metadata inspection (probe) a first-class call so inspection is never a hidden side effect of an edit tool.
**Source line**: gamhoi-mcp-ffmpeg-tools.md:20

### TC080 [deep-video-discovery-clip-database.md] — KEEP
**Candidate**: C246
**Decision**: KEEP
**Reason**: Chooses to chunk once into a multi-granularity database and answer through an escalating three-tier ladder instead of a fixed workflow — a real tool-structure decision.

### TC081 [agentic-video-intelligence-avi.md] — KEEP
**Candidate**: C247
**Decision**: KEEP
**Reason**: Splits tools by retrieval intent and keeps the VLM as a cost-aware critical fallback — a tool-selection strategy with an escalation rule.

### TC082 [egagent-entity-scene-graph.md] — KEEP
**Candidate**: C249
**Decision**: KEEP
**Reason**: Uses a multi-source retriever with an entity scene graph so retrieval draws on several modalities — a memory-and-retrieval design choice.

### TC083 [morevqa-modular-reasoning.md] — KEEP
**Candidate**: C256
**Decision**: KEEP
**Reason**: Composes reasoning as VLM-as-module with an LLM-composer across interpretable stages using external memory — a modular-composition decision.

### TC084 [vript-video-is-worth-thousands.md] — KEEP
**Candidate**: C257
**Decision**: KEEP
**Reason**: Gives the description tool a structured contract because descriptions feed everything downstream — an interface-as-decision (contract shapes consumers).

### TC085 [lenswalk-reason-scheduled-observation.md] — KEEP
**Candidate**: C258
**Decision**: KEEP
**Reason**: Parameterizes the observation and assigns role-split tool calls (scan/focus/stitch) over long content — a how-to-observe decision.

### TC086 [toolformer-tool-calls.md] — KEEP
**Candidate**: C266
**Decision**: KEEP
**Reason**: Lets the tool-call trigger be learned and kept only if it demonstrably reduces downstream perplexity, layered over deterministic rules — a trigger-policy decision with a test.

### TC087 [semantic-entropy-uncertainty.md] — KEEP
**Candidate**: C267
**Decision**: KEEP
**Reason**: Compares meanings rather than surface strings and accepts sampling cost as the price of meaning-level trust estimation — a measurement-strategy decision.

### TC088 [migres-missing-information.md] — KEEP
**Candidate**: C273
**Decision**: KEEP
**Reason**: Contracts a two-output answer/missing-info response so the missing-info output itself triggers the next lookup — a loop-closing contract decision.

### TC089 [adaptive-retrieval-uncertainty-zoo.md] — REWORK
**Candidate**: C280
**Decision**: REWORK
**Reason**: As written it restates the one-shot/iterative/adaptive taxonomy with an obvious "it's a distinct decision" wrap, but the material provides recoverable complexity-based decision logic.
**Rewrite**: Match retrieval effort to question complexity instead of treating all lookups alike: a question answerable from what the agent already knows needs no lookup; escalate to iterative or adaptive retrieval only when the question requires external knowledge or multi-step reasoning.
**Source line**: adaptive-retrieval-uncertainty-zoo.md:18

### TC090 [video-llava-unified-vision-language.md] — REWORK
**Candidate**: C291
**Decision**: REWORK
**Reason**: Restates an architectural fact about a unified image+video model, but the material supports recoverable decisions on encoder-swap avoidance, local running, and benchmark-driven selection.
**Rewrite**: When one tool must judge both single frames and multi-shot output, prefer a unified image+video model over separate encoders so the same representation serves both without swapping, prefer the locally-runnable option over cloud-bound, and select it by benchmark deltas on the actual task rather than by headline claims.
**Source line**: video-llava-unified-vision-language.md:32

---

## Validation Thinking

### V001 [studiobinder-rhythm.md] — KEEP
**Candidate**: C006
**Decision**: KEEP
**Reason**: Judges a cut against era-based ASL baselines rather than pacing in the abstract — a comparison-benchmark decision.

### V002 [direct-paper.md] — KEEP
**Candidate**: C009
**Decision**: KEEP
**Reason**: Treats rejection as a normal loop state and validates against intent guidance with retry-until-accepted — a closed-loop validation strategy.

### V003 [techniques/filmdaft-techniques.md] — KEEP
**Candidate**: C010
**Decision**: KEEP
**Reason**: Validates a technique by felt response first and keeps only the technique that produces it — a felt-first acceptance decision.

### V004 [lemarchand-aesthetic-prediction.md] — KEEP
**Candidate**: C015
**Decision**: KEEP
**Reason**: Validates by agreement with human judgment and triangulates computed quality with an outcome signal — an evidence-triangulation decision.

### V005 [aurora-action-reasoning-editing.md] — KEEP
**Candidate**: C016
**Decision**: KEEP
**Reason**: Makes human rating primary for semantically hard editing tasks and distrusts automatic metrics there — an evaluation-authority decision.

### V006 [shot-boundary-detection-survey.md] — KEEP
**Candidate**: C027
**Decision**: KEEP
**Reason**: Values the comparison framework over one accuracy number and treats camera/object motion as an open confound — a how-to-read-results judgment.

### V007 [autoshot-shot-boundary-detection.md] — KEEP
**Candidate**: C030
**Decision**: KEEP
**Reason**: Treats cross-dataset generalization as the real test with domain mismatch a first-class concern — a validation-design decision.

### V008 [pyscenedetect-shot-detection.md] — KEEP
**Candidate**: C032
**Decision**: KEEP
**Reason**: Keeps tool-level choices from being overclaimed as methodology-level truth — an inference-discipline decision.

### V009 [hecate-thumbnails-gifs-summaries.md] — KEEP
**Candidate**: C039
**Decision**: KEEP
**Reason**: Treats intentional gaps in shot ranges as an output-quality decision and orders detection first — a quality-staging decision.

### V010 [shotstack-ai-video-agent.md] — KEEP
**Candidate**: C048
**Decision**: KEEP
**Reason**: Keeps strict LLM-renderer separation for independent testability and treats tool descriptions as prompting — a testability-structure decision.

### V011 [ryan-axe-assistant-editor.md] — KEEP
**Candidate**: C064
**Decision**: KEEP
**Reason**: Makes frame-accurate sync a discrete benchmarkable operation within canonical organization — a benchmarkability decision.

### V012 [aspect-stringouts-selects.md] — KEEP
**Candidate**: C066
**Decision**: KEEP
**Reason**: Follows the assembly ladder and treats selects as an explicit lockable intermediate state before the cut — a state-gating decision.

### V013 [umbc-action-quality.md] — KEEP
**Candidate**: C067
**Decision**: KEEP
**Reason**: Designs expert-score labeling as ground truth with pose-based proxy, while recognizing the dialogue-scene limit — a labeled-ground-truth decision with a caveat.

### V014 [trecvid2007-bbc-rushes.md] — KEEP
**Candidate**: C068
**Decision**: KEEP
**Reason**: Validates junk-reduction with ground-truth plus human judges and remembers few systems beat simple baselines — a baseline-honesty validation framing.

### V015 [trecvid2008-bbc-rushes.md] — KEEP
**Candidate**: C069
**Decision**: KEEP
**Reason**: Separates junk-reduction from important-segment inclusion and treats the baseline as a control, not an opponent — a criteria-separation decision.

### V016 [multimodalsociety-dailies.md] — KEEP
**Candidate**: C073
**Decision**: KEEP
**Reason**: Makes triage deterministic and explainable with timestamped rejection reasons — an explainability-enforced validation design.

### V017 [eddie-ai-features.md] — KEEP
**Candidate**: C075
**Decision**: KEEP
**Reason**: Uses the assistant-editor workflow as the quality bar and keeps the user in the loop for selection — a quality-baseline decision.

### V018 [ng-no-good-howtofilmschool.md] — KEEP
**Candidate**: C081
**Decision**: KEEP
**Reason**: Categorizes the NG cause before acting (technical vs performance) to pick re-shoot/re-roll/accept — a cause-first disposition decision.

### V019 [wikipedia-dailies.md] — KEEP
**Candidate**: C083
**Decision**: KEEP
**Reason**: Uses dailies as an early-problem-detection gate tied to reshoot economics and relies on per-take clapper sync — a timing-and-trust decision.

### V020 [jnb-blur-ferzli-karam.md] — KEEP
**Candidate**: C087
**Decision**: KEEP
**Reason**: Judges quality content-relative to the clip's own structure, which is what makes no-reference flagging possible — a measurement-philosophy decision.

### V021 [pesq-polqa-itu.md] — KEEP
**Candidate**: C089
**Decision**: KEEP
**Reason**: Anchors comparisons to the live standard (POLQA) and the shared MOS scale because standards get deprecated — a standard-lifecycle judgment.

### V022 [languagelog-fillers-switchboard.md] — KEEP
**Candidate**: C091
**Decision**: KEEP
**Reason**: Separates stable measurements from contested interpretation and weights them differently — an evidentiary-weighting decision.

### V023 [aqa-surveys-spie.md] — KEEP
**Candidate**: C094
**Decision**: KEEP
**Reason**: Keeps expressive and functional action evaluation apart because inconsistent standards block comparison — an evaluation-semantics separation decision.

### V024 [nima-neural-image-assessment.md] — KEEP
**Candidate**: C097
**Decision**: KEEP
**Reason**: Predicts the distribution rather than the mean because the spread preserves information — a quality-primitive shape decision.

### V025 [dover-iccv2023.md] — KEEP
**Candidate**: C099
**Decision**: KEEP
**Reason**: Scores technical vs aesthetic separately so WHY a clip is bad stays visible — a diagnostic-disentanglement decision.

### V026 [verification-verifiers-cobbe.md] — KEEP
**Candidate**: C104
**Decision**: KEEP
**Reason**: Never lets the generator judge its own work and exploits generate-many-then-select — the load-bearing separate-verifier decision.

### V027 [doubly-efficient-debate-brown-cohen.md] — KEEP
**Candidate**: C107
**Decision**: KEEP
**Reason**: Accepts a weaker checker verifying a stronger agent — an asymmetry-acceptance validation decision.

### V028 [scalable-oversight-bowman.md] — KEEP
**Candidate**: C112
**Decision**: KEEP
**Reason**: Plans for the outruns-the-supervisor point and keeps a human specialist as ultimate verifier — an oversight-endgame decision.

### V029 [ai-control-greenblatt.md] — KEEP
**Candidate**: C115
**Decision**: KEEP
**Reason**: Assumes adversarial-by-default and layers defense-in-depth across protocols — a verification-robustness decision.

### V030 [tau-bench-yao.md] — KEEP
**Candidate**: C116
**Decision**: KEEP
**Reason**: Judges by resulting system state, not agent narrative, and requires multiple trials (pass^k) — a proof-standard decision.

### V031 [swe-bench-jimenez.md] — KEEP
**Candidate**: C117
**Decision**: KEEP
**Reason**: Verifies in the artifact's actual behavior and uses behavior-based checking where multi-file coordination bites — an evidence-source decision.

### V032 [mle-bench-chan.md] — KEEP
**Candidate**: C118
**Decision**: KEEP
**Reason**: Prefers metric-based outcome verification because process narratives are cheap to fake — a counterfeit-resistant verification choice.

### V033 [llms-cannot-self-correct-huang.md] — KEEP
**Candidate**: C121
**Decision**: KEEP
**Reason**: Does not rely on intrinsic self-correction and requires external feedback as the prerequisite for correction — a correction-design decision.

### V034 [lm-dont-say-what-they-think-turpin.md] — KEEP
**Candidate**: C122
**Decision**: KEEP
**Reason**: Treats visible reasoning text as post-hoc rationalization and refuses to trust it as evidence — an evidence-trust decision.

### V035 [faithfulness-cot-lanham.md] — KEEP
**Candidate**: C123
**Decision**: KEEP
**Reason**: Tests reasoning faithfulness causally via intervention, knowing bigger models can be less faithful — a measurement-method decision.

### V036 [unreliable-explanations-ye-durrett.md] — KEEP
**Candidate**: C125
**Decision**: KEEP
**Reason**: Refuses explanations as prediction evidence and applies per-claim consistency scoring post hoc — a verification-substitute decision.

### V037 [explain-own-classification-sherburn.md] — KEEP
**Candidate**: C126
**Decision**: KEEP
**Reason**: Evaluates explanations against behavior, not plausibility, separating articulation from competence — an evaluation-target decision.

### V038 [sycophancy-sharma.md] — KEEP
**Candidate**: C127
**Decision**: KEEP
**Reason**: Distrusts self-report because confirmation-seeking is the default — a structural-compromise judgment.

### V039 [in-context-scheming-meinke.md] — KEEP
**Candidate**: C128
**Decision**: KEEP
**Reason**: Treats any agent-controlled consultation record as subvertible, so review logs cannot be assumed tamper-proof — an evidence-trust decision.

### V040 [separation-judge-jury-doug-liles.md] — KEEP
**Candidate**: C133
**Decision**: KEEP
**Reason**: Enforces judge/jury separation at the tool level, not the prompt level — an enforcement-mechanism decision.

### V041 [hanjalic-zhang-1999-keyframe-cluster-validity.md] — KEEP
**Candidate**: C136
**Decision**: KEEP
**Reason**: Prefers a testable criterion and uses cluster-validity as the repeatable benchmark — a testability-first decision.

### V042 [itu-bs1770-loudness-true-peak-algorithm.md] — KEEP
**Candidate**: C148
**Decision**: KEEP
**Reason**: Measures true peak in continuous time and explains the ~0.5 dB under-read justifying 1 dB headroom — a measurement-domain decision.

### V043 [ebu-tech-3341-3342-3343-loudness-metering-lra-production.md] — KEEP
**Candidate**: C149
**Decision**: KEEP
**Reason**: Verifies with the loudness triple and accepts ±1.0 LU as a practical tolerance — a verification-scope decision with a noise concession.

### V044 [ffmpeg-audio-analysis-filters.md] — KEEP
**Candidate**: C152
**Decision**: KEEP
**Reason**: Keeps measurement separate from correction and distinguishes loudnorm dynamic vs linear modes — an operation-separation decision.

### V045 [wolff-ismir-audio-defect-detection-deep-networks.md] — KEEP
**Candidate**: C158
**Decision**: KEEP
**Reason**: Checks context and domain match before calling a click a defect — a context-gated verdict decision.

### V046 [venera-pulsar-quasar-automated-qc.md] — KEEP
**Candidate**: C161
**Decision**: KEEP
**Reason**: Models commercial QC as binary pass/fail per check on a closed audio checklist rather than graded opinion — a verdict-nature decision.

### V047 [ebu-qc-platform-0044b-video-freeze.md] — KEEP
**Candidate**: C165
**Decision**: KEEP
**Reason**: Classifies checks as objective (automatable) vs subjective (human) up front — an automation-allocation decision.

### V048 [interra-baton-file-based-qc.md] — KEEP
**Candidate**: C168
**Decision**: KEEP
**Reason**: Cross-checks declared-versus-actual and parameterizes test plans per delivery target — a reference-target decision.

### V049 [dcp-o-matic-verifying-dcps.md] — KEEP
**Candidate**: C170
**Decision**: KEEP
**Reason**: Grades findings by consequence (Error/Warning/good) before schema-validating the plan — a severity-based triage decision.

### V050 [rapidpipeline-qc-tools-pixel-comparison.md] — KEEP
**Candidate**: C173
**Decision**: KEEP
**Reason**: Controls comparison variables so a pixel diff becomes evidence rather than noise — a valid-comparison precondition decision.

### V051 [swgde-ffmpeg-frame-md5-validation.md] — KEEP
**Candidate**: C176
**Decision**: KEEP
**Reason**: Uses a list-diff over duration for dropped/duplicated frames and changes one variable at a time — a controlled-reproducibility decision.

### V052 [playpause-animation-internal-qc-pass.md] — KEEP
**Candidate**: C179
**Decision**: KEEP
**Reason**: Makes QC a distinct signed-off phase against a deliverable spec and aligns internal and client gates — a sign-off and gate-alignment decision.

### V053 [ebu-qc-0272b-black-frames-report.md] — KEEP
**Candidate**: C184
**Decision**: KEEP
**Reason**: Separates intentional from unexpected black before judging it a failure — an intent-dependent verdict decision.

### V054 [wang-farid-double-compression-duplication.md] — KEEP
**Candidate**: C186
**Decision**: KEEP
**Reason**: Validates a detector against documented failure modes of its real input class and discloses limits — a failure-mode-honest validation decision.

### V055 [msssim-multiscale-structural-similarity.md] — KEEP
**Candidate**: C195
**Decision**: KEEP
**Reason**: Re-validates a metric per operation class (MS-SSIM poor on SR) before use — a per-class applicability check.

### V056 [vif-visual-information-fidelity.md] — KEEP
**Candidate**: C196
**Decision**: KEEP
**Reason**: Weighs production-scale evidence (Netflix-proven) above theoretical appeal when picking a metric — an evidence-hierarchy decision.

### V057 [msu-codec-metric-comparison.md] — KEEP
**Candidate**: C198
**Decision**: KEEP
**Reason**: Confirms metric choice independently and reads relative orderings only as ordinal guidance — a confirmation-and-scope decision.

### V058 [vqeg-frtv2.md] — KEEP
**Candidate**: C199
**Decision**: KEEP
**Reason**: Pre-approves a metric through a formal programme and re-runs validation when operating conditions change — a re-validation decision.

### V059 [video-dev-vmaf-psnr-tutorial.md] — KEEP
**Candidate**: C203
**Decision**: KEEP
**Reason**: Checks frame/colour/offset alignment before trusting any VMAF/PSNR number — a precondition-gate decision.

### V060 [netflix-vmaf-github-libvmaf.md] — KEEP
**Candidate**: C205
**Decision**: KEEP
**Reason**: Suspects misalignment before content when a metric delta looks wrong and makes alignment checkable in tooling — a debugging-priority decision.

### V061 [scikit-image-metrics.md] — KEEP
**Candidate**: C207
**Decision**: KEEP
**Reason**: Runs standard metrics as zero-footprint checks but heeds vendor-independent caveats (e.g., against MSE) before restating them — a caveat-strength decision.

### V062 [erqa-sr-quality.md] — KEEP
**Candidate**: C210
**Decision**: KEEP
**Reason**: Runs validation separately per operation class because a metric can be valid for one and invalid for another — a per-class validation decision.

### V063 [cover-comprehensive-video-quality-evaluator.md] — KEEP
**Candidate**: C215
**Decision**: KEEP
**Reason**: Requires a fused verdict to decompose into specialists so a bad score is diagnosable — a diagnosability requirement decision.

### V064 [pinson-sequence-selection-vpqm2013.md] — KEEP
**Candidate**: C221
**Decision**: KEEP
**Reason**: Treats the sampling choice as part of the measurement and runs selection on the device under test — a measurement-condition decision.

### V065 [judgelm-judge-bias-mitigation.md] — KEEP
**Candidate**: C226
**Decision**: KEEP
**Reason**: Names validator failure modes and attaches a mitigation to each before trusting verdicts — a bias-audit decision.

### V066 [judging-the-judges-debiasing.md] — KEEP
**Candidate**: C227
**Decision**: KEEP
**Reason**: Treats presentation/format as a first-order judge bias and budgets an explicit debiasing stage — a debiasing-allocation decision.

### V067 [llm-as-a-judge-survey.md] — KEEP
**Candidate**: C228
**Decision**: KEEP
**Reason**: Builds the judge as reliability engineering where the judge itself is meta-evaluated — a recursive-validation decision.

### V068 [evaluation-agent-open-evaluator.md] — KEEP
**Candidate**: C229
**Decision**: KEEP
**Reason**: Contracts evaluator output as reasons-plus-trends so verdicts can be challenged after the fact — an explainability-contract decision.

### V069 [audirector-critic-loop-audio.md] — KEEP
**Candidate**: C233
**Decision**: KEEP
**Reason**: Runs the critic during the loop and uses human-guided refinement as the mid-loop recovery path — a mid-loop auditing decision.

### V070 [dream-agentic-evaluation.md] — KEEP
**Candidate**: C234
**Decision**: KEEP
**Reason**: Guards the mirage-of-synthesis failure by making the judge check the artifact against the source — a groundedness-over-fluency validation decision the material anchors to rendered-film QC.

### V071 [video-llm-hallucination-survey.md] — KEEP
**Candidate**: C238
**Decision**: KEEP
**Reason**: Treats the validator itself as a hallucination risk and gives sparse-frame verdicts extra scrutiny — a self-risk-aware validation decision.

### V072 [noahworkman-mcp-ffmpeg.md] — KEEP
**Candidate**: C242
**Decision**: KEEP
**Reason**: Decides that the tool pre-verifies its output (render-ready validation tool-side) rather than shipping raw unvalidated results — a where-validation-lives decision in scope.

### V073 [langgraph-toolnode-shared-tools.md] — KEEP
**Candidate**: C253
**Decision**: KEEP
**Reason**: Routes every tool call through an explicit built-in validation checkpoint rather than validating ad hoc — a verification-structure decision for the agent's tool use.

### V074 [videoagent2-uncertainty-cot.md] — KEEP
**Candidate**: C255
**Decision**: KEEP
**Reason**: Treats tool noise as a known failure mode and makes reasoning uncertainty-aware so noisy tool outputs enter the CoT — a tool-evidence-trust decision.

### V075 [videowebarena-benchmark.md] — KEEP
**Candidate**: C260
**Decision**: KEEP
**Reason**: Judges the agent against an honest human baseline and treats tutorial effects on long-context performance as suspect — a baseline-honesty decision.

### V076 [self-rag-reflection.md] — KEEP
**Candidate**: C261
**Decision**: KEEP
**Reason**: Threads explicit, inspectable critique tokens through generation so when retrieval fired is auditable — an auditable-validation-chain decision.

### V077 [crag-corrective-retrieval.md] — KEEP
**Candidate**: C265
**Decision**: KEEP
**Reason**: Grades the lookup with a tri-state verdict (correct/incorrect/ambiguous) and contracts a fallback — a lookup-verdict decision.

### V078 [kadavath-self-evaluation.md] — KEEP
**Candidate**: C268
**Decision**: KEEP
**Reason**: Checks calibration empirically before trusting self-reported correctness as a trigger — a calibration-gate decision.

### V079 [gruninger-fox-ontology-methodology.md] — KEEP
**Candidate**: C270
**Decision**: KEEP
**Reason**: Takes completeness as an acceptance criterion satisfied only by a formal spec over every competency question — a sufficiency-criterion decision.

### V080 [competency-questions-survey.md] — KEEP
**Candidate**: C271
**Decision**: KEEP
**Reason**: Uses competency questions twice (spec + coverage test) and reads casual field use as a coverage warning — a dual-use validation decision.

### V081 [squad20-abstention.md] — KEEP
**Candidate**: C272
**Decision**: KEEP
**Reason**: Measures abstention as a first-class capability and keeps refusal from degrading into guessing — a refusal-quality decision.

### V082 [yin-selfaware-unanswerable.md] — KEEP
**Candidate**: C274
**Decision**: KEEP
**Reason**: Models unanswerability as a taxonomy and says which kind of unknown is at play — an unknown-classification decision.

### V083 [evaluating-ontologies-competency-questions.md] — KEEP
**Candidate**: C275
**Decision**: KEEP
**Reason**: Turns competency questions into executable coverage tests so gaps surface as failing checks — a test-mechanism decision.

### V084 [mba-rag-bandit.md] — KEEP
**Candidate**: C279
**Decision**: KEEP
**Reason**: Learns the retrieval-needed decision from reward feedback and verifies router sufficiency before scaling — a feedback-driven gating decision.

### V085 [llms-do-not-know-unknowns.md] — KEEP
**Candidate**: C281
**Decision**: KEEP
**Reason**: Treats self-knowledge numbers as inflated and anchors the gate externally — an external-anchor decision.

### V086 [kalai-vempala-calibrated-hallucinate.md] — KEEP
**Candidate**: C282
**Decision**: KEEP
**Reason**: Assumes self-knowledge cannot be a complete gate because some lookups are guaranteed necessary by theory — an external-gate necessity decision.

### V087 [itu-r-bt500-subjective-assessment.md] — KEEP
**Candidate**: C287
**Decision**: KEEP
**Reason**: Treats subjective results as valid only under controlled-viewing and defined-scale preconditions, substituting a standard method only on a judgment-type match — a precondition-and-validity decision.

---

## Summary

- **Technique Choice**: KEEP 83 · REWORK 7 · DROP 0
- **Validation Thinking**: KEEP 87 · REWORK 0 · DROP 0
- **Total**: KEEP 170 · REWORK 7 · DROP 0