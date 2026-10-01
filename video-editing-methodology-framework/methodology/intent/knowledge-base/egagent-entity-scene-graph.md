# egagent-entity-scene-graph — EGAgent: planning agent + retriever tools over an entity scene graph (visual search, audio transcripts, entity graph) + analyzer + VQA agent (VLM-as-tool systems — Gap 23)

- **Source:** "Agentic Very Long Video Understanding" (EGAgent), arXiv:2601.18157 (v2, preprint 2026). https://arxiv.org/html/2601.18157v2
- **Captured from:** Search crawl of arXiv HTML v2 (verbatim excerpts).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM — arXiv HTML excerpts captured via search crawl; preprint without confirmed venue (re-verify on first build use).

**Capture note:** Excerpts captured from arXiv HTML v2; author-list/venue not fully verified this session.

---

## 1. What it says (verbatim excerpts)

> "we propose EGAgent, an enhanced agentic approach that centers on the extraction and use of an entity scene graph from long videos, where nodes represent people, places, and objects, and edges capture their relationships (e.g., uses, interacts with, mentions, talks to)."

> "Given a very long video and a query, a planning agent devises a multi-step plan of sub-tasks required to answer the query."

> "The planning agent uses a retriever tool to probe three data sources extracted from the long video: audio transcripts, visual frame embeddings, and an entity scene graph."

> "EGAgent consists of six main components: a Planning Agent, three Retriever Tools (Visual Search, Audio Transcript Search, and Entity Graph Search), an Analyzer Tool, and a VQA Agent."

> "Visual Search Tool samples video frames at 1FPS and embeds each frame … using a vision-encoder"

> "our EGAgent with a Gemini 2.5 Pro backbone demonstrates strong performance, second only to native Gemini 2.5 Pro that processes 256 frames."

## 2. What it teaches

- **The multi-source retriever contract (ask 3+4):** one planning agent probes *three parallel data sources* — visual frame embeddings, audio transcripts, entity graph — via retriever tools. A shared tool surface with multiple backends is a proven shape for an orchestrating agent.
- **Entity scene graph as structured memory:** nodes = people/places/objects, edges = relationships/actions (uses, interacts, talks to) — an alternative to caption databases for long-video (10+ hr) indexing. Valuable for the framework's content-intent questions ("who is on screen when").
- **Role separation:** Planning Agent (strategy) ≠ VQA Agent (final answer) ≠ Analyzer Tool — a three-role pipeline where the vision/hearing power lives entirely in the tools.
- **1 FPS visual search embedding** — a concrete sampling rate for the "search" tier of a vision tool.
- **Ablation evidence:** entity-graph reasoning consistently improves agentic performance on very long video; stronger backbone (Gemini 2.5 Pro) approaches native 256-frame Gemini but never exceeds it — the tool-based ceiling point.

## 3. Facts

- EGAgent: entity-scene-graph-centered agentic approach for very long video understanding.
- Six components: Planning Agent; Retriever Tools = Visual Search (1 FPS, vision-encoder embeddings), Audio Transcript Search, Entity Graph Search; Analyzer Tool; VQA Agent.
- Evaluated on EgoLife and other very-long-video benchmarks with ablations on entity-graph construction and agentic tool usage.
- Backbones tried: GPT-4o and Gemini 2.5 Pro; the latter performs second only to native Gemini 2.5 Pro processing 256 frames.
- Related work named: DrVideo (Ma et al. 2025 — converts video to text documents, augments with key frames + agent-based search, CoT prediction) and SiLVR (Zhang et al. 2026 — compresses dense visual captions for a downstream reasoning LLM).

**Cross-check:** multi-source retrievers = our planned vision tool + audio layer (cf. Gap 17 audio materials); entity graphs = the "who/what/when" index for editing-intent checks; the native-256-frame ceiling answers "tool-based vs whole-video" trade-off (see also VideoWebArena M-236 for the caution).

**M-242** — Gap 23, Tier 4 material gathering — vision tool wiring: planning-agent + parallel retriever tools over video/audio/entity-graph; role-separated VQA; entity graphs as long-video memory.