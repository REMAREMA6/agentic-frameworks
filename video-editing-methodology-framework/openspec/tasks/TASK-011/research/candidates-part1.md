# Candidates — Part 1 (Batches E1–E6)

Assembly stage, BATCH 1 of 3. Candidate reasoning patterns for every material covered by
extraction groups E1–E6. Each pattern traces to its material by file name with the source
line; reliability is the material's own header tag where one exists, else "no tag".

## E1 — Original Craft

### murch-rule-of-six.md — Candidate C001
**Pattern**: When a cut must satisfy several criteria at once, rank them by priority rather than treating them as equals — emotion first, then story, then rhythm, then eye-trace, then planarity, then 3-D continuity; never trade a higher criterion for a lower one.
**Source excerpt**: "Priority hierarchy (the Rule of Six): emotion > story > rhythm > eye-trace > planarity > 3-D continuity"
**Category**: priorities
**Reliability**: no tag

### murch-rule-of-six.md — Candidate C002
**Pattern**: When competing criteria cannot all be met, sacrifice from the bottom of the hierarchy upward — give up 3-D continuity before planarity, planarity before eye-trace, and never give up emotion before story.
**Source excerpt**: "Sacrifice-from-the-bottom trade-off logic: sacrifice criteria from the bottom up, never give up emotion before story"
**Category**: tradeoffs
**Reliability**: no tag

### wikipedia-rhythm.md — Candidate C003
**Pattern**: Before cutting, the editor must first build a mental model of the footage by studiously watching the coverage; perceiving what was shot is the prerequisite to deciding how to cut it. [Gap 5 wiring: this watch-before-working priority is the sourced justification for the discover-shots capability, supported by the perception/shot-discovery materials `vidi-multimodal.md` (temporal retrieval: locate time ranges first, edit later), `azure-video-indexer-shot-detection.md` (boundary list → structured shot units with catalog metadata), `google-video-intelligence-shot-change.md` (shot-change output convention), and `shot-boundary-detection-survey.md` (structuring raw footage into shots).]
**Source excerpt**: "In live action, scenes are usually shot with extensive camera coverage; such an editor must studiously watch the footage covered before working"
**Category**: priorities
**Reliability**: no tag

### wikipedia-rhythm.md — Candidate C004
**Pattern**: Analyse rhythm on two layers — external rhythm created by cutting (shot durations and cut frequency) versus internal rhythm created by movement inside the shot — and choose which layer to manipulate for the effect wanted.
**Source excerpt**: "Two-layer rhythm decomposition: external (cutting) rhythm vs internal (in-shot) rhythm"
**Category**: technique-choice
**Reliability**: no tag

### palomar-editing-primer.md — Candidate C005
**Pattern**: Map desired feeling to shot duration as a technique lever: shorter shots read as exciting/energetic, longer shots read as calm/relaxed, so pick duration from the intended feeling.
**Source excerpt**: "Shot-duration -> feeling mapping: shorter = exciting/energetic; longer = calm/relaxed"
**Category**: technique-choice
**Reliability**: no tag

### studiobinder-rhythm.md — Candidate C006
**Pattern**: Use average shot length as a diagnostic benchmark when judging a cut — compare against era baselines (modern ~4–6s vs classical ~8–11s) rather than judging pacing in the abstract.
**Source excerpt**: "Average shot length (ASL) as diagnostic: modern 4-6s vs classical 8-11s"
**Category**: validation-thinking
**Reliability**: no tag

### editmentor-rhythm-pacing.md — Candidate C007
**Pattern**: Treat timing as a three-part decision — which frame to cut on, how long the shot runs, and where it sits in the edit — instead of a single "when to cut" choice.
**Source excerpt**: "Timing as three-part decision: cut frame, shot duration, position in edit"
**Category**: technique-choice
**Reliability**: no tag

### direct-paper.md — Candidate C008
**Pattern**: Hold a dual objective when evaluating an edit: satisfy explicit low-level metrics and high-level global/local goals together; low-level metrics alone can yield a disjointed "hollow video".
**Source excerpt**: "Dual-objective rule: low-level metrics + high-level goals; trade-off warning (\"hollow video\"): low-level metrics alone produce disjointed shots"
**Category**: priorities
**Reliability**: no tag

