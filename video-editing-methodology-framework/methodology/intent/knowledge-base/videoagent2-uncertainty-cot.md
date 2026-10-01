# videoagent2-uncertainty-cot — LLM-agent system with uncertainty-aware CoT for long-form video; tool-noise-aware information gathering (VLM-as-tool systems — Gap 23)

- **Source:** Zhi, Wu, Shen, Li, Li, Shao, Zhou — "VideoAgent2: Enhancing the LLM-Based Agent System for Long-Form Video Understanding by Uncertainty-Aware CoT", arXiv:2504.04471 (v1, 6 Apr 2025, preprint). https://arxiv.org/abs/2504.04471
- **Captured from:** Direct webfetch of the arXiv abs page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — primary source captured verbatim; preprint (re-verify venue/title from PDF on first build use).

**Capture note:** Abstract captured verbatim.

---

## 1. What it says (verbatim excerpts)

> "Agent-based approaches are gaining popularity for processing long videos, as they can handle extended sequences and integrate various tools to capture fine-grained information."

> "they often rely solely on the reasoning ability of large language models (LLMs) without dedicated mechanisms to enhance reasoning in long video scenarios; and (2) they remain vulnerable to errors or noise from external tools"

> "we propose a specialized chain-of-thought (CoT) process tailored for long video analysis. Our proposed CoT with plan-adjust mode enables the LLM to incrementally plan and adapt its information-gathering strategy."

> "We further incorporate heuristic uncertainty estimation of both the LLM and external tools to guide the CoT process. This allows the LLM to assess the reliability of newly collected information, refine its collection strategy, and make more robust decisions when synthesizing final answers."

> "we implement our approach in a system called VideoAgent2, which also includes additional modules such as general context acquisition and specialized tool design."

> "VideoAgent2 outperforms the previous state-of-the-art agent-based method, VideoAgent, by an average of 13.1% and achieves leading performance among all zero-shot approaches"

## 2. What it teaches

- **The canonical "LLM reasons, tools see" division of labor** (the ask-4 pattern): a text LLM plans and integrates, specialized tools capture fine-grained video information, and the LLM synthesizes the answer.
- **Tool noise is the known failure mode:** external vision/retrieval tools can return erroneous or noisy evidence, and a robust system must *assess the reliability of newly collected information* rather than trust it. This is the direct caution for our framework's vision tool — its output must be treated as uncertain evidence, not ground truth.
- **Uncertainty-aware CoT with plan-adjust mode** is the mitigation: incrementally plan, adapt the information-gathering strategy, and gate final synthesis on estimated uncertainty. Mirrors what the Gap 22 validator work calls "grounded verification" (DREAM, M-228).
- General context acquisition + specialized tool design = the two-module shape (coarse understanding first, then targeted tools).

## 3. Facts

- VideoAgent2 = LLM-based agent system for long-form video understanding.
- Two named problems: reliance on LLM reasoning alone; vulnerability to errors/noise from external tools.
- Mechanisms: CoT with plan-adjust mode; heuristic uncertainty estimation of both LLM and tools; general context acquisition module; specialized tool design.
- Result: +13.1% average over VideoAgent (previous SOTA agent-based method); leading among zero-shot approaches on three dedicated long-video benchmarks.

**Cross-check:** VideoAgent (ECCV 2024) stored as videoagent-memory-augmented-agent.md (M-133, Gap 16) — VideoAgent2 is its successor; uncertainty-aware gating = "grounded verification" in DREAM (M-228); tool-noise caution applies to the vision tool's output feeding DIRECT-style judging (Gap 22).

**M-233** — Gap 23, Tier 4 material gathering — vision tool wiring: the LLM-agent + tools division of labor with uncertainty-aware CoT; evidence of tool noise as a first-class failure mode.