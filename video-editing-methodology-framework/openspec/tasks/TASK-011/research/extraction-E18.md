# orphans — Reasoning Extraction

## clip-openai-zero-shot-vision.md
**Reliability**: HIGH
**Patterns**:
- Zero-shot interface enables re-purposing without retraining
- Cost/benefit calibration: cheap/robust at coarse, unreliable at fine
- CLIP as lightweight local classifier

## google-video-intelligence-vision-api.md
**Reliability**: HIGH
**Patterns**:
- Multi-level granularity: segment → shot → frame
- Managed-service trade-off
- Labels carry Knowledge Graph-linked entities

## itu-r-bt500-subjective-assessment.md
**Reliability**: HIGH
**Patterns**:
- Standards-validated substitution thinking
- Method-choice ladder keyed to judgment type
- Validation preconditions: controlled viewing + defined scales

## itu-t-p910-subjective-assessment-multimedia.md
**Reliability**: HIGH
**Patterns**:
- Complementary to BT.500 for mobile/streaming
- Subject-side engineering as first-class decision
- Explicit method-choice ladder

## ntia-subjective-testing-standards.md
**Reliability**: HIGH
**Patterns**:
- Sourced standards map as decision instrument
- Scale-setting: tens of viewers and clips sufficient
- Comparability caution: scores must be transformed

## test-screening-practice.md
**Reliability**: MEDIUM
**Patterns**:
- Fresh-eyes principle as structural necessity
- Pattern-over-singleton analysis
- Small curated groups beat large anonymous
- Editorial-authority balance: feedback informs but doesn't overrule

## video-llava-unified-vision-language.md
**Reliability**: HIGH
**Patterns**:
- Unified representation: one model for images AND video
- Local 7B model runnable without cloud
- Validation by benchmark deltas