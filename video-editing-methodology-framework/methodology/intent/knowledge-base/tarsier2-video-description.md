# tarsier2-video-description — state-of-the-art LVLM for detailed video description; the feasible "ears" for a validator (input feeder — Gap 22)

- **Source:** Yuan, Wang, Sun, Zhang, Lin (ByteDance Seed) — "Tarsier2: Advancing Large Vision-Language Models from Detailed Video Description to Comprehensive Understanding", arXiv:2501.07888 (v1, 27 Jan 2025). https://arxiv.org/abs/2501.07888
- **Captured from:** Direct webfetch of the arXiv abs page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — industry-released model with public weights, primary source captured.

**Capture note:** Abstract captured verbatim.

---

## 1. What it says (verbatim excerpts)

> "we propose Tarsier2, a state-of-the-art large vision-language model (LVLM) for detailed video description and comprehensive video understanding"

> "we introduce three upgrades: (i) ~40M scaling of high-quality detailed video-text pairs, (ii) parameter-efficient temporal alignment, (iii) direct preference optimization (DPO)"

> "our Tarsier2-7B enables a +8.6% improvement over GPT-4o in human side-by-side comparison for detailed video description"

> "it not only surpasses GPT-4o, but also improves Gemini 1.5 Pro on DREAM-1K, a benchmark designed for comprehensive video understanding"

## 3. What it teaches

- **A specialist 7B video-description model is the feasible "parser" front end** for a validator: it converts raw clips into detailed textual descriptions that a judging LLM can then score — meaning the validator can be a lean text-judging pipeline fed by a video-description LVLM, rather than one giant video-capable model.
- The +8.6%-over-GPT-4o figure means this open model is the current best practice reference for "describe what happened frame by frame" — the input quality ceiling for any downstream judge.
- DREAM-1K superiority shows description strength transfers to general understanding — so the same model can meaningfully support comprehension-based checks.

## 2. Facts

- Tarsier2 is an open 7B LVLM targeting **detailed video description** (fine-grained captions) and comprehensive video understanding.
- Three named upgrades: ~40M high-quality detailed video-text pairs; parameter-efficient temporal alignment; DPO fine-tuning.
- Tarsier2-7B: **+8.6% human side-by-side over GPT-4o** for detailed video description.
- Surpasses GPT-4o and improves Gemini 1.5 Pro on the DREAM-1K comprehensive understanding benchmark.

**Cross-check:** description-then-judge = the two-stage validator architecture suggested by VideoJudge's video-input evidence (M-219); DREAM-1K = the DREAM benchmark family (M-228); +8.6% human s2s evidence = why the framework should adopt a specialist video describer.

**M-226** — Gap 22, Tier 4 material gathering — MLLM content validator (DIRECT): open SOTA detailed-video-description LVLM; candidate parser/feeder for the validator stage.