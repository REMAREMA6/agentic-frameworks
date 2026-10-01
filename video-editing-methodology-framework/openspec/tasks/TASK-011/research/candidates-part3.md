# Candidate Reasoning Patterns — Batch 3 (Extraction Groups E13–E18)

Assembly stage, General role, sole writer (part 3 of 3). One candidate per material covered by
extraction-E13.md through extraction-E18.md. Numbering starts at C200; parts are renumbered on
merge. Reliability is cited verbatim from each material's own header tag; no rating is invented.

---

### ffmpeg-blackdetect-freezedetect-defect-detection-filters.md — Candidate C200
**Pattern**: When building defect detection, prefer composing the two canonical detector primitives (blackdetect + freezedetect) in one scriptable pass over writing a single bespoke check that tries to catch both defect classes.
**Source excerpt**: extraction-E13.md:6 — "- Two canonical detectors in one scriptable tool: blackdetect + freezedetect"
**Category**: technique-choice
**Reliability**: HIGH

### ffmpeg-blackframe-signalstats-mpdecimate-frame-statistics-duplicate-detection.md — Candidate C201
**Pattern**: Keep complementary per-frame statistic primitives separate, choosing each by the specific question it answers, rather than forcing one filter to serve every defect question.
**Source excerpt**: extraction-E13.md:16 — "- Complementary primitives by what each answers"
**Category**: technique-choice
**Reliability**: HIGH

### ebu-qc-0044b-video-freeze-parameterisation.md — Candidate C202
**Pattern**: Treat freeze parameters as an explicit scale trade-off — EBU's 5-frame default vs FFmpeg's 2-second window change what a "freeze" is — so the chosen default must be justified against the material, not accepted implicitly.
**Source excerpt**: extraction-E13.md:26 — "- Default scale is critical trade-off (5 frames vs FFmpeg 2s)"
**Category**: tradeoffs
**Reliability**: HIGH

### ebu-qc-0016b-constant-colour-frames.md — Candidate C203
**Pattern**: Implement "black" detection as a four-way conjunction of conditions (luma, chroma, duration, and structure) rather than a single darkness threshold.
**Source excerpt**: extraction-E13.md:33 — "- Black detection as four-way conjunction"
**Category**: technique-choice
**Reliability**: HIGH

### ebu-qc-0272b-black-frames-report.md — Candidate C204
**Pattern**: Before judging a black frame a failure, classify whether it is intentional (e.g., a deliberate fade) vs unexpected — the verdict depends on intent separation, not on detection alone.
**Source excerpt**: extraction-E13.md:41 — "- Separate intentional from unexpected black before judging"
**Category**: validation-thinking
**Reliability**: HIGH

### ntia-dropped-frame-nr-rr-metric.md — Candidate C205
**Pattern**: Attribute runs of repeated frames to a mechanism (e.g., capture-time duplication vs raw drop) before labelling the run a defect — mechanism attribution precedes the defect verdict.
**Source excerpt**: extraction-E13.md:49 — "- Attribute repeated-frame runs to mechanism before calling defect"
**Category**: priorities
**Reliability**: HIGH

### wang-farid-double-compression-duplication.md — Candidate C206
**Pattern**: Validate a detector against the documented failure modes of its real input class (static scenes, post-processing) before trusting it in production, and disclose those limits in the report.
**Source excerpt**: extraction-E13.md:57 — "- Design against documented failure modes (static scenes, post-processing)"
**Category**: validation-thinking
**Reliability**: HIGH

### swgde-best-practices-digital-video-authentication.md — Candidate C207
**Pattern**: Split the verification goal the way the evidence allows: prove equality exactly where the signal supports it, and detect manipulation heuristically where it does not — never promise exact proof for a heuristic question.
**Source excerpt**: extraction-E13.md:64 — "- Prove equality exactly, detect manipulation heuristically"
**Category**: priorities
**Reliability**: HIGH

### multimedia-forensics-chapter-frame-deletion-duplication.md — Candidate C208
**Pattern**: Detect frame-level manipulation by localising suspicious regions first and then aggregating local evidence into a global verdict, rather than scoring the whole clip at once.
**Source excerpt**: extraction-E13.md:71 — "- Localise-then-aggregate design"
**Category**: technique-choice
**Reliability**: HIGH

### kitware-c3d-frame-drop-detection.md — Candidate C209
**Pattern**: When the pristine source is unavailable, choose a no-reference detection technique that names the fundamental ambiguity explicitly (frame drop vs shot break) instead of presenting one verdict as unambiguous.
**Source excerpt**: extraction-E13.md:78 — "- No-reference detection when source unavailable"
**Category**: technique-choice
**Reliability**: HIGH

### comskip-black-frame-commercial-detection.md — Candidate C210
**Pattern**: Treat detection thresholds as a policy knob that trades false positives against false negatives differently per material class, and state which class the chosen strictness is calibrated for.
**Source excerpt**: extraction-E13.md:88 — "- Calibrate threshold strictness to material class"
**Category**: tradeoffs
**Reliability**: MEDIUM

### autoqc-brightness-black-freeze-thresholds.md — Candidate C211
**Pattern**: Recognise that many "black/freeze" thresholds are product policy rather than scientific truth: the same question has multiple legitimate operationalisations, so the chosen one must be a deliberate product decision.
**Source excerpt**: extraction-E13.md:93 — "- Detection thresholds as product policy, not science"
**Category**: tradeoffs
**Reliability**: MEDIUM