### direct-paper.md — Candidate C009
**Pattern**: Treat rejection as a normal part of the loop, not failure: validate against the intent guidance, and on rejection relax/alter the query and retry (the reference run rejected ~31%, retried ~20% once) until accepted or the retry limit is hit.
**Source excerpt**: "Reject-and-fix as normal (closed-loop validation): 31% rejection rate, 20% retried once"
**Category**: validation-thinking
**Reliability**: no tag

### techniques/filmdaft-techniques.md — Candidate C010
**Pattern**: Validate a technique choice by felt response first — "you feel it before you understand it" — so the reasoning starts from the intended audience feeling, and only the technique that produces it is kept.
**Source excerpt**: "Felt-first validation: \"you feel it before you understand it\""
**Category**: validation-thinking
**Reliability**: no tag

### techniques/miracamp-techniques.md — Candidate C011
**Pattern**: Select a technique by matching its effect to the narrative goal (a technique-selection table), with storytelling as the priority filter and polish in pacing/transitions/visuals as the validation.
**Source excerpt**: "Technique-selection table: match technique effect to narrative goal; Storytelling as priority filter"
**Category**: technique-choice
**Reliability**: no tag

### techniques/filmlifestyle-techniques.md — Candidate C012
**Pattern**: Gate any effect/filter through Context–Purpose–Continuity questions before applying it, mapping each transition type to the narrative meaning it carries, and weight sound/music as often dictating mood.
**Source excerpt**: "Effects/filters gate: Context-Purpose-Continuity questions; Sound-first weighting: sound and music often dictate overall mood"
**Category**: technique-choice
**Reliability**: no tag

### techniques/wacom-techniques.md — Candidate C013
**Pattern**: Match the technique to the purpose — montage for development, match cut for continuity, cutting on action for impact — and treat J/L-cut timing as a lever while giving music equal weight with visuals.
**Source excerpt**: "Technique-purpose matching: montage for development, match cut for continuity, cutting on action for impact"
**Category**: technique-choice
**Reliability**: no tag

## E2 — Perception: Dialogue & Speech

### vidi-multimodal.md — Candidate C014
**Pattern**: Make temporal retrieval the priority building block — locate the time ranges first, then edit — rather than attempting edits directly on unindexed long footage.
**Source excerpt**: "Temporal retrieval as priority building block: locate time ranges first, edit later"
**Category**: priorities
**Reliability**: no tag

### lemarchand-aesthetic-prediction.md — Candidate C015
**Pattern**: Validate a quality predictor by agreement with human judgment, not internal consistency; combine a computed quality signal with an outcome signal (metadata triangulation).
**Source excerpt**: "Validation: agreement with human judgment, not internal consistency; Metadata triangulation: computed quality signal + outcome signal"
**Category**: validation-thinking
**Reliability**: no tag

### aurora-action-reasoning-editing.md — Candidate C016
**Pattern**: Treat human rating as the primary evaluation for semantically hard editing tasks and be cautious about relying on automatic metrics there; let the edit-type taxonomy drive what data is needed.
**Source excerpt**: "Human rating as primary evaluation; Caution on automatic metrics for semantically hard tasks"
**Category**: validation-thinking
**Reliability**: no tag

### roughcut-dialogue-editing.md — Candidate C017
**Pattern**: Encode editorial rules as reusable idioms (start wide, speaker visible, intensify emotion) and implement them with a decomposition pipeline (script → clips → labels → HMM per idiom), using speed to enable creative exploration.
**Source excerpt**: "Idioms as encapsulation of editorial rules; Named idiom vocabulary: start wide, speaker visible, intensify emotion"
**Category**: technique-choice
**Reliability**: no tag

### whisper-speech-recognition.md — Candidate C018
**Pattern**: Choose transcription timestamp granularity deliberately — segment-level rather than word-level (20 ms quantization) — trading finer alignment for a scale-driven, label-light design.
**Source excerpt**: "Timestamp granularity: segment-level, not word-level (20ms quantization); Scale-as-substitute-for-labels (680,000 hours)"
**Category**: tradeoffs
**Reliability**: no tag

### hive-dialogue-understanding.md — Candidate C019
**Pattern**: Let failure modes drive the design — incoherence comes from neglecting visual context — so decompose like a human: character extraction → dialogue analysis → summarization, along an ASR → correction/subtitles → diarization → matching chain.
**Source excerpt**: "Failure-mode-driven design: incoherence from neglecting visual context; Dialogue-analysis chain: ASR → correction vs subtitles → diarization → matching"
**Category**: technique-choice
**Reliability**: no tag

