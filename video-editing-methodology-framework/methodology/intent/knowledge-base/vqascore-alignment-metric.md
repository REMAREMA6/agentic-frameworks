# vqascore-alignment-metric — VQA "Yes" probability as a scalable alignment scorer, working for video and 3D (validator implementation — Gap 22)

- **Source:** Lin, He, Zeng, ... — "Evaluating Text-to-Visual Generation with Image-to-Text Generation", arXiv:2404.01291 (v1, 1 Apr 2024; updated Oct 2025), ECCV 2024. https://arxiv.org/abs/2404.01291
- **Captured from:** Direct webfetch of the arXiv abs page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — ECCV 2024, primary source captured.

**Capture note:** Abstract captured verbatim.

---

## 1. What it says (verbatim excerpts)

> "we propose VQAScore, which uses a vision-language model to compute the probability that a 'Yes' answer is given to 'Does this figure show '{text}?'"

> "VQAScore significantly improves over CLIPScore ... and even outperforms human ratings on several benchmarks"

> "VQAScore also works seamlessly for text-to-video generation with both static and dynamic text"

## 2. Facts

- **VQAScore** scores alignment by asking a VLM a yes/no grounding question — *"Does this figure show '{text}'?"* — and using the probability of "Yes" as the score. No numeric scales, no rubric parsing: the model's own QA surface is the metric.
- It improves over CLIPScore/image-text metrics on text-to-image alignment (evaluated on **GenAI-Bench**, built with 1,600 prompts and over 15,000 human ratings collected for the work).
- It works for **text-to-video** (static and dynamic text) and **text-to-3D** generation too.
- The authors argue for shifting evaluation from image-text matching to **image-to-text generation with VQAs**.

## 3. What it teaches

- A cheap, directly computable alignment signal for the validator: ask a VLM the grounding question about the edited output and threshold the "Yes" probability — no judging prompt engineering needed, no scale calibration.
- It is pip-installable ("vqascore" package) — a concrete deterministic check usable in the framework's validator stage in parallel with the LLM judge.
- Grounding-question probes are a complement to (not a replacement for) descriptive judging: they test *does the output contain what the prompt asked*, the exact semantic-alignment axis (M-5).

**Cross-check:** yes/no grounding probes = the same surface as the hallucination survey's instruction-following errors (M-230) and DREAM's grounded verification (M-228); complements rubric-based judging (M-218) and CLIP-based structural checks (direct-paper.md).

**M-225** — Gap 22, Tier 4 material gathering — MLLM content validator (DIRECT): VQA-Yes probability alignment scorer; open, pip-installable, video-capable.