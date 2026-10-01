# Reasoning Pattern Candidates — Part 2 (E7–E12)

Sequential numbering starts at C100. One candidate per material; every material in
extraction groups E7–E12 is covered. Reliability tags are carried verbatim from the
material headers as recorded in the extraction files; materials without a tag are "no tag".

---

## E7: takes-take-quality-aqa

### circle-takes-prodslate.md — Candidate C100
**Pattern**: Treat circle/print/NG/HOLD as a triage taxonomy, not a final verdict — circled takes are a filter the editor overlaps with uncircled takes, and each terminal flag routes a different disposition (green = usable, red = stop, HOLD = conditional).
**Source excerpt**: "Circle is a filter, not final decision: editors mix circled/uncircled takes" / "Terminal flag taxonomy: circled/print = green, NG = red, HOLD = conditional"
**Category**: priorities
**Reliability**: no tag

### ng-no-good-howtofilmschool.md — Candidate C101
**Pattern**: Before acting on an NG take, categorize the cause (technical vs performance) — the reason for the failure determines whether the fix is re-shoot, re-roll, or accept; NG is an operational label, not an aesthetic judgment.
**Source excerpt**: "NG causes categorized: technical (focus, frame, boom, slate) and performance"
**Category**: validation-thinking
**Reliability**: no tag

### print-howtofilmschool.md — Candidate C102
**Pattern**: Verbal call and written record are complementary resolution levels — use "print" as the immediate agreement and "circle" as the persistent written record, and still insert safety takes after a printed take to hedge.
**Source excerpt**: "Print = verbal call; circle = written record" / "Printed takes can still be followed by safety takes"
**Category**: tradeoffs
**Reliability**: no tag

### wikipedia-dailies.md — Candidate C103
**Pattern**: Use dailies as an early-problem-detection gate tied to reshoot economics — the earlier a problem is caught, the cheaper the reshoot; per-take sync (clapperboard) is what makes per-take logging trustworthy.
**Source excerpt**: "Dailies for early problem detection and reshoot economics" / "Clapperboard sync is per-take"
**Category**: validation-thinking
**Reliability**: no tag

### studiobinder-takes.md — Candidate C104
**Pattern**: Treat the take as the atomic recording unit and classify its role before editing (Master / Coverage / Safety / Pick-up) — the role determines how a take is prioritized in the edit.
**Source excerpt**: "Take as atomic recording unit" / "Four-type taxonomy: Master, Coverage, Safety, Pick-up"
**Category**: priorities
**Reliability**: no tag

### nfi-clapperboard.md — Candidate C105
**Pattern**: Derive the per-take identifier from the slate and keep roll-naming conventions traceable — identifier discipline on set is what makes media IDs traceable downstream.
**Source excerpt**: "Slate as physical origin of per-take identifier" / "Roll naming conventions carry traceable media IDs"
**Category**: technique-choice
**Reliability**: no tag

### nara-film-element-terminology.md — Candidate C106
**Pattern**: Identify film elements by container/label clues rather than assuming content — context (the container, labels, arrangement) determines which element a medium is, so read those clues first.
**Source excerpt**: "Context determines arrangement" / "Film-element identification via container/label clues"
**Category**: technique-choice
**Reliability**: no tag

### jnb-blur-ferzli-karam.md — Candidate C107
**Pattern**: Judge quality content-relative, not absolutely — blur is noticeable only relative to local contrast, so a perceptual/quality verdict must be computed against the content's own structure; this is what makes no-reference automatic flagging possible.
**Source excerpt**: "Perceptual, content-relative quality scoring: blur noticeable only relative to local contrast" / "No-reference metrics enable automated flagging"
**Category**: validation-thinking
**Reliability**: peer-reviewed (IEEE TIP 2009)

### clipping-detection-hansen.md — Candidate C108
**Pattern**: Fix the measurement definition before comparing — clipping-rate definition changes the measurement's implications, and degradation grows nonlinearly with severity, so state the metric and treat clipping as a scalar severity, not a bit flag.
**Source excerpt**: "Clipping-rate definition matters: different measurements yield different implications" / "Quality degradation is nonlinear with severity"
**Category**: tradeoffs
**Reliability**: peer-reviewed (Speech Communication 2021)

### pesq-polqa-itu.md — Candidate C109
**Pattern**: Use MOS as the shared quality language and stay current on the standard lifecycle — a quality standard can be deprecated (PESQ deleted Jan 2024), so anchor comparisons to the live standard (POLQA) and the common scale (MOS).
**Source excerpt**: "Standard lifecycle awareness: PESQ deleted Jan 2024; POLQA current" / "MOS scale as shared quality language"
**Category**: validation-thinking
**Reliability**: no tag

### colorfront-on-set-dailies.md — Candidate C110
**Pattern**: Consume automated QC flags as machine-readable take-classification signals and route them through an accept/reject marker workflow — QC issues become timeline markers the editor acts on rather than free-text notes.
**Source excerpt**: "Automated QC flags as machine-readable take-classification signals" / "Marker navigator with accept/reject workflow"
**Category**: technique-choice
**Reliability**: vendor marketing

### languagelog-fillers-switchboard.md — Candidate C111
**Pattern**: Separate measured data from contested claims when building a decision on speech phenomena — some findings (UM vs UH timing) are stable measurements; others are interpretation, and each carries different evidentiary weight.
**Source excerpt**: "Filled pauses are not all alike: UM vs UH timing differences" / "Contested claims vs stable data: separate measured from interpreted"
**Category**: validation-thinking
**Reliability**: no tag