### ai-video-editor-integration.md — Candidate C020
**Pattern**: Frame the primary goal as a trade-off — reduce editing time while maintaining quality — and evaluate each modality with its own faceted evaluation method rather than one blended score.
**Source excerpt**: "Priorities as trade-off: reduce time while maintaining quality; Multi-faceted evaluation methodology per modality"
**Category**: tradeoffs
**Reliability**: no tag

### funclip-speech-to-clip.md — Candidate C021
**Pattern**: Select the ASR engine from task and language needs (FunASR Paraformer chosen deliberately, not defaulted), and tighten accuracy with hotword customization; keep the selection axis flexible (text, hotwords, speaker labels).
**Source excerpt**: "Technique choice: FunASR Paraformer (task/language-driven, not defaulted); Hotword customization as accuracy control"
**Category**: technique-choice
**Reliability**: no tag

### vosk-speech-recognition.md — Candidate C022
**Pattern**: Make the resource/quality trade-off explicit — small on-device models (~50 Mb) for offline operation — and treat latency as a first-class requirement, not an afterthought.
**Source excerpt**: "Resource/quality trade-off made explicit (50Mb models); Latency as first-class requirement"
**Category**: tradeoffs
**Reliability**: no tag

### instacut-ai-video-editor.md — Candidate C023
**Pattern**: Separate concerns across three modules — Atomizer (analyse), Librarian (catalog), Director (script + per-cut advice) — fusing audio semantics with visual semantics and planning before giving per-cut advice.
**Source excerpt**: "Three-module separation of concerns: Atomizer/Librarian/Director; Plan-first, then per-cut advice"
**Category**: technique-choice
**Reliability**: no tag

### breath-detection-respiro.md — Candidate C024
**Pattern**: Treat post-detection handling as a tunable trade-off (full silence vs volume reduction) rather than a fixed output, and use frame-wise granularity as the task definition for arbitrary-length audio.
**Source excerpt**: "Post-detection handling as tunable trade-off (full silence vs volume reduction); Frame-wise granularity as task definition"
**Category**: tradeoffs
**Reliability**: no tag

### speech-emotion-recognition.md — Candidate C025
**Pattern**: Deliberately value simplest-generality over peak accuracy for deployability, combining feature families (MFCC, chromagram, mel, Tonnetz, spectral contrast) as a representation strategy with incremental refinement.
**Source excerpt**: "Simplest-generality as deliberate valuation (deployability vs peak accuracy); Feature-combination as representation strategy"
**Category**: tradeoffs
**Reliability**: no tag

### prosodic-analysis-praat.md — Candidate C026
**Pattern**: Extract structured prosodic features (F0, intensity, HNR, speech/pause durations) as a bridge to pacing/emphasis reasoning, and choose the engine with an explicit rationale — Praat for reliability over speed; keep the scope analysis-only (features, not decisions).
**Source excerpt**: "Engine choice with rationale: Praat for reliability over speed; Analysis-only scope boundary: produces features, not decisions"
**Category**: technique-choice
**Reliability**: no tag

## E3 — Perception: Shot Boundary

### shot-boundary-detection-survey.md — Candidate C027
**Pattern**: Do not seek one universal accuracy number; the survey's value is the comparison framework itself (ROVI → CDSS → CLDS and the algorithm-family taxonomy), and camera/object motion remains a fundamental open confound.
**Source excerpt**: "No single accuracy number; value is the framework itself; Camera/object motion as fundamental open confound"
**Category**: validation-thinking
**Reliability**: no tag

### shot-boundary-detection-lienhart.md — Candidate C028
**Pattern**: Accept the universal-vs-specialized trade-off consciously — general detectors buy coverage at the cost of accuracy — and match the algorithm to the edit type (cuts/fades/dissolves need different approaches), with post-processing to remove false positives as standard.
**Source excerpt**: "Universal vs specialized detectors trade generality for accuracy; Edit type determines algorithm choice: cuts/fades/dissolves need different approaches"
**Category**: tradeoffs
**Reliability**: no tag

