# VideoAgent — memory-augmented multimodal agent with video segment localization tools (Fan et al., ECCV 2024)

- **Title:** VideoAgent: A Memory-augmented Multimodal Agent for Video Understanding
- **Author/Site:** Yue Fan, Xiaojian Ma, Rannnan Wu, Yuntao Wang, Qing Li — ECCV 2024; arXiv 2403.11481 [cs.CV].
- **Source URLs:** https://arxiv.org/abs/2403.11481 (abstract captured); project page videoagent.github.io
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed (ECCV 2024); abstract verbatim; id verified (2403.11481).

**Capture note:** arXiv abstract page fetched directly. NOTE: the earlier working hypothesis of arXiv 2406.11517 was incorrect (that id is an unrelated paper); the verified id is 2403.11481. Legitimacy flag: peer-reviewed (ECCV 2024) paper.

---

## 1. What it says (verbatim excerpts — VideoAgent, ECCV 2024)

Abstract:

> "We explore how reconciling several foundation models (large language models and vision-language models) with a novel unified memory mechanism could tackle the challenging video understanding problem, especially capturing the long-term temporal relations in lengthy videos. In particular, the proposed multimodal agent VideoAgent: 1) constructs a structured memory to store both the generic temporal event descriptions and object-centric tracking states of the video; 2) given an input task query, it employs tools including video segment localization and object memory querying along with other visual foundation models to interactively solve the task, utilizing the zero-shot tool-use ability of LLMs."

Results:

> "an average increase of 6.6% on NExT-QA and 26.0% on EgoSchema over baselines, closing the gap between open-sourced models and private counterparts including Gemini 1.5 Pro."

## 2. Facts

- Agentic video-understanding architecture: LLM + vision foundation models + a **structured memory** (temporal event descriptions + object-centric tracking states).
- Tool use: **video segment localization** + **object memory querying** among others; the LLM decides what tools to call for the query (zero-shot tool use).
- Verified: ECCV 2024 paper, arXiv 2403.11481 (Yue Fan et al.). Earlier id 2406.11517 was wrong and is NOT this paper.

## 3. What it teaches

- The most agent-shaped precedent for Gap 16's review step: a structured memory (event descriptions per time range, object states) plus tools to **localize video segments on demand** — the agent does not ingest all frames; it queries the memory/tools to find the relevant segment, then inspects.
- "Video segment localization" as a tool = ask "find the part of the video where X happens" and get a time range back — exactly the reviewer action the editing agent needs for raw-footage review.
- Object-centric memory (tracking states) is a different review axis than frame sampling: track an object/person across the timeline rather than sample frames uniformly.

**Cross-check note:** the segment-localization-tool idea is the produced-pipeline version of TCoT's curation (M-131) and Q-Frame's selection (M-132); structured memory parallels Gemini's agentic transcript inspection (M-127); distinct from all fixed-rate samplers (M-126/M-128/M-130).

**M-133** — Gap 16, Tier 4 material gathering — frame extraction for automated visual review (documented agent pipeline: memory + segment localization).