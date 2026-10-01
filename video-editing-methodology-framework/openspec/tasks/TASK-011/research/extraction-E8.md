# E8: verification-1 — Reasoning Extraction

## verification-verifiers-cobbe.md
**Reliability**: no tag
**Patterns**:
- Separate-verifier principle: generator is not judge of own work
- Generate-many-then-select pattern
- Verification scales better than finetuning

## verification-let-verify-step-by-step.md
**Reliability**: no tag
**Patterns**:
- Step-level verification beats outcome-level
- Granularity as design variable
- Active learning improves verification efficiency

## ai-safety-via-debate-irving.md
**Reliability**: no tag
**Patterns**:
- Adversarial verification via debate
- Complexity decomposition via debate structure
- Trade-off: judge capability vs task complexity

## doubly-efficient-debate-brown-cohen.md
**Reliability**: no tag
**Patterns**:
- Polynomial-cost honesty
- Asymmetric resource tolerance: weaker checker verifies stronger agent

## constitutional-ai-bai.md
**Reliability**: no tag
**Patterns**:
- Critique-and-revise as distinct verifiable stage
- Independent reviewer model
- Principles-over-examples for scalability

## checkable-answers-prover-verifier-anil.md
**Reliability**: no tag
**Patterns**:
- Trusted-verifier / untrusted-prover asymmetry
- Checkability is trainable
- Robustness under adversarial optimization

## prover-verifier-games-kirchner.md
**Reliability**: no tag
**Patterns**:
- Correctness-only optimization reduces legibility
- Checkability is trainable
- Small-verifier-gates-large-model

## llm-as-a-judge-zheng.md
**Reliability**: no tag
**Patterns**:
- Model-as-judge feasible at near-human agreement
- Known biases: position, verbosity, self-enhancement
- Scalability vs cost trade-off

## scalable-oversight-bowman.md
**Reliability**: no tag
**Patterns**:
- Scalable-oversight problem: system outruns supervisor
- Weak assistance still helps
- Who verifies the verifier: human specialist remains ultimate judge

## factscore-min.md
**Reliability**: no tag
**Patterns**:
- Atomic-fact decomposition
- Automated fact-checking can approximate human evaluation
- Granularity reveals hidden failure

## selfcheckgpt-manakul.md
**Reliability**: no tag
**Patterns**:
- Consistency across samples is evidence of knowledge
- Zero-resource verification
- Weaker than external verification

## ai-control-greenblatt.md
**Reliability**: no tag
**Patterns**:
- Adversarial-by-default assumption
- Trusted editing protocol: weaker-but-trusted checker reviews stronger-but-untrusted model
- Defense-in-depth: multiple protocols combined