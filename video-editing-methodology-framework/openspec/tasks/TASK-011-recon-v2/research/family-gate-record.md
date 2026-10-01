# F3 Family Re-Gate Record — TASK-011-RECON-V2

Clarified rule used: craft = reasoning that transforms input footage into output video; tool reasoning in scope only when connected to the editing task; general agent/retrieval/tool-building reasoning with no footage-to-video connection is OUT; restatements are OUT. Every kept family pattern must state its editing connection explicitly.

## Scope
62 shipped patterns in the agent/retrieval/verification families (clusters A-H of build-report.md + P054 siblings + Gap 27/28 materials).

## Verdicts
### KEEP — 31 (editing connection explicit in text; no judge run needed)
TC014 (transnetv2-shot-detection), TC077 (vmram95-mcp-video), TC078 (video-creator-ffmpeg-mcp), TC090 (video-llava-unified-vision-language), V026 (verification-verifiers-cobbe), V027 (doubly-efficient-debate-brown-cohen), V028 (scalable-oversight-bowman), V029 (ai-control-greenblatt), V030 (tau-bench-yao), V031 (swe-bench-jimenez), V032 (mle-bench-chan), V033 (llms-cannot-self-correct-huang), V034 (lm-dont-say-what-they-think-turpin), V035 (faithfulness-cot-lanham), V036 (unreliable-explanations-ye-durrett), V037 (explain-own-classification-sherburn), V038 (sycophancy-sharma), V039 (in-context-scheming-meinke), V040 (separation-judge-jury-doug-liles), V073 (langgraph-toolnode-shared-tools), V076 (self-rag-reflection), V077 (crag-corrective-retrieval), V078 (kadavath-self-evaluation), V079 (gruninger-fox-ontology-methodology), V080 (competency-questions-survey), V081 (squad20-abstention), V082 (yin-selfaware-unanswerable), V083 (evaluating-ontologies-competency-questions), V084 (mba-rag-bandit), V085 (llms-do-not-know-unknowns), V086 (kalai-vempala-calibrated-hallucinate)

### REWORK — 20 (gated with judges in isolation)
Passed (kept, 2): TC040 (verification-let-verify-step-by-step) — traceability PASS, cognitive PASS, domain PASS; source line cited: the step-granularity teaching (lines 27-29). TC042 (factscore-min) — traceability PASS, cognitive PASS, domain PASS; source lines cited: 16, 20-21, 23, 28-29.
Failed → DROP (18): each row below = pattern (material) — judge outcomes and domain reason.
- TC041 (checkable-answers-prover-verifier-anil) — trace PASS; cognitive FAIL (restates provable-verifier design); domain FAIL (general agent-verification)
- TC043 (w3c-prov-o) — trace PASS; cognitive FAIL (restates PROV-O schema); domain FAIL (record-keeping infrastructure, not editing)
- TC044 (conformance-checking-appian) — trace PASS; cognitive FAIL (restates glossary/mechanism); domain FAIL (workflow meta-reasoning, not output verification)
- TC045 (trustgate-policycheckpoint-agentmesh) — trace PASS; cognitive FAIL (restates doc's own what-it-teaches); domain FAIL (pipeline infrastructure)
- TC046 (fresh-eyes-pattern-nikiforovall) — trace PASS; cognitive FAIL (restates declarative pattern); domain FAIL (agent context architecture)
- TC086 (toolformer-tool-calls) — trace PASS; cognitive FAIL (restates Toolformer claims); domain FAIL (learned tool-call triggering)
- TC087 (semantic-entropy-uncertainty) — trace PASS; cognitive FAIL (restates method); domain FAIL (general uncertainty estimation)
- TC088 (migres-missing-information) — trace PASS; cognitive PASS; domain FAIL (RAG answerability contract, no editing tie)
- TC089 (adaptive-retrieval-uncertainty-zoo) — trace PASS; cognitive FAIL (restates survey taxonomy); domain FAIL (RAG lookup-effort classification)
- P022 (constitutional-ai-bai) — trace PASS; cognitive FAIL (restates abstract); domain FAIL (AI-governance pattern)
- P023 (ieee-xes-event-logs) — trace PASS; cognitive PASS; domain FAIL (event-log infrastructure)
- P024 (langgraph-checkpointers-docs) — trace PASS; cognitive FAIL (restates docs); domain FAIL (checkpoint machinery)
- P044 (sonarqube-quality-gates) — trace PASS; cognitive FAIL (restates product docs); domain PASS
- P055 (seakr-self-aware-retrieval) — trace PASS; cognitive PASS; domain FAIL (retrieval-trigger design)
- P056 (gruninger-fox-competency-questions) — trace PASS; cognitive FAIL (restates methodology); domain FAIL (knowledge-engineering layer)
- P057 (skr-self-knowledge-retrieval) — trace PASS; cognitive PASS; domain FAIL (agent lookup policy)
- P058 (mt-infoseek-information-seeking) — trace PASS; cognitive PASS; domain FAIL (agent lookup-vs-ask procedure)
- V070 (dream-agentic-evaluation) — trace PASS; cognitive FAIL (restates Mirage-of-Synthesis); domain PASS

### DROP — 11 (user decision; materials carry no editing decision logic)
T019 (ai-safety-via-debate-irving), T020 (prover-verifier-games-kirchner), T021 (llm-as-a-judge-zheng), T022 (selfcheckgpt-manakul), T023 (reasoning-models-dont-say-chen), T024 (alignment-faking-greenblatt), T047 (openai-agents-sdk-tools), T048 (dragin-trigger-retrieval), T049 (adaptive-rag-complexity), T050 (mallen-parametric-nonparametric), T051 (slimplm-proxy-retrieval)

## Disposition
33 kept (31 KEEP + TC040 + TC042) · 29 dropped (11 user-decision + 18 failed reworks). All 29 dropped materials recorded as coverage exceptions (total 32 with mcp-tools-architecture, crewai-tools-docs, flare-active-retrieval).