### shot-boundary-detection-gushchin-mixed-features.md — Candidate C029
**Pattern**: Combine features rather than picking one — color-histogram + object-boundary features beat single-feature methods (F 0.9794 vs PySceneDetect 0.9526) — showing non-learned methods can still be competitive.
**Source excerpt**: "Feature combination beats single-feature methods (F 0.9794 vs PySceneDetect 0.9526); Non-learned methods can still be competitive"
**Category**: technique-choice
**Reliability**: no tag

### autoshot-shot-boundary-detection.md — Candidate C030
**Pattern**: Treat cross-dataset generalization as the real test of a detector, with domain mismatch (short-form vs studio content) as a first-class concern and a new dataset built for fair evaluation.
**Source excerpt**: "Cross-dataset generalization is real test; Domain mismatch is first-class concern (short-form vs studio content)"
**Category**: validation-thinking
**Reliability**: no tag

### shot-boundary-detection-color-clustering-attention.md — Candidate C031
**Pattern**: Target documented failure modes explicitly — use block-level color clustering to weaken motion/illumination confounds and attention for gradual transitions, reducing dependence on threshold parameters.
**Source excerpt**: "Targets documented failure modes explicitly; Reduced dependence on threshold parameters"
**Category**: technique-choice
**Reliability**: no tag

### pyscenedetect-shot-detection.md — Candidate C032
**Pattern**: Keep the tool-level vs methodology-level distinction clear — a three-tier detector hierarchy and tunable per-component weighting are implementation choices, not claims about the right detection methodology.
**Source excerpt**: "Tool-level vs methodology-level distinction; Three-tier detector hierarchy for different transition types"
**Category**: validation-thinking
**Reliability**: no tag

### transnetv2-shot-detection.md — Candidate C033
**Pattern**: Use the window-of-frames formulation as the standard learned-SBD shape, with 3D convolutions as the dominant deep paradigm and a pre-trained model as the practical enabler.
**Source excerpt**: "Window-of-frames as standard learned-SBD formulation; 3D convolutions as dominant deep paradigm"
**Category**: technique-choice
**Reliability**: no tag

### shot-boundary-detection-windowed-cte-dataset.md — Candidate C034
**Pattern**: Adopt C/T/E (cut/transition/empty) classification as a universal formulation — a 61-frame window with the boundary at center — and recommend standard precision/recall/F1 evaluation with the dataset's provenance and limitations documented upfront.
**Source excerpt**: "C/T/E classification as universal formulation; 61-frame window with boundary at center"
**Category**: technique-choice
**Reliability**: no tag

## E4 — Perception: Shot Catalog & Timeline

### opentimelineio-editorial-interchange.md — Candidate C035
**Pattern**: Choose an interchange trade-off that keeps expressivity without carrying a media payload (non-destructive by external media reference), and provide an API + format plus a plugin-adapter architecture rather than native vendor support.
**Source excerpt**: "Interchange-format trade-off: expressivity without media payload; Plugin-adapter architecture over native vendor support"
**Category**: tradeoffs
**Reliability**: no tag

### edit-decision-list-cmx3600.md — Candidate C036
**Pattern**: Pick the format by what it must express (CMX3600 simple vs AAF/XML sophisticated), watch small-but-important compatibility details (reels, timecode, fps), prefer primary sources, and treat fields 6–8 as authoritative with field 9 as reference only.
**Source excerpt**: "Pick format by what it must express (CMX3600 simple vs AAF/XML sophisticated); Computed-semantics precision: fields 6-8 authoritative, field 9 reference only"
**Category**: technique-choice
**Reliability**: no tag

### azure-video-indexer-shot-detection.md — Candidate C037
**Pattern**: Turn a boundary list into structured shot units with catalog metadata: define the "gap between shots" as a concept (transition frames belong to neither), type shots from the first keyframe, and be aware of detector-failure regimes.
**Source excerpt**: "Boundary list → structured shot units with catalog metadata; \"Gap between shots\" is defined concept (transition frames belong to neither)"
**Category**: technique-choice
**Reliability**: no tag

### google-video-intelligence-shot-change.md — Candidate C038
**Pattern**: Accept the explicit scope trade-off — abrupt shot changes are promised, gradual ones are not — and adopt the output convention that a boundary marks the start of the new segment.
**Source excerpt**: "Scope trade-off: abrupt yes, gradual not promised; Output convention: boundary = start of new segment"
**Category**: tradeoffs
**Reliability**: no tag

