# vript-video-is-worth-thousands — dense script-like video captions (12K videos / 420K clips), the Vriptor captioning model, and the Vript-Hard hallucination benchmark (VLM-as-tool systems — Gap 23)

- **Source:** Yang et al. (Shanghai Jiao Tong Univ.) — "Vript: A Video Is Worth Thousands of Words", NeurIPS 2024 Datasets & Benchmarks Track, arXiv:2406.06040 (v1, 9 Jun 2024). https://arxiv.org/html/2406.06040v1 — code/models/datasets: github.com/mutonix/Vript
- **Captured from:** Search crawl of NeurIPS 2024 proceedings PDF/abstract page + arXiv HTML (verbatim excerpts).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — peer-reviewed NeurIPS 2024 D&B; verbatim excerpts from proceedings + arXiv HTML; full-page webfetch not performed this session (re-verify page-level details on first build use).

**Capture note:** Excerpts captured from the NeurIPS 2024 Datasets & Benchmarks proceedings and the arXiv HTML v1.

---

## 1. What it says (verbatim excerpts)

> "Vript addresses this issue with a meticulously annotated corpus of 12K high-resolution videos, offering detailed, dense, and script-like captions for over 420K clips."

> "Each clip has a caption of ~145 words, which is over 10x longer than most video-text datasets."

> "we enhance video captioning to video scripting by documenting not just the content, but also the camera operations, which include the shot types (medium shot, close-up, etc) and camera movements (panning, tilting, etc)."

> "we train a video captioning model, dubbed Vriptor. Vriptor is good at generating dense captions both for short and long videos end to end and reaches SOTA performance in video captioning among open-source models."

> "comparable to GPT-4V in performance"

> "we introduce Vript-Hard, a video understanding benchmark consisting of three tasks that are more challenging than most benchmarks: 1) Vript-HAL — the first benchmark to comprehensively evaluate object and action hallucinations in … video LLMs; Vript-RR combines reasoning with retrieval resolving question ambiguity in long-video QAs; and Vript-ERO is a new task to evaluate the temporal understanding of events in long videos"

## 2. What it teaches

- **A ready-made "description tool" contract for our vision tool:** Vriptor's output format is a *script* — content + shot types + camera movements, ~145 words per clip, end-to-end for long videos. That is a concrete, open, benchmarked spec for what a "describe this clip" tool call should return.
- **Descriptions feed everything downstream:** dense captions let a reasoning model work in text (the ask-4 pattern) — the captioner is the tool, the LLM is the consumer.
- **Video-LLM hallucinations are measurable:** Vript-HAL is the first benchmark targeting object and action hallucinations — usable to sanity-check whatever video description model the framework adopts (pair with the Gap 22 hallucination-survey material M-230).
- **Reasoning+retrieval is a designed task class** (Vript-RR) — retrieving from long video while resolving ambiguity is a named, benchmarked capability, not just scaffolding.
- Camera-operation vocabulary (shot type / movement) is exactly the film-language the framework's camera-coverage concepts care about (see KB camera-coverage materials).

## 3. Facts

- Vript corpus: 12K high-resolution videos, dense script-like captions for 420K+ clips, ~145 words/clip (>10× longer than typical datasets).
- Captions document content + camera operations (shot types, camera movements).
- Vriptor: GPT-4V-generated annotations; trained video captioning model; SOTA among open-source captioners; capable end-to-end on long videos.
- Vript-Hard: Vript-HAL (object/action hallucination eval), Vript-RR (reasoning + retrieval), Vript-ERO (temporal event re-ordering, >40 scenes per video on average).
- NeurIPS 2024 Datasets & Benchmarks Track; all code/models/datasets released (mutonix/Vript).

**Cross-check:** description-as-tool feed = the Tarsier2 pattern (M-226) generalized; Vript-HAL pairs with the video-LLM hallucination survey (M-230); camera-op vocabulary links to the KB's camera-coverage family; dense-caption-then-LLM is DVD's database construction idea (M-234).

**M-238** — Gap 23, Tier 4 material gathering — vision tool wiring: dense script-format descriptions as a tool output contract; Vriptor as an open captioner; Vript-HAL as a description-hallucination check.