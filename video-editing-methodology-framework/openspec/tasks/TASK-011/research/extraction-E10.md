# E10: frame-extraction — Reasoning Extraction

## truong-venkatesh-2007-video-abstraction.md
**Reliability**: LOW (thin capture)
**Patterns**:
- Vocabulary anchoring: "video abstraction" = keyframes + skims
- Source-quality validation: unverifiable portions explicitly demoted

## hanjalic-zhang-1999-keyframe-cluster-validity.md
**Reliability**: LOW (thin capture)
**Patterns**:
- Precedent for automation: unsupervised keyframe extraction since 1999
- Testable criterion: cluster-validity as benchmark

## lm-ske-keyframe-extraction-taxonomy.md
**Reliability**: MEDIUM
**Patterns**:
- Economy is the goal: minimum frames for maximum semantics
- Ready-made decision map: 4-class taxonomy
- Modular composition: shot detector + feature extractor + clustering
- Two-stage pruning trade-off

## ffmpeg-frame-extraction-filters.md
**Reliability**: HIGH
**Patterns**:
- No-dependency baseline priority
- One-stop exact-syntax coverage for all extraction strategies
- Cost trade-offs named: thumbnail memory usage
- Documented-good defaults: scene threshold [8.0, 14.0]

## qwen2-vl-two-fps-sampling.md
**Reliability**: MEDIUM
**Patterns**:
- Preservation as stated goal of rate choice (2 fps)
- Sampling rate is separate engineering decision
- Band consensus: 1-2 fps for information completeness

## gemini-video-understanding-1fps.md
**Reliability**: HIGH
**Patterns**:
- Shipped default (1 fps) reflects accepted trade-off
- Agentic remedy: dynamic timeline exploration
- Budget math: 258 tokens/frame default

## openai-gpt4o-video-frames-guidance.md
**Reliability**: HIGH/MEDIUM
**Patterns**:
- Standard review shape: probe → extract → read
- Rate-band guidance: 2-4 fps, both uniform and keyframe
- Working reference: sample every 25th frame

## f16-16fps-high-frame-rate-video-llm.md
**Reliability**: HIGH (ICML 2025)
**Patterns**:
- Rate must be defended: ≤2 fps causes critical information loss
- Compression instead of dropping frames
- Cost made explicit with escape hatch

## llava-video-1fps-annotation.md
**Reliability**: HIGH (TMLR)
**Patterns**:
- Density relative to flawed status quo: 1 fps fixes earlier sparsity
- When budget runs out, chunk instead of re-sample
- Rate-consensus triangulation across materials

## temporal-cot-frame-curation.md
**Reliability**: MEDIUM (Google DeepMind)
**Patterns**:
- Curate beats brute-force context: 32K curated > 700K raw
- Model requests its own frames
- Inference-time-only priority

## q-frame-query-aware-frame-selection.md
**Reliability**: HIGH (ICCV 2025)
**Patterns**:
- Which frames depends on what question
- Pluggable mechanism: CLIP scoring + Gumbel-Max
- Token math makes selection mandatory

## videoagent-memory-augmented-agent.md
**Reliability**: HIGH (ECCV 2024)
**Patterns**:
- Don't ingest, query: build structured memory, use tools
- Localization as needed review action
- Object-centric axis complements sampling
- Orchestration via zero-shot tool use