### rapique-ugc-vqa.md — Candidate C212
**Pattern**: Make the accuracy-versus-cost trade-off the explicit design driver when picking a UGC quality predictor, rather than defaulting to the most accurate model.
**Source excerpt**: extraction-E14.md:6 — "- Accuracy-vs-cost trade-off as design driver"
**Category**: tradeoffs
**Reliability**: HIGH

### brisque-nr-iqa.md — Candidate C213
**Pattern**: Choose a no-reference metric that deliberately constrains itself to distortion-genericity (any distortion, no training on specific distortions) when the defect class is unknown in advance.
**Source excerpt**: extraction-E14.md:14 — "- Distortion-genericity as deliberate constraint"
**Category**: technique-choice
**Reliability**: HIGH

### ssim-structural-similarity.md — Candidate C214
**Pattern**: Given a full reference, prioritise structural comparison over raw pixel difference when judging quality — pixel-distance metrics misjudge structure-preserving changes.
**Source excerpt**: extraction-E14.md:22 — "- Reference-choice priority: structural comparison over pixel difference"
**Category**: priorities
**Reliability**: HIGH

### msssim-multiscale-structural-similarity.md — Candidate C215
**Pattern**: Re-validate a metric's applicability per operation class learned from the literature — e.g., MS-SSIM is known to rank super-resolution content poorly — before using it in that class.
**Source excerpt**: extraction-E14.md:30 — "- Caveat: MS-SSIM performs poorly on SR content"
**Category**: validation-thinking
**Reliability**: HIGH

### vif-visual-information-fidelity.md — Candidate C216
**Pattern**: Weigh production-scale validation evidence (a metric proven in deployed pipelines such as Netflix) above theoretical appeal when selecting a quality metric.
**Source excerpt**: extraction-E14.md:36 — "- Production-scale proof (Netflix) as strongest evidence"
**Category**: validation-thinking
**Reliability**: HIGH

### netflix-vmaf-techblog.md — Candidate C217
**Pattern**: Justify metric investment by the economics of scale (human review does not scale), then accept a de-facto standard even where it is known-wrong, as the price of comparability.
**Source excerpt**: extraction-E14.md:42 — "- Why metrics exist: economics (human review doesn't scale)"
**Category**: priorities
**Reliability**: HIGH

### msu-codec-metric-comparison.md — Candidate C218
**Pattern**: Validate any metric choice by independently confirming it with a second source, and read relative metric orderings (VMAF > MS-SSIM > SSIM > VIF > PSNR) only as ordinal guidance, never as absolute numbers.
**Source excerpt**: extraction-E14.md:50 — "- Independent confirmation as validation method"
**Category**: validation-thinking
**Reliability**: HIGH

### vqeg-frtv2.md — Candidate C219
**Pattern**: Pre-approve a metric through a formal validation programme and re-run the validation whenever the operating conditions change — a stale validation certificate does not keep on covering new conditions.
**Source excerpt**: extraction-E14.md:58 — "- Validation must be re-run as conditions change"
**Category**: validation-thinking
**Reliability**: HIGH

### ntia-vqm.md — Candidate C220
**Pattern**: Anchor credibility in an external standard by embedding the metric's method in it and disclosing known limitations, so the metric carries the standard's authority rather than its own claims.
**Source excerpt**: extraction-E14.md:64 — "- Standards-embedding as credibility strategy"
**Category**: priorities
**Reliability**: HIGH

### niqe.md — Candidate C221
**Pattern**: When no reference or training data exists, select a zero-training, opinion-unaware metric and monitor deviation-from-naturalness as the quality signal instead of error-to-reference.
**Source excerpt**: extraction-E14.md:71 — "- Zero-training blindness as design goal"
**Category**: technique-choice
**Reliability**: HIGH

### ffmpeg-quality-filters.md — Candidate C222
**Pattern**: Prefer zero-install built-in filters for routine quality checks, choosing the cheapest tier that answers the question and upgrading to fused/metric-tier only when the cheap tier is insufficient.
**Source excerpt**: extraction-E14.md:77 — "- Zero-install technique choice"
**Category**: technique-choice
**Reliability**: HIGH

### video-dev-vmaf-psnr-tutorial.md — Candidate C223
**Pattern**: Treat alignment as a test precondition checklist: verify frame/colour/offset match before trusting any VMAF or PSNR number, since misaligned inputs invalidate the metric before it runs.
**Source excerpt**: extraction-E14.md:85 — "- Alignment preconditions as test checklist"
**Category**: validation-thinking
**Reliability**: HIGH

### ffmpeg-quality-metrics-slhck.md — Candidate C224
**Pattern**: Select the quality model per scenario (1080p vs phone vs 4K) using a scenario-based matrix — no one model best fits every delivery target, so model choice is a real decision to make and record.
**Source excerpt**: extraction-E14.md:92 — "- Scenario-based model selection matrix"
**Category**: priorities
**Reliability**: HIGH

### netflix-vmaf-github-libvmaf.md — Candidate C225
**Pattern**: Treat timestamp/offset alignment as a first-class bug source: when a metric delta looks wrong, suspect misalignment before suspecting the content, and make alignment checkable in the tooling.
**Source excerpt**: extraction-E14.md:99 — "- Timestamp-alignment as named bug source"
**Category**: validation-thinking
**Reliability**: HIGH

