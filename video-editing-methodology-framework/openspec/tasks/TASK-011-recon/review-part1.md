# Review Part 1 — priorities (P001–P061) + tradeoffs (T001–T053)

Reconciliation under the refined single-gate standard (tool reasoning in scope; restatements out; traceability + cognitive content + domain relevance for the editing task footage → video). All 61 priorities and 53 tradeoffs reviewed. Materials inspected directly for every pattern in a flagged cluster (B/D/G verification/AI-judging/retrieval) and for every restatement-suspect pattern.

## Priorities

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

## Tradeoffs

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