### hecate-thumbnails-gifs-summaries.md — Candidate C039
**Pattern**: Treat intentional gaps in shot ranges as an output-quality decision (low-quality frames discarded), ordering detection first, selecting representative frames by computational aesthetics, and verifying citation identity (DOI check).
**Source excerpt**: "Intentional gaps in shot ranges = output-quality decision; Detection-first pipeline ordering"
**Category**: validation-thinking
**Reliability**: no tag

### omnishotcut-relational-shot-boundary.md — Candidate C040
**Pattern**: Formulate frame SBD as structured relational prediction that jointly estimates shot ranges with intra-shot and inter-shot relations, driven by the failure modes of existing methods; record benchmark numbers as reported and re-verify.
**Source excerpt**: "Frame SBD as structured relational prediction; Benchmark-number caution: record as reported, re-verify"
**Category**: technique-choice
**Reliability**: no tag

### mpeg7-multimedia-description-schemes.md — Candidate C041
**Pattern**: Design at the standards level with a segment + time + attached-metadata model, separating content description from content metadata, and weigh standards stability (20-year stable) as a trust consideration.
**Source excerpt**: "Standards-level segment + time + attached metadata design; Layer separation: content description vs content metadata"
**Category**: technique-choice
**Reliability**: no tag

### pbcore-cataloging-standard.md — Candidate C042
**Pattern**: Prioritize required vs optional catalog elements within an elements + attributes + controlled-vocabularies model, and verify each schema name against the authoritative source before claiming it exists.
**Source excerpt**: "Required vs optional prioritization; Verify each schema name before claiming it exists"
**Category**: priorities
**Reliability**: no tag

### ebu-core-tech3293.md — Candidate C043
**Pattern**: Use the canonical timeline model for a detected shot (E = S + D(A)) and apply the three time-point encodings with a documented preference rule (Elapsed Units preferred), choosing the base vocabulary for interoperability.
**Source excerpt**: "Canonical timeline model for detected shot (E=S+D(A)); Three time-point encodings with preference rule (Elapsed Units preferred)"
**Category**: technique-choice
**Reliability**: no tag

## E5 — Data Models & Editorial Semantics

### aaf-advanced-authoring-format.md — Candidate C044
**Pattern**: Make raw-vs-editorial separation the core design axis (SourceMob vs MasterMob/CompositionMob), terminate the derivation chain with a sentinel value, and enforce one source track per time position.
**Source excerpt**: "Raw-vs-editorial separation as core design axis (SourceMob vs MasterMob/CompositionMob); Single-source-track constraint per time position"
**Category**: tradeoffs
**Reliability**: no tag

### fcpxml-editorial-metadata.md — Candidate C045
**Pattern**: Distinguish browser-clip from track-clip structurally and carry per-clip logging metadata (scene, shot/take, lognote, good Boolean) as the shot/take primitives, with UUID history for identity tracking.
**Source excerpt**: "Browser-clip vs track-clip structural distinction; Per-clip logging metadata as shot/take primitives"
**Category**: technique-choice
**Reliability**: no tag

### w3c-media-fragments-uri.md — Candidate C046
**Pattern**: Address temporal media with half-open interval semantics [begin, end), define default behavior on omitted bounds, and adopt NPT as default while noting the frame-accuracy caveat.
**Source excerpt**: "Half-open interval semantics for temporal addressing [begin, end); NPT as default with frame-accuracy caveat"
**Category**: technique-choice
**Reliability**: no tag

### shotcut-forum-ai-assisted-editing.md — Candidate C047
**Pattern**: Integrate an agent through the project file rather than a proprietary API — a plain-text project format (MLT XML) enables it — with MCP as a vendor-standardized agent interface.
**Source excerpt**: "Agent-to-project-file as integration model; Plain-text project format as enabler (MLT XML); MCP as vendor-standardized agent interface"
**Category**: technique-choice
**Reliability**: no tag

### shotstack-ai-video-agent.md — Candidate C048
**Pattern**: Keep a strict LLM-renderer separation so the LLM's structured output can be unit-tested independently of the render pipeline, and treat tool descriptions as prompting rather than documentation.
**Source excerpt**: "Strict LLM-renderer separation for testability; Tool descriptions as prompt engineering, not documentation"
**Category**: validation-thinking
**Reliability**: no tag