### piq-pytorch-image-quality.md — Candidate C226
**Pattern**: Choose metrics that match the surrounding ecosystem (framework-native, with metrics usable as differentiable losses) so the same implementation serves both evaluation and training without a second toolchain.
**Source excerpt**: extraction-E14.md:105 — "- Ecosystem-consistency technique choice"
**Category**: technique-choice
**Reliability**: MEDIUM

### scikit-image-metrics.md — Candidate C227
**Pattern**: Run standard metrics as zero-footprint programmatic checks, but heed vendor-independent caveats (e.g., against MSE) before restating them in a report — a caveat from an unrelated source is stronger confirmation.
**Source excerpt**: extraction-E14.md:112 — "- MSE caveat from independent vendor"
**Category**: validation-thinking
**Reliability**: HIGH

### hevc-transcoding-quality-loss.md — Candidate C228
**Pattern**: Model generation as a quality ceiling: treat the first encode of a master as best quality and prioritise never re-encoding from an already-encoded file, because each generation costs visible quality.
**Source excerpt**: extraction-E14.md:118 — "- Never re-encode from already-encoded file"
**Category**: priorities
**Reliability**: HIGH

### aim2024-sr-qa-challenge.md — Candidate C229
**Pattern**: Choose the metric by operation class, and when judging super-resolution results weigh perceptual plausibility against pixel-matching the ground truth as competing goals rather than assuming one objective is right.
**Source excerpt**: extraction-E14.md:124 — "- Plausibility vs pixel-matching for SR"
**Category**: tradeoffs
**Reliability**: HIGH

### erqa-sr-quality.md — Candidate C230
**Pattern**: Validate metrics per operation class: the same metric can be valid for one operation and invalid for another, so run validation separately for each operation class the pipeline supports.
**Source excerpt**: extraction-E14.md:130 — "- Validate per operation class"
**Category**: validation-thinking
**Reliability**: HIGH

### vmafba-banding.md — Candidate C231
**Pattern**: Augment a fused metric with an artifact-class-specific sub-metric when one defect class (e.g., banding via CAMBI) is invisible to the core metric — fused coverage alone is not enough for every artifact.
**Source excerpt**: extraction-E14.md:135 — "- Artifact-class augmentation of fused metric"
**Category**: technique-choice
**Reliability**: HIGH

### tektronix-scott-qc-workflows.md — Candidate C232
**Pattern**: Split the QC workflow so automated tools do the exhaustive pass and the human reserves effort for the verdict, accepting this division of labour as the cost-effective trade-off.
**Source excerpt**: extraction-E15.md:8 — "- Human-vs-automated trade-off: automate exhaustive pass, human for verdict"
**Category**: tradeoffs
**Reliability**: MEDIUM-HIGH

### google-movies-tv-qc-standards.md — Candidate C233
**Pattern**: Guard content quality at the source by prioritising delivery from the highest-quality master — QC can only protect what the master contains, so master quality is the first priority.
**Source excerpt**: extraction-E15.md:18 — "- Content-quality guard: deliver from highest quality master"
**Category**: priorities
**Reliability**: HIGH

### itu-t-p1203-integral-quality-modules.md — Candidate C234
**Pattern**: Build a quality estimator by separating per-signal estimators (audio and video independently) and then fusing at the integration layer, so the fusion input is clean sub-models rather than entangled features.
**Source excerpt**: extraction-E15.md:24 — "- Separation-then-fuse: audio/video estimated independently"
**Category**: technique-choice
**Reliability**: HIGH

### cover-comprehensive-video-quality-evaluator.md — Candidate C235
**Pattern**: Require a fused verdict to be decomposable back into its contributing specialists, so a bad overall score can be diagnosed — an aggregate number you cannot decompose is a validation dead end.
**Source excerpt**: extraction-E15.md:31 — "- Fused verdict must be decomposable (diagnosable)"
**Category**: validation-thinking
**Reliability**: HIGH

### ebu-tech-3363-qc-test-definitions.md — Candidate C236
**Pattern**: Standardise QC as a catalogue of named, parameterized checks and treat the report as a first-class artifact with a defined schema — unnamed ad-hoc checks cannot be compared across runs.
**Source excerpt**: extraction-E15.md:37 — "- Standardize QC as catalogue of named, parameterized checks"
**Category**: priorities
**Reliability**: HIGH

### twelvelabs-qc-node.md — Candidate C237
**Pattern**: Reject one monolithic "is this good?" question; design the failure model to be granular so the verdict says WHERE (which clip/time range) it fails, and emit machine-readable timestamped verdicts.
**Source excerpt**: extraction-E15.md:46 — "- Failure model is granular: say WHERE the clip fails"
**Category**: technique-choice
**Reliability**: MEDIUM

### sonarqube-quality-gates.md — Candidate C238
**Pattern**: Shape review as a gate with a contract: define what the gate evaluates, evaluate on the changed period rather than the whole history, and document the defaults as opinionated policy.
**Source excerpt**: extraction-E15.md:53 — "- Evaluate on \"new code\" period"
**Category**: priorities
**Reliability**: HIGH

### fast-vqa-fragment-sampling.md — Candidate C239
**Pattern**: Choose efficient sampling that preserves fidelity — grid mini-patch sampling at native resolution — over naive resize/crop shortcuts that discard exactly the texture quality you are rating.
**Source excerpt**: extraction-E15.md:60 — "- Grid Mini-patch Sampling at RAW resolution"
**Category**: technique-choice
**Reliability**: HIGH

