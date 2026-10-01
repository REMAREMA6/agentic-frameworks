# knowledge-lookup-triggers — Reasoning Extraction

## self-rag-reflection.md
**Reliability**: HIGH
**Patterns**:
- Learned decision beats fixed policy
- Inspectability of trigger (Retrieve token in output)
- Per-segment, not per-query granularity
- Critique tokens as validation chain

## flare-active-retrieval.md
**Reliability**: HIGH
**Patterns**:
- Threshold trigger is most auditable
- Decision split: whether and what
- Active > passive retrieval

## dragin-trigger-retrieval.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Triggers can be multivariate
- Shared evidence for trigger and query
- Efficiency budget

## seakr-self-aware-retrieval.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Trigger source matters: internal states beat outputs
- One signal, many jobs
- Consistency as reproducible measure

## crag-corrective-retrieval.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Tri-state verdict beats single score
- Grade the lookup itself
- Fallback as part of contract

## toolformer-tool-calls.md
**Reliability**: HIGH
**Patterns**:
- Learned trigger vs hand-written rule
- Training filter: calls kept iff they reduce perplexity
- Layered decision structure

## semantic-entropy-uncertainty.md
**Reliability**: HIGH
**Patterns**:
- "Trust the answer" measurable per question
- Meaning-compare, not string-compare
- Practicality trade-off

## kadavath-self-evaluation.md
**Reliability**: HIGH
**Patterns**:
- Self-evaluation as first-class trigger (P(True))
- Abstain is better than hallucinate
- Calibration caveat

## gruninger-fox-competency-questions.md
**Reliability**: HIGH
**Patterns**:
- Answerability is a contract, not a judgment
- CQs drive both evaluation and development
- Declarative semantics connect layers

## gruninger-fox-ontology-methodology.md
**Reliability**: HIGH
**Patterns**:
- Formality is mandatory for adequacy claims
- Informal → formal pipeline
- Completeness as acceptance criterion

## competency-questions-survey.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Field-established practice
- Dual role of CQs: spec + coverage test
- Uneven practice is warning

## squad20-abstention.md
**Reliability**: HIGH
**Patterns**:
- Abstention is measurable capability
- Adversarial unanswerability is hard case
- Context-relative answerability

## migres-missing-information.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Two-output contract: answer or missing info
- Missing-info identification is empirically strong (95.6%)
- Trigger → query loop closes organically

## yin-selfaware-unanswerable.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Unanswerability is taxonomy, not single category
- Self-knowledge is real but bounded
- Know-Unknow quadrant vocabulary

## evaluating-ontologies-competency-questions.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- CQs become executable tests
- Coverage evaluation exposes concrete gaps

## adaptive-rag-complexity.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Retrieval effort is routing decision
- Separate small model is fine
- Trigger can control how many lookups

## mallen-parametric-nonparametric.md
**Reliability**: HIGH
**Patterns**:
- Concrete trigger: entity popularity < threshold
- Evidence-based justification for selective lookup
- Lookups are cost to minimize

## skr-self-knowledge-retrieval.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Simplicity beats blind policies
- Gate output is checkable
- Query rewriting couples decisions

## mba-rag-bandit.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Learn policy by feedback, not rules
- Reward makes "necessary" measurable
- Smaller router is enough

## adaptive-retrieval-uncertainty-zoo.md
**Reliability**: MEDIUM
**Patterns**:
- Three-way split: one-shot / iterative / adaptive
- Decision ≠ retrieval only

## llms-do-not-know-unknowns.md
**Reliability**: MEDIUM
**Patterns**:
- Self-knowledge numbers are inflated
- Trigger needs external anchoring
- Task-dependence of the gate

## kalai-vempala-calibrated-hallucinate.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Some lookups guaranteed necessary (theorem)
- Self-knowledge cannot be complete gate
- Gate must be external

## slimplm-proxy-retrieval.md
**Reliability**: MEDIUM
**Patterns**:
- Weak proxy model decides where to look
- Gate fires mid-flow

## mt-infoseek-information-seeking.md
**Reliability**: MEDIUM
**Patterns**:
- Lookup vs ask is itself a decision
- Degree of underspecification measurable