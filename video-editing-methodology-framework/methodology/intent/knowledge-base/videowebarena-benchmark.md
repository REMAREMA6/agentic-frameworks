# videowebarena-benchmark — VideoWebArena: 2,021 long-context multimodal agent tasks built from video tutorials; agents still far below humans (evaluation caveat — Gap 23)

- **Source:** Jang, Li, Zhao, Ding, Lin, Liang, Bonatti, Koishida (Microsoft) — "VideoWebArena: Evaluating Long Context Multimodal Agents with Video Understanding Web Tasks", arXiv:2410.19100 (v1 24 Oct 2024, v3 15 Feb 2025), ICLR 2025. https://arxiv.org/abs/2410.19100
- **Captured from:** Direct webfetch of the arXiv abs page (verbatim abstract); ICLR 2025 venue noted from prior search.
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — primary source captured verbatim; ICLR 2025 conference venue.

**Capture note:** Abstract captured verbatim (arXiv license CC-BY-4.0).

---

## 1. What it says (verbatim excerpts)

> "we introduce VideoWebArena (VideoWA), a benchmark for evaluating the capabilities of long-context multimodal agents for video understanding. VideoWA consists of 2,021 web agent tasks based on manually crafted video tutorials, which total almost four hours of content."

> "we define a taxonomy of long-context video-based agent tasks with two main areas of focus: skill retention and factual retention."

> "We find that the best model achieves 13.3% success on factual retention tasks and 45.8% on factual retention QA pairs, far below human performance at 73.9% and 79.3%, respectively."

> "On skill retention tasks, long-context models perform worse with tutorials than without, exhibiting a 5% performance decrease in WebArena tasks and a 10.3% decrease in VisualWebArena tasks."

> "Our work highlights the need to improve the agentic abilities of long-context multimodal models and provides a testbed for future development with long-context video agents."

## 2. What it teaches

- **The honest baseline for video-agents (ask 4 caution):** even the best long-context multimodal agent reaches 13.3% on factual-retention tasks vs 73.9% human — wiring a vision tool is the easy part; agents actually *using* long-context video evidence is still largely unsolved.
- **Video-materialized tasks have a taxonomy:** skill retention (can the agent perform a demonstrated task?) vs factual retention (can it retrieve instruction-relevant facts?) — the same two uses our framework will have for its vision tool (watch the method → replicate; watch the footage → answer).
- **The tutorial-participation effect is negative** for long-context models: adding video tutorials *hurt* agents on skill tasks (-5% WebArena, -10.3% VisualWebArena). Long-context models get distracted/overloaded by the video — direct evidence for the tool-based (not context-dump) approach to video.
- A ready testbed: if our framework wants to validate its vision-tool agents, VideoWA-style tasks (video + web/tool actions) are the evaluation shape.

## 3. Facts

- VideoWebArena (VideoWA): benchmark of 2,021 web agent tasks built from manually crafted video tutorials (~4 hours of content).
- Taxonomy: skill retention (use a human demonstration to complete a task efficiently) + factual retention (retrieve instruction-relevant information from a video).
- Best model: 13.3% factual-retention tasks (human 73.9%); 45.8% factual-retention QA pairs (human 79.3%).
- Skill retention with tutorials: WebArena -5%, VisualWebArena -10.3% vs without tutorials.
- Authors: Microsoft (Liang, Koishida et al.), ICLR 2025.

**Cross-check:** the "tutorials hurt" finding strengthens the case for AVP-style probing (M-235) and against whole-video context dumps (Gemini 1M-context limits, M-244); evaluation-of-agents angle complements VideoWebArena's sibling benchmarks in the KB's Gap 21 review-stage material; factual-retention tasks ≈ our validator's "did the edit match intent" check.

**M-236** — Gap 23, Tier 4 material gathering — vision tool wiring: benchmark + taxonomy for video-based agent tasks; evidence that tool-probing beats context-dumping; expectation-setting for video-agent accuracy.