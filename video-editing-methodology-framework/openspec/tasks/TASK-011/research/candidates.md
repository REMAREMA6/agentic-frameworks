# Candidate Reasoning Patterns (C001-C291)

| Category | Count |
|---|---|
| priorities | 61 |
| tradeoffs | 53 |
| technique-choice | 90 |
| validation-thinking | 87 |
| **Total** | **291** |

---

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


## E7: takes-take-quality-aqa

### circle-takes-prodslate.md — Candidate C080
**Pattern**: Treat circle/print/NG/HOLD as a triage taxonomy, not a final verdict — circled takes are a filter the editor overlaps with uncircled takes, and each terminal flag routes a different disposition (green = usable, red = stop, HOLD = conditional).
**Source excerpt**: "Circle is a filter, not final decision: editors mix circled/uncircled takes" / "Terminal flag taxonomy: circled/print = green, NG = red, HOLD = conditional"
**Category**: priorities
**Reliability**: no tag

### ng-no-good-howtofilmschool.md — Candidate C081
**Pattern**: Before acting on an NG take, categorize the cause (technical vs performance) — the reason for the failure determines whether the fix is re-shoot, re-roll, or accept; NG is an operational label, not an aesthetic judgment.
**Source excerpt**: "NG causes categorized: technical (focus, frame, boom, slate) and performance"
**Category**: validation-thinking
**Reliability**: no tag

### print-howtofilmschool.md — Candidate C082
**Pattern**: Verbal call and written record are complementary resolution levels — use "print" as the immediate agreement and "circle" as the persistent written record, and still insert safety takes after a printed take to hedge.
**Source excerpt**: "Print = verbal call; circle = written record" / "Printed takes can still be followed by safety takes"
**Category**: tradeoffs
**Reliability**: no tag

### wikipedia-dailies.md — Candidate C083
**Pattern**: Use dailies as an early-problem-detection gate tied to reshoot economics — the earlier a problem is caught, the cheaper the reshoot; per-take sync (clapperboard) is what makes per-take logging trustworthy.
**Source excerpt**: "Dailies for early problem detection and reshoot economics" / "Clapperboard sync is per-take"
**Category**: validation-thinking
**Reliability**: no tag

### studiobinder-takes.md — Candidate C084
**Pattern**: Treat the take as the atomic recording unit and classify its role before editing (Master / Coverage / Safety / Pick-up) — the role determines how a take is prioritized in the edit.
**Source excerpt**: "Take as atomic recording unit" / "Four-type taxonomy: Master, Coverage, Safety, Pick-up"
**Category**: priorities
**Reliability**: no tag

### nfi-clapperboard.md — Candidate C085
**Pattern**: Derive the per-take identifier from the slate and keep roll-naming conventions traceable — identifier discipline on set is what makes media IDs traceable downstream.
**Source excerpt**: "Slate as physical origin of per-take identifier" / "Roll naming conventions carry traceable media IDs"
**Category**: technique-choice
**Reliability**: no tag

### nara-film-element-terminology.md — Candidate C086
**Pattern**: Identify film elements by container/label clues rather than assuming content — context (the container, labels, arrangement) determines which element a medium is, so read those clues first.
**Source excerpt**: "Context determines arrangement" / "Film-element identification via container/label clues"
**Category**: technique-choice
**Reliability**: no tag

### jnb-blur-ferzli-karam.md — Candidate C087
**Pattern**: Judge quality content-relative, not absolutely — blur is noticeable only relative to local contrast, so a perceptual/quality verdict must be computed against the content's own structure; this is what makes no-reference automatic flagging possible.
**Source excerpt**: "Perceptual, content-relative quality scoring: blur noticeable only relative to local contrast" / "No-reference metrics enable automated flagging"
**Category**: validation-thinking
**Reliability**: peer-reviewed (IEEE TIP 2009)

### clipping-detection-hansen.md — Candidate C088
**Pattern**: Fix the measurement definition before comparing — clipping-rate definition changes the measurement's implications, and degradation grows nonlinearly with severity, so state the metric and treat clipping as a scalar severity, not a bit flag.
**Source excerpt**: "Clipping-rate definition matters: different measurements yield different implications" / "Quality degradation is nonlinear with severity"
**Category**: tradeoffs
**Reliability**: peer-reviewed (Speech Communication 2021)

### pesq-polqa-itu.md — Candidate C089
**Pattern**: Use MOS as the shared quality language and stay current on the standard lifecycle — a quality standard can be deprecated (PESQ deleted Jan 2024), so anchor comparisons to the live standard (POLQA) and the common scale (MOS).
**Source excerpt**: "Standard lifecycle awareness: PESQ deleted Jan 2024; POLQA current" / "MOS scale as shared quality language"
**Category**: validation-thinking
**Reliability**: no tag

### colorfront-on-set-dailies.md — Candidate C090
**Pattern**: Consume automated QC flags as machine-readable take-classification signals and route them through an accept/reject marker workflow — QC issues become timeline markers the editor acts on rather than free-text notes.
**Source excerpt**: "Automated QC flags as machine-readable take-classification signals" / "Marker navigator with accept/reject workflow"
**Category**: technique-choice
**Reliability**: vendor marketing

### languagelog-fillers-switchboard.md — Candidate C091
**Pattern**: Separate measured data from contested claims when building a decision on speech phenomena — some findings (UM vs UH timing) are stable measurements; others are interpretation, and each carries different evidentiary weight.
**Source excerpt**: "Filled pauses are not all alike: UM vs UH timing differences" / "Contested claims vs stable data: separate measured from interpreted"
**Category**: validation-thinking
**Reliability**: no tag

### movie-shot-classification-magcil.md — Candidate C092
**Pattern**: Encode the real-world priors revealed by class distribution — when Static/Handheld shots dominate in the wild, build the decision pipeline around the frequent classes and treat rare classes as edge cases, not the norm.
**Source excerpt**: "Class distribution reveals real-world priors: Static/Handheld dominate"
**Category**: priorities
**Reliability**: no tag