### learning-where-to-cut-huang.md — Candidate C240
**Pattern**: Spend detection effort at cut/transition moments and relax it on static shots — the review signal concentrates at transitions, so resource allocation should follow the signal.
**Source excerpt**: extraction-E15.md:67 — "- Dense checking at transitions, lighter on static shots"
**Category**: priorities
**Reliability**: HIGH

### pinson-sequence-selection-vpqm2013.md — Candidate C241
**Pattern**: Treat the choice of what to sample as decisive for the verdict and run the selection on the device under test itself — sampling decisions and test-bed conditions are part of the measurement, not a side channel.
**Source excerpt**: extraction-E15.md:73 — "- Whether you sample is decisive for verdict"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### q-align-discrete-text-levels.md — Candidate C242
**Pattern**: Collect judgements on discrete named levels rather than numeric scores, and treat the teaching format (the shared judgment syllabus) as a design decision that unifies otherwise incomparable tasks.
**Source excerpt**: extraction-E15.md:80 — "- Discrete named levels beat numeric scores"
**Category**: technique-choice
**Reliability**: HIGH

### g-eval-cot-form-filling.md — Candidate C243
**Pattern**: Structure the verdict as reasoning first and a machine-extractable form second, so the chain-of-thought justifies the final field values and the output remains parseable by tooling.
**Source excerpt**: extraction-E15.md:87 — "- Structured-verdict: CoT first, form fill second"
**Category**: technique-choice
**Reliability**: HIGH

### prometheus-rubric-evaluator.md — Candidate C244
**Pattern**: Privilege rubric conditioning over raw model size when building an evaluator — conditioning materials contribute more to verdict quality than swapping in a larger model.
**Source excerpt**: extraction-E15.md:96 — "- Conditioning materials matter more than model size"
**Category**: priorities
**Reliability**: HIGH

### videojudge-video-understanding-judge.md — Candidate C245
**Pattern**: Trade model scale for task fitness: a small, tuned judge beats a larger frontier model on video understanding, when the smaller judge is trained on the specific judging task.
**Source excerpt**: extraction-E15.md:102 — "- Small tuned judge beats larger frontier judges"
**Category**: tradeoffs
**Reliability**: HIGH-MEDIUM

### judgelm-judge-bias-mitigation.md — Candidate C246
**Pattern**: Name the validator's failure modes (position, knowledge, format bias) and attach a concrete mitigation to each before trusting its verdicts — an unnamed bias cannot be mitigated or audited.
**Source excerpt**: extraction-E15.md:108 — "- Name validator failure modes: position, knowledge, format bias"
**Category**: validation-thinking
**Reliability**: HIGH

### judging-the-judges-debiasing.md — Candidate C247
**Pattern**: Treat presentation/format as a first-order source of bias in LLM judges, budget an explicit debiasing stage, and re-measure bias when the generation model changes since verbosity bias is model-dependent.
**Source excerpt**: extraction-E15.md:116 — "- Presentation/format is first-order bias"
**Category**: validation-thinking
**Reliability**: HIGH

### llm-as-a-judge-survey.md — Candidate C248
**Pattern**: Build the judge as reliability engineering: the judge itself must be meta-evaluated, and standardisation of judging is itself part of achieving reliability — validation applies to the validator recursively.
**Source excerpt**: extraction-E15.md:123 — "- Judge must itself be meta-evaluated"
**Category**: validation-thinking
**Reliability**: HIGH

### evaluation-agent-open-evaluator.md — Candidate C249
**Pattern**: Contract evaluator output as reasons-plus-trends, not just a number, so every verdict carries the explanation needed to validate or challenge it after the fact.
**Source excerpt**: extraction-E15.md:130 — "- Explainability contract: reasons + trends"
**Category**: validation-thinking
**Reliability**: HIGH

### tdve-assessor-video-editing-qa.md — Candidate C250
**Pattern**: Judge edited video on a three-dimension rubric (quality, alignment, structural consistency) and integrate spatial with temporal features, so the verdict covers what an edit must preserve rather than a single aspect.
**Source excerpt**: extraction-E15.md:135 — "- Three-dimension rubric: quality, alignment, structural consistency"
**Category**: priorities
**Reliability**: HIGH

### vqascore-alignment-metric.md — Candidate C251
**Pattern**: For alignment specifically, prefer the cheap deterministic yes/no VQA grounding signal over full descriptive judging, accepting the coarser granularity in exchange for low cost and determinism.
**Source excerpt**: extraction-E15.md:142 — "- Cheap alignment signal: yes/no VQA grounding question"
**Category**: tradeoffs
**Reliability**: HIGH

### tarsier2-video-description.md — Candidate C252
**Pattern**: Treat the description stage as the ceiling for everything downstream: a specialist describer that feeds parsing means downstream judge quality cannot exceed what the description captured, so description quality is the priority.
**Source excerpt**: extraction-E15.md:150 — "- Description sets quality ceiling for downstream judge"
**Category**: priorities
**Reliability**: HIGH

### audirector-critic-loop-audio.md — Candidate C253
**Pattern**: Run the critic during the production loop, not only after it, and treat human-guided refinement as the recovery path when the critic flags a failure mid-loop.
**Source excerpt**: extraction-E15.md:157 — "- Critic audits during loop, not only at end"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### dream-agentic-evaluation.md — Candidate C254
**Pattern**: Guard against the "mirage of synthesis" failure — rewarding fluent but ungrounded synthesis — by making the judge check the artifact against the source material rather than rewarding polished invention.
**Source excerpt**: extraction-E15.md:164 — "- \"Mirage of Synthesis\" failure: rewarding ungrounded synthesis"
**Category**: validation-thinking
**Reliability**: HIGH