### medium-building-ai-video-editing-application.md — Candidate C049
**Pattern**: Follow the classic ML pipeline shape for video editing (6 steps), enumerate standard feature dimensions, and treat editing patterns as a meta-feature category with AI as augmentation, not replacement.
**Source excerpt**: "Classic ML pipeline shape for video editing (6 steps); Editing patterns as meta-feature category"
**Category**: technique-choice
**Reliability**: no tag

### invideo-ai-shot-generation.md — Candidate C050
**Pattern**: Recognize that generation units are not shot units — 4–7 candidates per clip and >40% of final shots composited from multiple generations ("Frankenstein shots") — so plan for selection/compositing rather than one-shot prompts.
**Source excerpt**: "Generation units are not shot units (4-7 candidates per clip); Multi-generation compositing (\"Frankenstein shots\", >40% of final shots)"
**Category**: tradeoffs
**Reliability**: no tag

### envato-edit-videos-with-ai.md — Candidate C051
**Pattern**: Use a reference-segment + prompt pattern for edit-via-AI, scaling the shot-unit as a product-level decision (2–10 s) and limiting operations to three families: object change, scene extension, style/motion match.
**Source excerpt**: "Reference-segment + prompt as edit-via-AI pattern; Shot-unit scale as product-level decision (2-10s)"
**Category**: technique-choice
**Reliability**: no tag

### onwardsearch-ai-video-production-steps.md — Candidate C052
**Pattern**: Keep human judgment as the bookend of the pipeline — reject single-tool magic — and calibrate source authority, treating the ~10 s shot-length cap as an industry-normal fact.
**Source excerpt**: "Human judgment bookends pipeline; Explicit rejection of single-tool magic"
**Category**: priorities
**Reliability**: no tag

### armox-ai-video-effects.md — Candidate C053
**Pattern**: Apply an inclusion rule for AI: delegate tasks that are tedious + repeatable + easy to review; keep story intent or subtle performance judgment with humans, and require an isolation stage before generation with a finish stage as artist polish.
**Source excerpt**: "Inclusion rule for AI: tedious + repeatable + easy to review; Creative-vs-mechanical task decomposition"
**Category**: priorities
**Reliability**: no tag

## E6 — Dailies, Coverage, Selects & Logging

### netflix-dailies-best-practices.md — Candidate C054
**Pattern**: Plan the dailies pipeline in pre-production because planning minimizes downstream error, and treat it as a checklist-shaped workflow with named phases and explicit cross-departmental hand-off surfaces.
**Source excerpt**: "Pre-production planning minimizes downstream error; Cross-departmental ownership with explicit hand-off surfaces"
**Category**: priorities
**Reliability**: no tag

### pomfort-ale-files.md — Candidate C055
**Pattern**: Separate metadata from media essence — the ALE holds one row per clip as the atomic logging unit while timecode lives in the media, not the ALE — and treat the self-describing format (custom columns) as an extensibility surface.
**Source excerpt**: "Metadata vs media essence separation; One row per clip as atomic logging unit; Timecode lives in media, not ALE"
**Category**: tradeoffs
**Reliability**: no tag

### flame-loading-ale-files.md — Candidate C056
**Pattern**: Recognize an ALE as a clip list, not an edit list (inventory vs instruction), account for record-timecode gaps as a design consideration, and rely on independent cross-vendor format verification.
**Source excerpt**: "ALE is clip list, not edit list (inventory vs instruction); Record-timecode gap as design consideration"
**Category**: technique-choice
**Reliability**: no tag

### avid-scriptsync-option.md — Candidate C057
**Pattern**: Use the script as an index — sync source clips to matching lines and let a click on a script line play/add it (text-based editing), a commercial precedent for a transcript-to-timeline bridge.
**Source excerpt**: "Script-as-index model; Text-based editing inversion; Commercial precedent for transcript-to-timeline bridge"
**Category**: technique-choice
**Reliability**: vendor product page

### avid-phrasefind-scriptsync-ai-faq.md — Candidate C058
**Pattern**: Cache per-clip transcription for efficiency rather than re-transcribing, decompose the pipeline as transcribe → align → match, and respect real-world constraints (local/on-premise processing, single-track limitation).
**Source excerpt**: "Per-clip transcription caching as efficiency pattern; Pipeline decomposition: transcribe → align → match"
**Category**: technique-choice
**Reliability**: no tag

