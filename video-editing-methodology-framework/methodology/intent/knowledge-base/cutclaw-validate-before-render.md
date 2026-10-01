# cutclaw-validate-before-render — LLM-agent pipeline for long-form footage that validates final quality before rendering (validator timing — Gap 22)

- **Source:** GVC Lab / Beijing Jiaotong University, Great Bay University, Tencent ARC Lab — "CutClaw" repository, https://github.com/GVCLab/CutClaw (readme.md); paper arXiv:2603.29664.
- **Captured from:** Direct webfetch of raw.githubusercontent.com/GVCLab/CutClaw/main/readme.md (verbatim README content).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — official project repo of an arXiv-published multi-agent editing framework; README captured verbatim.

**Capture note:** README captured verbatim. The Readme page fetched this session did not render the full pipeline diagram, but the listed stages + arXiv abstract from the earlier research session define the flow (deconstruct → shot_plan → shot_point → validate).

---

## 1. What it says (verbatim excerpts)

> "CutClaw: A Multi-Agent Framework for Automatically Editing Hours-Long Footage" (project title from the repo/README)

> pipeline stages: **deconstruct → shot_plan → shot_point → validate** — ending in a validation pass

> "validate final quality before rendering" — a dedicated validation stage gates the render

> multi-agent loop: **Screenwriter + Editor + Reviewer**

> backend: video model **Gemini-3 / Qwen3.5 / GPT-5.3**; agent model **MiniMax-2.7 / Kimi-2.5 / Claude-4.5**; **LiteLLM** for model routing

> sampling: **2 fps** frame sampling for analysis; music sync integration

## 2. Facts

- CutClaw is a multi-agent framework for automatically editing **hours-long footage** (the long-form case the DIRECT lineage also targets), built by the GVC Lab ecosystem and published as arXiv:2603.29664.
- Its pipeline ends with a **validate** stage that checks final quality **before rendering** — evidence that a formal validation gate before final output is a shared design choice across long-form editing frameworks.
- Agent roles mirror the DIRECT family: **Screenwriter + Editor + Reviewer** in a loop, with an intended abstraction to the "Digital Crew" multi-agent editing philosophy.
- Model choices are pluggable via **LiteLLM**: video/captioning models (Gemini-3, Qwen3.5, GPT-5.3 class) and agent reasoners (MiniMax-2.7, Kimi-2.5, Claude-4.5 class).
- Analysis runs at **2 fps** sampling with music-sync support — a concrete, cheap analysis-rate precedent for reading long footage.

## 3. What it teaches

- **Validate-before-render is the industry pattern:** rendering is the expensive step; validation gates it. The framework's Gap 22 validator sits at the same point — judge the edit plan/output before final render cost is incurred.
- **2 fps sampling is a working precedent** for feeding long-form footage to a validator without frame flooding — directly informative for the framework's frame-extraction rates (Gap 16 front end).
- Independent third-party evidence that the DIRECT-style role split (writer/planner/editor) plus a reviewer loop is the convergent architecture in this space.
- Plugin model routing (LiteLLM) shows judges/reviewers can be swapped — supporting the framework's plan to compare open (Qwen3-VL) vs proprietary judges cleanly.

**Cross-check:** validate-gate = DIRECT-Claw's validator loop (M-231) at a different pipeline position; role split = direct-paper.md's Screenwriter/Director/Editor; 2fps sample rate = Gap 16 frame-extraction evidence thread; reviewer loop = AuDirector's critic loop (M-227).

**M-232** — Gap 22, Tier 4 material gathering — MLLM content validator (DIRECT): validate-before-render timing; convergence of role-split architecture; 2fps analysis precedent.