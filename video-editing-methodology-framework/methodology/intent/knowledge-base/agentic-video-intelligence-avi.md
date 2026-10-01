# agentic-video-intelligence-avi — Retrieve-Perceive-Review agent framework: search-centric tools + VLM perceivers; entity graph + 5-second clip database (VLM-as-tool systems — Gap 23)

- **Source:** "Agentic Video Intelligence: A Flexible Framework for Advanced Video Exploration and Understanding" (AVI), arXiv:2511.14446 (v1, Nov 2025, preprint). https://arxiv.org/html/2511.14446v1
- **Captured from:** Search crawl of arXiv HTML v1 (verbatim excerpts).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — arXiv HTML excerpts captured verbatim; preprint without confirmed venue (re-verify on first build use).

**Capture note:** Excerpts captured from the arXiv HTML experimental rendering (search crawl). Orchestration details below come from the methods section.

---

## 1. What it says (verbatim excerpts)

> "We propose Agentic Video Intelligence (AVI), a flexible and human-inspired framework with three-phase reasoning (Retrieve-Perceive-Review) that balances global exploration and local analysis for video understanding."

> "Several architectural patterns have emerged: database interaction agents … treat videos as queryable collections of clips or frames, using retrieval actions to gather relevant content. Tool-augmented agents … access specialized computer vision models for tasks like tracking, segmentation, or OCR."

> "The reasoning agent employs Qwen3-32B-Instruct as the core orchestration LLM due to its agentic ability, with a maximum of 10 iterations per question."

> "For database construction, we segment videos into 5-second clips and generate captions using Qwen3-VL-8B. Entity graphs are extracted also using Qwen3-32B-Instruct. The raw frames are sampled from the videos with fps=2. All frames are resized to 720p to maintain visual details."

> "boundary_detect … performs fine-grained temporal localization by computing frame-level similarity scores using a CLIP model" — "frame_analysis … this tool deploys a high-capacity Vision-Language Model (Qwen3-VL-8B) to perform comprehensive frame analysis" as "a critical fallback … if the agent determines that lighter-weight tools are insufficient."

## 2. What it teaches

- **The Retrieval vs Perceive tool split (ask 1+4):** two categories of executable tools — *retrieve tools* (global_explore, clip retrieval, boundary_detect over a database) and *perceive tools* (frame_analysis with a VLM as fallback). The agent mixes them per question; the VLM is explicitly a "critical fallback" when lighter tools are insufficient — cost-aware tool selection.
- **Concrete, open, runnable stack:** Qwen3-32B-Instruct orchestrator; Qwen3-VL-8B for clip captions AND frame analysis; CLIP for boundary detection; Qwen3-Embedding-4B; 5-second clips; 2 fps sampling at 720p. A whole reproducible reference implementation of the "vision tool" idea with open weights.
- **Three-phase reasoning Retrieve → Perceive → Review** mirrors human global-then-local exploration.
- **Entity graphs as a queryable index** (people/places/objects + relationships) — a fourth retrieval surface beyond captions.
- The LLM sets most tool arguments itself (self-determined tool calls) — the orchestration pattern behind tool-calling vision agents.

## 3. Facts

- AVI = agentic video understanding framework with three-phase Retrieve-Perceive-Review reasoning.
- Retrieve tools: global_explore (query-focused timeline traversal → summary + relevant segments), clip retrieval, boundary_detect (CLIP-based frame-level temporal localization); Perceive tools: frame_analysis (Qwen3-VL-8B fallback).
- Components: 5-second clip segmentation + Qwen3-VL-8B captions; entity graphs (Qwen3-32B-Instruct); 2 fps sampling, 720p resize; Qwen3-Embedding-4B; 8×A800 GPUs for inference; max 10 iterations.
- Mentions the two architectural patterns: database-interaction agents and tool-augmented agents.
- Preprint arXiv:2511.14446 (Nov 2025).

**Cross-check:** the two tool categories map to Gap 23's interface design; the open Qwen stack = the "what tool can we actually run" answer, pairing with DIRECT-Claw's Qwen3-VL-8B (M-231) and DVD's tool ladder (M-234); 5s clips + 2fps = concrete chunking numbers for ask 2.

**M-239** — Gap 23, Tier 4 material gathering — vision tool wiring: retrieve/perceive tool split; entity-graph + 5s-clip database; fully open-weight reference stack.