### qtake-on-set-post.md — Candidate C059
**Pattern**: Triage at the earliest point — on-set good/NG marking — because the metadata capture point determines downstream efficiency, and share one editing vocabulary (insert/ripple/roll/slip/slide) between field and suite.
**Source excerpt**: "On-set good/NG marking as earliest triage point; Metadata capture point matters for downstream efficiency"
**Category**: priorities
**Reliability**: vendor blog

### wikipedia-camera-coverage.md — Candidate C060
**Pattern**: Treat coverage as structural surplus that provides options, not decisions (most footage unused); hold shots per the clean-frame principle for edit flexibility, and map "saw fit to print" to "mark as good".
**Source excerpt**: "Coverage provides options, not decisions; \"Saw fit to print\" maps to \"mark as good\""
**Category**: priorities
**Reliability**: no tag

### film-industry-terminology-california.md — Candidate C061
**Pattern**: Assign metadata responsibility by role and rely on the standard slate-to-scene-to-dailies link as shared vocabulary, reading crew structure as pipeline context.
**Source excerpt**: "Role-based metadata responsibility mapping; Slate-to-scene-to-dailies link is standard vocabulary"
**Category**: priorities
**Reliability**: no tag

### yamdu-camera-coverage.md — Candidate C062
**Pattern**: Treat coverage as an editing-freedom metric: the director/cinematographer plan it and the script supervisor records what was actually covered, so pre-production planning determines post-production options.
**Source excerpt**: "Coverage as editing-freedom metric; Pre-production planning determines post-production options"
**Category**: priorities
**Reliability**: no tag

### filmskills-basic-coverage.md — Candidate C063
**Pattern**: Treat coverage as a prerequisite quality gate for editing — the master shot plus matching coverage as the basic unit — while keeping capture limitation awareness.
**Source excerpt**: "Coverage as prerequisite for editing (quality gate); Master shot + matching coverage as basic unit"
**Category**: priorities
**Reliability**: educational vendor

### ryan-axe-assistant-editor.md — Candidate C064
**Pattern**: Make frame-accurate sync a discrete, benchmarkable operation (Perf Slip quarter-frame sync) within a canonical organization (bin-per-camera-roll + subclips-per-take) and dual media delivery.
**Source excerpt**: "Frame-accurate sync as discrete benchmarkable operation; Bin-per-camera-roll + subclips-per-take as canonical organization"
**Category**: validation-thinking
**Reliability**: no tag

### fsu-film-handbook-assistant-editing.md — Candidate C065
**Pattern**: Apply NG classification as a hard filter before the editor sees material, use mix-only subclips as an editor-experience optimization, and mark usable ranges with green action markers across the multi-application tool chain.
**Source excerpt**: "NG classification before editor sees material (hard filter); Mix-only subclips as editor-experience optimization"
**Category**: technique-choice
**Reliability**: no tag

### aspect-stringouts-selects.md — Candidate C066
**Pattern**: Follow the documentary assembly ladder raw → string-out → selects → assembly, use the transcript as a retrieval index, and treat selects as an explicit lockable intermediate state before the cut.
**Source excerpt**: "Documentary assembly ladder: raw → string-out → selects → assembly; Selects as explicit lockable intermediate state"
**Category**: validation-thinking
**Reliability**: vendor blog

### umbc-action-quality.md — Candidate C067
**Pattern**: Design expert-score labeling as ground truth and use pose-based regression as a quality proxy, while recognizing the limit of physical-action quality scoring for dialogue scenes.
**Source excerpt**: "Expert-score labeling as ground-truth design; Limit of physical-action quality for dialogue scenes"
**Category**: validation-thinking
**Reliability**: no tag

### trecvid2007-bbc-rushes.md — Candidate C068
**Pattern**: Treat rushes summarization as the formal version of junk-reduction (4% target) and validate with ground-truth + human judges on inclusion/redundancy, remembering that few systems beat simple baselines.
**Source excerpt**: "Rushes summarization as formal version of junk-reduction (4% target); Baseline difficulty: few systems beat simple baselines"
**Category**: validation-thinking
**Reliability**: no tag

### trecvid2008-bbc-rushes.md — Candidate C069
**Pattern**: Separate success criteria — junk-reduction vs important-segment inclusion — quantify expendability with the 2% compression limit, and treat the baseline as a control, not an opponent.
**Source excerpt**: "Junk-reduction vs important-segment inclusion are separable success criteria; Baseline as control, not opponent"
**Category**: validation-thinking
**Reliability**: no tag

