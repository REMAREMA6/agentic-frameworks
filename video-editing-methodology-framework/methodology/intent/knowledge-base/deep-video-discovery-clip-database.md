# deep-video-discovery-clip-database — agentic search over segmented-clip databases with a three-tier toolset (Global Browse / Clip Search / Frame Inspect) (chunking + VLM-as-tool — Gap 23)

- **Source:** Zhang, Jia, Guo, Li, Li, Li, Lu — "Deep Video Discovery: Agentic Search with Tool Use for Long-form Video Understanding", arXiv:2505.18079 (v1 23 May 2025, v4 3 Nov 2025), **accepted NeurIPS 2025**. https://arxiv.org/abs/2505.18079
- **Captured from:** Search crawl of the arXiv abs page + NeurIPS 2025 poster page + Microsoft Research publication page (verbatim abstract / poster abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — peer-reviewed NeurIPS 2025; verbatim abstracts captured from arXiv and the official NeurIPS page.

**Capture note:** Abstract captured verbatim (identical text on arXiv abs, NeurIPS poster, MSR page); code released (github link on arXiv page).

---

## 1. What it says (verbatim excerpts)

> "we propose the Deep Video Discovery (DVD) agent to leverage an agentic search strategy over segmented video clips. Unlike previous video agents that rely on predefined workflows applied uniformly across different queries, our approach emphasizes the autonomous and adaptive nature of agents."

> "By providing a set of search-centric tools on multi-granular video database, our DVD agent leverages the advanced reasoning capability of LLM to plan on its current observation state, strategically selects tools to orchestrate adaptive workflow for different queries in light of the gathered information."

> "Our DVD agent achieves state-of-the-art performance on the challenging LVBench dataset, reaching an accuracy of 74.2%, which substantially surpasses all prior works, and further improves to 76.0% with transcripts."

> "we divide long videos into three distinct hierarchical levels and introduce corresponding specialized tools: (1) Global Browse, (2) Clip Search, and (3) Frame Inspect. Given the significant computational cost associated with processing lengthy videos using VLMs, our tool design carefully balances efficiency and performance."

> "Given the significant computational cost associated with processing lengthy videos using VLMs, our tool design carefully balances efficiency and performance."

> "By default, GPT-4.1 is used for captioning and subject extraction during Multi-granular Video Database Construction and OpenAI o3 serves as the reasoning model in the Agentic search and Answer with tool use process while Frame Inspect tool also leverages OpenAI o3 to query the fine-grained details on the frame pixels."

## 2. What it teaches

- **The chunking pattern for long videos (ask 2):** segment the video into clips as the "manageable units of information", build a multi-granular database (scene/summary level + clip level + frame level), then let the reasoning model choose which granularity to consult per query. The LLM never ingests the whole video.
- **The three-tier tool ladder is the emerging consensus:** coarse global browse → semantic clip retrieval → frame-level pixel inspection, with each rung costlier. Start cheap, escalate only when needed.
- **The ask-4 division of labor with named models:** GPT-4.1 = offline captioning/database construction; o3 = online reasoning agent AND frame-level inspector. One backbone (o3) used at two different tool rungs.
- Adaptive workflow: the agent plans "on its current observation state" — tool selection is query-dependent, not a fixed preprocessing pipeline.
- Transcripts (WhisperX) can guide video segmentation and enrich captions — audio as a segmentation signal.

## 3. Facts

- DVD = Deep Video Discovery agent for long-form video understanding.
- Multi-granular video database + search-centric toolset + LLM-driven tool orchestration.
- Three tools: Global Browse (event-centric global info), Clip Search (semantic clip retrieval), Frame Inspect (fine-grained pixel detail via o3).
- LVBench (1,549 multiple-choice questions across 103 hour-long videos): 74.2% (SOTA), 76.0% with transcripts; also evaluated on EgoSchema (validation split, 500 videos/500 questions).
- Stack: GPT-4.1 (captioning + subject extraction), OpenAI o3 (reasoning model + Frame Inspect), WhisperX (transcripts), max 15 reasoning steps.

**Cross-check:** the same three-tier tool ladder appears in AVI (M-239) and the clip-segmentation idea in Gemini's agentic video understanding (M-244); "cost-and-performance balanced tool design" = the practical answer to Gap 23's chunking ask; Frame-Inspect-with-a-frontier-VLM = our validator's frame probes (Gap 22, M-228).

**M-234** — Gap 23, Tier 4 material gathering — vision tool wiring: segmented-clip database + three-tier search tools; adaptive tool orchestration; named-model division of labor (captioner vs reasoner vs frame inspector).