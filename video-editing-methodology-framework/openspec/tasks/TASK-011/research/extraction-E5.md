# E5: Data Models & Editorial Semantics — Reasoning Extraction

## aaf-advanced-authoring-format.md
**Reliability**: no tag
**Patterns**:
- Raw-vs-editorial separation as core design axis (SourceMob vs MasterMob/CompositionMob)
- Derivation chain termination via sentinel value
- UsageCode as state enum on same entity type
- Single-source-track constraint per time position
- Template-to-clip conversion upon source binding

## fcpxml-editorial-metadata.md
**Reliability**: no tag
**Patterns**:
- Browser-clip vs track-clip structural distinction
- Per-clip logging metadata as shot/take primitives
- UUID history for clip identity tracking
- Film-origin metadata as import-only surface
- Legacy-document caveat as reliability discipline

## w3c-media-fragments-uri.md
**Reliability**: no tag
**Patterns**:
- Half-open interval semantics for temporal addressing [begin, end)
- Default behavior on omitted bounds
- "Reasonable clipping" as conformance constraint
- NPT as default with frame-accuracy caveat
- Dimension independence and combinability

## shotcut-forum-ai-assisted-editing.md
**Reliability**: no tag
**Patterns**:
- Agent-to-project-file as integration model
- Plain-text project format as enabler (MLT XML)
- MCP as vendor-standardized agent interface
- Cost as early community response

## shotstack-ai-video-agent.md
**Reliability**: no tag
**Patterns**:
- Strict LLM-renderer separation for testability
- Tool descriptions as prompt engineering, not documentation
- Template-based decision narrowing
- Consumer vs production agent distinction
- Clip as asset-with-timeline-position

## medium-building-ai-video-editing-application.md
**Reliability**: no tag
**Patterns**:
- Classic ML pipeline shape for video editing (6 steps)
- Feature dimensions as standard enumeration
- Editing patterns as meta-feature category
- AI as augmentation, not replacement

## invideo-ai-shot-generation.md
**Reliability**: no tag
**Patterns**:
- Fixed prompt structure as quality-control discipline (9 elements)
- Negative prompt as high-weight constraint
- Generation units are not shot units (4-7 candidates per clip)
- Multi-generation compositing ("Frankenstein shots", >40% of final shots)
- Physical reference media as fallback for prompt failures
- Model routing by strength

## envato-edit-videos-with-ai.md
**Reliability**: no tag
**Patterns**:
- Reference-segment + prompt as edit-via-AI pattern
- Shot-unit scale as product-level decision (2-10s)
- Three operation families: object change, scene extension, style/motion match
- Explicit scope limitation (no transparent stock video)

## onwardsearch-ai-video-production-steps.md
**Reliability**: no tag
**Patterns**:
- Human judgment bookends pipeline
- Explicit rejection of single-tool magic
- Shot-length constraint as industry-normal fact (~10s max)
- Source-type authority calibration

## armox-ai-video-effects.md
**Reliability**: no tag
**Patterns**:
- Inclusion rule for AI: tedious + repeatable + easy to review
- Creative-vs-mechanical task decomposition
- Isolation-stage as pre-generation requirement
- Finish stage as artist polish
- Legitimacy-pattern recognition