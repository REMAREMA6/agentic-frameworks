# vision-tool-wiring — Reasoning Extraction

## vmram95-mcp-video.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Canonical tool schema: get_video_info + extract_frames
- Time-range parameters as segmentation mechanism
- Path-based input, structured output

## kitdevua-video-vision-mcp.md
**Reliability**: MEDIUM
**Patterns**:
- Two-tier tool design: local conversion vs native VLM
- Hybrid probe-then-escalate strategy

## video-creator-ffmpeg-mcp.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Full editing tool surface already built as MCP tools
- Overlay contract is positional
- extract_frames is configurable

## noahworkman-mcp-ffmpeg.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Typed-JSON-over-ffmpeg as QC-grade contract
- Render-ready validation as tool-side feature
- Named tool semantics with intent

## gamhoi-mcp-ffmpeg-tools.md
**Reliability**: MEDIUM
**Patterns**:
- Screenshot/thumbnail as distinct primitive
- ffprobe-as-a-tool

## mcp-ffmpeg-ecosystem.md
**Reliability**: MEDIUM
**Patterns**:
- ffmpeg-over-MCP idea is saturated (4+ servers)
- Feature range maps to phases

## gemini-video-understanding-agentic-2026.md
**Reliability**: HIGH
**Patterns**:
- Provider's interface contract
- Chunking is both pre-built and negotiable
- Agentic video understanding is 2026 headline
- Pricing drives where segmentation happens

## deep-video-discovery-clip-database.md
**Reliability**: HIGH
**Patterns**:
- Chunking pattern: segment → multi-granular DB → query
- Three-tier tool ladder: browse → retrieve → inspect
- Adaptive workflow over predefined

## agentic-video-intelligence-avi.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Retrieve vs Perceive tool split
- VLM as critical fallback
- Three-phase reasoning: Retrieve → Perceive → Review

## avp-active-video-perception.md
**Reliability**: HIGH
**Patterns**:
- Anti-dump pattern: don't caption everything upfront
- Interactive-environment view: video as probeable
- Plan-observe-reflect roles
- Cost numbers: +5.7% accuracy at 18.4% inference time

## egagent-entity-scene-graph.md
**Reliability**: MEDIUM
**Patterns**:
- Multi-source retriever: visual + audio + entity graph
- Entity scene graph as structured memory

## videodeepresearch-text-lrm-toolkit.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- No MLLM in reasoner: text-only LRM plans, tools see
- Context-window constraint as reason for tools

## mcp-tools-architecture.md
**Reliability**: HIGH
**Patterns**:
- Registration-once/shared-anywhere pattern
- One vision tool, many agents
- Stateless requests (2026 spec)

## openai-agents-sdk-tools.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Two share archetypes: agents-as-tools vs handoffs
- Tool is wrapped callable with auto schema
- MCP is first-class tool source

## langgraph-toolnode-shared-tools.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Tools as first-class graph nodes
- State injection via InjectedState
- Direct tool calls for programmatic use
- ValidationNode as built-in stage

## crewai-tools-docs.md
**Reliability**: MEDIUM
**Patterns**:
- Tool is named function with description
- One definition, many consumers
- Toolkits bundle related tools

## videoagent2-uncertainty-cot.md
**Reliability**: HIGH
**Patterns**:
- Canonical LLM reasons, tools see division
- Tool noise as known failure mode
- Uncertainty-aware CoT

## morevqa-modular-reasoning.md
**Reliability**: HIGH
**Patterns**:
- VLM-as-module, LLM-as-composer
- Three interpretable stages
- External memory as first-class connector

## vript-video-is-worth-thousands.md
**Reliability**: MEDIUM-HIGH
**Patterns**:
- Description tool contract: script + shot types + camera movements
- Descriptions feed everything downstream
- Video-LLM hallucinations measurable (Vript-HAL)

## lenswalk-reason-scheduled-observation.md
**Reliability**: MEDIUM
**Patterns**:
- Parameterize the observation itself
- Roles in tool call: scan, focus, stitch

## groundvqa-temporal-grounding.md
**Reliability**: MEDIUM
**Patterns**:
- "Where + what" as single tool-call contract
- Location-before-answer for long video

## videowebarena-benchmark.md
**Reliability**: HIGH
**Patterns**:
- Honest baseline: 13.3% vs 73.9% human
- Tutorial-participation effect is negative for long-context