### directorbench-multi-agent-eval.md — Candidate C255
**Pattern**: Emit structured diagnostic verdicts (per-dimension findings) instead of a single score, so the evaluator reports what failed where — a lone number hides the diagnosable structure of the result.
**Source excerpt**: extraction-E15.md:170 — "- Structured diagnostic verdicts beat single scores"
**Category**: priorities
**Reliability**: HIGH-MEDIUM

### direct-claw-implementation.md — Candidate C256
**Pattern**: Treat the validator as a loop that wraps the editing process, not a one-shot gate, and document the failure mode of rigid constraints so later implementations do not repeat it.
**Source excerpt**: extraction-E15.md:177 — "- Validator is loop, not gate"
**Category**: priorities
**Reliability**: HIGH

### cutclaw-validate-before-render.md — Candidate C257
**Pattern**: Validate the cut before rendering rather than after — the validate-before-render ordering is a shared industry pattern, giving feedback at the cheap, reversible stage of the pipeline.
**Source excerpt**: extraction-E15.md:184 — "- Validate-before-render is shared industry pattern"
**Category**: technique-choice
**Reliability**: HIGH

### video-llm-hallucination-survey.md — Candidate C258
**Pattern**: Assume the validator itself is a hallucination risk rooted in limited temporal representation, and expect misjudgements where frames are sparse — sparse-frame verdicts need extra scrutiny.
**Source excerpt**: extraction-E15.md:191 — "- Validator itself is hallucination risk"
**Category**: validation-thinking
**Reliability**: HIGH

### vmram95-mcp-video.md — Candidate C259
**Pattern**: Expose video to agents through a canonical tool schema (get_video_info + extract_frames) with path-based input and structured output, using time-range parameters as the segmentation mechanism.
**Source excerpt**: extraction-E16.md:6 — "- Canonical tool schema: get_video_info + extract_frames"
**Category**: technique-choice
**Reliability**: MEDIUM-HIGH

### kitdevua-video-vision-mcp.md — Candidate C260
**Pattern**: Balance two tooling tiers — cheap local conversion vs native VLM understanding — and use a hybrid probe-then-escalate strategy so the heavy model is invoked only when the local tier cannot answer.
**Source excerpt**: extraction-E16.md:13 — "- Two-tier tool design: local conversion vs native VLM"
**Category**: tradeoffs
**Reliability**: MEDIUM

### video-creator-ffmpeg-mcp.md — Candidate C261
**Pattern**: Reuse the full editing tool surface (trim, concat, overlay, extract) as MCP tools with a documented positional overlay contract and configurable frame extraction, instead of inventing a parallel editing API.
**Source excerpt**: extraction-E16.md:19 — "- Full editing tool surface already built as MCP tools"
**Category**: technique-choice
**Reliability**: MEDIUM-HIGH

### noahworkman-mcp-ffmpeg.md — Candidate C262
**Pattern**: Wrap ffmpeg in a typed-JSON, QC-grade contract with render-ready validation as a tool-side feature, so the tool pre-verifies its output rather than shipping raw unvalidated results to the agent.
**Source excerpt**: extraction-E16.md:27 — "- Render-ready validation as tool-side feature"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### gamhoi-mcp-ffmpeg-tools.md — Candidate C263
**Pattern**: Keep screenshot/thumbnail extraction as a distinct primitive and expose ffprobe itself as a tool, so metadata inspection is a first-class call rather than a hidden side effect of another tool.
**Source excerpt**: extraction-E16.md:33 — "- Screenshot/thumbnail as distinct primitive"
**Category**: technique-choice
**Reliability**: MEDIUM

### mcp-ffmpeg-ecosystem.md — Candidate C264
**Pattern**: Recognise that the ffmpeg-over-MCP niche is saturated (4+ servers), so differentiation must come from feature range mapped to pipeline phases rather than from building yet another generic ffmpeg wrapper.
**Source excerpt**: extraction-E16.md:39 — "- ffmpeg-over-MCP idea is saturated (4+ servers)"
**Category**: tradeoffs
**Reliability**: MEDIUM

### gemini-video-understanding-agentic-2026.md — Candidate C265
**Pattern**: Let pricing drive where segmentation happens in agentic video understanding — the provider's chunking interface is both prebuilt and negotiable, and cost decides how coarsely you chunk.
**Source excerpt**: extraction-E16.md:48 — "- Pricing drives where segmentation happens"
**Category**: tradeoffs
**Reliability**: HIGH

### deep-video-discovery-clip-database.md — Candidate C266
**Pattern**: Chunk once into a multi-granularity database and answer through a three-tier tool ladder (browse → retrieve → inspect), letting the workflow emerge from tool use rather than being predefined.
**Source excerpt**: extraction-E16.md:54 — "- Three-tier tool ladder: browse → retrieve → inspect"
**Category**: technique-choice
**Reliability**: HIGH

### agentic-video-intelligence-avi.md — Candidate C267
**Pattern**: Split tools by retrieval intent — a Retrieve tool to fetch known content and a Perceive tool to observe — with the VLM kept as a critical fallback when the retriever misses.
**Source excerpt**: extraction-E16.md:60 — "- Retrieve vs Perceive tool split"
**Category**: technique-choice
**Reliability**: MEDIUM-HIGH

