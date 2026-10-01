# Qwen2-VL — video sampled at two frames per second (Qwen Team, arXiv 2409.12191)

- **Title:** Qwen2-VL: Enhancing Vision-Language Model's Perception of the World at Any Resolution
- **Author/Site:** Qwen Team, Alibaba Group — arXiv preprint 2409.12191 [cs.CV].
- **Source URLs:** https://arxiv.org/abs/2409.12191 (abstract captured); full-text HTML (arxiv.org/html/2409.12191, sampling-rate passage)
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — arXiv preprint (peer-reviewed venue unconfirmed in capture); abstract + sampling quote verbatim from arXiv.

**Capture note:** arXiv abstract page fetched directly; the two-frames-per-second sampling passage quoted from the paper's full-text HTML. Legitimacy flag: arXiv preprint (peer-reviewed venue unconfirmed in capture; widely cited open model series).

---

## 1. What it says (verbatim excerpts — Qwen2-VL, arXiv 2409.12191)

Abstract (opening):

> "We present the Qwen2-VL Series, an advanced upgrade of the previous Qwen-VL that redefines the conventional approach to vision-language modeling. The Qwen2-VL Series is built upon the Qwen2 architecture and integrates the Naive Dynamic Resolution mechanism to handle arbitrary image resolutions, mapping into a variable number of visual tokens, thereby providing a more human-like processing approach akin to how humans perceive the world. … we integrate the Multimodal Rotary Position Embedding (M-RoPE) to effectively capture and represent the positional information of images, videos, and audio."

Video sampling practice (full text):

> "Qwen2-VL employs a mixed training regimen incorporating both image and video data, ensuring proficiency in image understanding and video comprehension. To preserve video information as completely as possible, we sampled each video at two frames per second."

## 2. Facts

- Production video-language model family (2B / 8B / 72B); open-weights, released by the Qwen team.
- Training/video preprocessing standard: **2 frames per second** ("to preserve video information as completely as possible").
- Naive Dynamic Resolution: images map to variable numbers of visual tokens; M-RoPE encodes position across images, video and audio.
- No global token budget for video stated in the captured excerpts (contrast F-16's per-clip compression, M-129).

## 3. What it teaches

- A major open model series deliberately chose 2 fps as its video sampling rate — concrete evidence of the 1–2 fps band being treated as "preserve the video" in practice (matches Gemini's 1 fps default, M-127, and LLaVA-Video's 1 fps, M-130).
- The "variable token count from variable resolution" design means the model design itself does not fix a review-frame budget; the sampling rate is a separate, explicit engineering decision.

**Cross-check note:** 2 fps sits at the top of the low-rate band criticized by F-16 (M-129, "≤2 fps" is the lossy baseline) and by Q-Frame (M-132, uniform sampling misses query-relevant detail). Complements M-128 (OpenAI guidance) as an implemented alternative to 1 fps.

**M-126** — Gap 16, Tier 4 material gathering — frame extraction for automated visual review (VLM pairing: model-documented sampling rate).