### limecraft-ebu-script-collaboration.md — Candidate C070
**Pattern**: Weigh automation against a real economic cost — manual transcription at ~10 EUR/min — with transcript lines becoming edit materials, and recognize the scale challenge ("factor 10") that requires automation.
**Source excerpt**: "Manual transcription cost as economic motivation (~10 EUR/min); Scale challenge (\"factor 10\") requires automation"
**Category**: tradeoffs
**Reliability**: vendor presentation

### reisz-technique-of-film-editing.md — Candidate C071
**Pattern**: Follow the canonical dailies pipeline (optical era) with modern analogs — edge numbers as ancestor of timecode/keycode — and expect a rough assembly to leave shots longer than necessary, with rejected takes filed for possible future use.
**Source excerpt**: "Rough assembly leaves shots longer than necessary; Rejected takes filed for possible future use"
**Category**: technique-choice
**Reliability**: no tag

### autotag-springer.md — Candidate C072
**Pattern**: Treat metadata tagging as a human role being automated, with high shooting ratio as the structural cause of workload, motivating multi-language tagging (16 languages).
**Source excerpt**: "Metadata taggers as human role being automated; Shooting ratio as structural cause of workload"
**Category**: priorities
**Reliability**: no tag

### multimodalsociety-dailies.md — Candidate C073
**Pattern**: Make triage deterministic and explainable — kill dead takes with a timestamped reason, rank the survivors, print the picks — under a dependency-light design constraint.
**Source excerpt**: "Explainable rejection reasons (timestamped); Deterministic, explainable triage"
**Category**: validation-thinking
**Reliability**: vendor blog

### eddie-ai-scripted-mode.md — Candidate C074
**Pattern**: Use the script as a map and decompose selection per line — choose the best take for each scripted line, assemble a sequence, then export cross-NLE as a requirement.
**Source excerpt**: "Script-as-map editing; Per-line take-selection decomposition; Cross-NLE export as requirement"
**Category**: technique-choice
**Reliability**: vendor marketing

### eddie-ai-features.md — Candidate C075
**Pattern**: Use the assistant-editor workflow as the quality bar for an ingest-log-select-assembly-export commercial pipeline, with a Rough Cuts mode keeping the user in the loop for selection.
**Source excerpt**: "Assistant-editor workflow as quality bar; Rough Cuts mode as user-in-the-loop selection"
**Category**: validation-thinking
**Reliability**: vendor marketing

### redshark-eddie-ai-v3-nightshift.md — Candidate C076
**Pattern**: Target overnight batch editing as the ideal workflow, taking story guidance as input for narrative structure while capping automated assembly duration (~40 min).
**Source excerpt**: "Overnight batch editing as ideal workflow; Duration cap on automated assembly (40 min)"
**Category**: tradeoffs
**Reliability**: trade press

### cinematography-forum-traditional-film-editing.md — Candidate C077
**Pattern**: Respect the picture/sound asymmetry — picture rushes are not cut, sound is cut — using flash-out frames at the take head to locate the slate-clap sync mark and edge/log numbers for traceability.
**Source excerpt**: "Picture rushes are not cut, sound is cut (asymmetry); Sync mark detection via flash-out frames"
**Category**: technique-choice
**Reliability**: no tag

### raindance-6-stages-of-editing.md — Candidate C078
**Pattern**: Work the canonical six-stage pipeline — Logging → Assembly → Rough → First → Fine → Final — preserving notes at Logging, allowing first assembly to run concurrently with shooting, and using EDL-to-conform as the finishing bridge.
**Source excerpt**: "Canonical six-stage pipeline: Logging → Assembly → Rough → First → Fine → Final; Logging as Stage 1 with notes preserved"
**Category**: priorities
**Reliability**: no tag

### nyfa-rough-cut-to-final-cut.md — Candidate C079
**Pattern**: Treat logging as the assistant-editor domain with dual duties, plan for footage several times longer than the final cut, and prioritize coverage gaps because gaps surfaced late cost the most.
**Source excerpt**: "Coverage gaps surfaced late cost the most; Four-task framing: Logging, Editor's Cut, Director's Cut, Final Cut"
**Category**: priorities
**Reliability**: no tag
