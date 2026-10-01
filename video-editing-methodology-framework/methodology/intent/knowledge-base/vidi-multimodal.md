# Vidi: Large Multimodal Models for Video Understanding and Editing (arXiv 2504.15681)

- **Title:** Vidi: Large Multimodal Models for Video Understanding and Editing
- **Author/Site:** Vidi Team and 22 other authors — arXiv:2504.15681 [cs.CV], v3 (16 Jul 2025)
- **Source URL:** https://arxiv.org/abs/2504.15681 (also on https://huggingface.co/papers/2504.15681)
- **Date accessed:** 2026-09-08

Captured from the arXiv abstract page. Scope: the paper's framing of video-understanding /
video-editing tasks, the temporal-retrieval focus of the first release, and the VUE-TR
benchmark's five named advancements.

---

## 1. The abstract (verbatim)

> Humans naturally share information with those they are connected to, and video has become
> one of the dominant mediums for communication and expression on the Internet. To support
> the creation of high-quality large-scale video content, a modern pipeline requires a
> comprehensive understanding of both the raw input materials (e.g., the unedited footage
> captured by cameras) and the editing components (e.g., visual effects). In video editing
> scenarios, models must process multiple modalities (e.g., vision, audio, text) with strong
> background knowledge and handle flexible input lengths (e.g., hour-long raw videos), which
> poses significant challenges for traditional models. In this report, we introduce Vidi, a
> family of Large Multimodal Models (LMMs) for a wide range of video understand editing
> scenarios. The first release focuses on temporal retrieval, i.e., identifying the time
> ranges within the input videos corresponding to a given text query, which plays a critical
> role in intelligent editing. The model is capable of processing hour-long videos with
> strong temporal understanding capability, e.g., retrieve time ranges for certain queries.
> To support a comprehensive evaluation in real-world scenarios, we also present the VUE-TR
> benchmark, which introduces five key advancements. 1) Video duration: significantly longer
> than videos of existing temporal retrival datasets, 2) Audio support: includes audio-based
> queries, 3) Query format: diverse query lengths/formats, 4) Annotation quality:
> ground-truth time ranges are manually annotated. 5) Evaluation metric: a refined IoU
> metric to support evaluation over multiple time ranges. Remarkably, Vidi significantly
> outperforms leading proprietary models, e.g., GPT-4o and Gemini, on the temporal retrieval
> task, indicating its superiority in video editing scenarios.

## 2. What it teaches

- **Temporal retrieval** — locating the time ranges in raw (even hour-long) footage that
  correspond to a text query — as a building block of intelligent editing.
- That a modern editing pipeline needs models that handle **multiple modalities (vision,
  audio, text)** and **flexible input lengths** (hour-long raw videos).
- The **VUE-TR benchmark** formula for evaluating temporal retrieval in real scenarios:
  long videos, audio-based queries, diverse query formats, manually annotated ground-truth
  time ranges, and a refined IoU metric for multiple time ranges.
- A reported result: on temporal retrieval Vidi "significantly outperforms leading
  proprietary models, e.g., GPT-4o and Gemini."

## 3. Facts (context, not restriction)

- This is a model *report*, not a description of per-frame visual encoding; per the
  abstract, the first release focuses on temporal retrieval rather than full editing.
- The "1 fps + SigLIP / dense captioning / Whisper audio encoding" description seen in
  earlier summaries is **not** in the abstract and was removed from design.md
  (grounding pass 2026-09-08).
- Verbatim note: the source text spells "retrival" (abstract item 1); reproduced as
  published.