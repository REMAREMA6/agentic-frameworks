# videodeepresearch-text-lrm-toolkit — long-video understanding with a text-only reasoning model plus a modular multimodal toolkit (retrievers + perceivers) (VLM-as-tool systems — Gap 23)

- **Source:** Yuan, Liu, Zhou, Wen, Dou — "VideoDeepResearch: Long Video Understanding With Agentic Tool Using", arXiv:2506.10821 (v1 12 Jun 2025, latest v6 1 Nov 2025, preprint). https://arxiv.org/abs/2506.10821
- **Captured from:** Search crawl of the arXiv abs page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — arXiv abs captured via search crawl (full-page webfetch not performed this session); preprint (re-verify on first build use).

**Capture note:** Abstract captured from arXiv abs page via search crawl.

---

## 1. What it says (verbatim excerpts)

> "Long video understanding (LVU) presents a significant challenge for current multi-modal large language models (MLLMs) due to the task's inherent complexity and context window constraint."

> "we challenge this common belief by introducing VideoDeepResearch, a novel agentic framework for long video understanding."

> "Our approach relies solely on a text-only large reasoning model (LRM) combined with a modular multi-modal toolkit, including multimodal retrievers and visual perceivers, all of which are readily available in practice."

> "For each LVU task, the system formulates a problem-solving strategy through reasoning, while selectively accessing and utilizing essential video content via tool using."

> "Our results demonstrate that VideoDeepResearch achieves substantial improvements over existing MLLM baselines, surpassing the previous state-of-the-art by 9.6%, 6.6%, and 3.9% on MLVU (test), LVBench, and LongVideoBench, respectively."

## 2. What it teaches

- **Purest form of the ask-4 division of labor:** *no MLLM at all in the reasoner* — a text-only LRM decides strategy, and multimodal powers (retrievers, visual perceivers) are called as tools, "readily available in practice". If a text-only LRM beats MLLM baselines by planning + tool use, a vision tool + text planner is a proven-sufficient architecture.
- **The two tool categories** — multimodal retrievers (find the right content) and visual perceivers (actually see it) — recur across every agentic system (DVD M-234, AVI M-239).
- **Query-dependent access:** "selectively accessing and utilizing essential video content via tool using" — tools are the context-window workaround; the LRM never holds the whole video.
- Context-window constraint is framed as the *reason* for tool-based architectures, not a limitation to brute-force with longer models.

## 3. Facts

- VideoDeepResearch = agentic LVU framework; text-only LRM + modular multimodal toolkit (multimodal retrievers + visual perceivers).
- Surpasses previous SOTA by 9.6% / 6.6% / 3.9% on MLVU (test), LVBench, LongVideoBench.
- Experiments also cover long-video benchmarks (MLVU, Video-MME, LVBench named in abstract).
- Preprint v1 (12 Jun 2025) → v6 (1 Nov 2025).

**Cross-check:** the LRM-with-tools pattern confirms the framework's plan: any text agent can use the vision tool regardless of its own modality; retrievers/perceivers dichotomy = AVI's retrieve/perceive split (M-239); "readily available in practice" = our open-stack question, cf. AVI's Qwen stack (M-239) and Tarsier2 (M-226).

**M-241** — Gap 23, Tier 4 material gathering — vision tool wiring: text-only reasoner + retrievers/perceivers toolkit; SOTA-vs-MLLM evidence for tool-based LVU.