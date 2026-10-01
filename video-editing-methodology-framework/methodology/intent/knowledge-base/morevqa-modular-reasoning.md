# morevqa-modular-reasoning — multi-stage modular videoQA: event parser → grounding → reasoning, all stages training-free few-shot LLM + VLM-as-API modules (VLM-as-tool systems — Gap 23)

- **Source:** Min, Buch, Nagrani, Cho, Schmid — "MoReVQA: Exploring Modular Reasoning Models for Video Question Answering", arXiv:2404.06511 (v1 9 Apr 2024, v2 27 Mar 2025), CVPR 2024, pp. 13235-13245. https://arxiv.org/abs/2404.06511
- **Captured from:** Direct webfetch of the arXiv abs page + CVPR 2024 Open Access page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — peer-reviewed CVPR 2024; verbatim abstract captured; official CVPR Open Access entry confirms venue and pages.

**Capture note:** Abstract captured verbatim; CVPR Open Access page confirms booklet citation (Min_2024_CVPR, pp. 13235-13245, doi:10.1109/CVPR52733.2024.01257).

---

## 1. What it says (verbatim excerpts)

> "This paper addresses the task of video question answering (videoQA) via a decomposed multi-stage, modular reasoning framework."

> "Previous modular methods have shown promise with a single planning stage ungrounded in visual content. However, through a simple and effective baseline, we find that such systems can lead to brittle behavior in practice for challenging videoQA settings."

> "we propose a multi-stage system consisting of an event parser, a grounding stage, and a final reasoning stage in conjunction with an external memory. All stages are training-free, and performed using few-shot prompting of large models, creating interpretable intermediate outputs at each stage."

> "MoReVQA improves over prior work on standard videoQA benchmarks (NExT-QA, iVQA, EgoSchema, ActivityNet-QA) with state-of-the-art results, and extensions to related tasks (grounded videoQA, paragraph captioning)."

## 2. What it teaches

- **VLM-as-module, LLM-as-composer (ask 4):** the LLM (PaLM-2) writes executable "programs" — API calls into a module library (detection, text-image scoring, captioning: OWL-ViT, CLIP/X-VLM, BLIP; core VLM = PALI-3 5B). The vision models are *tools the LLM composes*, never the reasoner.
- **Three interpretable stages** — event parser (what in the question matters), grounding (which frames/regions in the video), reasoning (sub-questions over grounded regions + external memory). Interpretable intermediate outputs at each stage — the same auditability our framework wants from its vision tool.
- **Single-stage planning is brittle** when ungrounded in visual content — evidence that the reasoning model must be grounded by the tool's actual returns, not just a plan.
- **External memory** accumulates grounding + context across stages — `memory` as a first-class connector between tool calls (mirrors how our pipeline stages would share the vision tool's verdicts).
- Few-shot prompting, no training — a modular system can be assembled and reconfigured cheaply.

## 3. Facts

- MoReVQA = multi-stage modular reasoning for videoQA: event parsing → grounding → reasoning, with external memory; all stages training-free (few-shot prompting of large models).
- Module library examples: open-vocabulary detection (OWL-ViT), image-text scoring (CLIP, X-VLM), captioning (BLIP); core VLM = PALI-3 (5B); core LLM = PaLM-2 (all LLM stages); lineage from ViperGPT/JCEF.
- SOTA on NExT-QA, iVQA, EgoSchema, ActivityNet-QA; extensions to grounded videoQA and paragraph captioning.
- CVPR 2024 proceedings pp. 13235-13245.

**Cross-check:** the module-library/composer pattern = the direct ancestor of AVI's retrieve/perceive tools (M-239) and DVD's toolset (M-234); grounded-vs-ungrounded planning echoes VideoAgent2's tool-noise concern (M-233); "interpretable intermediate outputs" = the auditability requirement of the Gap 22 validator.

**M-237** — Gap 23, Tier 4 material gathering — vision tool wiring: VLM-as-API-module composition; stage-by-stage grounding with external memory; interpretable tool outputs.