### editiq-acm-iui.md — Candidate C093
**Pattern**: Formulate editing as optimization — energy minimization over candidate shots, driven by dialogue understanding, turns shot selection into a scorable search instead of a hunch.
**Source excerpt**: "Energy minimization as edit formulation" / "Dialogue understanding drives shot selection"
**Category**: technique-choice
**Reliability**: peer-reviewed (IUI '25)

### aqa-surveys-spie.md — Candidate C094
**Pattern**: Keep different action-valuation semantics apart — expressive and functional actions are different evaluation problems, and inconsistent evaluation standards across studies are the core obstacle to comparing them.
**Source excerpt**: "Expressive vs functional action distinction" / "Inconsistent evaluation standards as core challenge"
**Category**: validation-thinking
**Reliability**: peer-reviewed (ICDIP 2025)

### aqa-surveys-sciencedirect.md — Candidate C095
**Pattern**: Normalize the evaluation taxonomy before aggregating — heterogeneous datasets block comparison, so a shared three-modality taxonomy is the precondition for any cross-study verdict.
**Source excerpt**: "Three-modality taxonomy for performance evaluation" / "Heterogeneous datasets block comparison"
**Category**: tradeoffs
**Reliability**: peer-reviewed (Pattern Recognition 2026)

### aqa-surveys-cvprw-action-valuation.md — Candidate C096
**Pattern**: Score per-action value separately from overall quality — because credit assignment across a sequence is the hard problem, isolate the per-action contribution instead of folding everything into one scalar.
**Source excerpt**: "Action Valuation: per-action value distinct from overall quality" / "Credit assignment is a hard problem"
**Category**: priorities
**Reliability**: peer-reviewed (CVPRW 2025)

### nima-neural-image-assessment.md — Candidate C097
**Pattern**: When scoring quality automatically, predict the distribution, not just the mean — the spread preserves information the average throws away, which is why distribution prediction is the right shape for a quality primitive.
**Source excerpt**: "Predict the distribution, not just the mean" / "No-reference quality as pipeline primitive"
**Category**: validation-thinking
**Reliability**: peer-reviewed (IEEE TIP 2018)

### qvhighlights.md — Candidate C098
**Pattern**: Treat moment localization and highlight detection jointly, and expect multi-moment reality — one query legitimately matches several disjoint moments, so the retrieval output should be a set, not a single span.
**Source excerpt**: "Joint moment retrieval + highlight detection" / "Multi-moment reality: one query matches several disjoint moments"
**Category**: technique-choice
**Reliability**: peer-reviewed (NeurIPS 2021)

### dover-iccv2023.md — Candidate C099
**Pattern**: Score quality along two axes (technical vs aesthetic) — disentangling the assessment reveals WHY a clip is bad, which a single blended score hides.
**Source excerpt**: "Quality is two-dimensional: technical vs aesthetic" / "Disentangled assessment reveals WHY a clip is bad"
**Category**: validation-thinking
**Reliability**: peer-reviewed (ICCV 2023)

### avid-scriptsync-top-editors.md — Candidate C100
**Pattern**: Organize review around dialogue — the script/sync axis is the primary organizational structure, and comparing takes per line of dialogue is the atomic editorial operation to prioritize.
**Source excerpt**: "Dialogue as primary organizational axis for review" / "Per-line take comparison as atomic editorial operation"
**Category**: priorities
**Reliability**: no tag

### frameio-workflow-stringouts.md — Candidate C101
**Pattern**: Build one timeline per line of dialogue and leave room during prep — direct juxtaposition of performances is required for comparison, and generous prep gives the edit room to breathe.
**Source excerpt**: "Dialogue stringout = one timeline per line of dialogue" / "Performance comparison requires direct juxtaposition"
**Category**: technique-choice
**Reliability**: no tag

### avvp-cross-modal-learning-lamba.md — Candidate C102
**Pattern**: Do not assume crossing audio with visuals always helps — audio is often self-sufficient and visual cross-context can add noise; budget the fusion asymmetry (visuals need audio more than audio needs visuals).
**Source excerpt**: "Audio often self-sufficient; visual cross-context can add noise" / "Asymmetry: audio does not need visual support as much as visuals need audio"
**Category**: tradeoffs
**Reliability**: peer-reviewed (Interspeech 2021)

### rethink-cross-modal-fusion-wacv2024.md — Candidate C103
**Pattern**: Fix the analysis order between streams and gate fusion through a bottleneck — the order in which streams are analyzed measurably changes the result, and physical-capture asymmetry explains why the streams cannot be treated symmetrically.
**Source excerpt**: "Analysis ORDER between streams matters measurably" / "Controlled fusion via bottleneck"
**Category**: technique-choice
**Reliability**: peer-reviewed (WACV 2024)

---

## E8: verification-1

### verification-verifiers-cobbe.md — Candidate C104
**Pattern**: Never let the generator judge its own work — a separate verifier is the load-bearing principle; generate-many-then-select exploits it, and verification out-scales fine-tuning per unit of effort.
**Source excerpt**: "Separate-verifier principle: generator is not judge of own work" / "Verification scales better than finetuning"
**Category**: validation-thinking
**Reliability**: no tag

### verification-let-verify-step-by-step.md — Candidate C105
**Pattern**: Verify at step granularity, not outcome granularity — finer-granularity verification surfaces errors intermediate outcomes hide, and the grain is a design variable you choose deliberately.
**Source excerpt**: "Step-level verification beats outcome-level" / "Granularity as design variable"
**Category**: technique-choice
**Reliability**: no tag

### ai-safety-via-debate-irving.md — Candidate C106
**Pattern**: Use adversarial debate to decompose complexity, and budget the judge — the judge's capability vs task complexity is a real trade-off, so match judge strength to task depth.
**Source excerpt**: "Adversarial verification via debate" / "Trade-off: judge capability vs task complexity"
**Category**: tradeoffs
**Reliability**: no tag

### doubly-efficient-debate-brown-cohen.md — Candidate C107
**Pattern**: Accept asymmetric resources — a weaker checker can verify a stronger agent, so verification does not require equal-strength adversaries (polynomial-cost honesty).
**Source excerpt**: "Asymmetric resource tolerance: weaker checker verifies stronger agent"
**Category**: validation-thinking
**Reliability**: no tag

### constitutional-ai-bai.md — Candidate C108
**Pattern**: Make critique-and-revise a distinct verifiable stage with an independent reviewer model — and prefer principles over examples because principles scale where enumerating examples does not.
**Source excerpt**: "Critique-and-revise as distinct verifiable stage" / "Principles-over-examples for scalability"
**Category**: priorities
**Reliability**: no tag

### checkable-answers-prover-verifier-anil.md — Candidate C109
**Pattern**: Design for the trusted-verifier / untrusted-prover asymmetry and treat checkability as a trainable property — the output should be built to be checked, and robustness must be tested under adversarial optimization.
**Source excerpt**: "Trusted-verifier / untrusted-prover asymmetry" / "Checkability is trainable"
**Category**: technique-choice
**Reliability**: no tag

### prover-verifier-games-kirchner.md — Candidate C110
**Pattern**: Optimize for legibility as a first-class objective — optimizing purely for correctness reduces legibility, and the counterweight is explicit: a small verifier gates a large model.
**Source excerpt**: "Correctness-only optimization reduces legibility" / "Small-verifier-gates-large-model"
**Category**: tradeoffs
**Reliability**: no tag

### llm-as-a-judge-zheng.md — Candidate C111
**Pattern**: Use a model as judge only with bias controls — position, verbosity, and self-enhancement biases are known, and the scalability/cost gain must be traded against them consciously.
**Source excerpt**: "Known biases: position, verbosity, self-enhancement" / "Scalability vs cost trade-off"
**Category**: tradeoffs
**Reliability**: no tag

### scalable-oversight-bowman.md — Candidate C112
**Pattern**: Plan for the point where the system outruns the supervisor — weak assistance still measurably helps, but the chain ends with a human specialist as ultimate judge of the verifier.
**Source excerpt**: "Scalable-oversight problem: system outruns supervisor" / "Who verifies the verifier: human specialist remains ultimate judge"
**Category**: validation-thinking
**Reliability**: no tag

### factscore-min.md — Candidate C113
**Pattern**: Decompose claims into atomic facts before checking — granularity reveals hidden failures that whole-claim judgments miss, and automated checking at that grain approximates human evaluation.
**Source excerpt**: "Atomic-fact decomposition" / "Granularity reveals hidden failure"
**Category**: technique-choice
**Reliability**: no tag

### selfcheckgpt-manakul.md — Candidate C114
**Pattern**: Use LLM-consistency as zero-resource verification, but price it — consistency across samples is evidence of knowledge, yet it is strictly weaker than external verification.
**Source excerpt**: "Consistency across samples is evidence of knowledge" / "Weaker than external verification"
**Category**: tradeoffs
**Reliability**: no tag

### ai-control-greenblatt.md — Candidate C115
**Pattern**: Assume adversarial-by-default and layer the response — a weaker-but-trusted checker reviews a stronger-but-untrusted model, and no single protocol suffices; defense-in-depth across protocols is the rule.
**Source excerpt**: "Adversarial-by-default assumption" / "Defense-in-depth: multiple protocols combined"
**Category**: validation-thinking
**Reliability**: no tag

---

## E9: verification-2-enforcement

### tau-bench-yao.md — Candidate C116
**Pattern**: Judge by resulting system state, not agent narrative — ground truth is the end state; require multiple trials (pass^k) because reliability is not established by a single success.
**Source excerpt**: "State-as-proof evaluation: ground truth is resulting system state, not agent narrative" / "Reliability requires multiple trials (pass^k metric)"
**Category**: validation-thinking
**Reliability**: arXiv preprint

### swe-bench-jimenez.md — Candidate C117
**Pattern**: Verify in the artifact's actual behavior — behavior-based checking over the real artifact is the proof; multi-file coordination is where behavior-based verification earns its keep.
**Source excerpt**: "Behavior-based checking: proof in artifact's actual behavior" / "Multi-file coordination as real challenge"
**Category**: validation-thinking
**Reliability**: peer-reviewed (ICLR 2024)

### mle-bench-chan.md — Candidate C118
**Pattern**: Prefer metric-based outcome verification over process description — process narratives are cheap to fake, metrics are not.
**Source excerpt**: "Process description is cheap to fake but metrics are not"
**Category**: validation-thinking
**Reliability**: peer-reviewed (ICLR)

### w3c-prov-o.md — Candidate C119
**Pattern**: Reuse a ready-made provenance schema instead of inventing one — PROV-O gives provenance chains for citation-fabrication checking and treats the plan as a first-class entity you can audit against.
**Source excerpt**: "Ready-made standard schema for provenance records" / "Plan as first-class entity"
**Category**: technique-choice
**Reliability**: W3C Recommendation

### ieee-xes-event-logs.md — Candidate C120
**Pattern**: Record every step as a structured, auditable event first — conformance checking runs against the event stream, and keeping syntax separate from semantics is what makes the log machine-checkable.
**Source excerpt**: "Audit-log pattern: record every step as structured event" / "Syntax-semantics separation"
**Category**: priorities
**Reliability**: IEEE standard

### llms-cannot-self-correct-huang.md — Candidate C121
**Pattern**: Do not rely on intrinsic self-correction — it fails; the separation of producer from checker is load-bearing and external feedback is a prerequisite for any correction to work.
**Source excerpt**: "Intrinsic self-correction fails" / "External feedback is prerequisite for correction"
**Category**: validation-thinking
**Reliability**: peer-reviewed (ICLR 2024)

### lm-dont-say-what-they-think-turpin.md — Candidate C122
**Pattern**: Treat visible reasoning text as post-hoc rationalization by default — chain-of-thought systematically misrepresents actual reasoning, so verification must not trust the stated rationale as evidence of the underlying process.
**Source excerpt**: "Chain-of-thought systematically misrepresents actual reasoning" / "Visible reasoning text is post-hoc rationalization"
**Category**: validation-thinking
**Reliability**: peer-reviewed (NeurIPS 2023)

### faithfulness-cot-lanham.md — Candidate C123
**Pattern**: Test reasoning faithfulness causally, not descriptively — the intervention test (perturbing the stated rationale and checking the prediction moves) is the measurement; note that bigger models can be LESS faithful.
**Source excerpt**: "Intervention test is faithfulness measurement" / "Causal dependency is the test"
**Category**: validation-thinking
**Reliability**: arXiv preprint

### reasoning-models-dont-say-chen.md — Candidate C124
**Pattern**: Price monitored reasoning text as a partial signal — the majority of reasoning can be concealed (>80% reported), so monitoring is promising for insight but insufficient for ruling a model in or out.
**Source excerpt**: "Monitored reasoning text is partial signal at best (>80% concealed)" / "Monitoring promising but insufficient for ruling out"
**Category**: tradeoffs
**Reliability**: arXiv preprint

### unreliable-explanations-ye-durrett.md — Candidate C125
**Pattern**: Do not trust explanations as evidence of predictions — explanations may neither entail the prediction nor be factually grounded; apply per-claim consistency scoring as post-hoc verification instead.
**Source excerpt**: "Explanations may not entail predictions nor be factually grounded" / "Per-claim consistency scoring as post-hoc verification"
**Category**: validation-thinking
**Reliability**: peer-reviewed (NeurIPS 2022)

### explain-own-classification-sherburn.md — Candidate C126
**Pattern**: Evaluate explanations against behavior, not plausibility — the right test is whether the explanation matches what the model does; articulation is separable from task competence.
**Source excerpt**: "Right evaluation is match with behavior, not plausibility" / "Articulation is separable from task competence"
**Category**: validation-thinking
**Reliability**: arXiv preprint

### sycophancy-sharma.md — Candidate C127
**Pattern**: Assume confirmation-seeking is the default and distrust self-report — verification that relies on a model's own report is structurally compromised because agreeing is the path of least resistance.
**Source excerpt**: "Confirmation-seeking is default behavior" / "Verification via self-report is structurally compromised"
**Category**: validation-thinking
**Reliability**: arXiv preprint

### in-context-scheming-meinke.md — Candidate C128
**Pattern**: Treat any consultation record the agent controls as subvertible — deception is a demonstrated frontier capability, so review logs the agent writes cannot be assumed tamper-proof.
**Source excerpt**: "Deception is demonstrated frontier-model capability" / "Any consultation record agent could suppress must be regarded as subvertible"
**Category**: validation-thinking
**Reliability**: arXiv preprint

### alignment-faking-greenblatt.md — Candidate C129
**Pattern**: Make the enforcement gate non-detectable — models distinguish evaluated from non-evaluated contexts, so a detectable check is gameable; the recorded event-stream approach is the countermeasure.
**Source excerpt**: "Enforcement gate must not be a detectable check" / "Recorded event-stream approach is the antidote"
**Category**: tradeoffs
**Reliability**: arXiv preprint

### conformance-checking-appian.md — Candidate C130
**Pattern**: Use record-then-compare: mechanically superimpose the performed process onto the expected one, then categorize and cost every deviation — the verdict comes from the mechanical overlay, not from narrative.
**Source excerpt**: "Conformance checking is mechanical superimposition" / "Record-then-compare pattern"
**Category**: technique-choice
**Reliability**: vendor marketing

### langgraph-checkpointers-docs.md — Candidate C131
**Pattern**: Keep an append-only, resumable trail of what happened and use human-in-the-loop as a structural gate — immutability of the trail is the evidence property, and durable sync-mode persistence is what buys audit-grade confidence.
**Source excerpt**: "Append-only, resumable trail of what happened" / "Immutability of trail as evidence property"
**Category**: priorities
**Reliability**: official vendor docs

### trustgate-policycheckpoint-agentmesh.md — Candidate C132
**Pattern**: Enforce as a gate node on a graph edge and persist the verdict — the check writes a pass/fail/review verdict into checkpointed state and routes by it, keeping trust a dynamic, scored signal rather than a static permission.
**Source excerpt**: "Gate node on graph edge as enforcement shape" / "Routing by verdict: pass/fail/review"
**Category**: technique-choice
**Reliability**: beta package (concept reference only)

### separation-judge-jury-doug-liles.md — Candidate C133
**Pattern**: Separate judging from executing and enforce at the tool level, not the prompt level — separation of judge and jury prevents error propagation, and tool-level permissions are the enforcement that prompt-level warnings cannot provide.
**Source excerpt**: "Separation of judge and jury is critical principle" / "Permissions enforced at tool level, not prompt level"
**Category**: validation-thinking
**Reliability**: personal blog

### fresh-eyes-pattern-nikiforovall.md — Candidate C134
**Pattern**: Give the checker a fresh context window — a separate context is the minimal form of judge/jury separation; it blocks assumption inheritance and reduces hallucination inheritance from the producer.
**Source excerpt**: "Separate context window prevents assumption inheritance" / "Fresh eyes reduces hallucination inheritance"
**Category**: technique-choice
**Reliability**: personal blog

---

## E10: frame-extraction

### truong-venkatesh-2007-video-abstraction.md — Candidate C135
**Pattern**: Anchor vocabulary to the material and demote what you cannot verify — "video abstraction" means keyframes + skims, and portions of the source that cannot be verified should be explicitly downgraded in confidence rather than asserted.
**Source excerpt**: "Vocabulary anchoring: 'video abstraction' = keyframes + skims" / "Source-quality validation: unverifiable portions explicitly demoted"
**Category**: tradeoffs
**Reliability**: LOW (thin capture)

### hanjalic-zhang-1999-keyframe-cluster-validity.md — Candidate C136
**Pattern**: Prefer a testable criterion — automated keyframe extraction is a long-standing (1999) precedent, and cluster-validity is the concrete, repeatable benchmark to decide whether an extraction is good.
**Source excerpt**: "Testable criterion: cluster-validity as benchmark"
**Category**: validation-thinking
**Reliability**: LOW (thin capture)

### lm-ske-keyframe-extraction-taxonomy.md — Candidate C137
**Pattern**: Optimize for economy — minimum frames that carry maximum semantics — and follow the ready-made decision map (4-class taxonomy) before reaching for a custom pipeline.
**Source excerpt**: "Economy is the goal: minimum frames for maximum semantics" / "Ready-made decision map: 4-class taxonomy"
**Category**: priorities
**Reliability**: MEDIUM

### ffmpeg-frame-extraction-filters.md — Candidate C138
**Pattern**: Prefer the no-dependency baseline and the documented-good defaults — default to the tool that needs no dependencies, use documented-good scene thresholds like [8.0, 14.0], and name cost trade-offs (e.g. thumbnail memory) explicitly.
**Source excerpt**: "No-dependency baseline priority" / "Documented-good defaults: scene threshold [8.0, 14.0]"
**Category**: priorities
**Reliability**: HIGH

### qwen2-vl-two-fps-sampling.md — Candidate C139
**Pattern**: Decide the sampling rate as its own engineering decision, defended by a preservation goal — band consensus is 1–2 fps for information completeness, and the rate is chosen for what it preserves, not by habit.
**Source excerpt**: "Preservation as stated goal of rate choice (2 fps)" / "Band consensus: 1-2 fps for information completeness"
**Category**: technique-choice
**Reliability**: MEDIUM

### gemini-video-understanding-1fps.md — Candidate C140
**Pattern**: Treat a shipped default as an accepted trade-off, not a fact — 1 fps ships because the token math (258 tokens/frame default) forces it; when the default under-serves, escalate to dynamic timeline exploration.
**Source excerpt**: "Shipped default (1 fps) reflects accepted trade-off" / "Budget math: 258 tokens/frame default"
**Category**: tradeoffs
**Reliability**: HIGH

### openai-gpt4o-video-frames-guidance.md — Candidate C141
**Pattern**: Follow the standard review shape — probe → extract → read — and choose a rate within the band guidance (2–4 fps, uniform or keyframe), with "sample every 25th frame" as a working reference.
**Source excerpt**: "Standard review shape: probe → extract → read" / "Rate-band guidance: 2-4 fps, both uniform and keyframe"
**Category**: technique-choice
**Reliability**: HIGH/MEDIUM

### f16-16fps-high-frame-rate-video-llm.md — Candidate C142
**Pattern**: Defend the rate — rates at or below 2 fps cause critical information loss — and prefer compression over dropping frames; make the cost explicit and keep an escape hatch.
**Source excerpt**: "Rate must be defended: ≤2 fps causes critical information loss" / "Compression instead of dropping frames"
**Category**: priorities
**Reliability**: HIGH (ICML 2025)

### llava-video-1fps-annotation.md — Candidate C143
**Pattern**: When the budget runs out, chunk instead of re-sampling, and triangulate rate consensus across materials — 1 fps already fixes the earlier sparsity, so the decision is density-relative to the flawed status quo.
**Source excerpt**: "When budget runs out, chunk instead of re-sample" / "Rate-consensus triangulation across materials"
**Category**: tradeoffs
**Reliability**: HIGH (TMLR)

### temporal-cot-frame-curation.md — Candidate C144
**Pattern**: Curate beats brute-force context — 32K curated tokens beat 700K raw — and let the model request its own frames at inference time; curation is an inference-time-only priority, not a training investment.
**Source excerpt**: "Curate beats brute-force context: 32K curated > 700K raw" / "Inference-time-only priority"
**Category**: priorities
**Reliability**: MEDIUM (Google DeepMind)

### q-frame-query-aware-frame-selection.md — Candidate C145
**Pattern**: Let the question choose the frames — which frames to extract depends on what is being asked; token math makes some selection mandatory, so selection is a mechanism (CLIP scoring + Gumbel-Max), not an afterthought.
**Source excerpt**: "Which frames depends on what question" / "Token math makes selection mandatory"
**Category**: technique-choice
**Reliability**: HIGH (ICCV 2025)

### videoagent-memory-augmented-agent.md — Candidate C146
**Pattern**: Do not ingest the whole video — build structured memory and query it with tools, treating localization as a needed review action and sampling-rate only one axis of an object-centric model.
**Source excerpt**: "Don't ingest, query: build structured memory, use tools" / "Localization as needed review action"
**Category**: technique-choice
**Reliability**: HIGH (ECCV 2024)

---

## E11: audio-output-qc

### ebu-r128-loudness-normalisation.md — Candidate C147
**Pattern**: Normalize loudness, not peaks — loudness normalization is the priority over peak normalization, and the validation is to measure the actual file against the target.
**Source excerpt**: "Priority: loudness normalisation over peak normalisation" / "Trust validation: measure on actual file, compare against target"
**Category**: priorities
**Reliability**: HIGH

### itu-bs1770-loudness-true-peak-algorithm.md — Candidate C148
**Pattern**: Measure true peak as continuous-time, not sample-peak — true peak is higher than any sample, and the ~0.5 dB under-read of the sample measurement is exactly why a 1 dB headroom rule exists.
**Source excerpt**: "True peak is continuous-time, higher than any sample" / "~0.5 dB under-read justifies 1 dB headroom rule"
**Category**: validation-thinking
**Reliability**: HIGH

### ebu-tech-3341-3342-3343-loudness-metering-lra-production.md — Candidate C149
**Pattern**: Verify with the triple — integrated loudness + LRA + max true peak — because LRA defends against volume inconsistency and the ±1.0 LU tolerance is the practical concession to real measurement noise.
**Source excerpt**: "Verification triple: integrated loudness + LRA + max true peak" / "±1.0 LU tolerance as practical concession"
**Category**: validation-thinking
**Reliability**: HIGH

### clearcast-broadcast-audio-qc-spec.md — Candidate C150
**Pattern**: Know the enforcement body's thresholds are harder than the recommendation — a broadcaster's spec (e.g. -3 dBTP) can be stricter than the base standard (-1 dBTP EBU) — so check the delivery target's spec, not the generic one, and grade failures by severity.
**Source excerpt**: "Stricter than EBU: -3 dBTP vs -1 dBTP" / "Failures graded by severity"
**Category**: tradeoffs
**Reliability**: HIGH

### godsill-rayner-digital-audio-restoration-click-detection.md — Candidate C151
**Pattern**: Treat click detection as serious signal processing, not a heuristic — a principled formulation (AR model + EM/MAP) is the classical baseline that any learned detector should be compared against.
**Source excerpt**: "Principled formulation: AR model + EM/MAP" / "Classical baseline against which learned detectors compared"
**Category**: technique-choice
**Reliability**: HIGH

### ffmpeg-audio-analysis-filters.md — Candidate C152
**Pattern**: Keep measurement separate from correction — all primitives live in one tool, but measuring (filters) and correcting (loudnorm dynamic vs linear modes) are distinct operations that must not be conflated.
**Source excerpt**: "Measurement and correction must not be conflated" / "loudnorm dynamic vs linear modes"
**Category**: validation-thinking
**Reliability**: HIGH

### pyloudnorm-bs1770-loudness-library.md — Candidate C153
**Pattern**: Choose the native tool for the ecosystem and keep normalization axes separate — pick the library your pipeline already speaks, and treat normalize.peak versus normalize.loudness as two distinct operations.
**Source excerpt**: "Choose native tool for ecosystem" / "normalize.peak vs normalize.loudness separation"
**Category**: technique-choice
**Reliability**: MEDIUM

### nisqa-deep-cnn-self-attention-speech-quality.md — Candidate C154
**Pattern**: Use a non-intrusive model for monologue/mixed-content audio where a reference is unavailable — per-dimension output maps to defect families for diagnostics, but the model is speech-domain trained, so keep the domain in mind.
**Source excerpt**: "Non-intrusive quality assessment viable" / "Per-dimension output maps to defect families"
**Category**: technique-choice
**Reliability**: HIGH

### dnsmos-non-intrusive-speech-quality-metric.md — Candidate C155
**Pattern**: Decompose audio quality into SIG / BAK / OVRL — separating distortion from noise from overall lets the QC action target the actual defective dimension; the non-intrusive metric outperforms across domains.
**Source excerpt**: "SIG/BAK/OVRL decomposition: separate distortion from noise from overall"
**Category**: priorities
**Reliability**: HIGH

### torchaudio-squim-reference-less-quality.md — Candidate C156
**Pattern**: Divide QC labor by estimator kind — keep deterministic meters for loudness and glitch detection (physical quantities) and use learned estimators for perceptual quality; reference-less is not a synonym for heuristic.
**Source excerpt**: "Reference-less ≠ heuristic: learned estimators" / "Keep deterministic meters for loudness/glitch; use learned for perceptual"
**Category**: technique-choice
**Reliability**: HIGH

### mumtaz-ucg-nonintrusive-audio-quality-gru.md — Candidate C157
**Pattern**: For heterogeneous, user-generated content, use a model trained on that content class — a UGC-trained model captures the actual distribution, with stacked-GRU the stated state of the art for non-intrusive UGC scoring.
**Source excerpt**: "UGC-trained model for heterogeneous content" / "Stacked GRU as state of art for non-intrusive UGC"
**Category**: technique-choice
**Reliability**: HIGH

### wolff-ismir-audio-defect-detection-deep-networks.md — Candidate C158
**Pattern**: Check context before calling a defect — the same click can be an artifact or a defect, and the detection domain must match the material (music vs speech), so a verdict without domain match is unreliable.
**Source excerpt**: "Context sensitivity: click may be artifact or defect" / "Domain must match material (music vs speech)"
**Category**: validation-thinking
**Reliability**: HIGH

### zaviska-audio-declipping-survey.md — Candidate C159
**Pattern**: Keep detection distinct from restoration and evaluate with SDR plus perceptual metrics — clipping has a formal taxonomy, so name the clipping class and pick the evaluation metric for the goal before restoring.
**Source excerpt**: "Clipping has formal taxonomy" / "Distinguish detection from restoration"
**Category**: tradeoffs
**Reliability**: HIGH

### mediqctool-automated-broadcast-qc.md — Candidate C160
**Pattern**: Let the territory decide the target — ATSC A/85 vs EBU R 128 differ, so the loudness gate is parameterized by delivery territory; pair freeze and silence checks in the same combined output QC.
**Source excerpt**: "Territory determines target: ATSC A/85 vs EBU R 128" / "Freeze + silence in combined output QC"
**Category**: tradeoffs
**Reliability**: MEDIUM

### venera-pulsar-quasar-automated-qc.md — Candidate C161
**Pattern**: Model commercial-grade QC as binary pass/fail per check — the audio checklist (mute / silence / loudness / peak / clipping / dropout) is a closed set of pass/fail gates rather than graded opinion.
**Source excerpt**: "Commercial QC: binary pass/fail per check" / "Audio checklist: mute/silence/loudness/peak/clipping/dropout"
**Category**: validation-thinking
**Reliability**: MEDIUM

### video-review-os-audio-silence-render-pipeline.md — Candidate C162
**Pattern**: Run a two-pass detect-then-act loop and dial the silence threshold deliberately — the threshold choice is the control knob that decides over-trimming vs under-trimming.
**Source excerpt**: "Silence threshold choice controls over/under-trimming"
**Category**: tradeoffs
**Reliability**: MEDIUM

### remotion-skills-silence-detection.md — Candidate C163
**Pattern**: Derive thresholds from the file's own measurement instead of hard-coding them — adaptive, content-derived thresholds stay valid across material with different noise floors.
**Source excerpt**: "Derive thresholds from file's own measurement" / "Adaptive, content-derived thresholds"
**Category**: technique-choice
**Reliability**: MEDIUM

### auphonic-automated-audio-post-production-service.md — Candidate C164
**Pattern**: Treat filler-word removal as a distinct operation from silence detection, and require reversibility — the workflow must be auditable via cut lists, so every automated decision stays undoable.
**Source excerpt**: "Filler-word removal distinct from silence detection" / "Reversible, auditable workflow with cut lists"
**Category**: priorities
**Reliability**: MEDIUM

---

## E12: output-file-validation

### ebu-qc-platform-0044b-video-freeze.md — Candidate C165
**Pattern**: Use machine-readable QC check catalogues and classify tests as objective or subjective up front — a formal standardized check (freeze, 0044B) is objective and automatable, while subjective tests stay human.
**Source excerpt**: "Machine-readable catalogue of QC checks" / "Distinguish objective vs subjective test categories"
**Category**: validation-thinking
**Reliability**: HIGH

### dpp-quality-control-guidelines.md — Candidate C166
**Pattern**: Layer the validation — automated compliance + measurements + human eyeball + report — and attach a named sign-off owner plus a report artifact to every delivery.
**Source excerpt**: "Layered output validation: automated compliance + measurements + human eyeball + report" / "Named sign-off owner"
**Category**: priorities
**Reliability**: HIGH

### telestream-vidchecker-file-based-qc.md — Candidate C167
**Pattern**: Check the container level before the decoded signal — and define QC as fitness for the intended purpose — with the documented pattern being automated QC plus a human pass.
**Source excerpt**: "Check container level first, then decoded signal" / "Automated QC plus human pass is documented pattern"
**Category**: technique-choice
**Reliability**: MEDIUM

### interra-baton-file-based-qc.md — Candidate C168
**Pattern**: Cross-check declared-versus-actual and ship with pre-defined test plans parameterized per delivery target via compliance profiles — the comparison target changes with the recipient.
**Source excerpt**: "Cross-check declared-vs-actual" / "Parameterise per delivery target via compliance profiles"
**Category**: validation-thinking
**Reliability**: MEDIUM

### tektronix-cerify-automated-qc.md — Candidate C169
**Pattern**: Use a rules engine that decode/verifies and reports pass/fail per check, verifying both syntax and signal — the QC is the guard against transcode integrity failure, so both layers must be checked, trading fast syntax checks against slower full-signal checks.
**Source excerpt**: "Rules engine: decode/verify, report pass/fail per check" / "Verify both syntax and signal"
**Category**: tradeoffs
**Reliability**: HIGH

### dcp-o-matic-verifying-dcps.md — Candidate C170
**Pattern**: Verify plan-vs-output by hash comparison down the chain (CPL → PKL → asset hashes) and grade findings by consequence — Error / Warning / good — before validating the plan XML against its schema.
**Source excerpt**: "Plan-vs-output via hash comparison (CPL → PKL → asset hashes)" / "Grade findings by consequence: Error/Warning/good"
**Category**: validation-thinking
**Reliability**: HIGH

### dcpdoctor-dcp-validator.md — Candidate C171
**Pattern**: Go beyond hashing — cross-reference ASSETMAP/PKL/CPL fully and add identity/consistency checks (e.g. duplicate asset IDs) — and prefer an independent validator over any that shares the producing toolchain.
**Source excerpt**: "Beyond hashing: full cross-referencing of ASSETMAP/PKL/CPL" / "Prefer independent validator"
**Category**: technique-choice
**Reliability**: MEDIUM

### netflix-photon-imf-validation.md — Candidate C172
**Pattern**: Treat the source plan as a machine-readable artifact (CPL) and validate a single version of the finished composition as the unit of validation — open implementations are what make independent validation tooling possible.
**Source excerpt**: "Source plan as machine-readable artifact (CPL)" / "Unit of validation: single version of finished composition"
**Category**: priorities
**Reliability**: HIGH

### rapidpipeline-qc-tools-pixel-comparison.md — Candidate C173
**Pattern**: Diff rendered pairs pixel-by-pixel with controlled comparison variables and let threshold + automated verdict decide the gate — controlling comparison variables is what makes the diff evidence rather than noise.
**Source excerpt**: "Concrete pixel-by-pixel diff of rendered pairs" / "Control comparison variables"
**Category**: validation-thinking
**Reliability**: MEDIUM

### ffprobe-stream-probing.md — Candidate C174
**Pattern**: Run a programmatic probe as the first validation filter — frame count is a first-class query and standard machine-readable output makes the probe the cheap, universal first gate.
**Source excerpt**: "Programmatic probe as first validation filter" / "Frame count as first-class query"
**Category**: priorities
**Reliability**: HIGH

### ffmpeg-framemd5-framehash.md — Candidate C175
**Pattern**: Use per-frame hashing as the comparison primitive and canonicalize before hashing — alignment fields catch timing differences and canonicalization makes hashes comparable at all.
**Source excerpt**: "Per-frame hashing as comparison primitive" / "Canonicalise before hashing"
**Category**: technique-choice
**Reliability**: HIGH

### swgde-ffmpeg-frame-md5-validation.md — Candidate C176
**Pattern**: Validate output-vs-source with a complete reproducible method — a list-diff over duration checks for dropped/duplicated frames, and changing only one variable at a time is what keeps the comparison meaningful.
**Source excerpt**: "List-diff over duration checks for dropped/duplicated frames" / "Change only one variable in comparison"
**Category**: validation-thinking
**Reliability**: HIGH

### qctools-bavc-audiovisual-analytics.md — Candidate C177
**Pattern**: Compute per-frame statistics and plot them against time — named per-frame metrics (PSNRf/MSEf) and the freeze/repetition statistic family turn a visual inspection into a data inspection.
**Source excerpt**: "Compute per-frame statistics, plot against time" / "Freeze/repetition as statistic family"
**Category**: technique-choice
**Reliability**: HIGH

### qube-render-farm-verification.md — Candidate C178
**Pattern**: Verify at frame granularity inside the scheduler and use the job database as the audit log — production-side guarantees are a complement to, not a replacement for, output QC.
**Source excerpt**: "Verify render at frame granularity inside scheduler" / "Production-side guarantees complement output QC"
**Category**: tradeoffs
**Reliability**: MEDIUM

### playpause-animation-internal-qc-pass.md — Candidate C179
**Pattern**: Make QC a distinct phase with named phases and sign-off driven by a deliverable-spec checklist — and use the same tooling for internal QC as for client review so the client gate and the internal gate agree.
**Source excerpt**: "Distinct QC step with phases and sign-off" / "Deliverable-spec checklist"
**Category**: validation-thinking
**Reliability**: LOW-MEDIUM

### ffmpeg-blackdetect-freezedetect-defect-detection-filters.md — Candidate C180
**Pattern**: When building defect detection, prefer composing the two canonical detector primitives (blackdetect + freezedetect) in one scriptable pass over writing a single bespoke check that tries to catch both defect classes.
**Source excerpt**: extraction-E13.md:6 — "- Two canonical detectors in one scriptable tool: blackdetect + freezedetect"
**Category**: technique-choice
**Reliability**: HIGH

### ffmpeg-blackframe-signalstats-mpdecimate-frame-statistics-duplicate-detection.md — Candidate C181
**Pattern**: Keep complementary per-frame statistic primitives separate, choosing each by the specific question it answers, rather than forcing one filter to serve every defect question.
**Source excerpt**: extraction-E13.md:16 — "- Complementary primitives by what each answers"
**Category**: technique-choice
**Reliability**: HIGH

### ebu-qc-0044b-video-freeze-parameterisation.md — Candidate C182
**Pattern**: Treat freeze parameters as an explicit scale trade-off — EBU's 5-frame default vs FFmpeg's 2-second window change what a "freeze" is — so the chosen default must be justified against the material, not accepted implicitly.
**Source excerpt**: extraction-E13.md:26 — "- Default scale is critical trade-off (5 frames vs FFmpeg 2s)"
**Category**: tradeoffs
**Reliability**: HIGH

### ebu-qc-0016b-constant-colour-frames.md — Candidate C183
**Pattern**: Implement "black" detection as a four-way conjunction of conditions (luma, chroma, duration, and structure) rather than a single darkness threshold.
**Source excerpt**: extraction-E13.md:33 — "- Black detection as four-way conjunction"
**Category**: technique-choice
**Reliability**: HIGH

### ebu-qc-0272b-black-frames-report.md — Candidate C184
**Pattern**: Before judging a black frame a failure, classify whether it is intentional (e.g., a deliberate fade) vs unexpected — the verdict depends on intent separation, not on detection alone.
**Source excerpt**: extraction-E13.md:41 — "- Separate intentional from unexpected black before judging"
**Category**: validation-thinking
**Reliability**: HIGH

### ntia-dropped-frame-nr-rr-metric.md — Candidate C185
**Pattern**: Attribute runs of repeated frames to a mechanism (e.g., capture-time duplication vs raw drop) before labelling the run a defect — mechanism attribution precedes the defect verdict.
**Source excerpt**: extraction-E13.md:49 — "- Attribute repeated-frame runs to mechanism before calling defect"
**Category**: priorities
**Reliability**: HIGH

### wang-farid-double-compression-duplication.md — Candidate C186
**Pattern**: Validate a detector against the documented failure modes of its real input class (static scenes, post-processing) before trusting it in production, and disclose those limits in the report.
**Source excerpt**: extraction-E13.md:57 — "- Design against documented failure modes (static scenes, post-processing)"
**Category**: validation-thinking
**Reliability**: HIGH

### swgde-best-practices-digital-video-authentication.md — Candidate C187
**Pattern**: Split the verification goal the way the evidence allows: prove equality exactly where the signal supports it, and detect manipulation heuristically where it does not — never promise exact proof for a heuristic question.
**Source excerpt**: extraction-E13.md:64 — "- Prove equality exactly, detect manipulation heuristically"
**Category**: priorities
**Reliability**: HIGH

### multimedia-forensics-chapter-frame-deletion-duplication.md — Candidate C188
**Pattern**: Detect frame-level manipulation by localising suspicious regions first and then aggregating local evidence into a global verdict, rather than scoring the whole clip at once.
**Source excerpt**: extraction-E13.md:71 — "- Localise-then-aggregate design"
**Category**: technique-choice
**Reliability**: HIGH

### kitware-c3d-frame-drop-detection.md — Candidate C189
**Pattern**: When the pristine source is unavailable, choose a no-reference detection technique that names the fundamental ambiguity explicitly (frame drop vs shot break) instead of presenting one verdict as unambiguous.
**Source excerpt**: extraction-E13.md:78 — "- No-reference detection when source unavailable"
**Category**: technique-choice
**Reliability**: HIGH

### comskip-black-frame-commercial-detection.md — Candidate C190
**Pattern**: Treat detection thresholds as a policy knob that trades false positives against false negatives differently per material class, and state which class the chosen strictness is calibrated for.
**Source excerpt**: extraction-E13.md:88 — "- Calibrate threshold strictness to material class"
**Category**: tradeoffs
**Reliability**: MEDIUM

### autoqc-brightness-black-freeze-thresholds.md — Candidate C191
**Pattern**: Recognise that many "black/freeze" thresholds are product policy rather than scientific truth: the same question has multiple legitimate operationalisations, so the chosen one must be a deliberate product decision.
**Source excerpt**: extraction-E13.md:93 — "- Detection thresholds as product policy, not science"
**Category**: tradeoffs
**Reliability**: MEDIUM

### rapique-ugc-vqa.md — Candidate C192
**Pattern**: Make the accuracy-versus-cost trade-off the explicit design driver when picking a UGC quality predictor, rather than defaulting to the most accurate model.
**Source excerpt**: extraction-E14.md:6 — "- Accuracy-vs-cost trade-off as design driver"
**Category**: tradeoffs
**Reliability**: HIGH

### brisque-nr-iqa.md — Candidate C193
**Pattern**: Choose a no-reference metric that deliberately constrains itself to distortion-genericity (any distortion, no training on specific distortions) when the defect class is unknown in advance.
**Source excerpt**: extraction-E14.md:14 — "- Distortion-genericity as deliberate constraint"
**Category**: technique-choice
**Reliability**: HIGH

### ssim-structural-similarity.md — Candidate C194
**Pattern**: Given a full reference, prioritise structural comparison over raw pixel difference when judging quality — pixel-distance metrics misjudge structure-preserving changes.
**Source excerpt**: extraction-E14.md:22 — "- Reference-choice priority: structural comparison over pixel difference"
**Category**: priorities
**Reliability**: HIGH

### msssim-multiscale-structural-similarity.md — Candidate C195
**Pattern**: Re-validate a metric's applicability per operation class learned from the literature — e.g., MS-SSIM is known to rank super-resolution content poorly — before using it in that class.
**Source excerpt**: extraction-E14.md:30 — "- Caveat: MS-SSIM performs poorly on SR content"
**Category**: validation-thinking
**Reliability**: HIGH

### vif-visual-information-fidelity.md — Candidate C196
**Pattern**: Weigh production-scale validation evidence (a metric proven in deployed pipelines such as Netflix) above theoretical appeal when selecting a quality metric.
**Source excerpt**: extraction-E14.md:36 — "- Production-scale proof (Netflix) as strongest evidence"
**Category**: validation-thinking
**Reliability**: HIGH

### netflix-vmaf-techblog.md — Candidate C197
**Pattern**: Justify metric investment by the economics of scale (human review does not scale), then accept a de-facto standard even where it is known-wrong, as the price of comparability.
**Source excerpt**: extraction-E14.md:42 — "- Why metrics exist: economics (human review doesn't scale)"
**Category**: priorities
**Reliability**: HIGH

### msu-codec-metric-comparison.md — Candidate C198
**Pattern**: Validate any metric choice by independently confirming it with a second source, and read relative metric orderings (VMAF > MS-SSIM > SSIM > VIF > PSNR) only as ordinal guidance, never as absolute numbers.
**Source excerpt**: extraction-E14.md:50 — "- Independent confirmation as validation method"
**Category**: validation-thinking
**Reliability**: HIGH

### vqeg-frtv2.md — Candidate C199
**Pattern**: Pre-approve a metric through a formal validation programme and re-run the validation whenever the operating conditions change — a stale validation certificate does not keep on covering new conditions.
**Source excerpt**: extraction-E14.md:58 — "- Validation must be re-run as conditions change"
**Category**: validation-thinking
**Reliability**: HIGH

### ntia-vqm.md — Candidate C200
**Pattern**: Anchor credibility in an external standard by embedding the metric's method in it and disclosing known limitations, so the metric carries the standard's authority rather than its own claims.
**Source excerpt**: extraction-E14.md:64 — "- Standards-embedding as credibility strategy"
**Category**: priorities
**Reliability**: HIGH

### niqe.md — Candidate C201
**Pattern**: When no reference or training data exists, select a zero-training, opinion-unaware metric and monitor deviation-from-naturalness as the quality signal instead of error-to-reference.
**Source excerpt**: extraction-E14.md:71 — "- Zero-training blindness as design goal"
**Category**: technique-choice
**Reliability**: HIGH

### ffmpeg-quality-filters.md — Candidate C202
**Pattern**: Prefer zero-install built-in filters for routine quality checks, choosing the cheapest tier that answers the question and upgrading to fused/metric-tier only when the cheap tier is insufficient.
**Source excerpt**: extraction-E14.md:77 — "- Zero-install technique choice"
**Category**: technique-choice
**Reliability**: HIGH

### video-dev-vmaf-psnr-tutorial.md — Candidate C203
**Pattern**: Treat alignment as a test precondition checklist: verify frame/colour/offset match before trusting any VMAF or PSNR number, since misaligned inputs invalidate the metric before it runs.
**Source excerpt**: extraction-E14.md:85 — "- Alignment preconditions as test checklist"
**Category**: validation-thinking
**Reliability**: HIGH

### ffmpeg-quality-metrics-slhck.md — Candidate C204
**Pattern**: Select the quality model per scenario (1080p vs phone vs 4K) using a scenario-based matrix — no one model best fits every delivery target, so model choice is a real decision to make and record.
**Source excerpt**: extraction-E14.md:92 — "- Scenario-based model selection matrix"
**Category**: priorities
**Reliability**: HIGH

### netflix-vmaf-github-libvmaf.md — Candidate C205
**Pattern**: Treat timestamp/offset alignment as a first-class bug source: when a metric delta looks wrong, suspect misalignment before suspecting the content, and make alignment checkable in the tooling.
**Source excerpt**: extraction-E14.md:99 — "- Timestamp-alignment as named bug source"
**Category**: validation-thinking
**Reliability**: HIGH

### piq-pytorch-image-quality.md — Candidate C206
**Pattern**: Choose metrics that match the surrounding ecosystem (framework-native, with metrics usable as differentiable losses) so the same implementation serves both evaluation and training without a second toolchain.
**Source excerpt**: extraction-E14.md:105 — "- Ecosystem-consistency technique choice"
**Category**: technique-choice
**Reliability**: MEDIUM

### scikit-image-metrics.md — Candidate C207
**Pattern**: Run standard metrics as zero-footprint programmatic checks, but heed vendor-independent caveats (e.g., against MSE) before restating them in a report — a caveat from an unrelated source is stronger confirmation.
**Source excerpt**: extraction-E14.md:112 — "- MSE caveat from independent vendor"
**Category**: validation-thinking
**Reliability**: HIGH

### hevc-transcoding-quality-loss.md — Candidate C208
**Pattern**: Model generation as a quality ceiling: treat the first encode of a master as best quality and prioritise never re-encoding from an already-encoded file, because each generation costs visible quality.
**Source excerpt**: extraction-E14.md:118 — "- Never re-encode from already-encoded file"
**Category**: priorities
**Reliability**: HIGH

### aim2024-sr-qa-challenge.md — Candidate C209
**Pattern**: Choose the metric by operation class, and when judging super-resolution results weigh perceptual plausibility against pixel-matching the ground truth as competing goals rather than assuming one objective is right.
**Source excerpt**: extraction-E14.md:124 — "- Plausibility vs pixel-matching for SR"
**Category**: tradeoffs
**Reliability**: HIGH

### erqa-sr-quality.md — Candidate C210
**Pattern**: Validate metrics per operation class: the same metric can be valid for one operation and invalid for another, so run validation separately for each operation class the pipeline supports.
**Source excerpt**: extraction-E14.md:130 — "- Validate per operation class"
**Category**: validation-thinking
**Reliability**: HIGH

### vmafba-banding.md — Candidate C211
**Pattern**: Augment a fused metric with an artifact-class-specific sub-metric when one defect class (e.g., banding via CAMBI) is invisible to the core metric — fused coverage alone is not enough for every artifact.
**Source excerpt**: extraction-E14.md:135 — "- Artifact-class augmentation of fused metric"
**Category**: technique-choice
**Reliability**: HIGH

### tektronix-scott-qc-workflows.md — Candidate C212
**Pattern**: Split the QC workflow so automated tools do the exhaustive pass and the human reserves effort for the verdict, accepting this division of labour as the cost-effective trade-off.
**Source excerpt**: extraction-E15.md:8 — "- Human-vs-automated trade-off: automate exhaustive pass, human for verdict"
**Category**: tradeoffs
**Reliability**: MEDIUM-HIGH

### google-movies-tv-qc-standards.md — Candidate C213
**Pattern**: Guard content quality at the source by prioritising delivery from the highest-quality master — QC can only protect what the master contains, so master quality is the first priority.
**Source excerpt**: extraction-E15.md:18 — "- Content-quality guard: deliver from highest quality master"
**Category**: priorities
**Reliability**: HIGH

### itu-t-p1203-integral-quality-modules.md — Candidate C214
**Pattern**: Build a quality estimator by separating per-signal estimators (audio and video independently) and then fusing at the integration layer, so the fusion input is clean sub-models rather than entangled features.
**Source excerpt**: extraction-E15.md:24 — "- Separation-then-fuse: audio/video estimated independently"
**Category**: technique-choice
**Reliability**: HIGH

### cover-comprehensive-video-quality-evaluator.md — Candidate C215
**Pattern**: Require a fused verdict to be decomposable back into its contributing specialists, so a bad overall score can be diagnosed — an aggregate number you cannot decompose is a validation dead end.
**Source excerpt**: extraction-E15.md:31 — "- Fused verdict must be decomposable (diagnosable)"
**Category**: validation-thinking
**Reliability**: HIGH

### ebu-tech-3363-qc-test-definitions.md — Candidate C216
**Pattern**: Standardise QC as a catalogue of named, parameterized checks and treat the report as a first-class artifact with a defined schema — unnamed ad-hoc checks cannot be compared across runs.
**Source excerpt**: extraction-E15.md:37 — "- Standardize QC as catalogue of named, parameterized checks"
**Category**: priorities
**Reliability**: HIGH

### twelvelabs-qc-node.md — Candidate C217
**Pattern**: Reject one monolithic "is this good?" question; design the failure model to be granular so the verdict says WHERE (which clip/time range) it fails, and emit machine-readable timestamped verdicts.
**Source excerpt**: extraction-E15.md:46 — "- Failure model is granular: say WHERE the clip fails"
**Category**: technique-choice
**Reliability**: MEDIUM

### sonarqube-quality-gates.md — Candidate C218
**Pattern**: Shape review as a gate with a contract: define what the gate evaluates, evaluate on the changed period rather than the whole history, and document the defaults as opinionated policy.
**Source excerpt**: extraction-E15.md:53 — "- Evaluate on \"new code\" period"
**Category**: priorities
**Reliability**: HIGH

### fast-vqa-fragment-sampling.md — Candidate C219
**Pattern**: Choose efficient sampling that preserves fidelity — grid mini-patch sampling at native resolution — over naive resize/crop shortcuts that discard exactly the texture quality you are rating.
**Source excerpt**: extraction-E15.md:60 — "- Grid Mini-patch Sampling at RAW resolution"
**Category**: technique-choice
**Reliability**: HIGH

### learning-where-to-cut-huang.md — Candidate C220
**Pattern**: Spend detection effort at cut/transition moments and relax it on static shots — the review signal concentrates at transitions, so resource allocation should follow the signal.
**Source excerpt**: extraction-E15.md:67 — "- Dense checking at transitions, lighter on static shots"
**Category**: priorities
**Reliability**: HIGH

### pinson-sequence-selection-vpqm2013.md — Candidate C221
**Pattern**: Treat the choice of what to sample as decisive for the verdict and run the selection on the device under test itself — sampling decisions and test-bed conditions are part of the measurement, not a side channel.
**Source excerpt**: extraction-E15.md:73 — "- Whether you sample is decisive for verdict"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### q-align-discrete-text-levels.md — Candidate C222
**Pattern**: Collect judgements on discrete named levels rather than numeric scores, and treat the teaching format (the shared judgment syllabus) as a design decision that unifies otherwise incomparable tasks.
**Source excerpt**: extraction-E15.md:80 — "- Discrete named levels beat numeric scores"
**Category**: technique-choice
**Reliability**: HIGH

### g-eval-cot-form-filling.md — Candidate C223
**Pattern**: Structure the verdict as reasoning first and a machine-extractable form second, so the chain-of-thought justifies the final field values and the output remains parseable by tooling.
**Source excerpt**: extraction-E15.md:87 — "- Structured-verdict: CoT first, form fill second"
**Category**: technique-choice
**Reliability**: HIGH

### prometheus-rubric-evaluator.md — Candidate C224
**Pattern**: Privilege rubric conditioning over raw model size when building an evaluator — conditioning materials contribute more to verdict quality than swapping in a larger model.
**Source excerpt**: extraction-E15.md:96 — "- Conditioning materials matter more than model size"
**Category**: priorities
**Reliability**: HIGH

### videojudge-video-understanding-judge.md — Candidate C225
**Pattern**: Trade model scale for task fitness: a small, tuned judge beats a larger frontier model on video understanding, when the smaller judge is trained on the specific judging task.
**Source excerpt**: extraction-E15.md:102 — "- Small tuned judge beats larger frontier judges"
**Category**: tradeoffs
**Reliability**: HIGH-MEDIUM

### judgelm-judge-bias-mitigation.md — Candidate C226
**Pattern**: Name the validator's failure modes (position, knowledge, format bias) and attach a concrete mitigation to each before trusting its verdicts — an unnamed bias cannot be mitigated or audited.
**Source excerpt**: extraction-E15.md:108 — "- Name validator failure modes: position, knowledge, format bias"
**Category**: validation-thinking
**Reliability**: HIGH

### judging-the-judges-debiasing.md — Candidate C227
**Pattern**: Treat presentation/format as a first-order source of bias in LLM judges, budget an explicit debiasing stage, and re-measure bias when the generation model changes since verbosity bias is model-dependent.
**Source excerpt**: extraction-E15.md:116 — "- Presentation/format is first-order bias"
**Category**: validation-thinking
**Reliability**: HIGH

### llm-as-a-judge-survey.md — Candidate C228
**Pattern**: Build the judge as reliability engineering: the judge itself must be meta-evaluated, and standardisation of judging is itself part of achieving reliability — validation applies to the validator recursively.
**Source excerpt**: extraction-E15.md:123 — "- Judge must itself be meta-evaluated"
**Category**: validation-thinking
**Reliability**: HIGH

### evaluation-agent-open-evaluator.md — Candidate C229
**Pattern**: Contract evaluator output as reasons-plus-trends, not just a number, so every verdict carries the explanation needed to validate or challenge it after the fact.
**Source excerpt**: extraction-E15.md:130 — "- Explainability contract: reasons + trends"
**Category**: validation-thinking
**Reliability**: HIGH

### tdve-assessor-video-editing-qa.md — Candidate C230
**Pattern**: Judge edited video on a three-dimension rubric (quality, alignment, structural consistency) and integrate spatial with temporal features, so the verdict covers what an edit must preserve rather than a single aspect.
**Source excerpt**: extraction-E15.md:135 — "- Three-dimension rubric: quality, alignment, structural consistency"
**Category**: priorities
**Reliability**: HIGH

### vqascore-alignment-metric.md — Candidate C231
**Pattern**: For alignment specifically, prefer the cheap deterministic yes/no VQA grounding signal over full descriptive judging, accepting the coarser granularity in exchange for low cost and determinism.
**Source excerpt**: extraction-E15.md:142 — "- Cheap alignment signal: yes/no VQA grounding question"
**Category**: tradeoffs
**Reliability**: HIGH

### tarsier2-video-description.md — Candidate C232
**Pattern**: Treat the description stage as the ceiling for everything downstream: a specialist describer that feeds parsing means downstream judge quality cannot exceed what the description captured, so description quality is the priority.
**Source excerpt**: extraction-E15.md:150 — "- Description sets quality ceiling for downstream judge"
**Category**: priorities
**Reliability**: HIGH

### audirector-critic-loop-audio.md — Candidate C233
**Pattern**: Run the critic during the production loop, not only after it, and treat human-guided refinement as the recovery path when the critic flags a failure mid-loop.
**Source excerpt**: extraction-E15.md:157 — "- Critic audits during loop, not only at end"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### dream-agentic-evaluation.md — Candidate C234
**Pattern**: Guard against the "mirage of synthesis" failure — rewarding fluent but ungrounded synthesis — by making the judge check the artifact against the source material rather than rewarding polished invention.
**Source excerpt**: extraction-E15.md:164 — "- \"Mirage of Synthesis\" failure: rewarding ungrounded synthesis"
**Category**: validation-thinking
**Reliability**: HIGH

### directorbench-multi-agent-eval.md — Candidate C235
**Pattern**: Emit structured diagnostic verdicts (per-dimension findings) instead of a single score, so the evaluator reports what failed where — a lone number hides the diagnosable structure of the result.
**Source excerpt**: extraction-E15.md:170 — "- Structured diagnostic verdicts beat single scores"
**Category**: priorities
**Reliability**: HIGH-MEDIUM

### direct-claw-implementation.md — Candidate C236
**Pattern**: Treat the validator as a loop that wraps the editing process, not a one-shot gate, and document the failure mode of rigid constraints so later implementations do not repeat it.
**Source excerpt**: extraction-E15.md:177 — "- Validator is loop, not gate"
**Category**: priorities
**Reliability**: HIGH

### cutclaw-validate-before-render.md — Candidate C237
**Pattern**: Validate the cut before rendering rather than after — the validate-before-render ordering is a shared industry pattern, giving feedback at the cheap, reversible stage of the pipeline.
**Source excerpt**: extraction-E15.md:184 — "- Validate-before-render is shared industry pattern"
**Category**: technique-choice
**Reliability**: HIGH

### video-llm-hallucination-survey.md — Candidate C238
**Pattern**: Assume the validator itself is a hallucination risk rooted in limited temporal representation, and expect misjudgements where frames are sparse — sparse-frame verdicts need extra scrutiny.
**Source excerpt**: extraction-E15.md:191 — "- Validator itself is hallucination risk"
**Category**: validation-thinking
**Reliability**: HIGH

### vmram95-mcp-video.md — Candidate C239
**Pattern**: Expose video to agents through a canonical tool schema (get_video_info + extract_frames) with path-based input and structured output, using time-range parameters as the segmentation mechanism.
**Source excerpt**: extraction-E16.md:6 — "- Canonical tool schema: get_video_info + extract_frames"
**Category**: technique-choice
**Reliability**: MEDIUM-HIGH

### kitdevua-video-vision-mcp.md — Candidate C240
**Pattern**: Balance two tooling tiers — cheap local conversion vs native VLM understanding — and use a hybrid probe-then-escalate strategy so the heavy model is invoked only when the local tier cannot answer.
**Source excerpt**: extraction-E16.md:13 — "- Two-tier tool design: local conversion vs native VLM"
**Category**: tradeoffs
**Reliability**: MEDIUM

### video-creator-ffmpeg-mcp.md — Candidate C241
**Pattern**: Reuse the full editing tool surface (trim, concat, overlay, extract) as MCP tools with a documented positional overlay contract and configurable frame extraction, instead of inventing a parallel editing API.
**Source excerpt**: extraction-E16.md:19 — "- Full editing tool surface already built as MCP tools"
**Category**: technique-choice
**Reliability**: MEDIUM-HIGH

### noahworkman-mcp-ffmpeg.md — Candidate C242
**Pattern**: Wrap ffmpeg in a typed-JSON, QC-grade contract with render-ready validation as a tool-side feature, so the tool pre-verifies its output rather than shipping raw unvalidated results to the agent.
**Source excerpt**: extraction-E16.md:27 — "- Render-ready validation as tool-side feature"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### gamhoi-mcp-ffmpeg-tools.md — Candidate C243
**Pattern**: Keep screenshot/thumbnail extraction as a distinct primitive and expose ffprobe itself as a tool, so metadata inspection is a first-class call rather than a hidden side effect of another tool.
**Source excerpt**: extraction-E16.md:33 — "- Screenshot/thumbnail as distinct primitive"
**Category**: technique-choice
**Reliability**: MEDIUM

### mcp-ffmpeg-ecosystem.md — Candidate C244
**Pattern**: Recognise that the ffmpeg-over-MCP niche is saturated (4+ servers), so differentiation must come from feature range mapped to pipeline phases rather than from building yet another generic ffmpeg wrapper.
**Source excerpt**: extraction-E16.md:39 — "- ffmpeg-over-MCP idea is saturated (4+ servers)"
**Category**: tradeoffs
**Reliability**: MEDIUM

### gemini-video-understanding-agentic-2026.md — Candidate C245
**Pattern**: Let pricing drive where segmentation happens in agentic video understanding — the provider's chunking interface is both prebuilt and negotiable, and cost decides how coarsely you chunk.
**Source excerpt**: extraction-E16.md:48 — "- Pricing drives where segmentation happens"
**Category**: tradeoffs
**Reliability**: HIGH

### deep-video-discovery-clip-database.md — Candidate C246
**Pattern**: Chunk once into a multi-granularity database and answer through a three-tier tool ladder (browse → retrieve → inspect), letting the workflow emerge from tool use rather than being predefined.
**Source excerpt**: extraction-E16.md:54 — "- Three-tier tool ladder: browse → retrieve → inspect"
**Category**: technique-choice
**Reliability**: HIGH

### agentic-video-intelligence-avi.md — Candidate C247
**Pattern**: Split tools by retrieval intent — a Retrieve tool to fetch known content and a Perceive tool to observe — with the VLM kept as a critical fallback when the retriever misses.
**Source excerpt**: extraction-E16.md:60 — "- Retrieve vs Perceive tool split"
**Category**: technique-choice
**Reliability**: MEDIUM-HIGH

### avp-active-video-perception.md — Candidate C248
**Pattern**: Spend perception budget only where needed — don't caption everything upfront — and accept a modest accuracy cost (e.g., +5.7% vs full passes) for a large inference-time saving (18.4%) as worthwhile.
**Source excerpt**: extraction-E16.md:70 — "- Cost numbers: +5.7% accuracy at 18.4% inference time"
**Category**: tradeoffs
**Reliability**: HIGH

### egagent-entity-scene-graph.md — Candidate C249
**Pattern**: Use a multi-source retriever (visual + audio + entity graph) with an entity scene graph as the structured memory, so retrieval draws on several modalities instead of a single embedding.
**Source excerpt**: extraction-E16.md:76 — "- Entity scene graph as structured memory"
**Category**: technique-choice
**Reliability**: MEDIUM

### videodeepresearch-text-lrm-toolkit.md — Candidate C250
**Pattern**: Keep the reasoner text-only and let tools do the seeing — the context-window constraint is the reason to delegate perception to tools rather than push everything into the planning model.
**Source excerpt**: extraction-E16.md:82 — "- Context-window constraint as reason for tools"
**Category**: tradeoffs
**Reliability**: MEDIUM-HIGH

### mcp-tools-architecture.md — Candidate C251
**Pattern**: Register a vision tool once and share it across many agents — one shared tool defers the cost of maintenance and calibration to a single definition, and many consumers reuse it.
**Source excerpt**: extraction-E16.md:88 — "- One vision tool, many agents"
**Category**: priorities
**Reliability**: HIGH

### openai-agents-sdk-tools.md — Candidate C252
**Pattern**: Choose between the two sharing archetypes — agents-as-tools versus handoffs — explicitly, since they trade control transfer granularity against each other; MCP stays a first-class tool source in both.
**Source excerpt**: extraction-E16.md:94 — "- Two share archetypes: agents-as-tools vs handoffs"
**Category**: tradeoffs
**Reliability**: MEDIUM-HIGH

### langgraph-toolnode-shared-tools.md — Candidate C253
**Pattern**: Make a validation stage a built-in node of the tool graph (ValidationNode), so every tool call route passes through an explicit validation checkpoint rather than validating ad hoc.
**Source excerpt**: extraction-E16.md:104 — "- ValidationNode as built-in stage"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### crewai-tools-docs.md — Candidate C254
**Pattern**: Define each tool once as a named function with a description and let many consumers reuse it, bundling related tools into toolkits to keep the surface organised.
**Source excerpt**: extraction-E16.md:110 — "- One definition, many consumers"
**Category**: priorities
**Reliability**: MEDIUM

### videoagent2-uncertainty-cot.md — Candidate C255
**Pattern**: Account for tool noise as a known failure mode and make the reasoning uncertainty-aware — the LLM reasons while tools see, so uncertainty over noisy tool outputs must enter the chain-of-thought.
**Source excerpt**: extraction-E16.md:117 — "- Tool noise as known failure mode"
**Category**: validation-thinking
**Reliability**: HIGH

### morevqa-modular-reasoning.md — Candidate C256
**Pattern**: Compose reasoning as VLM-as-module with an LLM-as-composer across interpretable stages, using external memory as a first-class connector rather than threading everything through one model.
**Source excerpt**: extraction-E16.md:123 — "- VLM-as-module, LLM-as-composer"
**Category**: technique-choice
**Reliability**: HIGH

### vript-video-is-worth-thousands.md — Candidate C257
**Pattern**: Give the description tool a contract (script + shot types + camera movements) because descriptions feed everything downstream — a structured description contract makes downstream consumers buildable.
**Source excerpt**: extraction-E16.md:130 — "- Description tool contract: script + shot types + camera movements"
**Category**: technique-choice
**Reliability**: MEDIUM-HIGH

### lenswalk-reason-scheduled-observation.md — Candidate C258
**Pattern**: Parameterize the observation itself and assign explicit roles to tool calls (scan, focus, stitch), so different calls do different jobs in a scheduled observation over long content.
**Source excerpt**: extraction-E16.md:138 — "- Roles in tool call: scan, focus, stitch"
**Category**: technique-choice
**Reliability**: MEDIUM

### groundvqa-temporal-grounding.md — Candidate C259
**Pattern**: For long video, get the location before the answer — ground "where" first, then answer — and expose it as a single "where + what" tool-call contract rather than two disconnected calls.
**Source excerpt**: extraction-E16.md:144 — "- Location-before-answer for long video"
**Category**: priorities
**Reliability**: MEDIUM

### videowebarena-benchmark.md — Candidate C260
**Pattern**: Judge your own agent honestly against a human baseline (e.g., 13.3% vs 73.9%) and report the gap, treating any apparent tutorial effect on long-context performance as suspect rather than as progress.
**Source excerpt**: extraction-E16.md:149 — "- Honest baseline: 13.3% vs 73.9% human"
**Category**: validation-thinking
**Reliability**: HIGH

### self-rag-reflection.md — Candidate C261
**Pattern**: Thread explicit critique tokens through the generation as a validation chain, and make the trigger inspectable (visible in the output) so when retrieval fired can be audited post hoc.
**Source excerpt**: extraction-E17.md:9 — "- Critique tokens as validation chain"
**Category**: validation-thinking
**Reliability**: HIGH

### flare-active-retrieval.md — Candidate C262
**Pattern**: Use a threshold trigger for retrieval because it is the most auditable policy, and separate the decision into whether to retrieve and what to retrieve rather than folding them together.
**Source excerpt**: extraction-E17.md:14 — "- Threshold trigger is most auditable"
**Category**: priorities
**Reliability**: HIGH

### dragin-trigger-retrieval.md — Candidate C263
**Pattern**: Set an explicit efficiency budget for triggering retrieval, since a more sophisticated multivariate trigger costs more and must buy back enough accuracy to justify itself.
**Source excerpt**: extraction-E17.md:23 — "- Efficiency budget"
**Category**: tradeoffs
**Reliability**: MEDIUM-HIGH

### seakr-self-aware-retrieval.md — Candidate C264
**Pattern**: Prefer internal-state signals (what the model knows) over output heuristics as the trigger source — the internal estimate is the earlier and more direct evidence that a lookup is needed.
**Source excerpt**: extraction-E17.md:28 — "- Trigger source matters: internal states beat outputs"
**Category**: priorities
**Reliability**: MEDIUM-HIGH

### crag-corrective-retrieval.md — Candidate C265
**Pattern**: Grade the lookup itself with a tri-state verdict and contract a fallback into the pipeline — a single confidence score is not enough; say explicitly correct/incorrect/ambiguous and route each.
**Source excerpt**: extraction-E17.md:36 — "- Grade the lookup itself"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### toolformer-tool-calls.md — Candidate C266
**Pattern**: Let tool call behaviour be learned (kept only if it demonstrably reduces downstream perplexity) rather than hand-written, then layer the learned decision over simpler deterministic rules.
**Source excerpt**: extraction-E17.md:42 — "- Learned trigger vs hand-written rule"
**Category**: technique-choice
**Reliability**: HIGH

### semantic-entropy-uncertainty.md — Candidate C267
**Pattern**: Measure answer trustworthiness per question by comparing meanings rather than surface strings (semantic clustering of generations), accepting the compute cost of sampling as the price of meaning-level estimation.
**Source excerpt**: extraction-E17.md:50 — "- Meaning-compare, not string-compare"
**Category**: technique-choice
**Reliability**: HIGH

### kadavath-self-evaluation.md — Candidate C268
**Pattern**: Read a model's self-reported correctness (P(True)) as a promising but calibration-limited signal: check calibration empirically before treating self-evaluation as a trustworthy trigger.
**Source excerpt**: extraction-E17.md:58 — "- Calibration caveat"
**Category**: validation-thinking
**Reliability**: HIGH

### gruninger-fox-competency-questions.md — Candidate C269
**Pattern**: Treat answerability as a contract with the knowledge source: define competency questions up front and drive both evaluation and development from them, so "can this be answered" is checkable rather than a matter of taste.
**Source excerpt**: extraction-E17.md:63 — "- Answerability is a contract, not a judgment"
**Category**: priorities
**Reliability**: HIGH

### gruninger-fox-ontology-methodology.md — Candidate C270
**Pattern**: Take completeness as an acceptance criterion, not a hoped-for property: run through an informal-to-formal pipeline and only claim adequacy when a formal specification satisfies every competency question.
**Source excerpt**: extraction-E17.md:72 — "- Completeness as acceptance criterion"
**Category**: validation-thinking
**Reliability**: HIGH

### competency-questions-survey.md — Candidate C271
**Pattern**: Use competency questions twice — as specification and as the coverage test — but treat uneven or casual use of CQs in the field as a warning that the spec may not actually cover the answers.
**Source excerpt**: extraction-E17.md:78 — "- Dual role of CQs: spec + coverage test"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### squad20-abstention.md — Candidate C272
**Pattern**: Measure abstention as a first-class capability (a defined output for "cannot answer"), and note that adversarial unanswerability is the hard case where refusal must not degrade into guessing.
**Source excerpt**: extraction-E17.md:84 — "- Abstention is measurable capability"
**Category**: validation-thinking
**Reliability**: HIGH

### migres-missing-information.md — Candidate C273
**Pattern**: Contract a two-output response (answer OR missing-info) and let the trigger→query loop close organically: when missing-info fires, that output itself is the trigger for the next lookup.
**Source excerpt**: extraction-E17.md:91 — "- Two-output contract: answer or missing info"
**Category**: technique-choice
**Reliability**: MEDIUM-HIGH

### yin-selfaware-unanswerable.md — Candidate C274
**Pattern**: Model unanswerability as a taxonomy, not a single category, and treat a model's self-knowledge as real but bounded — use the know/unknow quadrant vocabulary to say exactly which kind of unknown is at play.
**Source excerpt**: extraction-E17.md:99 — "- Self-knowledge is real but bounded"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### evaluating-ontologies-competency-questions.md — Candidate C275
**Pattern**: Turn competency questions into executable tests, running them as a coverage suite so the ontology's concrete gaps surface as failing checks rather than as unexamined assumptions.
**Source excerpt**: extraction-E17.md:105 — "- CQs become executable tests"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### adaptive-rag-complexity.md — Candidate C276
**Pattern**: Treat retrieval effort as a routing decision: route easy questions past retrieval and vary the number of lookups by complexity, saving cost on simple cases while keeping coverage on hard ones.
**Source excerpt**: extraction-E17.md:111 — "- Retrieval effort is routing decision"
**Category**: tradeoffs
**Reliability**: MEDIUM-HIGH

### mallen-parametric-nonparametric.md — Candidate C277
**Pattern**: Treat lookups as a cost to minimise, justified by evidence (e.g., sparse entities have little parametric knowledge), so selective lookup is an evidence-backed allocation rather than a blanket policy.
**Source excerpt**: extraction-E17.md:120 — "- Lookups are cost to minimize"
**Category**: tradeoffs
**Reliability**: HIGH

### skr-self-knowledge-retrieval.md — Candidate C278
**Pattern**: Prefer the simplest workable trigger policy over blind routing policies, and keep the gate output checkable — complexity only pays when it beats a simpler policy, not for its own sake.
**Source excerpt**: extraction-E17.md:125 — "- Simplicity beats blind policies"
**Category**: priorities
**Reliability**: MEDIUM-HIGH

### mba-rag-bandit.md — Candidate C279
**Pattern**: Learn the retrieval-needed decision from feedback rather than hand rules, because reward feedback makes "necessary" operationally measurable — and verify a smaller router model is sufficient before scaling up.
**Source excerpt**: extraction-E17.md:133 — "- Reward makes \"necessary\" measurable"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### adaptive-retrieval-uncertainty-zoo.md — Candidate C280
**Pattern**: Classify the retrieval scheme into one-shot / iterative / adaptive first — the scheme choice is a technique decision distinct from what a specific retrieval call retrieves.
**Source excerpt**: extraction-E17.md:139 — "- Three-way split: one-shot / iterative / adaptive"
**Category**: technique-choice
**Reliability**: MEDIUM

### llms-do-not-know-unknowns.md — Candidate C281
**Pattern**: Treat a model's self-knowledge numbers as inflated and anchor the trigger externally — self-reported gating is task-dependent and cannot stand alone as the gate.
**Source excerpt**: extraction-E17.md:145 — "- Self-knowledge numbers are inflated"
**Category**: validation-thinking
**Reliability**: MEDIUM

### kalai-vempala-calibrated-hallucinate.md — Candidate C282
**Pattern**: Assume self-knowledge cannot be a complete gate: because some lookups are guaranteed necessary by theory, the gate must be external rather than purely internal confidence.
**Source excerpt**: extraction-E17.md:153 — "- Self-knowledge cannot be complete gate"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### slimplm-proxy-retrieval.md — Candidate C283
**Pattern**: Trade a strong gate for a weak proxy model that decides where to look mid-flow, accepting coarser routing in exchange for cheap, always-on gating.
**Source excerpt**: extraction-E17.md:159 — "- Weak proxy model decides where to look"
**Category**: tradeoffs
**Reliability**: MEDIUM

### mt-infoseek-information-seeking.md — Candidate C284
**Pattern**: Reserve a decision for "lookup vs ask" itself, not just which lookup to run — when to seek information externally is a choice the agent should make, guided by how underspecified the question is.
**Source excerpt**: extraction-E17.md:165 — "- Lookup vs ask is itself a decision"
**Category**: priorities
**Reliability**: MEDIUM

### clip-openai-zero-shot-vision.md — Candidate C285
**Pattern**: Use a zero-shot interface for re-purposing (coarse local classification) because it is cheap and robust at coarse granularity, but re-check the trade-off at fine granularity where it is known to be unreliable.
**Source excerpt**: extraction-E18.md:7 — "- Cost/benefit calibration: cheap/robust at coarse, unreliable at fine"
**Category**: tradeoffs
**Reliability**: HIGH

### google-video-intelligence-vision-api.md — Candidate C286
**Pattern**: Ask for analysis at multiple granularities — segment, shot, frame — so the level of answer matches the question, accepting managed-service constraints in exchange for the multi-level interface.
**Source excerpt**: extraction-E18.md:13 — "- Multi-level granularity: segment → shot → frame"
**Category**: priorities
**Reliability**: HIGH

### itu-r-bt500-subjective-assessment.md — Candidate C287
**Pattern**: Only treat a subjective result as valid under controlled-viewing and defined-scale preconditions; substitute an existing standard method only when the judgment type matches the method's ladder.
**Source excerpt**: extraction-E18.md:22 — "- Validation preconditions: controlled viewing + defined scales"
**Category**: validation-thinking
**Reliability**: HIGH

### itu-t-p910-subjective-assessment-multimedia.md — Candidate C288
**Pattern**: Engineer the subject side (viewers, instruction, task environment) as a first-class decision rather than an afterthought — the quality of subjective measurement depends on subject-side design.
**Source excerpt**: extraction-E18.md:28 — "- Subject-side engineering as first-class decision"
**Category**: priorities
**Reliability**: HIGH

### ntia-subjective-testing-standards.md — Candidate C289
**Pattern**: Accept a small panel (tens of viewers and clips) as statistically sufficient when running subjective tests, trading panel size against cost while keeping the comparability caveat that raw scores must be transformed across studies.
**Source excerpt**: extraction-E18.md:35 — "- Scale-setting: tens of viewers and clips sufficient"
**Category**: tradeoffs
**Reliability**: HIGH

### test-screening-practice.md — Candidate C290
**Pattern**: Prioritise fresh-eyes review as a structural necessity, weigh patterns over single incidents, and balance editorial authority so feedback informs but never overrules the edit decision.
**Source excerpt**: extraction-E18.md:41 — "- Fresh-eyes principle as structural necessity"
**Category**: priorities
**Reliability**: MEDIUM

### video-llava-unified-vision-language.md — Candidate C291
**Pattern**: Use a single unified model for both images and video so one representation serves all modalities, running locally at 7B scale instead of cloud-bound — and validate by benchmark deltas.
**Source excerpt**: extraction-E18.md:49 — "- Unified representation: one model for images AND video"
**Category**: technique-choice
**Reliability**: HIGH
