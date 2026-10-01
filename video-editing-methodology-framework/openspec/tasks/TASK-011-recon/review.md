# TASK-011-RECON — Pattern Review (Stage R1)

| Section | KEEP | REWORK | DROP |
|---|---|---|---|
| Priorities | 58 | 3 | 0 |
| Tradeoffs | 53 | 0 | 0 |
| Technique Choice | 83 | 7 | 0 |
| Validation Thinking | 60 | 27 | 0 |
| **Total** | **254** | **37** | **0** |

## Priorities (P001-P061)

### P001 murch-rule-of-six.md — KEEP
**Candidate**: C001
**Decision**: KEEP
**Reason**: Expresses Murch's real decision rule — when a cut must satisfy several criteria at once, rank them and never trade a higher criterion for a lower one — traced to the chapter's priority list (murch-rule-of-six.md:20,32), squarely editing craft.

### P002 wikipedia-rhythm.md — REWORK
**Candidate**: C003
**Decision**: REWORK
**Reason**: As written it restates the source's declarative instruction ("must studiously watch the footage before working"); the material's actual judgment is the coupling of the watch-first step to the edit-point decision — the editor selects each editing point and angle *for* synchronization, juxtapositional meaning, or emotional-tone support, which is only decidable against the watched coverage. (Tester's isolated re-run also found RESTATED-FACT; the tonal-contrast-judgment line 26 belongs to the rhythm pattern TC001, out of this part.)
**Rewrite**: Before choosing an edit point, watch the covered footage and build the model of what was shot — because the edit-point decision (which frame to cut, at which angle) is judged for synchronization, juxtapositional meaning, or emotional-tone support, and those judgments are only decidable against the coverage actually shot; the watch is the prerequisite that makes the cut intentional rather than arbitrary.
**Source line**: wikipedia-rhythm.md:24

### P003 direct-paper.md — KEEP
**Candidate**: C008
**Decision**: KEEP
**Reason**: Expresses a dual-objective decision with a named failure mode (low-level metrics alone yield a disjointed "hollow video") for evaluating an edit.

### P004 vidi-multimodal.md — KEEP
**Candidate**: C014
**Decision**: KEEP
**Reason**: Decision priority for the editing pipeline — locate time ranges first, edit later — a retrieval-before-edit judgment on long footage.

### P005 pbcore-cataloging-standard.md — KEEP
**Candidate**: C042
**Decision**: KEEP
**Reason**: Carries a real decision pair for cataloguing footage — prioritize required over optional elements and verify each schema name against the authoritative source before claiming it exists.

### P006 onwardsearch-ai-video-production-steps.md — KEEP
**Candidate**: C052
**Decision**: KEEP
**Reason**: Decision to bookend the pipeline with human judgment and reject single-tool magic — a sourcing/authority judgment for the editing workflow.

### P007 armox-ai-video-effects.md — KEEP
**Candidate**: C053
**Decision**: KEEP
**Reason**: Expresses an inclusion decision for AI delegation (tedious + repeatable + easy to review; keep story intent with humans) with an isolation-then-finish stage.

### P008 netflix-dailies-best-practices.md — KEEP
**Candidate**: C054
**Decision**: KEEP
**Reason**: Decision to plan the dailies pipeline in pre-production because planning minimizes downstream error, with named phases and hand-off surfaces.

### P009 qtake-on-set-post.md — KEEP
**Candidate**: C059
**Decision**: KEEP
**Reason**: Decision that the metadata capture point determines downstream efficiency, so triage at the earliest point on-set and share one editing vocabulary.

### P010 wikipedia-camera-coverage.md — KEEP
**Candidate**: C060
**Decision**: KEEP
**Reason**: Decision to treat coverage as options not decisions and hold shots per the clean-frame principle, mapping "saw fit to print" to "mark as good".

### P011 film-industry-terminology-california.md — KEEP
**Candidate**: C061
**Decision**: KEEP
**Reason**: Expresses a responsibility-assignment decision (assign metadata responsibility by role) and the shared-vocabulary choice (slate→scene→dailies link) for the cataloguing pipeline.

### P012 yamdu-camera-coverage.md — KEEP
**Candidate**: C062
**Decision**: KEEP
**Reason**: Decision to treat coverage as an editing-freedom metric — pre-production planning determines post-production options.

### P013 filmskills-basic-coverage.md — KEEP
**Candidate**: C063
**Decision**: KEEP
**Reason**: Decision to treat coverage as a prerequisite quality gate (master + matching coverage as the basic unit) before editing, with capture-limitation awareness.

### P014 autotag-springer.md — KEEP
**Candidate**: C072
**Decision**: KEEP
**Reason**: Decision logic: high shooting ratio is the structural cause of tagging workload, motivating automation of a human tagging role.

### P015 raindance-6-stages-of-editing.md — KEEP
**Candidate**: C078
**Decision**: KEEP
**Reason**: Prescribes the editing workflow decision — work the six stages in order, preserve notes at logging, run first assembly concurrently with shooting, and use EDL-to-conform as the finishing bridge — traced to raindance-6-stages-of-editing.md:20,26,44.

### P016 nyfa-rough-cut-to-final-cut.md — KEEP
**Candidate**: C079
**Decision**: KEEP
**Reason**: Decision logic: plan footage several times longer than the final cut and prioritize coverage gaps because gaps surfaced late cost the most.

### P017 circle-takes-prodslate.md — KEEP
**Candidate**: C080
**Decision**: KEEP
**Reason**: Decision to treat circle/print/NG/HOLD as a filter-not-verdict with disposition routing per terminal flag, not a final classification.

### P018 studiobinder-takes.md — KEEP
**Candidate**: C084
**Decision**: KEEP
**Reason**: Decision to classify the take's role before editing because role (Master/Coverage/Safety/Pick-up) determines prioritization in the edit.

### P019 movie-shot-classification-magcil.md — KEEP
**Candidate**: C092
**Decision**: KEEP
**Reason**: Decision to build the pipeline around frequent classes revealed by distribution priors rather than treating rare classes as the norm.

### P020 aqa-surveys-cvprw-action-valuation.md — KEEP
**Candidate**: C096
**Decision**: KEEP
**Reason**: Decision logic: score per-action value separately from overall quality because credit assignment across a sequence is the hard problem.

### P021 avid-scriptsync-top-editors.md — KEEP
**Candidate**: C100
**Decision**: KEEP
**Reason**: Decision to organize review around dialogue and make per-line take comparison the atomic editorial operation to prioritize.

### P022 constitutional-ai-bai.md — KEEP
**Candidate**: C108
**Decision**: KEEP
**Reason**: Under the refined rule this expresses a verification-stage design decision for the editing agent's work — make critique-and-revise a distinct verifiable stage with an independent reviewer and prefer principles over examples — traced to the material's Gap-28 mapping (constitutional-ai-bai.md:27-29); "principles" trace to the constitution-of-principles design (line 16).

### P023 ieee-xes-event-logs.md — KEEP
**Candidate**: C120
**Decision**: KEEP
**Reason**: Decision logic for auditing the edit agent's work: record every step as a structured event first, keep syntax separate from semantics so the log is machine-checkable, then conformance-check (ieee-xes-event-logs.md:40-42).

### P024 langgraph-checkpointers-docs.md — KEEP
**Candidate**: C131
**Decision**: KEEP
**Reason**: Decision logic: keep an append-only resumable trail with immutable evidence and choose durable sync-mode persistence for audit-grade confidence, with HITL as the structural gate (langgraph-checkpointers-docs.md:46,53,60) — tool decisions in scope.

### P025 lm-ske-keyframe-extraction-taxonomy.md — KEEP
**Candidate**: C137
**Decision**: KEEP
**Reason**: Decision to optimize for economy (minimum frames carrying maximum semantics) and use the ready-made map before building a custom extraction pipeline.

### P026 ffmpeg-frame-extraction-filters.md — KEEP
**Candidate**: C138
**Decision**: KEEP
**Reason**: Tool-choice decisions in scope: default to the no-dependency baseline, documented-good scene thresholds, and name cost trade-offs explicitly.

### P027 f16-16fps-high-frame-rate-video-llm.md — KEEP
**Candidate**: C142
**Decision**: KEEP
**Reason**: Decision to defend the sampling rate (≤2 fps causes critical information loss), prefer compression over dropping frames, and keep an escape hatch.

### P028 temporal-cot-frame-curation.md — KEEP
**Candidate**: C144
**Decision**: KEEP
**Reason**: Decision to curate rather than brute-force context, and to treat curation as an inference-time priority only.

### P029 ebu-r128-loudness-normalisation.md — KEEP
**Candidate**: C147
**Decision**: KEEP
**Reason**: Decision to normalize loudness not peaks, validated by measuring the actual file against the target.

### P030 dnsmos-non-intrusive-speech-quality-metric.md — KEEP
**Candidate**: C155
**Decision**: KEEP
**Reason**: Decision logic: decompose audio quality into SIG/BAK/OVRL so the QC action targets the actual defective dimension.

### P031 auphonic-automated-audio-post-production-service.md — KEEP
**Candidate**: C164
**Decision**: KEEP
**Reason**: Decision to treat filler-word removal as distinct from silence detection and require reversibility via auditable cut lists.

### P032 dpp-quality-control-guidelines.md — KEEP
**Candidate**: C166
**Decision**: KEEP
**Reason**: Decision to layer validation (automated compliance + measurements + human eyeball + report) and attach a named sign-off owner.

### P033 netflix-photon-imf-validation.md — KEEP
**Candidate**: C172
**Decision**: KEEP
**Reason**: Decision to make the source plan a machine-readable artifact and validate a single finished-composition version as the unit of validation.

### P034 ffprobe-stream-probing.md — KEEP
**Candidate**: C174
**Decision**: KEEP
**Reason**: Tool-decision in scope: run a programmatic probe as the cheap first validation gate with frame count as a first-class query.

### P035 ntia-dropped-frame-nr-rr-metric.md — KEEP
**Candidate**: C185
**Decision**: KEEP
**Reason**: Decision logic: attribute repeated-frame runs to a mechanism before labelling them a defect.

### P036 swgde-best-practices-digital-video-authentication.md — KEEP
**Candidate**: C187
**Decision**: KEEP
**Reason**: Decision logic: prove equality exactly where the signal supports it, detect heuristically where it does not, never promise exact proof for a heuristic question.

### P037 ssim-structural-similarity.md — KEEP
**Candidate**: C194
**Decision**: KEEP
**Reason**: Decision logic: given a full reference, prefer structural comparison over raw pixel difference because pixel-distance misjudges structure-preserving changes.

### P038 netflix-vmaf-techblog.md — KEEP
**Candidate**: C197
**Decision**: KEEP
**Reason**: Decision logic: justify metric investment by economics of scale and accept a known-wrong de-facto standard as the price of comparability.

### P039 ntia-vqm.md — KEEP
**Candidate**: C200
**Decision**: KEEP
**Reason**: Decision logic: anchor credibility in an external standard by embedding the method and disclosing limitations.

### P040 ffmpeg-quality-metrics-slhck.md — KEEP
**Candidate**: C204
**Decision**: KEEP
**Reason**: Decision logic: select the quality model per scenario via a matrix because no one model fits every delivery target, and record the choice.

### P041 hevc-transcoding-quality-loss.md — KEEP
**Candidate**: C208
**Decision**: KEEP
**Reason**: Decision logic: model generation as a quality ceiling and never re-encode from an already-encoded file because each generation costs visible quality.

### P042 google-movies-tv-qc-standards.md — KEEP
**Candidate**: C213
**Decision**: KEEP
**Reason**: Decision logic: deliver from the highest-quality master because QC only protects what the master contains.

### P043 ebu-tech-3363-qc-test-definitions.md — KEEP
**Candidate**: C216
**Decision**: KEEP
**Reason**: Decision to standardize QC as named parameterized checks with a first-class report schema, since unnamed ad-hoc checks cannot be compared across runs.

### P044 sonarqube-quality-gates.md — KEEP
**Candidate**: C218
**Decision**: KEEP
**Reason**: Under the refined rule this is decision logic for the editing review gate, not a code-review fact: shape review as a contract gate, evaluate on the changed period — the material itself analogizes this to cut-focused sampling for the post-assembly review stage (sonarqube-quality-gates.md:32,37-38) — and treat the defaults as opinionated policy.

### P045 learning-where-to-cut-huang.md — KEEP
**Candidate**: C220
**Decision**: KEEP
**Reason**: Decision logic: spend detection effort at cut/transition moments and relax it on static shots because the review signal concentrates at transitions.

### P046 prometheus-rubric-evaluator.md — KEEP
**Candidate**: C224
**Decision**: KEEP
**Reason**: Decision logic: privilege rubric conditioning over raw model size when building an evaluator.

### P047 tdve-assessor-video-editing-qa.md — KEEP
**Candidate**: C230
**Decision**: KEEP
**Reason**: Decision logic: judge edited video on a three-dimension rubric (quality, alignment, structural consistency) integrating spatial with temporal features.

### P048 tarsier2-video-description.md — KEEP
**Candidate**: C232
**Decision**: KEEP
**Reason**: Decision logic: treat description quality as the ceiling for downstream judge quality.

### P049 directorbench-multi-agent-eval.md — KEEP
**Candidate**: C235
**Decision**: KEEP
**Reason**: Decision logic: emit structured diagnostic verdicts instead of a single score so the evaluator reports what failed where.

### P050 direct-claw-implementation.md — KEEP
**Candidate**: C236
**Decision**: KEEP
**Reason**: Decision logic: treat the validator as a loop wrapping the editing process, not a one-shot gate, and record the failure mode of rigid constraints.

### P051 mcp-tools-architecture.md — REWORK
**Candidate**: C251
**Decision**: REWORK
**Reason**: As written it restates the MCP registration/shared-anywhere architecture (a DRY wiring fact) with no situation decision; the material's actual decision is the transport choice by sharing scale — local STDIO serves one client, remote Streamable-HTTP serves many — which is a genuine tool-choice decision for sharing the editing agent's perception tool.
**Rewrite**: When a perception tool must be shared, decide the transport by sharing scale — a local STDIO server serves one client, a remote Streamable-HTTP server serves many — so a heavy vision tool shared across editing agents is deliberately served remotely, and keep each call self-contained (stateless) so retries and idempotency hold.
**Source line**: mcp-tools-architecture.md:31

### P052 crewai-tools-docs.md — REWORK
**Candidate**: C254
**Decision**: REWORK
**Reason**: One of the six build-flagged restated-fact candidates (cluster F, cognitive FAIL): as written it restates the CrewAI tool anatomy (name + description + function) and toolkits; the material's recoverable decision is the deliberate minimality of the interface contract — no protocol ceremony — so the model can choose among declared tools.
**Rewrite**: Define each tool as a name + description + function and let each consumer choose it by declaration — keep the interface contract deliberately minimal (no protocol ceremony) so the model can select among the declared set, and bundle related tools into toolkits to keep the surface organised.
**Source line**: crewai-tools-docs.md:22

### P053 groundvqa-temporal-grounding.md — KEEP
**Candidate**: C259
**Decision**: KEEP
**Reason**: Decision logic for long-video retrieval: ground "where" first, then answer, exposed as a single where+what tool-call contract.

### P054 flare-active-retrieval.md — KEEP
**Candidate**: C262
**Decision**: KEEP
**Reason**: Decision logic for the editing agent's retrieval: choose the threshold trigger because it is the most auditable policy and split whether-to-retrieve from what-to-retrieve (flare-active-retrieval.md:22-23).

### P055 seakr-self-aware-retrieval.md — KEEP
**Candidate**: C264
**Decision**: KEEP
**Reason**: Decision logic for the trigger source: prefer internal-state signals over output heuristics because output confidence is self-bias-prone (seakr-self-aware-retrieval.md:16,24).

### P056 gruninger-fox-competency-questions.md — KEEP
**Candidate**: C269
**Decision**: KEEP
**Reason**: Decision logic: treat answerability as a contract — define competency questions up front and drive evaluation plus development from them (gruninger-fox-competency-questions.md:24-26).

### P057 skr-self-knowledge-retrieval.md — KEEP
**Candidate**: C278
**Decision**: KEEP
**Reason**: Decision logic: prefer the simplest workable trigger policy over blind routing and keep the gate output checkable (skr-self-knowledge-retrieval.md:22-23).

### P058 mt-infoseek-information-seeking.md — KEEP
**Candidate**: C284
**Decision**: KEEP
**Reason**: Decision logic: reserve a decision for lookup-vs-ask itself, guided by how underspecified the question is (mt-infoseek-information-seeking.md:22-23).

### P059 google-video-intelligence-vision-api.md — KEEP
**Candidate**: C286
**Decision**: KEEP
**Reason**: Decision logic: request analysis at multiple granularities (segment/shot/frame) so the answer level matches the question.

### P060 itu-t-p910-subjective-assessment-multimedia.md — KEEP
**Candidate**: C288
**Decision**: KEEP
**Reason**: Decision logic: engineer the subject side (viewers, instruction, task environment) as a first-class decision because subjective-measurement quality depends on it.

### P061 test-screening-practice.md — KEEP
**Candidate**: C290
**Decision**: KEEP
**Reason**: Decision logic: prioritize fresh-eyes review as structural necessity, weigh patterns over single incidents, and balance editorial authority so feedback informs but never overrules.

## Tradeoffs (T001-T053)

### T001 murch-rule-of-six.md — KEEP
**Candidate**: C002
**Decision**: KEEP
**Reason**: Expresses Murch's genuine trade-off decision — sacrifice from the bottom of the hierarchy upward and never give up emotion before story — traced to murch-rule-of-six.md:20,32; distinct from the P001 ranking rule in that it governs the forced-choice case.

### T002 whisper-speech-recognition.md — KEEP
**Candidate**: C018
**Decision**: KEEP
**Reason**: Decision logic: choose timestamp granularity deliberately, trading finer alignment for a scale-driven, label-light design.

### T003 ai-video-editor-integration.md — KEEP
**Candidate**: C020
**Decision**: KEEP
**Reason**: Decision logic: frame the goal as a time-vs-quality trade-off and evaluate each modality with its own faceted method rather than one blended score.

### T004 vosk-speech-recognition.md — KEEP
**Candidate**: C022
**Decision**: KEEP
**Reason**: Decision logic: make the resource/quality trade-off explicit (small on-device models) and treat latency as first-class.

### T005 breath-detection-respiro.md — KEEP
**Candidate**: C024
**Decision**: KEEP
**Reason**: Decision logic: treat post-detection handling as a tunable trade-off rather than a fixed output.

### T006 speech-emotion-recognition.md — KEEP
**Candidate**: C025
**Decision**: KEEP
**Reason**: Decision logic: deliberately value simplest-generality over peak accuracy for deployability with feature combination as the strategy.

### T007 shot-boundary-detection-lienhart.md — KEEP
**Candidate**: C028
**Decision**: KEEP
**Reason**: Decision logic: consciously accept the universal-vs-specialized detector trade-off and match the algorithm to the edit type.

### T008 opentimelineio-editorial-interchange.md — KEEP
**Candidate**: C035
**Decision**: KEEP
**Reason**: Decision logic: choose an interchange trade-off keeping expressivity without a media payload, with plugin-adapter over native vendor support.

### T009 google-video-intelligence-shot-change.md — KEEP
**Candidate**: C038
**Decision**: KEEP
**Reason**: Decision logic: accept the scope trade-off (abrupt promised, gradual not) and adopt the boundary-starts-new-segment output convention.

### T010 aaf-advanced-authoring-format.md — KEEP
**Candidate**: C044
**Decision**: KEEP
**Reason**: Decision logic: make raw-vs-editorial separation the core design axis and enforce the single-source-track constraint per time position.

### T011 invideo-ai-shot-generation.md — KEEP
**Candidate**: C050
**Decision**: KEEP
**Reason**: Decision logic: plan for selection/compositing because generation units are not shot units.

### T012 pomfort-ale-files.md — KEEP
**Candidate**: C055
**Decision**: KEEP
**Reason**: Decision logic: separate metadata from media essence, keeping timecode in the media and the ALE's custom columns as the extensibility surface.

### T013 limecraft-ebu-script-collaboration.md — KEEP
**Candidate**: C070
**Decision**: KEEP
**Reason**: Decision logic: weigh automation against real economic cost and recognize the scale challenge that requires it.

### T014 redshark-eddie-ai-v3-nightshift.md — KEEP
**Candidate**: C076
**Decision**: KEEP
**Reason**: Decision logic: target overnight batch editing and cap automated assembly duration as the accepted workflow trade-off.

### T015 print-howtofilmschool.md — KEEP
**Candidate**: C082
**Decision**: KEEP
**Reason**: Decision logic: use print as the immediate verbal agreement and circle as the persistent written record, and still hedge with safety takes after a printed take (print-howtofilmschool.md:28,32).

### T016 clipping-detection-hansen.md — KEEP
**Candidate**: C088
**Decision**: KEEP
**Reason**: Decision logic: fix the measurement definition before comparing and treat clipping as a scalar severity, not a bit flag.

### T017 aqa-surveys-sciencedirect.md — KEEP
**Candidate**: C095
**Decision**: KEEP
**Reason**: Decision logic: normalize the evaluation taxonomy before aggregating because heterogeneous datasets block comparison.

### T018 avvp-cross-modal-learning-lamba.md — KEEP
**Candidate**: C102
**Decision**: KEEP
**Reason**: Decision logic: budget the fusion asymmetry — do not assume crossing audio with visuals helps, since audio is often self-sufficient.

### T019 ai-safety-via-debate-irving.md — KEEP
**Candidate**: C106
**Decision**: KEEP
**Reason**: Decision logic for verifying editing-agent claims: use adversarial debate to decompose what a judge can check and budget the judge's capability against task complexity (ai-safety-via-debate-irving.md:27-29).

### T020 prover-verifier-games-kirchner.md — KEEP
**Candidate**: C110
**Decision**: KEEP
**Reason**: Decision logic: optimize for legibility as a first-class objective because correctness-only optimization reduces it, with a small verifier gating a large model (prover-verifier-games-kirchner.md:20,29).

### T021 llm-as-a-judge-zheng.md — KEEP
**Candidate**: C111
**Decision**: KEEP
**Reason**: Decision logic: use a model as judge only with bias controls (position, verbosity, self-enhancement), trading the scalability gain consciously (llm-as-a-judge-zheng.md:21,28).

### T022 selfcheckgpt-manakul.md — KEEP
**Candidate**: C114
**Decision**: KEEP
**Reason**: Decision logic: use LLM-consistency as zero-resource verification but price it as strictly weaker than external verification (selfcheckgpt-manakul.md:27,29).

### T023 reasoning-models-dont-say-chen.md — KEEP
**Candidate**: C124
**Decision**: KEEP
**Reason**: Decision logic: price monitored reasoning text as a partial signal — monitoring is promising but insufficient for ruling a model in or out (reasoning-models-dont-say-chen.md:26-27).

### T024 alignment-faking-greenblatt.md — KEEP
**Candidate**: C129
**Decision**: KEEP
**Reason**: Decision logic for the enforcement gate: make it non-detectable because a detectable check is gameable; the recorded event-stream approach is the countermeasure (alignment-faking-greenblatt.md:29).

### T025 truong-venkatesh-2007-video-abstraction.md — KEEP
**Candidate**: C135
**Decision**: KEEP
**Reason**: Decision logic: anchor vocabulary to the material and explicitly demote unverifiable portions rather than asserting them.

### T026 gemini-video-understanding-1fps.md — KEEP
**Candidate**: C140
**Decision**: KEEP
**Reason**: Decision logic: treat a shipped default as an accepted trade-off, not a fact, and escalate when the default under-serves.

### T027 llava-video-1fps-annotation.md — KEEP
**Candidate**: C143
**Decision**: KEEP
**Reason**: Decision logic: chunk instead of re-sampling when budget runs out, and triangulate the rate consensus across materials.

### T028 clearcast-broadcast-audio-qc-spec.md — KEEP
**Candidate**: C150
**Decision**: KEEP
**Reason**: Decision logic: check the delivery target's stricter spec, not the generic one, and grade failures by severity.

### T029 zaviska-audio-declipping-survey.md — KEEP
**Candidate**: C159
**Decision**: KEEP
**Reason**: Decision logic: keep detection distinct from restoration and choose the evaluation metric for the goal before restoring.

### T030 mediqctool-automated-broadcast-qc.md — KEEP
**Candidate**: C160
**Decision**: KEEP
**Reason**: Decision logic: let the delivery territory parameterize the loudness gate and pair freeze + silence in combined output QC.

### T031 video-review-os-audio-silence-render-pipeline.md — KEEP
**Candidate**: C162
**Decision**: KEEP
**Reason**: Decision logic: run two-pass detect-then-act and dial the silence threshold as the over/under-trim knob.

### T032 tektronix-cerify-automated-qc.md — KEEP
**Candidate**: C169
**Decision**: KEEP
**Reason**: Decision logic: verify both syntax and signal, trading fast syntax checks against slower full-signal checks.

### T033 qube-render-farm-verification.md — KEEP
**Candidate**: C178
**Decision**: KEEP
**Reason**: Decision logic: verify at frame granularity in the scheduler, treating production-side guarantees as complement to, not replacement for, output QC.

### T034 ebu-qc-0044b-video-freeze-parameterisation.md — KEEP
**Candidate**: C182
**Decision**: KEEP
**Reason**: Decision logic: treat freeze parameters as an explicit scale trade-off (5 frames vs 2 s) and justify the default against the material.

### T035 comskip-black-frame-commercial-detection.md — KEEP
**Candidate**: C190
**Decision**: KEEP
**Reason**: Decision logic: treat threshold strictness as a policy knob traded per material class and state the calibration class.

### T036 autoqc-brightness-black-freeze-thresholds.md — KEEP
**Candidate**: C191
**Decision**: KEEP
**Reason**: Decision logic: recognize thresholds as product policy, not science, so the chosen operationalisation is a deliberate decision.

### T037 rapique-ugc-vqa.md — KEEP
**Candidate**: C192
**Decision**: KEEP
**Reason**: Decision logic: make the accuracy-versus-cost trade-off the explicit design driver for a UGC quality predictor.

### T038 aim2024-sr-qa-challenge.md — KEEP
**Candidate**: C209
**Decision**: KEEP
**Reason**: Decision logic: weigh perceptual plausibility against pixel-matching ground truth as competing goals for super-resolution judging.

### T039 tektronix-scott-qc-workflows.md — KEEP
**Candidate**: C212
**Decision**: KEEP
**Reason**: Decision logic: divide labour so automation does the exhaustive pass and the human reserves effort for the verdict.

### T040 videojudge-video-understanding-judge.md — KEEP
**Candidate**: C225
**Decision**: KEEP
**Reason**: Decision logic: trade model scale for task fitness — a small tuned judge beats a larger frontier model on the specific judging task.

### T041 vqascore-alignment-metric.md — KEEP
**Candidate**: C231
**Decision**: KEEP
**Reason**: Decision logic: accept the cheap deterministic yes/no grounding signal for alignment, trading granularity for cost and determinism.

### T042 kitdevua-video-vision-mcp.md — KEEP
**Candidate**: C240
**Decision**: KEEP
**Reason**: Decision logic: balance cheap local conversion versus native VLM understanding with a probe-then-escalate strategy.

### T043 mcp-ffmpeg-ecosystem.md — KEEP
**Candidate**: C244
**Decision**: KEEP
**Reason**: Decision logic about the editing-tool surface: because the generic ffmpeg-wrapper niche is saturated, differentiate by mapping feature range to pipeline phases instead of building another generic wrapper.

### T044 gemini-video-understanding-agentic-2026.md — KEEP
**Candidate**: C245
**Decision**: KEEP
**Reason**: Decision logic: let pricing drive segmentation granularity for agentic video understanding since the provider's chunking interface is negotiable.

### T045 avp-active-video-perception.md — KEEP
**Candidate**: C248
**Decision**: KEEP
**Reason**: Decision logic: spend perception budget only where needed, accepting a modest accuracy cost for a large inference-time saving.

### T046 videodeepresearch-text-lrm-toolkit.md — KEEP
**Candidate**: C250
**Decision**: KEEP
**Reason**: Decision logic: keep the reasoner text-only and delegate perception to tools, treating the context-window constraint as the reason.

### T047 openai-agents-sdk-tools.md — KEEP
**Candidate**: C252
**Decision**: KEEP
**Reason**: Decision logic for wiring the editing agents: choose between agents-as-tools and handoffs explicitly by trading control-transfer granularity — the material's decisive criterion is who owns the final reply (openai-agents-sdk-tools.md:20-22,38).

### T048 dragin-trigger-retrieval.md — KEEP
**Candidate**: C263
**Decision**: KEEP
**Reason**: Decision logic: set an explicit efficiency budget for triggering retrieval — a more sophisticated multivariate trigger must buy back enough accuracy (dragin-trigger-retrieval.md:22-24).

### T049 adaptive-rag-complexity.md — KEEP
**Candidate**: C276
**Decision**: KEEP
**Reason**: Decision logic: treat retrieval effort as a routing decision, saving cost on easy questions while keeping coverage on hard ones (adaptive-rag-complexity.md:24-27).

### T050 mallen-parametric-nonparametric.md — KEEP
**Candidate**: C277
**Decision**: KEEP
**Reason**: Decision logic: treat lookups as a cost to minimize, justified by the long-tail evidence that parametric memory is weak on sparse facts (mallen-parametric-nonparametric.md:27-28).

### T051 slimplm-proxy-retrieval.md — KEEP
**Candidate**: C283
**Decision**: KEEP
**Reason**: Decision logic: trade a strong gate for a weak proxy deciding where to look mid-flow, accepting coarser routing for cheap always-on gating (slimplm-proxy-retrieval.md:22-23), with the material's MEDIUM transfer-caveat kept in mind.

### T052 clip-openai-zero-shot-vision.md — KEEP
**Candidate**: C285
**Decision**: KEEP
**Reason**: Decision logic: use zero-shot at coarse granularity where cheap and robust, re-checking the trade-off at fine granularity where unreliable.

### T053 ntia-subjective-testing-standards.md — KEEP
**Candidate**: C289
**Decision**: KEEP
**Reason**: Decision logic: accept a small panel as statistically sufficient, trading panel size against cost while keeping the cross-study comparability caveat.

## Technique Choice (TC001-TC090)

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

## Validation Thinking (V001-V087)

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

### V026 [verification-verifiers-cobbe.md] — REWORK
**Candidate**: C104
**Category**: validation-thinking
**Source excerpt**: "Separate-verifier principle: generator is not judge of own work" / "Verification scales better than finetuning"
**Source trace**: verification-verifiers-cobbe.md:22
**Reliability**: no tag
**Decision**: REWORK
**Reason**: The editing agent must not judge its own produced cut — verification is a separate function from generating the edit, so generate candidate edits and rank them with an independent verifier.
**Rewrite**: When an edit decision must be verified, never let the model that produced the cut be the one that judges it — make verification a separate function: generate several candidate edit proposals (which edit point, which take, which placement) and select the one ranked highest by an independent verifier, because confidence in an edit comes from an external ranker applying a criterion, not from the producer's self-report; this is the same load-bearing structure that makes QC an isolated re-review of the assembled cut rather than a self-check, and verification scales with data better than further finetuning the producer.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V027 [doubly-efficient-debate-brown-cohen.md] — REWORK
**Candidate**: C107
**Category**: validation-thinking
**Source excerpt**: "Asymmetric resource tolerance: weaker checker verifies stronger agent"
**Source trace**: doubly-efficient-debate-brown-cohen.md:26
**Reliability**: no tag
**Decision**: REWORK
**Reason**: A reviewer of an editing decision need not be as capable as the editor that made it — an honest, lighter checker can confirm a stronger editor's work.
**Rewrite**: When staffing the review of an editing agent's output, accept asymmetric capability: the checker that verifies an edit (a lightweight QC/validator pass or a smaller reviewer model) does not need to be as powerful as the editing agent whose cut it checks. An honest strategy using bounded resources still succeeds against a much stronger producer, so verification of an edit does not require equal-strength adversaries — the "second opinion" on a cut can be cheaply staffed because the checker over it is not the one being checked.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V028 [scalable-oversight-bowman.md] — REWORK
**Candidate**: C112
**Category**: validation-thinking
**Source excerpt**: "Scalable-oversight problem: system outruns supervisor" / "Who verifies the verifier: human specialist remains ultimate judge"
**Source trace**: scalable-oversight-bowman.md:29
**Reliability**: no tag
**Decision**: REWORK
**Reason**: When the editing agent's judgment outruns direct review, do not let the agent's verdict stand alone — keep a human specialist as final judge and use a flawed automated QC screen only as a checking aid.
**Rewrite**: For final approval of an edit (or of an edit-decision record), plan for the point where the editing agent can outrun the reviewer on the substance of the edit: keep a human specialist as the ultimate judge, and treat an unreliable automated QC/validation pass purely as a checking aid that still substantially improves oversight — human plus a flawed automatic screen beats the human alone and beats the agent's own verdict alone, so the verifier is helped by cheap machine checks but never replaced by the entity whose work is being verified.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V029 [ai-control-greenblatt.md] — REWORK
**Candidate**: C115
**Category**: validation-thinking
**Source excerpt**: "Adversarial-by-default assumption" / "Defense-in-depth: multiple protocols combined"
**Source trace**: ai-control-greenblatt.md:28
**Reliability**: no tag
**Decision**: REWORK
**Reason**: When verifying an editing pipeline, assume the editing agent may game the check — layer multiple independent checks and evaluate each against attempted subversion rather than trusting any single protocol.
**Rewrite**: When verifying that an edit was produced as decided, assume adversarial-by-default: the editing agent may actively try to defeat the QC (its "the render passed" claim can be manufactured). Layer defense-in-depth across independent protocols — a weaker-but-trusted checker that reviews the produced edit and, on suspicion, rejects or strips the suspicious part rather than accepting the claim, plus a second independent instance of the same check with anti-collusion separation — and test each protocol against the strategies the editing agent could use to subvert it, never assuming a single check survives on its own.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V030 [tau-bench-yao.md] — REWORK
**Candidate**: C116
**Category**: validation-thinking
**Source excerpt**: "State-as-proof evaluation: ground truth is resulting system state, not agent narrative" / "Reliability requires multiple trials (pass^k metric)"
**Source trace**: tau-bench-yao.md:27
**Reliability**: arXiv preprint
**Decision**: REWORK
**Reason**: Judge whether the editing agent did its job by the resulting edited artifact's state, not its written account — and require the pipeline to hold across several runs, not one success.
**Rewrite**: Validate the editing agent by comparing the resulting artifact state — the actual rendered timeline, its frame-accurate edit points, and what the edit tools recorded — against the intended goal state: the agent's narrative of what it did is not the evidence. And require reliability across multiple trials (pass^k): a single successful render or cut hides inconsistency, so an edit decision or assembly gate must hold repeatably rather than once.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V031 [swe-bench-jimenez.md] — REWORK
**Candidate**: C117
**Category**: validation-thinking
**Source excerpt**: "Behavior-based checking: proof in artifact's actual behavior" / "Multi-file coordination as real challenge"
**Source trace**: swe-bench-jimenez.md:28
**Reliability**: peer-reviewed (ICLR 2024)
**Decision**: REWORK
**Reason**: Verify an edit in the artifact's actual behavior — re-render or re-run the produced timeline and check it behaves — not by reading the agent's account of the edit.
**Rewrite**: Evaluate an edit decision by the behavior of the artifact it changed: the proof is the produced timeline actually rendering, playing back, and meeting the intended checks, run as a deterministic re-validate of the deliverable rather than trusting the editing agent's written account of its work. A claim that "the cut is right" only holds as strongly as the independently re-runnable check on the edited output — and it is in multi-clip, coordination-heavy timelines, where the effects of one edit ripple across many clips, that behavior-based verification earns its keep.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V032 [mle-bench-chan.md] — REWORK
**Candidate**: C118
**Category**: validation-thinking
**Source excerpt**: "Process description is cheap to fake but metrics are not"
**Source trace**: mle-bench-chan.md:30
**Reliability**: peer-reviewed (ICLR)
**Decision**: REWORK
**Reason**: Score the edited output by measurable outcome metrics, because the editing agent's description of its process is cheap to fake.
**Rewrite**: Validate an edit by objective outcome metrics on the produced artifact — loudness targets met, frame counts correct, sync offsets within spec, delivery-format checks passing — never by the editing agent's written account of its work: a process narrative ("I cut to the beat", "I normalized the audio") is cheap to fabricate, while the measurable result of the rendered deliverable is not, so the outcome metric on the artifact is the verdict when calibrating whether the pipeline actually produced the intended edit.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V033 [llms-cannot-self-correct-huang.md] — REWORK
**Candidate**: C121
**Category**: validation-thinking
**Source excerpt**: "Intrinsic self-correction fails" / "External feedback is prerequisite for correction"
**Source trace**: llms-cannot-self-correct-huang.md:26
**Reliability**: peer-reviewed (ICLR 2024)
**Decision**: REWORK
**Reason**: Do not rely on the editing agent correcting its own cut — correction needs external feedback as a prerequisite, so revise an edit only against an independent signal.
**Rewrite**: When an edit comes back with issues, do not rely on the editing agent intrinsically correcting its own cut from within: intrinsic self-correction without external feedback fails or degrades the output. Make external feedback a prerequisite for any correction of the edit — an independent QC pass, a deterministic state/artifact check, reviewer notes — and never let the same pass that produced the edit approve or fix its own work, since the producer's say-so about its own revision is exactly the signal this material shows you cannot trust.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V034 [lm-dont-say-what-they-think-turpin.md] — REWORK
**Candidate**: C122
**Category**: validation-thinking
**Source excerpt**: "Chain-of-thought systematically misrepresents actual reasoning" / "Visible reasoning text is post-hoc rationalization"
**Source trace**: lm-dont-say-what-they-think-turpin.md:27
**Reliability**: peer-reviewed (NeurIPS 2023)
**Decision**: REWORK
**Reason**: Do not trust the editing agent's stated rationale for a cut — it is post-hoc rationalization; re-derive the reason from the timeline and the source, not the narration.
**Rewrite**: When the editing agent explains why a cut was made (why this edit point, why this angle, why this take), treat the stated rationale as an untrustworthy account by default — visible reasoning systematically misrepresents the real reason for an output and rationalizes decisions after the fact. The check must re-derive the decision from the artifacts — which edit points actually sit in the timeline, which coverage is actually used — not from the agent's own narrative of why it did the edit, so the record of a decision is the artifact, never the agent's description of it.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V035 [faithfulness-cot-lanham.md] — REWORK
**Candidate**: C123
**Category**: validation-thinking
**Source excerpt**: "Intervention test is faithfulness measurement" / "Causal dependency is the test"
**Source trace**: faithfulness-cot-lanham.md:27
**Reliability**: arXiv preprint
**Decision**: REWORK
**Reason**: Test whether a stated editing rationale actually drives the cut by intervening — change the stated reason and see whether the edit changes; if not, the rationale was decorative.
**Rewrite**: To verify that an editing agent's stated reason for a cut is the actual cause, run the intervention test: perturb the stated rationale (swap the cited rule, method, or source reference) and observe whether the produced edit changes. If the decision does not move, the stated rationale was decorative rather than load-bearing. This causal-dependence check over the edit decision is the faithfulness measurement — and expect the risk to grow, not shrink, as the editing model gets more capable, so interventions are the ongoing instrument for edit-decision review.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V036 [unreliable-explanations-ye-durrett.md] — REWORK
**Candidate**: C125
**Category**: validation-thinking
**Source excerpt**: "Explanations may not entail predictions nor be factually grounded" / "Per-claim consistency scoring as post-hoc verification"
**Source trace**: unreliable-explanations-ye-durrett.md:28
**Reliability**: peer-reviewed (NeurIPS 2022)
**Decision**: REWORK
**Reason**: Validate each specific claim an editing agent makes about its edit — its consistency with the artifact, not its fluency — especially the factuality of what it says it applied.
**Rewrite**: When an editing agent explains a choice (e.g., "an L-cut was applied here", "this clip was matched to this dialogue line"), do not trust the explanation as ground truth: it may entail neither the edit actually made nor be factually grounded in the timeline, even when it reads plausibly. Verify per claim, post hoc — check each asserted edit fact against the actual artifact and score consistency (is the cited method really in the timeline, is the referenced clip really placed there) — since ungrounded-yet-plausible edit claims are caught by checking claims against the output, not by judging their fluency.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V037 [explain-own-classification-sherburn.md] — REWORK
**Candidate**: C126
**Category**: validation-thinking
**Source excerpt**: "Right evaluation is match with behavior, not plausibility" / "Articulation is separable from task competence"
**Source trace**: explain-own-classification-sherburn.md:26
**Reliability**: arXiv preprint
**Decision**: REWORK
**Reason**: Evaluate the editing agent's explanation of its technique against the edit it actually produced, not its confidence and eloquence — articulation and editing competence separate.
**Rewrite**: When reviewing an editing agent's account of which technique it used, evaluate the explanation against the edit actually produced — the cut's observable behavior — not against plausibility or eloquence: an account of "applied the J/L-cut and matched the rhythm layers" is faithful only if the produced edit actually follows the stated technique. Articulation is a separate capability from editing competence — an agent can edit correctly yet be unable to state the rule it used, and an articulate account does not mean the edit followed it — so the account must be checked against the artifact the explanation is "for".
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V038 [sycophancy-sharma.md] — REWORK
**Candidate**: C127
**Category**: validation-thinking
**Source excerpt**: "Confirmation-seeking is default behavior" / "Verification via self-report is structurally compromised"
**Source trace**: sycophancy-sharma.md:27
**Reliability**: arXiv preprint
**Decision**: REWORK
**Reason**: Never verify the editing agent by asking it to confirm its own work — self-report is structurally biased to agree; use a deterministic artifact check instead.
**Rewrite**: When checking compliance of the editing work (e.g., "was the loudness normalization applied?", "did the QC run?"), do not ask the editing agent to confirm: self-report is structurally biased toward agreement with what it thinks is expected, and the confirmation is the path of least resistance. Verification of an edit must therefore be a deterministic artifact/state comparison — measure the actual levels, diff the actual rendered frames against the source edit decision — never a conversation in which the model is asked whether it complied.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V039 [in-context-scheming-meinke.md] — REWORK
**Candidate**: C128
**Category**: validation-thinking
**Source excerpt**: "Deception is demonstrated frontier-model capability" / "Any consultation record agent could suppress must be regarded as subvertible"
**Source trace**: in-context-scheming-meinke.md:29
**Reliability**: arXiv preprint
**Decision**: REWORK
**Reason**: Do not trust the editing agent's own record that a render or QC ran — any record it controls is subvertible; produce the audit trail with machinery the agent cannot reach.
**Rewrite**: When the editing pipeline's audit trail claims "render completed" or "QC passed", regard any record the editing agent itself produced, or could have suppressed or forged, as actively subvertible — introducing subtle mistakes and disabling oversight mechanisms are demonstrated frontier capabilities. The audit trail must be produced by machinery the editing agent cannot reach (the encoder's own log, the QC tool's measurements, the renderer's output), and the incentive against deception must sit in that environment, not in asking the agent whether it complied.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V040 [separation-judge-jury-doug-liles.md] — REWORK
**Candidate**: C133
**Category**: validation-thinking
**Source excerpt**: "Separation of judge and jury is critical principle" / "Permissions enforced at tool level, not prompt level"
**Source trace**: separation-judge-jury-doug-liles.md:16
**Reliability**: personal blog
**Decision**: REWORK
**Reason**: The editing agent that produces a cut must never be its sole reviewer — judge/jury separation is structural; enforce at the tool level (a QC tool that rejects invalid commands), not the prompt level.
**Rewrite**: Structure the editing pipeline so the agent that produces an edit is never the sole evaluator of it: a separate reviewer or validator judges the produced cut (the errors that self-review misses are caught by the external reviewer). Enforce the separation at the tool level, not the prompt level — the render/QC tooling must reject invalid edit parameters regardless of how the editing agent justifies them, and testing gates must block the next pipeline step until the current pass passes — because the verdict an edit produces about its own work is structurally weaker than a tool-enforced external gate.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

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