### avp-active-video-perception.md — Candidate C268
**Pattern**: Spend perception budget only where needed — don't caption everything upfront — and accept a modest accuracy cost (e.g., +5.7% vs full passes) for a large inference-time saving (18.4%) as worthwhile.
**Source excerpt**: extraction-E16.md:70 — "- Cost numbers: +5.7% accuracy at 18.4% inference time"
**Category**: tradeoffs
**Reliability**: HIGH

### egagent-entity-scene-graph.md — Candidate C269
**Pattern**: Use a multi-source retriever (visual + audio + entity graph) with an entity scene graph as the structured memory, so retrieval draws on several modalities instead of a single embedding.
**Source excerpt**: extraction-E16.md:76 — "- Entity scene graph as structured memory"
**Category**: technique-choice
**Reliability**: MEDIUM

### videodeepresearch-text-lrm-toolkit.md — Candidate C270
**Pattern**: Keep the reasoner text-only and let tools do the seeing — the context-window constraint is the reason to delegate perception to tools rather than push everything into the planning model.
**Source excerpt**: extraction-E16.md:82 — "- Context-window constraint as reason for tools"
**Category**: tradeoffs
**Reliability**: MEDIUM-HIGH

### mcp-tools-architecture.md — Candidate C271
**Pattern**: Register a vision tool once and share it across many agents — one shared tool defers the cost of maintenance and calibration to a single definition, and many consumers reuse it.
**Source excerpt**: extraction-E16.md:88 — "- One vision tool, many agents"
**Category**: priorities
**Reliability**: HIGH

### openai-agents-sdk-tools.md — Candidate C272
**Pattern**: Choose between the two sharing archetypes — agents-as-tools versus handoffs — explicitly, since they trade control transfer granularity against each other; MCP stays a first-class tool source in both.
**Source excerpt**: extraction-E16.md:94 — "- Two share archetypes: agents-as-tools vs handoffs"
**Category**: tradeoffs
**Reliability**: MEDIUM-HIGH

### langgraph-toolnode-shared-tools.md — Candidate C273
**Pattern**: Make a validation stage a built-in node of the tool graph (ValidationNode), so every tool call route passes through an explicit validation checkpoint rather than validating ad hoc.
**Source excerpt**: extraction-E16.md:104 — "- ValidationNode as built-in stage"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### crewai-tools-docs.md — Candidate C274
**Pattern**: Define each tool once as a named function with a description and let many consumers reuse it, bundling related tools into toolkits to keep the surface organised.
**Source excerpt**: extraction-E16.md:110 — "- One definition, many consumers"
**Category**: priorities
**Reliability**: MEDIUM

### videoagent2-uncertainty-cot.md — Candidate C275
**Pattern**: Account for tool noise as a known failure mode and make the reasoning uncertainty-aware — the LLM reasons while tools see, so uncertainty over noisy tool outputs must enter the chain-of-thought.
**Source excerpt**: extraction-E16.md:117 — "- Tool noise as known failure mode"
**Category**: validation-thinking
**Reliability**: HIGH

### morevqa-modular-reasoning.md — Candidate C276
**Pattern**: Compose reasoning as VLM-as-module with an LLM-as-composer across interpretable stages, using external memory as a first-class connector rather than threading everything through one model.
**Source excerpt**: extraction-E16.md:123 — "- VLM-as-module, LLM-as-composer"
**Category**: technique-choice
**Reliability**: HIGH

### vript-video-is-worth-thousands.md — Candidate C277
**Pattern**: Give the description tool a contract (script + shot types + camera movements) because descriptions feed everything downstream — a structured description contract makes downstream consumers buildable.
**Source excerpt**: extraction-E16.md:130 — "- Description tool contract: script + shot types + camera movements"
**Category**: technique-choice
**Reliability**: MEDIUM-HIGH

### lenswalk-reason-scheduled-observation.md — Candidate C278
**Pattern**: Parameterize the observation itself and assign explicit roles to tool calls (scan, focus, stitch), so different calls do different jobs in a scheduled observation over long content.
**Source excerpt**: extraction-E16.md:138 — "- Roles in tool call: scan, focus, stitch"
**Category**: technique-choice
**Reliability**: MEDIUM

### groundvqa-temporal-grounding.md — Candidate C279
**Pattern**: For long video, get the location before the answer — ground "where" first, then answer — and expose it as a single "where + what" tool-call contract rather than two disconnected calls.
**Source excerpt**: extraction-E16.md:144 — "- Location-before-answer for long video"
**Category**: priorities
**Reliability**: MEDIUM

### videowebarena-benchmark.md — Candidate C280
**Pattern**: Judge your own agent honestly against a human baseline (e.g., 13.3% vs 73.9%) and report the gap, treating any apparent tutorial effect on long-context performance as suspect rather than as progress.
**Source excerpt**: extraction-E16.md:149 — "- Honest baseline: 13.3% vs 73.9% human"
**Category**: validation-thinking
**Reliability**: HIGH

### self-rag-reflection.md — Candidate C281
**Pattern**: Thread explicit critique tokens through the generation as a validation chain, and make the trigger inspectable (visible in the output) so when retrieval fired can be audited post hoc.
**Source excerpt**: extraction-E17.md:9 — "- Critique tokens as validation chain"
**Category**: validation-thinking
**Reliability**: HIGH

### flare-active-retrieval.md — Candidate C282
**Pattern**: Use a threshold trigger for retrieval because it is the most auditable policy, and separate the decision into whether to retrieve and what to retrieve rather than folding them together.
**Source excerpt**: extraction-E17.md:14 — "- Threshold trigger is most auditable"
**Category**: priorities
**Reliability**: HIGH

