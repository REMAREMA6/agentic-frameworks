# From Long Videos to Engaging Clips: A Human-Inspired Video Editing Framework with Multimodal Narrative Understanding (HIVE, 2025)

- **Title:** From Long Videos to Engaging Clips: A Human-Inspired Video Editing Framework
  with Multimodal Narrative Understanding
- **Author/Site:** Xiangfeng Wang, Xiao Li, Yadong Wei, Xueyu Song, Yang Song, Xiaoqiang
  Xia, Fangrui Zeng, Zaiyi Chen, Liu Liu, Gu Xu, Tong Xu — University of Science and
  Technology of China; ByteDance China — arXiv:2507.02790 [cs.CV], v2 (3 Oct 2025);
  accepted by EMNLP 2025 Industry Track
- **Source URL:** https://arxiv.org/abs/2507.02790
- **Date accessed:** 2026-09-08 (arXiv abstract page fetched directly; v2 PDF text captured
  at `/tmp/2507.02790v2.txt`)

Captured from the arXiv abstract page (verbatim abstract) and the v2 PDF capture (paper
body). Scope: the HIVE framework (multimodal narrative understanding → highlight
detection / opening-ending selection / pruning) and the DramaAD benchmark.

---

## 1. The abstract (verbatim, from the arXiv abstract page)

> The rapid growth of online video content, especially on short video platforms, has
> created a growing demand for efficient video editing techniques that can condense
> long-form videos into concise and engaging clips. Existing automatic editing methods
> predominantly rely on textual cues from ASR transcripts and end-to-end segment
> selection, often neglecting the rich visual context and leading to incoherent outputs. In
> this paper, we propose a human-inspired automatic video editing framework (HIVE) that
> leverages multimodal narrative understanding to address these limitations. Our approach
> incorporates character extraction, dialogue analysis, and narrative summarization through
> multimodal large language models, enabling a holistic understanding of the video content.
> To further enhance coherence, we apply scene-level segmentation and decompose the
> editing process into three subtasks: highlight detection, opening/ending selection, and
> pruning of irrelevant content. To facilitate research in this area, we introduce DramaAD,
> a novel benchmark dataset comprising over 800 short drama episodes and 500 professionally
> edited advertisement clips. Experimental results demonstrate that our framework
> consistently outperforms existing baselines across both general and advertisement-
> oriented editing tasks, significantly narrowing the quality gap between automatic and
> human-edited videos.

## 2. What it teaches

- A **human-inspired automatic video-editing framework** (HIVE) that condenses long-form
  videos into concise clips using **multimodal narrative understanding**: character
  extraction, dialogue analysis, and narrative summarization through multimodal large
  language models.
- The failure mode it targets: methods that rely only on **ASR transcripts and end-to-end
  segment selection neglect the rich visual context** and produce incoherent outputs.
- **Scene-level segmentation + a three-subtask decomposition**: highlight detection,
  opening/ending selection, and pruning of irrelevant content.
- The **DramaAD benchmark**: short drama episodes plus professionally edited advertisement
  clips, with reported results that "consistently outperform existing baselines across
  both general and advertisement-oriented editing tasks."
- The dialogue-analysis chain (recorded in design.md's grounded M-6 entry): ASR
  transcription, correction of ASR output against on-screen subtitles, speaker
  diarization, then character–dialogue matching.

## 3. Facts (context, not restriction — including a recorded source discrepancy)

- **Source discrepancy (recorded, not resolved):** the arXiv abstract page (v2) says
  DramaAD "comprising over 800 short drama episodes and 500 professionally edited
  advertisement clips." The captured **v2 PDF** text of the same version says "over 2500
  short drama episodes and 500 professionally edited adver[...] clips" in the abstract, and
  its introduction says DramaAD "comprises over 2500 raw drama videos and more" with a
  dataset description that counts "are short drama videos and 522 are edited adver[...]
  videos." Both are recorded as captured from the same labeled version; the episode/video
  count differs between the abstract page and the PDF body.
- The paper's ASR step is demonstrated with Whisper, but the method it teaches (ASR →
  subtitle/OCR correction → diarization → character matching) is not tied to a specific
  engine.
- DramaAD dataset link (from the v2 PDF header): https://huggingface.co/datasets/wonderful9462/DramaAD