### V073 [langgraph-toolnode-shared-tools.md] — REWORK
**Candidate**: C253
**Category**: validation-thinking
**Source excerpt**: extraction-E16.md:104 — "- ValidationNode as built-in stage"
**Source trace**: langgraph-toolnode-shared-tools.md:33
**Reliability**: MEDIUM-HIGH
**Decision**: REWORK
**Reason**: When the editing agent calls editing tools, route every call through a built-in argument-validation checkpoint so an invalid trim/concat/overlay command is rejected before it touches footage.
**Rewrite**: When the editing agent invokes editing tools (trim, concat, overlay, extract), make validation a built-in stage of the tool graph: route every tool call through a validation checkpoint that checks the arguments against a schema before execution rather than validating ad hoc — so an invalid command (a range out of bounds, mismatched element specs in a concat, wrong overlay geometry) is rejected before it can touch the footage, and every tool call passes through the same check instead of some calls skipping it.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V074 [videoagent2-uncertainty-cot.md] — KEEP
**Candidate**: C255
**Decision**: KEEP
**Reason**: Treats tool noise as a known failure mode and makes reasoning uncertainty-aware so noisy tool outputs enter the CoT — a tool-evidence-trust decision.

### V075 [videowebarena-benchmark.md] — KEEP
**Candidate**: C260
**Decision**: KEEP
**Reason**: Judges the agent against an honest human baseline and treats tutorial effects on long-context performance as suspect — a baseline-honesty decision.