### dragin-trigger-retrieval.md — Candidate C283
**Pattern**: Set an explicit efficiency budget for triggering retrieval, since a more sophisticated multivariate trigger costs more and must buy back enough accuracy to justify itself.
**Source excerpt**: extraction-E17.md:23 — "- Efficiency budget"
**Category**: tradeoffs
**Reliability**: MEDIUM-HIGH

### seakr-self-aware-retrieval.md — Candidate C284
**Pattern**: Prefer internal-state signals (what the model knows) over output heuristics as the trigger source — the internal estimate is the earlier and more direct evidence that a lookup is needed.
**Source excerpt**: extraction-E17.md:28 — "- Trigger source matters: internal states beat outputs"
**Category**: priorities
**Reliability**: MEDIUM-HIGH

### crag-corrective-retrieval.md — Candidate C285
**Pattern**: Grade the lookup itself with a tri-state verdict and contract a fallback into the pipeline — a single confidence score is not enough; say explicitly correct/incorrect/ambiguous and route each.
**Source excerpt**: extraction-E17.md:36 — "- Grade the lookup itself"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### toolformer-tool-calls.md — Candidate C286
**Pattern**: Let tool call behaviour be learned (kept only if it demonstrably reduces downstream perplexity) rather than hand-written, then layer the learned decision over simpler deterministic rules.
**Source excerpt**: extraction-E17.md:42 — "- Learned trigger vs hand-written rule"
**Category**: technique-choice
**Reliability**: HIGH

### semantic-entropy-uncertainty.md — Candidate C287
**Pattern**: Measure answer trustworthiness per question by comparing meanings rather than surface strings (semantic clustering of generations), accepting the compute cost of sampling as the price of meaning-level estimation.
**Source excerpt**: extraction-E17.md:50 — "- Meaning-compare, not string-compare"
**Category**: technique-choice
**Reliability**: HIGH

### kadavath-self-evaluation.md — Candidate C288
**Pattern**: Read a model's self-reported correctness (P(True)) as a promising but calibration-limited signal: check calibration empirically before treating self-evaluation as a trustworthy trigger.
**Source excerpt**: extraction-E17.md:58 — "- Calibration caveat"
**Category**: validation-thinking
**Reliability**: HIGH

### gruninger-fox-competency-questions.md — Candidate C289
**Pattern**: Treat answerability as a contract with the knowledge source: define competency questions up front and drive both evaluation and development from them, so "can this be answered" is checkable rather than a matter of taste.
**Source excerpt**: extraction-E17.md:63 — "- Answerability is a contract, not a judgment"
**Category**: priorities
**Reliability**: HIGH

### gruninger-fox-ontology-methodology.md — Candidate C290
**Pattern**: Take completeness as an acceptance criterion, not a hoped-for property: run through an informal-to-formal pipeline and only claim adequacy when a formal specification satisfies every competency question.
**Source excerpt**: extraction-E17.md:72 — "- Completeness as acceptance criterion"
**Category**: validation-thinking
**Reliability**: HIGH

### competency-questions-survey.md — Candidate C291
**Pattern**: Use competency questions twice — as specification and as the coverage test — but treat uneven or casual use of CQs in the field as a warning that the spec may not actually cover the answers.
**Source excerpt**: extraction-E17.md:78 — "- Dual role of CQs: spec + coverage test"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### squad20-abstention.md — Candidate C292
**Pattern**: Measure abstention as a first-class capability (a defined output for "cannot answer"), and note that adversarial unanswerability is the hard case where refusal must not degrade into guessing.
**Source excerpt**: extraction-E17.md:84 — "- Abstention is measurable capability"
**Category**: validation-thinking
**Reliability**: HIGH

### migres-missing-information.md — Candidate C293
**Pattern**: Contract a two-output response (answer OR missing-info) and let the trigger→query loop close organically: when missing-info fires, that output itself is the trigger for the next lookup.
**Source excerpt**: extraction-E17.md:91 — "- Two-output contract: answer or missing info"
**Category**: technique-choice
**Reliability**: MEDIUM-HIGH

### yin-selfaware-unanswerable.md — Candidate C294
**Pattern**: Model unanswerability as a taxonomy, not a single category, and treat a model's self-knowledge as real but bounded — use the know/unknow quadrant vocabulary to say exactly which kind of unknown is at play.
**Source excerpt**: extraction-E17.md:99 — "- Self-knowledge is real but bounded"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### evaluating-ontologies-competency-questions.md — Candidate C295
**Pattern**: Turn competency questions into executable tests, running them as a coverage suite so the ontology's concrete gaps surface as failing checks rather than as unexamined assumptions.
**Source excerpt**: extraction-E17.md:105 — "- CQs become executable tests"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### adaptive-rag-complexity.md — Candidate C296
**Pattern**: Treat retrieval effort as a routing decision: route easy questions past retrieval and vary the number of lookups by complexity, saving cost on simple cases while keeping coverage on hard ones.
**Source excerpt**: extraction-E17.md:111 — "- Retrieval effort is routing decision"
**Category**: tradeoffs
**Reliability**: MEDIUM-HIGH

### mallen-parametric-nonparametric.md — Candidate C297
**Pattern**: Treat lookups as a cost to minimise, justified by evidence (e.g., sparse entities have little parametric knowledge), so selective lookup is an evidence-backed allocation rather than a blanket policy.
**Source excerpt**: extraction-E17.md:120 — "- Lookups are cost to minimize"
**Category**: tradeoffs
**Reliability**: HIGH

