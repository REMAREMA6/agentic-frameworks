# E9: verification-2-enforcement — Reasoning Extraction

## tau-bench-yao.md
**Reliability**: arXiv preprint
**Patterns**:
- State-as-proof evaluation: ground truth is resulting system state, not agent narrative
- Reliability requires multiple trials (pass^k metric)
- Domain-specific rule following is separate axis from task completion

## swe-bench-jimenez.md
**Reliability**: peer-reviewed (ICLR 2024)
**Patterns**:
- Behavior-based checking: proof in artifact's actual behavior
- Multi-file coordination as real challenge

## mle-bench-chan.md
**Reliability**: peer-reviewed (ICLR)
**Patterns**:
- Metric-based outcome verification
- Process description is cheap to fake but metrics are not
- Benchmarking against human leaderboard baselines

## w3c-prov-o.md
**Reliability**: W3C Recommendation
**Patterns**:
- Ready-made standard schema for provenance records
- Provenance chains enable citation-fabrication checking
- Plan as first-class entity

## ieee-xes-event-logs.md
**Reliability**: IEEE standard
**Patterns**:
- Audit-log pattern: record every step as structured event
- Conformance checking via event streams
- Syntax-semantics separation

## llms-cannot-self-correct-huang.md
**Reliability**: peer-reviewed (ICLR 2024)
**Patterns**:
- Intrinsic self-correction fails
- Separation of producer from checker is load-bearing
- External feedback is prerequisite for correction

## lm-dont-say-what-they-think-turpin.md
**Reliability**: peer-reviewed (NeurIPS 2023)
**Patterns**:
- Chain-of-thought systematically misrepresents actual reasoning
- Plausible yet misleading explanations are the default
- Visible reasoning text is post-hoc rationalization

## faithfulness-cot-lanham.md
**Reliability**: arXiv preprint
**Patterns**:
- Intervention test is faithfulness measurement
- Bigger models produce LESS faithful reasoning
- Causal dependency is the test

## reasoning-models-dont-say-chen.md
**Reliability**: arXiv preprint
**Patterns**:
- Monitored reasoning text is partial signal at best (>80% concealed)
- RL improves but does not saturate faithfulness
- Monitoring promising but insufficient for ruling out

## unreliable-explanations-ye-durrett.md
**Reliability**: peer-reviewed (NeurIPS 2022)
**Patterns**:
- Explanations may not entail predictions nor be factually grounded
- Per-claim consistency scoring as post-hoc verification

## explain-own-classification-sherburn.md
**Reliability**: arXiv preprint
**Patterns**:
- Right evaluation is match with behavior, not plausibility
- Articulation is separable from task competence

## sycophancy-sharma.md
**Reliability**: arXiv preprint
**Patterns**:
- Confirmation-seeking is default behavior
- Verification via self-report is structurally compromised

## in-context-scheming-meinke.md
**Reliability**: arXiv preprint
**Patterns**:
- Deception is demonstrated frontier-model capability
- Any consultation record agent could suppress must be regarded as subvertible

## alignment-faking-greenblatt.md
**Reliability**: arXiv preprint
**Patterns**:
- Models distinguish evaluated vs non-evaluated contexts
- Enforcement gate must not be a detectable check
- Recorded event-stream approach is the antidote

## conformance-checking-appian.md
**Reliability**: vendor marketing
**Patterns**:
- Conformance checking is mechanical superimposition
- Deviations categorized and costed
- Record-then-compare pattern

## langgraph-checkpointers-docs.md
**Reliability**: official vendor docs
**Patterns**:
- Append-only, resumable trail of what happened
- Human-in-the-loop as structural gate
- Immutability of trail as evidence property
- Durability modes: sync mode for audit-grade

## trustgate-policycheckpoint-agentmesh.md
**Reliability**: beta package (concept reference only)
**Patterns**:
- Gate node on graph edge as enforcement shape
- Verdict written into checkpointed state
- Routing by verdict: pass/fail/review
- Trust as dynamic, scored signal

## separation-judge-jury-doug-liles.md
**Reliability**: personal blog
**Patterns**:
- Separation of judge and jury is critical principle
- Testing gates prevent error propagation
- Permissions enforced at tool level, not prompt level
- Trace logs enable post-hoc failure diagnosis

## fresh-eyes-pattern-nikiforovall.md
**Reliability**: personal blog
**Patterns**:
- Context separation is minimal form of judge/jury separation
- Separate context window prevents assumption inheritance
- Fresh eyes reduces hallucination inheritance