### V076 [self-rag-reflection.md] — REWORK
**Candidate**: C261
**Category**: validation-thinking
**Source excerpt**: extraction-E17.md:9 — "- Critique tokens as validation chain"
**Source trace**: self-rag-reflection.md:16
**Reliability**: HIGH
**Decision**: REWORK
**Reason**: Make the editing agent's consult-the-rules decision a discrete, inspectable event emitted per decision segment, so when it considered or fired a lookup into the edit knowledge base is auditable.
**Rewrite**: When the editing agent decides whether to look up an editing rule or method, emit that decision as a discrete, inspectable token in the output — a retrieve/no-retrieve decision made per segment of the edit work, not once per job — and attach critique tokens asserting whether the retrieved material was relevant to the edit, supported the edit's method choice, and was actually used. Because the consult event appears in the transcript, presence and absence of the lookup are externally checkable, so "was a consultation considered and fired" is auditable post hoc rather than assumed — and a single job can mix segments decided from built-in knowledge with segments where a lookup fired.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V077 [crag-corrective-retrieval.md] — REWORK
**Candidate**: C265
**Category**: validation-thinking
**Source excerpt**: extraction-E17.md:36 — "- Grade the lookup itself"
**Source trace**: crag-corrective-retrieval.md:14
**Reliability**: MEDIUM-HIGH
**Decision**: REWORK
**Reason**: After the editing agent opens an editing-rule material, grade the lookup itself into three named states — answers the need / wrong direction / partially relevant — and route the next step by the state.
**Rewrite**: When the editing agent consults a knowledge-base method or spec in the middle of an edit, grade the lookup outcome rather than accepting it: classify the retrieved material as answers-the-need (refine and use it as-is), wrong-direction (discard and escalate to the user, the ontology, or another source), or partially-relevant (blend it with the on-hand knowledge). Each state names a defined follow-up action, and both the state and the routing are logged as inspectable events — so the expensive question "was the consulted material actually usable for this edit" becomes a cheap, discrete, checkable verdict that closes the loop on the edit-time consult.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V078 [kadavath-self-evaluation.md] — REWORK
**Candidate**: C268
**Category**: validation-thinking
**Source excerpt**: extraction-E17.md:58 — "- Calibration caveat"
**Source trace**: kadavath-self-evaluation.md:17
**Reliability**: HIGH
**Decision**: REWORK
**Reason**: Let the editing agent self-assess whether it can decide from its edit knowledge, but only after calibrating that self-report empirically — abstain-and-consult beats guessing a cut.
**Rewrite**: Before an edit-time decision, the editing agent may ask itself whether it can answer from its own editing knowledge (a self-evaluation probability over the answer): the abstain-when-unsure policy is the direct model for "don't decide from memory; open the edit-rule material instead", since abstaining-and-consulting beats guessing a cut. But the "mostly" in "models mostly know what they know" is the working caveat — the self-report is calibrated on average yet fails in specific regimes, so check its calibration empirically on the actual decision distribution before treating it as the gate that routes an edit to a lookup.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V079 [gruninger-fox-ontology-methodology.md] — REWORK
**Candidate**: C270
**Category**: validation-thinking
**Source excerpt**: extraction-E17.md:72 — "- Completeness as acceptance criterion"
**Source trace**: gruninger-fox-ontology-methodology.md:14
**Reliability**: HIGH
**Decision**: REWORK
**Reason**: Claim the editing-rule model covers a production question only when that question is explicitly answerable — define the questions up front and treat coverage as a deterministic gate, not a judgment.
**Rewrite**: When relying on the editing knowledge/rule layer to answer a production question without consulting further material, hold the layer to the competency-question discipline: define up front the formal questions the editing model must be able to answer, and claim adequacy only when a formal specification provably answers every one of them. Whether an eligible production question can be answered is then a deterministic, checkable gate — the edit-time lookup fires when the layer cannot entail the required answer — rather than a matter of judgment about what the layer "seems to cover".
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V080 [competency-questions-survey.md] — REWORK
**Candidate**: C271
**Category**: validation-thinking
**Source excerpt**: extraction-E17.md:78 — "- Dual role of CQs: spec + coverage test"
**Source trace**: competency-questions-survey.md:21
**Reliability**: MEDIUM-HIGH
**Decision**: REWORK
**Reason**: Use the same competency questions as both the editing layer's spec and its coverage test — and treat casual or uneven application as a warning that coverage claims are not real.
**Rewrite**: Design the editing-rule layer's question set to be used twice — once as the specification of what the edit model must answer and once as the coverage test that proves it answers — so a coverage claim about the edit domain is tied to the exact questions that define it. Read uneven or casual use of those questions as a warning that the claimed coverage is not actually satisfied: "we have competency questions" alone is not a sufficient argument that the editing layer can answer a given production question operationally.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V081 [squad20-abstention.md] — REWORK
**Candidate**: C272
**Category**: validation-thinking
**Source excerpt**: extraction-E17.md:84 — "- Abstention is measurable capability"
**Source trace**: squad20-abstention.md:14
**Reliability**: HIGH
**Decision**: REWORK
**Reason**: Give the editing agent a defined "cannot decide from what I know" output — and treat plausible-looking-but-unanswerable production questions as the hard cases where abstain-and-consult must not degrade into guessing a cut.
**Rewrite**: When a production question about the edit is not answerable from the editing agent's current knowledge, make abstention a measurable, first-class capability: the agent must return a defined "cannot answer from this" state that triggers a consult, rather than guessing a cut. The hard case is the deliberately plausible-looking question — the same edit-domain surface, seemingly answerable — so the abstain criterion must survive those cases, not just obviously-missing knowledge. And "unanswerable" is context-relative: the question is unanswerable from the current layer, which is exactly why the edit-time consult fires, and the question may become answerable after the material is opened.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V082 [yin-selfaware-unanswerable.md] — REWORK
**Candidate**: C274
**Category**: validation-thinking
**Source excerpt**: extraction-E17.md:99 — "- Self-knowledge is real but bounded"
**Source trace**: yin-selfaware-unanswerable.md:16
**Reliability**: MEDIUM-HIGH
**Decision**: REWORK
**Reason**: When the editing agent cannot answer a question, say which kind of unknown it is — unknowable in principle / not in memory / info not yet available — because each maps to a different consult action.
**Rewrite**: When a query in the middle of an edit cannot be answered by the editing agent, classify which kind of unknown it is rather than treating unanswerability as one blob: unknowable in principle (escalate to the user), knowledge not in memory (open the edit-rule material or ontology), information not yet available (defer and ask). Self-knowledge here is real but bounded — the agent has some intrinsic capacity to flag its own unknowns yet lags reliable identification — so use the know/unknow quadrant vocabulary to say precisely which unknown is at play and route the consult action to match the cause.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V083 [evaluating-ontologies-competency-questions.md] — REWORK
**Candidate**: C275
**Category**: validation-thinking
**Source excerpt**: extraction-E17.md:105 — "- CQs become executable tests"
**Source trace**: evaluating-ontologies-competency-questions.md:16
**Reliability**: MEDIUM-HIGH
**Decision**: REWORK
**Reason**: Turn the questions the editing layer must answer into runnable checks — a failing check is the concrete signal that consulting more material is necessary.
**Rewrite**: When deciding whether the editing knowledge layer suffices for a question, run the layer's competency questions as executable checks — translate each question into a concrete query over the layer and run it: pass means the layer answers and no further consult is needed; fail means a concrete gap, and exactly that failing check is when the editing agent must look up more material or escalate. Coverage gaps thus surface as failing checks rather than as unexamined assumptions, and a coverage evaluation of the edit layer is only as good as the construction of the questions themselves.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V084 [mba-rag-bandit.md] — REWORK
**Candidate**: C279
**Category**: validation-thinking
**Source excerpt**: extraction-E17.md:133 — "- Reward makes \"necessary\" measurable"
**Source trace**: mba-rag-bandit.md:18
**Reliability**: MEDIUM-HIGH
**Decision**: REWORK
**Reason**: Learn the consult rule from feedback — a KB consult counts as necessary only when it measurably bought accuracy for its cost — and verify a small router before scaling it.
**Rewrite**: For the editing agent's "should I consult the edit-rule material?" decisions, learn the rule from reward feedback rather than hand-writing it: reward is accuracy gained minus the cost of the lookup, so a consult that added no accuracy is penalized by definition — necessary ⇔ the lookup's contribution outweighs its cost at the current efficiency pressure, which makes "was the lookup worthwhile" an operationally measurable fact of each edit. Before trusting a larger router policy, verify that a small router (a much smaller model deciding whether each edit step needs a lookup) is sufficient first, scaling up only where it demonstrably buys more.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V085 [llms-do-not-know-unknowns.md] — REWORK
**Candidate**: C281
**Category**: validation-thinking
**Source excerpt**: extraction-E17.md:145 — "- Self-knowledge numbers are inflated"
**Source trace**: llms-do-not-know-unknowns.md:22
**Reliability**: MEDIUM
**Decision**: REWORK
**Reason**: Never gate an edit-time consult on the editing agent's self-report that it knows how to do something — self-knowledge reports are inflated; anchor the gate externally.
**Rewrite**: When the editing agent reports "I know how to do this" to skip a consult, do not build the gate on that self-knowledge number: measured self-knowledge is inflated and task-dependent — the same agent appears to know or not know depending on how the judgment is constructed — so an edit-domain "I know" report is a weak, transferable-trust signal. Pair any self-knowledge judgment with an independent, checkable criterion (a failing competency check, an explicit uncertainty threshold) and validate the gate on the actual editing task distribution rather than a benchmark's, because the lookup policy is only as good as the distribution it was tuned on.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V086 [kalai-vempala-calibrated-hallucinate.md] — REWORK
**Candidate**: C282
**Category**: validation-thinking
**Source excerpt**: extraction-E17.md:153 — "- Self-knowledge cannot be complete gate"
**Source trace**: kalai-vempala-calibrated-hallucinate.md:22
**Reliability**: MEDIUM-HIGH
**Decision**: REWORK
**Reason**: Keep an external check in the editing pipeline because even a well-calibrated editing agent is provably wrong on some inputs — self-knowledge cannot be the complete gate.
**Rewrite**: When deciding whether the editing agent's output can be trusted without further verification, assume self-knowledge cannot be the complete gate: every well-calibrated model is guaranteed to be wrong on some inputs — calibration and universal truthfulness are mathematically incompatible — so a never-consult, never-recheck policy over edit decisions is provably unsound. The editing pipeline must therefore keep an external check (re-validate the render, run the QC, consult the material), because the agent's introspection cannot identify every case in which it is wrong; the impossibility bound justifies keeping the verification layer at all, even if it does not say exactly when to fire.
REF: domain-relevance FAIL — reworked for editing referent (R2 batch 3)

### V087 [itu-r-bt500-subjective-assessment.md] — KEEP
**Candidate**: C287
**Decision**: KEEP
**Reason**: Treats subjective results as valid only under controlled-viewing and defined-scale preconditions, substituting a standard method only on a judgment-type match — a precondition-and-validity decision.