### skr-self-knowledge-retrieval.md — Candidate C298
**Pattern**: Prefer the simplest workable trigger policy over blind routing policies, and keep the gate output checkable — complexity only pays when it beats a simpler policy, not for its own sake.
**Source excerpt**: extraction-E17.md:125 — "- Simplicity beats blind policies"
**Category**: priorities
**Reliability**: MEDIUM-HIGH

### mba-rag-bandit.md — Candidate C299
**Pattern**: Learn the retrieval-needed decision from feedback rather than hand rules, because reward feedback makes "necessary" operationally measurable — and verify a smaller router model is sufficient before scaling up.
**Source excerpt**: extraction-E17.md:133 — "- Reward makes \"necessary\" measurable"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### adaptive-retrieval-uncertainty-zoo.md — Candidate C300
**Pattern**: Classify the retrieval scheme into one-shot / iterative / adaptive first — the scheme choice is a technique decision distinct from what a specific retrieval call retrieves.
**Source excerpt**: extraction-E17.md:139 — "- Three-way split: one-shot / iterative / adaptive"
**Category**: technique-choice
**Reliability**: MEDIUM

### llms-do-not-know-unknowns.md — Candidate C301
**Pattern**: Treat a model's self-knowledge numbers as inflated and anchor the trigger externally — self-reported gating is task-dependent and cannot stand alone as the gate.
**Source excerpt**: extraction-E17.md:145 — "- Self-knowledge numbers are inflated"
**Category**: validation-thinking
**Reliability**: MEDIUM

### kalai-vempala-calibrated-hallucinate.md — Candidate C302
**Pattern**: Assume self-knowledge cannot be a complete gate: because some lookups are guaranteed necessary by theory, the gate must be external rather than purely internal confidence.
**Source excerpt**: extraction-E17.md:153 — "- Self-knowledge cannot be complete gate"
**Category**: validation-thinking
**Reliability**: MEDIUM-HIGH

### slimplm-proxy-retrieval.md — Candidate C303
**Pattern**: Trade a strong gate for a weak proxy model that decides where to look mid-flow, accepting coarser routing in exchange for cheap, always-on gating.
**Source excerpt**: extraction-E17.md:159 — "- Weak proxy model decides where to look"
**Category**: tradeoffs
**Reliability**: MEDIUM

### mt-infoseek-information-seeking.md — Candidate C304
**Pattern**: Reserve a decision for "lookup vs ask" itself, not just which lookup to run — when to seek information externally is a choice the agent should make, guided by how underspecified the question is.
**Source excerpt**: extraction-E17.md:165 — "- Lookup vs ask is itself a decision"
**Category**: priorities
**Reliability**: MEDIUM

### clip-openai-zero-shot-vision.md — Candidate C305
**Pattern**: Use a zero-shot interface for re-purposing (coarse local classification) because it is cheap and robust at coarse granularity, but re-check the trade-off at fine granularity where it is known to be unreliable.
**Source excerpt**: extraction-E18.md:7 — "- Cost/benefit calibration: cheap/robust at coarse, unreliable at fine"
**Category**: tradeoffs
**Reliability**: HIGH

### google-video-intelligence-vision-api.md — Candidate C306
**Pattern**: Ask for analysis at multiple granularities — segment, shot, frame — so the level of answer matches the question, accepting managed-service constraints in exchange for the multi-level interface.
**Source excerpt**: extraction-E18.md:13 — "- Multi-level granularity: segment → shot → frame"
**Category**: priorities
**Reliability**: HIGH

### itu-r-bt500-subjective-assessment.md — Candidate C307
**Pattern**: Only treat a subjective result as valid under controlled-viewing and defined-scale preconditions; substitute an existing standard method only when the judgment type matches the method's ladder.
**Source excerpt**: extraction-E18.md:22 — "- Validation preconditions: controlled viewing + defined scales"
**Category**: validation-thinking
**Reliability**: HIGH

### itu-t-p910-subjective-assessment-multimedia.md — Candidate C308
**Pattern**: Engineer the subject side (viewers, instruction, task environment) as a first-class decision rather than an afterthought — the quality of subjective measurement depends on subject-side design.
**Source excerpt**: extraction-E18.md:28 — "- Subject-side engineering as first-class decision"
**Category**: priorities
**Reliability**: HIGH

### ntia-subjective-testing-standards.md — Candidate C309
**Pattern**: Accept a small panel (tens of viewers and clips) as statistically sufficient when running subjective tests, trading panel size against cost while keeping the comparability caveat that raw scores must be transformed across studies.
**Source excerpt**: extraction-E18.md:35 — "- Scale-setting: tens of viewers and clips sufficient"
**Category**: tradeoffs
**Reliability**: HIGH

### test-screening-practice.md — Candidate C310
**Pattern**: Prioritise fresh-eyes review as a structural necessity, weigh patterns over single incidents, and balance editorial authority so feedback informs but never overrules the edit decision.
**Source excerpt**: extraction-E18.md:41 — "- Fresh-eyes principle as structural necessity"
**Category**: priorities
**Reliability**: MEDIUM

### video-llava-unified-vision-language.md — Candidate C311
**Pattern**: Use a single unified model for both images and video so one representation serves all modalities, running locally at 7B scale instead of cloud-bound — and validate by benchmark deltas.
**Source excerpt**: extraction-E18.md:49 — "- Unified representation: one model for images AND video"
**Category**: technique-choice
**Reliability**: HIGH