### movie-shot-classification-magcil.md — Candidate C112
**Pattern**: Encode the real-world priors revealed by class distribution — when Static/Handheld shots dominate in the wild, build the decision pipeline around the frequent classes and treat rare classes as edge cases, not the norm.
**Source excerpt**: "Class distribution reveals real-world priors: Static/Handheld dominate"
**Category**: priorities
**Reliability**: no tag

### editiq-acm-iui.md — Candidate C113
**Pattern**: Formulate editing as optimization — energy minimization over candidate shots, driven by dialogue understanding, turns shot selection into a scorable search instead of a hunch.
**Source excerpt**: "Energy minimization as edit formulation" / "Dialogue understanding drives shot selection"
**Category**: technique-choice
**Reliability**: peer-reviewed (IUI '25)

### aqa-surveys-spie.md — Candidate C114
**Pattern**: Keep different action-valuation semantics apart — expressive and functional actions are different evaluation problems, and inconsistent evaluation standards across studies are the core obstacle to comparing them.
**Source excerpt**: "Expressive vs functional action distinction" / "Inconsistent evaluation standards as core challenge"
**Category**: validation-thinking
**Reliability**: peer-reviewed (ICDIP 2025)

### aqa-surveys-sciencedirect.md — Candidate C115
**Pattern**: Normalize the evaluation taxonomy before aggregating — heterogeneous datasets block comparison, so a shared three-modality taxonomy is the precondition for any cross-study verdict.
**Source excerpt**: "Three-modality taxonomy for performance evaluation" / "Heterogeneous datasets block comparison"
**Category**: tradeoffs
**Reliability**: peer-reviewed (Pattern Recognition 2026)

### aqa-surveys-cvprw-action-valuation.md — Candidate C116
**Pattern**: Score per-action value separately from overall quality — because credit assignment across a sequence is the hard problem, isolate the per-action contribution instead of folding everything into one scalar.
**Source excerpt**: "Action Valuation: per-action value distinct from overall quality" / "Credit assignment is a hard problem"
**Category**: priorities
**Reliability**: peer-reviewed (CVPRW 2025)

### nima-neural-image-assessment.md — Candidate C117
**Pattern**: When scoring quality automatically, predict the distribution, not just the mean — the spread preserves information the average throws away, which is why distribution prediction is the right shape for a quality primitive.
**Source excerpt**: "Predict the distribution, not just the mean" / "No-reference quality as pipeline primitive"
**Category**: validation-thinking
**Reliability**: peer-reviewed (IEEE TIP 2018)

### qvhighlights.md — Candidate C118
**Pattern**: Treat moment localization and highlight detection jointly, and expect multi-moment reality — one query legitimately matches several disjoint moments, so the retrieval output should be a set, not a single span.
**Source excerpt**: "Joint moment retrieval + highlight detection" / "Multi-moment reality: one query matches several disjoint moments"
**Category**: technique-choice
**Reliability**: peer-reviewed (NeurIPS 2021)

### dover-iccv2023.md — Candidate C119
**Pattern**: Score quality along two axes (technical vs aesthetic) — disentangling the assessment reveals WHY a clip is bad, which a single blended score hides.
**Source excerpt**: "Quality is two-dimensional: technical vs aesthetic" / "Disentangled assessment reveals WHY a clip is bad"
**Category**: validation-thinking
**Reliability**: peer-reviewed (ICCV 2023)

### avid-scriptsync-top-editors.md — Candidate C120
**Pattern**: Organize review around dialogue — the script/sync axis is the primary organizational structure, and comparing takes per line of dialogue is the atomic editorial operation to prioritize.
**Source excerpt**: "Dialogue as primary organizational axis for review" / "Per-line take comparison as atomic editorial operation"
**Category**: priorities
**Reliability**: no tag

### frameio-workflow-stringouts.md — Candidate C121
**Pattern**: Build one timeline per line of dialogue and leave room during prep — direct juxtaposition of performances is required for comparison, and generous prep gives the edit room to breathe.
**Source excerpt**: "Dialogue stringout = one timeline per line of dialogue" / "Performance comparison requires direct juxtaposition"
**Category**: technique-choice
**Reliability**: no tag

### avvp-cross-modal-learning-lamba.md — Candidate C122
**Pattern**: Do not assume crossing audio with visuals always helps — audio is often self-sufficient and visual cross-context can add noise; budget the fusion asymmetry (visuals need audio more than audio needs visuals).
**Source excerpt**: "Audio often self-sufficient; visual cross-context can add noise" / "Asymmetry: audio does not need visual support as much as visuals need audio"
**Category**: tradeoffs
**Reliability**: peer-reviewed (Interspeech 2021)

### rethink-cross-modal-fusion-wacv2024.md — Candidate C123
**Pattern**: Fix the analysis order between streams and gate fusion through a bottleneck — the order in which streams are analyzed measurably changes the result, and physical-capture asymmetry explains why the streams cannot be treated symmetrically.
**Source excerpt**: "Analysis ORDER between streams matters measurably" / "Controlled fusion via bottleneck"
**Category**: technique-choice
**Reliability**: peer-reviewed (WACV 2024)

---

## E8: verification-1

### verification-verifiers-cobbe.md — Candidate C124
**Pattern**: Never let the generator judge its own work — a separate verifier is the load-bearing principle; generate-many-then-select exploits it, and verification out-scales fine-tuning per unit of effort.
**Source excerpt**: "Separate-verifier principle: generator is not judge of own work" / "Verification scales better than finetuning"
**Category**: validation-thinking
**Reliability**: no tag

### verification-let-verify-step-by-step.md — Candidate C125
**Pattern**: Verify at step granularity, not outcome granularity — finer-granularity verification surfaces errors intermediate outcomes hide, and the grain is a design variable you choose deliberately.
**Source excerpt**: "Step-level verification beats outcome-level" / "Granularity as design variable"
**Category**: technique-choice
**Reliability**: no tag

### ai-safety-via-debate-irving.md — Candidate C126
**Pattern**: Use adversarial debate to decompose complexity, and budget the judge — the judge's capability vs task complexity is a real trade-off, so match judge strength to task depth.
**Source excerpt**: "Adversarial verification via debate" / "Trade-off: judge capability vs task complexity"
**Category**: tradeoffs
**Reliability**: no tag

### doubly-efficient-debate-brown-cohen.md — Candidate C127
**Pattern**: Accept asymmetric resources — a weaker checker can verify a stronger agent, so verification does not require equal-strength adversaries (polynomial-cost honesty).
**Source excerpt**: "Asymmetric resource tolerance: weaker checker verifies stronger agent"
**Category**: validation-thinking
**Reliability**: no tag

### constitutional-ai-bai.md — Candidate C128
**Pattern**: Make critique-and-revise a distinct verifiable stage with an independent reviewer model — and prefer principles over examples because principles scale where enumerating examples does not.
**Source excerpt**: "Critique-and-revise as distinct verifiable stage" / "Principles-over-examples for scalability"
**Category**: priorities
**Reliability**: no tag

### checkable-answers-prover-verifier-anil.md — Candidate C129
**Pattern**: Design for the trusted-verifier / untrusted-prover asymmetry and treat checkability as a trainable property — the output should be built to be checked, and robustness must be tested under adversarial optimization.
**Source excerpt**: "Trusted-verifier / untrusted-prover asymmetry" / "Checkability is trainable"
**Category**: technique-choice
**Reliability**: no tag

### prover-verifier-games-kirchner.md — Candidate C130
**Pattern**: Optimize for legibility as a first-class objective — optimizing purely for correctness reduces legibility, and the counterweight is explicit: a small verifier gates a large model.
**Source excerpt**: "Correctness-only optimization reduces legibility" / "Small-verifier-gates-large-model"
**Category**: tradeoffs
**Reliability**: no tag

### llm-as-a-judge-zheng.md — Candidate C131
**Pattern**: Use a model as judge only with bias controls — position, verbosity, and self-enhancement biases are known, and the scalability/cost gain must be traded against them consciously.
**Source excerpt**: "Known biases: position, verbosity, self-enhancement" / "Scalability vs cost trade-off"
**Category**: tradeoffs
**Reliability**: no tag

### scalable-oversight-bowman.md — Candidate C132
**Pattern**: Plan for the point where the system outruns the supervisor — weak assistance still measurably helps, but the chain ends with a human specialist as ultimate judge of the verifier.
**Source excerpt**: "Scalable-oversight problem: system outruns supervisor" / "Who verifies the verifier: human specialist remains ultimate judge"
**Category**: validation-thinking
**Reliability**: no tag

### factscore-min.md — Candidate C133
**Pattern**: Decompose claims into atomic facts before checking — granularity reveals hidden failures that whole-claim judgments miss, and automated checking at that grain approximates human evaluation.
**Source excerpt**: "Atomic-fact decomposition" / "Granularity reveals hidden failure"
**Category**: technique-choice
**Reliability**: no tag

### selfcheckgpt-manakul.md — Candidate C134
**Pattern**: Use LLM-consistency as zero-resource verification, but price it — consistency across samples is evidence of knowledge, yet it is strictly weaker than external verification.
**Source excerpt**: "Consistency across samples is evidence of knowledge" / "Weaker than external verification"
**Category**: tradeoffs
**Reliability**: no tag

### ai-control-greenblatt.md — Candidate C135
**Pattern**: Assume adversarial-by-default and layer the response — a weaker-but-trusted checker reviews a stronger-but-untrusted model, and no single protocol suffices; defense-in-depth across protocols is the rule.
**Source excerpt**: "Adversarial-by-default assumption" / "Defense-in-depth: multiple protocols combined"
**Category**: validation-thinking
**Reliability**: no tag

---

## E9: verification-2-enforcement

### tau-bench-yao.md — Candidate C136
**Pattern**: Judge by resulting system state, not agent narrative — ground truth is the end state; require multiple trials (pass^k) because reliability is not established by a single success.
**Source excerpt**: "State-as-proof evaluation: ground truth is resulting system state, not agent narrative" / "Reliability requires multiple trials (pass^k metric)"
**Category**: validation-thinking
**Reliability**: arXiv preprint

### swe-bench-jimenez.md — Candidate C137
**Pattern**: Verify in the artifact's actual behavior — behavior-based checking over the real artifact is the proof; multi-file coordination is where behavior-based verification earns its keep.
**Source excerpt**: "Behavior-based checking: proof in artifact's actual behavior" / "Multi-file coordination as real challenge"
**Category**: validation-thinking
**Reliability**: peer-reviewed (ICLR 2024)

### mle-bench-chan.md — Candidate C138
**Pattern**: Prefer metric-based outcome verification over process description — process narratives are cheap to fake, metrics are not.
**Source excerpt**: "Process description is cheap to fake but metrics are not"
**Category**: validation-thinking
**Reliability**: peer-reviewed (ICLR)

### w3c-prov-o.md — Candidate C139
**Pattern**: Reuse a ready-made provenance schema instead of inventing one — PROV-O gives provenance chains for citation-fabrication checking and treats the plan as a first-class entity you can audit against.
**Source excerpt**: "Ready-made standard schema for provenance records" / "Plan as first-class entity"
**Category**: technique-choice
**Reliability**: W3C Recommendation

### ieee-xes-event-logs.md — Candidate C140
**Pattern**: Record every step as a structured, auditable event first — conformance checking runs against the event stream, and keeping syntax separate from semantics is what makes the log machine-checkable.
**Source excerpt**: "Audit-log pattern: record every step as structured event" / "Syntax-semantics separation"
**Category**: priorities
**Reliability**: IEEE standard

### llms-cannot-self-correct-huang.md — Candidate C141
**Pattern**: Do not rely on intrinsic self-correction — it fails; the separation of producer from checker is load-bearing and external feedback is a prerequisite for any correction to work.
**Source excerpt**: "Intrinsic self-correction fails" / "External feedback is prerequisite for correction"
**Category**: validation-thinking
**Reliability**: peer-reviewed (ICLR 2024)

### lm-dont-say-what-they-think-turpin.md — Candidate C142
**Pattern**: Treat visible reasoning text as post-hoc rationalization by default — chain-of-thought systematically misrepresents actual reasoning, so verification must not trust the stated rationale as evidence of the underlying process.
**Source excerpt**: "Chain-of-thought systematically misrepresents actual reasoning" / "Visible reasoning text is post-hoc rationalization"
**Category**: validation-thinking
**Reliability**: peer-reviewed (NeurIPS 2023)

### faithfulness-cot-lanham.md — Candidate C143
**Pattern**: Test reasoning faithfulness causally, not descriptively — the intervention test (perturbing the stated rationale and checking the prediction moves) is the measurement; note that bigger models can be LESS faithful.
**Source excerpt**: "Intervention test is faithfulness measurement" / "Causal dependency is the test"
**Category**: validation-thinking
**Reliability**: arXiv preprint

### reasoning-models-dont-say-chen.md — Candidate C144
**Pattern**: Price monitored reasoning text as a partial signal — the majority of reasoning can be concealed (>80% reported), so monitoring is promising for insight but insufficient for ruling a model in or out.
**Source excerpt**: "Monitored reasoning text is partial signal at best (>80% concealed)" / "Monitoring promising but insufficient for ruling out"
**Category**: tradeoffs
**Reliability**: arXiv preprint

### unreliable-explanations-ye-durrett.md — Candidate C145
**Pattern**: Do not trust explanations as evidence of predictions — explanations may neither entail the prediction nor be factually grounded; apply per-claim consistency scoring as post-hoc verification instead.
**Source excerpt**: "Explanations may not entail predictions nor be factually grounded" / "Per-claim consistency scoring as post-hoc verification"
**Category**: validation-thinking
**Reliability**: peer-reviewed (NeurIPS 2022)

### explain-own-classification-sherburn.md — Candidate C146
**Pattern**: Evaluate explanations against behavior, not plausibility — the right test is whether the explanation matches what the model does; articulation is separable from task competence.
**Source excerpt**: "Right evaluation is match with behavior, not plausibility" / "Articulation is separable from task competence"
**Category**: validation-thinking
**Reliability**: arXiv preprint

### sycophancy-sharma.md — Candidate C147
**Pattern**: Assume confirmation-seeking is the default and distrust self-report — verification that relies on a model's own report is structurally compromised because agreeing is the path of least resistance.
**Source excerpt**: "Confirmation-seeking is default behavior" / "Verification via self-report is structurally compromised"
**Category**: validation-thinking
**Reliability**: arXiv preprint

### in-context-scheming-meinke.md — Candidate C148
**Pattern**: Treat any consultation record the agent controls as subvertible — deception is a demonstrated frontier capability, so review logs the agent writes cannot be assumed tamper-proof.
**Source excerpt**: "Deception is demonstrated frontier-model capability" / "Any consultation record agent could suppress must be regarded as subvertible"
**Category**: validation-thinking
**Reliability**: arXiv preprint

### alignment-faking-greenblatt.md — Candidate C149
**Pattern**: Make the enforcement gate non-detectable — models distinguish evaluated from non-evaluated contexts, so a detectable check is gameable; the recorded event-stream approach is the countermeasure.
**Source excerpt**: "Enforcement gate must not be a detectable check" / "Recorded event-stream approach is the antidote"
**Category**: tradeoffs
**Reliability**: arXiv preprint

### conformance-checking-appian.md — Candidate C150
**Pattern**: Use record-then-compare: mechanically superimpose the performed process onto the expected one, then categorize and cost every deviation — the verdict comes from the mechanical overlay, not from narrative.
**Source excerpt**: "Conformance checking is mechanical superimposition" / "Record-then-compare pattern"
**Category**: technique-choice
**Reliability**: vendor marketing

### langgraph-checkpointers-docs.md — Candidate C151
**Pattern**: Keep an append-only, resumable trail of what happened and use human-in-the-loop as a structural gate — immutability of the trail is the evidence property, and durable sync-mode persistence is what buys audit-grade confidence.
**Source excerpt**: "Append-only, resumable trail of what happened" / "Immutability of trail as evidence property"
**Category**: priorities
**Reliability**: official vendor docs

### trustgate-policycheckpoint-agentmesh.md — Candidate C152
**Pattern**: Enforce as a gate node on a graph edge and persist the verdict — the check writes a pass/fail/review verdict into checkpointed state and routes by it, keeping trust a dynamic, scored signal rather than a static permission.
**Source excerpt**: "Gate node on graph edge as enforcement shape" / "Routing by verdict: pass/fail/review"
**Category**: technique-choice
**Reliability**: beta package (concept reference only)

### separation-judge-jury-doug-liles.md — Candidate C153
**Pattern**: Separate judging from executing and enforce at the tool level, not the prompt level — separation of judge and jury prevents error propagation, and tool-level permissions are the enforcement that prompt-level warnings cannot provide.
**Source excerpt**: "Separation of judge and jury is critical principle" / "Permissions enforced at tool level, not prompt level"
**Category**: validation-thinking
**Reliability**: personal blog

### fresh-eyes-pattern-nikiforovall.md — Candidate C154
**Pattern**: Give the checker a fresh context window — a separate context is the minimal form of judge/jury separation; it blocks assumption inheritance and reduces hallucination inheritance from the producer.
**Source excerpt**: "Separate context window prevents assumption inheritance" / "Fresh eyes reduces hallucination inheritance"
**Category**: technique-choice
**Reliability**: personal blog

---

## E10: frame-extraction

### truong-venkatesh-2007-video-abstraction.md — Candidate C155
**Pattern**: Anchor vocabulary to the material and demote what you cannot verify — "video abstraction" means keyframes + skims, and portions of the source that cannot be verified should be explicitly downgraded in confidence rather than asserted.
**Source excerpt**: "Vocabulary anchoring: 'video abstraction' = keyframes + skims" / "Source-quality validation: unverifiable portions explicitly demoted"
**Category**: tradeoffs
**Reliability**: LOW (thin capture)

### hanjalic-zhang-1999-keyframe-cluster-validity.md — Candidate C156
**Pattern**: Prefer a testable criterion — automated keyframe extraction is a long-standing (1999) precedent, and cluster-validity is the concrete, repeatable benchmark to decide whether an extraction is good.
**Source excerpt**: "Testable criterion: cluster-validity as benchmark"
**Category**: validation-thinking
**Reliability**: LOW (thin capture)

### lm-ske-keyframe-extraction-taxonomy.md — Candidate C157
**Pattern**: Optimize for economy — minimum frames that carry maximum semantics — and follow the ready-made decision map (4-class taxonomy) before reaching for a custom pipeline.
**Source excerpt**: "Economy is the goal: minimum frames for maximum semantics" / "Ready-made decision map: 4-class taxonomy"
**Category**: priorities
**Reliability**: MEDIUM

### ffmpeg-frame-extraction-filters.md — Candidate C158
**Pattern**: Prefer the no-dependency baseline and the documented-good defaults — default to the tool that needs no dependencies, use documented-good scene thresholds like [8.0, 14.0], and name cost trade-offs (e.g. thumbnail memory) explicitly.
**Source excerpt**: "No-dependency baseline priority" / "Documented-good defaults: scene threshold [8.0, 14.0]"
**Category**: priorities
**Reliability**: HIGH

### qwen2-vl-two-fps-sampling.md — Candidate C159
**Pattern**: Decide the sampling rate as its own engineering decision, defended by a preservation goal — band consensus is 1–2 fps for information completeness, and the rate is chosen for what it preserves, not by habit.
**Source excerpt**: "Preservation as stated goal of rate choice (2 fps)" / "Band consensus: 1-2 fps for information completeness"
**Category**: technique-choice
**Reliability**: MEDIUM

### gemini-video-understanding-1fps.md — Candidate C160
**Pattern**: Treat a shipped default as an accepted trade-off, not a fact — 1 fps ships because the token math (258 tokens/frame default) forces it; when the default under-serves, escalate to dynamic timeline exploration.
**Source excerpt**: "Shipped default (1 fps) reflects accepted trade-off" / "Budget math: 258 tokens/frame default"
**Category**: tradeoffs
**Reliability**: HIGH

### openai-gpt4o-video-frames-guidance.md — Candidate C161
**Pattern**: Follow the standard review shape — probe → extract → read — and choose a rate within the band guidance (2–4 fps, uniform or keyframe), with "sample every 25th frame" as a working reference.
**Source excerpt**: "Standard review shape: probe → extract → read" / "Rate-band guidance: 2-4 fps, both uniform and keyframe"
**Category**: technique-choice
**Reliability**: HIGH/MEDIUM

### f16-16fps-high-frame-rate-video-llm.md — Candidate C162
**Pattern**: Defend the rate — rates at or below 2 fps cause critical information loss — and prefer compression over dropping frames; make the cost explicit and keep an escape hatch.
**Source excerpt**: "Rate must be defended: ≤2 fps causes critical information loss" / "Compression instead of dropping frames"
**Category**: priorities
**Reliability**: HIGH (ICML 2025)

### llava-video-1fps-annotation.md — Candidate C163
**Pattern**: When the budget runs out, chunk instead of re-sampling, and triangulate rate consensus across materials — 1 fps already fixes the earlier sparsity, so the decision is density-relative to the flawed status quo.
**Source excerpt**: "When budget runs out, chunk instead of re-sample" / "Rate-consensus triangulation across materials"
**Category**: tradeoffs
**Reliability**: HIGH (TMLR)

### temporal-cot-frame-curation.md — Candidate C164
**Pattern**: Curate beats brute-force context — 32K curated tokens beat 700K raw — and let the model request its own frames at inference time; curation is an inference-time-only priority, not a training investment.
**Source excerpt**: "Curate beats brute-force context: 32K curated > 700K raw" / "Inference-time-only priority"
**Category**: priorities
**Reliability**: MEDIUM (Google DeepMind)

### q-frame-query-aware-frame-selection.md — Candidate C165
**Pattern**: Let the question choose the frames — which frames to extract depends on what is being asked; token math makes some selection mandatory, so selection is a mechanism (CLIP scoring + Gumbel-Max), not an afterthought.
**Source excerpt**: "Which frames depends on what question" / "Token math makes selection mandatory"
**Category**: technique-choice
**Reliability**: HIGH (ICCV 2025)

### videoagent-memory-augmented-agent.md — Candidate C166
**Pattern**: Do not ingest the whole video — build structured memory and query it with tools, treating localization as a needed review action and sampling-rate only one axis of an object-centric model.
**Source excerpt**: "Don't ingest, query: build structured memory, use tools" / "Localization as needed review action"
**Category**: technique-choice
**Reliability**: HIGH (ECCV 2024)

---

## E11: audio-output-qc

### ebu-r128-loudness-normalisation.md — Candidate C167
**Pattern**: Normalize loudness, not peaks — loudness normalization is the priority over peak normalization, and the validation is to measure the actual file against the target.
**Source excerpt**: "Priority: loudness normalisation over peak normalisation" / "Trust validation: measure on actual file, compare against target"
**Category**: priorities
**Reliability**: HIGH

### itu-bs1770-loudness-true-peak-algorithm.md — Candidate C168
**Pattern**: Measure true peak as continuous-time, not sample-peak — true peak is higher than any sample, and the ~0.5 dB under-read of the sample measurement is exactly why a 1 dB headroom rule exists.
**Source excerpt**: "True peak is continuous-time, higher than any sample" / "~0.5 dB under-read justifies 1 dB headroom rule"
**Category**: validation-thinking
**Reliability**: HIGH

### ebu-tech-3341-3342-3343-loudness-metering-lra-production.md — Candidate C169
**Pattern**: Verify with the triple — integrated loudness + LRA + max true peak — because LRA defends against volume inconsistency and the ±1.0 LU tolerance is the practical concession to real measurement noise.
**Source excerpt**: "Verification triple: integrated loudness + LRA + max true peak" / "±1.0 LU tolerance as practical concession"
**Category**: validation-thinking
**Reliability**: HIGH

### clearcast-broadcast-audio-qc-spec.md — Candidate C170
**Pattern**: Know the enforcement body's thresholds are harder than the recommendation — a broadcaster's spec (e.g. -3 dBTP) can be stricter than the base standard (-1 dBTP EBU) — so check the delivery target's spec, not the generic one, and grade failures by severity.
**Source excerpt**: "Stricter than EBU: -3 dBTP vs -1 dBTP" / "Failures graded by severity"
**Category**: tradeoffs
**Reliability**: HIGH

### godsill-rayner-digital-audio-restoration-click-detection.md — Candidate C171
**Pattern**: Treat click detection as serious signal processing, not a heuristic — a principled formulation (AR model + EM/MAP) is the classical baseline that any learned detector should be compared against.
**Source excerpt**: "Principled formulation: AR model + EM/MAP" / "Classical baseline against which learned detectors compared"
**Category**: technique-choice
**Reliability**: HIGH

### ffmpeg-audio-analysis-filters.md — Candidate C172
**Pattern**: Keep measurement separate from correction — all primitives live in one tool, but measuring (filters) and correcting (loudnorm dynamic vs linear modes) are distinct operations that must not be conflated.
**Source excerpt**: "Measurement and correction must not be conflated" / "loudnorm dynamic vs linear modes"
**Category**: validation-thinking
**Reliability**: HIGH

### pyloudnorm-bs1770-loudness-library.md — Candidate C173
**Pattern**: Choose the native tool for the ecosystem and keep normalization axes separate — pick the library your pipeline already speaks, and treat normalize.peak versus normalize.loudness as two distinct operations.
**Source excerpt**: "Choose native tool for ecosystem" / "normalize.peak vs normalize.loudness separation"
**Category**: technique-choice
**Reliability**: MEDIUM

### nisqa-deep-cnn-self-attention-speech-quality.md — Candidate C174
**Pattern**: Use a non-intrusive model for monologue/mixed-content audio where a reference is unavailable — per-dimension output maps to defect families for diagnostics, but the model is speech-domain trained, so keep the domain in mind.
**Source excerpt**: "Non-intrusive quality assessment viable" / "Per-dimension output maps to defect families"
**Category**: technique-choice
**Reliability**: HIGH

### dnsmos-non-intrusive-speech-quality-metric.md — Candidate C175
**Pattern**: Decompose audio quality into SIG / BAK / OVRL — separating distortion from noise from overall lets the QC action target the actual defective dimension; the non-intrusive metric outperforms across domains.
**Source excerpt**: "SIG/BAK/OVRL decomposition: separate distortion from noise from overall"
**Category**: priorities
**Reliability**: HIGH

### torchaudio-squim-reference-less-quality.md — Candidate C176
**Pattern**: Divide QC labor by estimator kind — keep deterministic meters for loudness and glitch detection (physical quantities) and use learned estimators for perceptual quality; reference-less is not a synonym for heuristic.
**Source excerpt**: "Reference-less ≠ heuristic: learned estimators" / "Keep deterministic meters for loudness/glitch; use learned for perceptual"
**Category**: technique-choice
**Reliability**: HIGH

### mumtaz-ucg-nonintrusive-audio-quality-gru.md — Candidate C177
**Pattern**: For heterogeneous, user-generated content, use a model trained on that content class — a UGC-trained model captures the actual distribution, with stacked-GRU the stated state of the art for non-intrusive UGC scoring.
**Source excerpt**: "UGC-trained model for heterogeneous content" / "Stacked GRU as state of art for non-intrusive UGC"
**Category**: technique-choice
**Reliability**: HIGH

### wolff-ismir-audio-defect-detection-deep-networks.md — Candidate C178
**Pattern**: Check context before calling a defect — the same click can be an artifact or a defect, and the detection domain must match the material (music vs speech), so a verdict without domain match is unreliable.
**Source excerpt**: "Context sensitivity: click may be artifact or defect" / "Domain must match material (music vs speech)"
**Category**: validation-thinking
**Reliability**: HIGH

### zaviska-audio-declipping-survey.md — Candidate C179
**Pattern**: Keep detection distinct from restoration and evaluate with SDR plus perceptual metrics — clipping has a formal taxonomy, so name the clipping class and pick the evaluation metric for the goal before restoring.
**Source excerpt**: "Clipping has formal taxonomy" / "Distinguish detection from restoration"
**Category**: tradeoffs
**Reliability**: HIGH

### mediqctool-automated-broadcast-qc.md — Candidate C180
**Pattern**: Let the territory decide the target — ATSC A/85 vs EBU R 128 differ, so the loudness gate is parameterized by delivery territory; pair freeze and silence checks in the same combined output QC.
**Source excerpt**: "Territory determines target: ATSC A/85 vs EBU R 128" / "Freeze + silence in combined output QC"
**Category**: tradeoffs
**Reliability**: MEDIUM

### venera-pulsar-quasar-automated-qc.md — Candidate C181
**Pattern**: Model commercial-grade QC as binary pass/fail per check — the audio checklist (mute / silence / loudness / peak / clipping / dropout) is a closed set of pass/fail gates rather than graded opinion.
**Source excerpt**: "Commercial QC: binary pass/fail per check" / "Audio checklist: mute/silence/loudness/peak/clipping/dropout"
**Category**: validation-thinking
**Reliability**: MEDIUM

### video-review-os-audio-silence-render-pipeline.md — Candidate C182
**Pattern**: Run a two-pass detect-then-act loop and dial the silence threshold deliberately — the threshold choice is the control knob that decides over-trimming vs under-trimming.
**Source excerpt**: "Silence threshold choice controls over/under-trimming"
**Category**: tradeoffs
**Reliability**: MEDIUM

### remotion-skills-silence-detection.md — Candidate C183
**Pattern**: Derive thresholds from the file's own measurement instead of hard-coding them — adaptive, content-derived thresholds stay valid across material with different noise floors.
**Source excerpt**: "Derive thresholds from file's own measurement" / "Adaptive, content-derived thresholds"
**Category**: technique-choice
**Reliability**: MEDIUM

### auphonic-automated-audio-post-production-service.md — Candidate C184
**Pattern**: Treat filler-word removal as a distinct operation from silence detection, and require reversibility — the workflow must be auditable via cut lists, so every automated decision stays undoable.
**Source excerpt**: "Filler-word removal distinct from silence detection" / "Reversible, auditable workflow with cut lists"
**Category**: priorities
**Reliability**: MEDIUM

---

## E12: output-file-validation

### ebu-qc-platform-0044b-video-freeze.md — Candidate C185
**Pattern**: Use machine-readable QC check catalogues and classify tests as objective or subjective up front — a formal standardized check (freeze, 0044B) is objective and automatable, while subjective tests stay human.
**Source excerpt**: "Machine-readable catalogue of QC checks" / "Distinguish objective vs subjective test categories"
**Category**: validation-thinking
**Reliability**: HIGH

### dpp-quality-control-guidelines.md — Candidate C186
**Pattern**: Layer the validation — automated compliance + measurements + human eyeball + report — and attach a named sign-off owner plus a report artifact to every delivery.
**Source excerpt**: "Layered output validation: automated compliance + measurements + human eyeball + report" / "Named sign-off owner"
**Category**: priorities
**Reliability**: HIGH

### telestream-vidchecker-file-based-qc.md — Candidate C187
**Pattern**: Check the container level before the decoded signal — and define QC as fitness for the intended purpose — with the documented pattern being automated QC plus a human pass.
**Source excerpt**: "Check container level first, then decoded signal" / "Automated QC plus human pass is documented pattern"
**Category**: technique-choice
**Reliability**: MEDIUM

### interra-baton-file-based-qc.md — Candidate C188
**Pattern**: Cross-check declared-versus-actual and ship with pre-defined test plans parameterized per delivery target via compliance profiles — the comparison target changes with the recipient.
**Source excerpt**: "Cross-check declared-vs-actual" / "Parameterise per delivery target via compliance profiles"
**Category**: validation-thinking
**Reliability**: MEDIUM

### tektronix-cerify-automated-qc.md — Candidate C189
**Pattern**: Use a rules engine that decode/verifies and reports pass/fail per check, verifying both syntax and signal — the QC is the guard against transcode integrity failure, so both layers must be checked, trading fast syntax checks against slower full-signal checks.
**Source excerpt**: "Rules engine: decode/verify, report pass/fail per check" / "Verify both syntax and signal"
**Category**: tradeoffs
**Reliability**: HIGH

### dcp-o-matic-verifying-dcps.md — Candidate C190
**Pattern**: Verify plan-vs-output by hash comparison down the chain (CPL → PKL → asset hashes) and grade findings by consequence — Error / Warning / good — before validating the plan XML against its schema.
**Source excerpt**: "Plan-vs-output via hash comparison (CPL → PKL → asset hashes)" / "Grade findings by consequence: Error/Warning/good"
**Category**: validation-thinking
**Reliability**: HIGH

### dcpdoctor-dcp-validator.md — Candidate C191
**Pattern**: Go beyond hashing — cross-reference ASSETMAP/PKL/CPL fully and add identity/consistency checks (e.g. duplicate asset IDs) — and prefer an independent validator over any that shares the producing toolchain.
**Source excerpt**: "Beyond hashing: full cross-referencing of ASSETMAP/PKL/CPL" / "Prefer independent validator"
**Category**: technique-choice
**Reliability**: MEDIUM

### netflix-photon-imf-validation.md — Candidate C192
**Pattern**: Treat the source plan as a machine-readable artifact (CPL) and validate a single version of the finished composition as the unit of validation — open implementations are what make independent validation tooling possible.
**Source excerpt**: "Source plan as machine-readable artifact (CPL)" / "Unit of validation: single version of finished composition"
**Category**: priorities
**Reliability**: HIGH

### rapidpipeline-qc-tools-pixel-comparison.md — Candidate C193
**Pattern**: Diff rendered pairs pixel-by-pixel with controlled comparison variables and let threshold + automated verdict decide the gate — controlling comparison variables is what makes the diff evidence rather than noise.
**Source excerpt**: "Concrete pixel-by-pixel diff of rendered pairs" / "Control comparison variables"
**Category**: validation-thinking
**Reliability**: MEDIUM

### ffprobe-stream-probing.md — Candidate C194
**Pattern**: Run a programmatic probe as the first validation filter — frame count is a first-class query and standard machine-readable output makes the probe the cheap, universal first gate.
**Source excerpt**: "Programmatic probe as first validation filter" / "Frame count as first-class query"
**Category**: priorities
**Reliability**: HIGH

### ffmpeg-framemd5-framehash.md — Candidate C195
**Pattern**: Use per-frame hashing as the comparison primitive and canonicalize before hashing — alignment fields catch timing differences and canonicalization makes hashes comparable at all.
**Source excerpt**: "Per-frame hashing as comparison primitive" / "Canonicalise before hashing"
**Category**: technique-choice
**Reliability**: HIGH

### swgde-ffmpeg-frame-md5-validation.md — Candidate C196
**Pattern**: Validate output-vs-source with a complete reproducible method — a list-diff over duration checks for dropped/duplicated frames, and changing only one variable at a time is what keeps the comparison meaningful.
**Source excerpt**: "List-diff over duration checks for dropped/duplicated frames" / "Change only one variable in comparison"
**Category**: validation-thinking
**Reliability**: HIGH

### qctools-bavc-audiovisual-analytics.md — Candidate C197
**Pattern**: Compute per-frame statistics and plot them against time — named per-frame metrics (PSNRf/MSEf) and the freeze/repetition statistic family turn a visual inspection into a data inspection.
**Source excerpt**: "Compute per-frame statistics, plot against time" / "Freeze/repetition as statistic family"
**Category**: technique-choice
**Reliability**: HIGH

### qube-render-farm-verification.md — Candidate C198
**Pattern**: Verify at frame granularity inside the scheduler and use the job database as the audit log — production-side guarantees are a complement to, not a replacement for, output QC.
**Source excerpt**: "Verify render at frame granularity inside scheduler" / "Production-side guarantees complement output QC"
**Category**: tradeoffs
**Reliability**: MEDIUM

### playpause-animation-internal-qc-pass.md — Candidate C199
**Pattern**: Make QC a distinct phase with named phases and sign-off driven by a deliverable-spec checklist — and use the same tooling for internal QC as for client review so the client gate and the internal gate agree.
**Source excerpt**: "Distinct QC step with phases and sign-off" / "Deliverable-spec checklist"
**Category**: validation-thinking
**Reliability**: LOW-MEDIUM