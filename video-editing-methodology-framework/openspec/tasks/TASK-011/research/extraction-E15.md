# review-mllm-validator — Reasoning Extraction

## tektronix-scott-qc-workflows.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- QC as gate between finishing and delivery
- Cost-timing: earlier detection = lower cost
- Human-vs-automated trade-off: automate exhaustive pass, human for verdict
- Standard to check against = delivery spec

## google-movies-tv-qc-standards.md
**Reliability**: HIGH
**Patterns**:
- QC as final acceptance gate
- Verdict granularity: per-issue with named codes
- Severity tiering
- Closed remediation loop
- Content-quality guard: deliver from highest quality master

## itu-t-p1203-integral-quality-modules.md
**Reliability**: HIGH
**Patterns**:
- Two-tier structure: per-signal estimators then integration
- Separation-then-fuse: audio/video estimated independently
- Integration consumes temporal aggregation plus event flags

## cover-comprehensive-video-quality-evaluator.md
**Reliability**: HIGH
**Patterns**:
- Parallel specialists, not one network
- Fused verdict must be decomposable (diagnosable)
- Efficiency: >96 fps at 1080p

## ebu-tech-3363-qc-test-definitions.md
**Reliability**: HIGH
**Patterns**:
- Standardize QC as catalogue of named, parameterized checks
- Report as first-class artifact with defined schema
- Open-source specifications

## twelvelabs-qc-node.md
**Reliability**: MEDIUM
**Patterns**:
- Reject one big "is this good?" question
- Verdicts must be machine-readable and timestamped
- Failure model is granular: say WHERE the clip fails
- Place QC node inside pipeline

## sonarqube-quality-gates.md
**Reliability**: HIGH
**Patterns**:
- Review as gate with contract shape
- Evaluate on "new code" period
- Opinionated defaults

## fast-vqa-fragment-sampling.md
**Reliability**: HIGH
**Patterns**:
- Reject naive resize/crop efficiency
- Grid Mini-patch Sampling at RAW resolution
- Attention weighting as verdict mechanism

## learning-where-to-cut-huang.md
**Reliability**: HIGH
**Patterns**:
- Cut moments carry review signal
- Dense checking at transitions, lighter on static shots
- Cut quality is measurable

## pinson-sequence-selection-vpqm2013.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Whether you sample is decisive for verdict
- Selection criteria: variety, balance, coverage
- Always perform selection on device under test

## q-align-discrete-text-levels.md
**Reliability**: HIGH
**Patterns**:
- Discrete named levels beat numeric scores
- Teaching format is key design decision
- Shared judgment syllabus unifies tasks

## g-eval-cot-form-filling.md
**Reliability**: HIGH
**Patterns**:
- Structured-verdict: CoT first, form fill second
- Machine-extractable form
- Self-enhancement bias caveat

## prometheus-rubric-evaluator.md
**Reliability**: HIGH
**Patterns**:
- Rubric-conditioned verdict
- Critique first, parseable verdict last
- Conditioning materials matter more than model size

## videojudge-video-understanding-judge.md
**Reliability**: HIGH-MEDIUM
**Patterns**:
- Video inputs crucial for MLLM judges
- Small tuned judge beats larger frontier judges
- Bootstrap training recipe

## judgelm-judge-bias-mitigation.md
**Reliability**: HIGH
**Patterns**:
- Name validator failure modes: position, knowledge, format bias
- Concrete mitigation for each
- Pairwise judging with both-order swap

## judging-the-judges-debiasing.md
**Reliability**: HIGH
**Patterns**:
- Budget debiasing stage explicitly
- Presentation/format is first-order bias
- Verbosity bias model-dependent

## llm-as-a-judge-survey.md
**Reliability**: HIGH
**Patterns**:
- Judge construction as reliability engineering
- Judge must itself be meta-evaluated
- Standardization is part of reliability

## evaluation-agent-open-evaluator.md
**Reliability**: HIGH
**Patterns**:
- Dynamic multi-round few-sample evaluation
- Explainability contract: reasons + trends

## tdve-assessor-video-editing-qa.md
**Reliability**: HIGH
**Patterns**:
- Three-dimension rubric: quality, alignment, structural consistency
- Must integrate spatial and temporal features
- Ready regression-test corpus

## vqascore-alignment-metric.md
**Reliability**: HIGH
**Patterns**:
- Cheap alignment signal: yes/no VQA grounding question
- Complement to descriptive judging
- Deterministic check

## tarsier2-video-description.md
**Reliability**: HIGH
**Patterns**:
- Specialist 7B describer as parser front end
- Description sets quality ceiling for downstream judge
- Open public weights

## audirector-critic-loop-audio.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Produce-audit-feedback loop validated in audio
- Critic audits during loop, not only at end
- Human-guided refinement as recovery

## dream-agentic-evaluation.md
**Reliability**: HIGH
**Patterns**:
- Capability parity: judge must do what system does
- "Mirage of Synthesis" failure: rewarding ungrounded synthesis
- Temporally aware coverage for long artifacts

## directorbench-multi-agent-eval.md
**Reliability**: HIGH-MEDIUM
**Patterns**:
- Structured diagnostic verdicts beat single scores
- Personalization matters for judging
- Transitions are weakest point (0.256 avg)

## direct-claw-implementation.md
**Reliability**: HIGH
**Patterns**:
- Validator is loop, not gate
- Open runnable reference implementation
- Documented failure mode: rigid constraints

## cutclaw-validate-before-render.md
**Reliability**: HIGH
**Patterns**:
- Validate-before-render is shared industry pattern
- 2 fps frame sampling precedent
- Convergent role-split architecture

## video-llm-hallucination-survey.md
**Reliability**: HIGH
**Patterns**:
- Validator itself is hallucination risk
- Root causes: limited temporal representation
- Expect temporal-representation limits with sparse frames