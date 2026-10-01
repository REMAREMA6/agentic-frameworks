# LLaVA-Video — 1 fps sampling for annotation and SlowFast for inference (Ye et al., arXiv 2410.02713)

- **Title:** LLaVA-Video: Video Instruction Tuning With Synthetic Data
- **Author/Site:** Yuanhan Ye et al. — LLaVA project (paper PDF captured via OpenReview); arXiv 2410.02713 [cs.CV].
- **Source URLs:** OpenReview paper PDF (captured verbatim); https://arxiv.org/abs/2410.02713
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed (TMLR per OpenReview listing); full-text PDF captured, quotes verbatim.

**Capture note:** Paper full text captured from the OpenReview PDF (marked "LLaVA-Video: Video Instruction Tuning With Synthetic Data"). The page header in the capture shows the paper was published to TMLR (06/2025) per the OpenReview listing. Sampling-rate and annotation-passage quotes below are verbatim from the paper text. Legitimacy flag: peer-reviewed paper (TMLR) per OpenReview listing.

---

## 1. What it says (verbatim excerpts — LLaVA-Video)

Frame sampling for annotation:

> "Regarding frame sampling in language annotations, the proposed dataset considers 1 FPS, while other datasets consider much lower FPS. LLaVA-Hound uniformly samples 10 frames from videos of any length. The average FPS is 0.008, which may miss some fine details."

> "Furthermore, current video-language instruction-following datasets often use a very sparse sampling rate for frame annotation. For instance, ShareGPT4Video (Chen et al., 2024a) has an average sampling rate of 0.15, sometimes sampling only 2 frames from a 30-second video."

> "Additionally, we adopted a dense sampling strategy of one frame per second to ensure the sampled frames are rich enough to represent the videos."

GPT-4o annotation pass:

> "We start by sampling video frames at one frame per second (fps). However, due to the input size constraints of GPT-4o, we cannot use all sampled frames. Instead, we describe the videos sequentially, as shown in Fig 2."

SlowFast inference architecture:

> "We develop LLaVA-Video SlowFast to optimize the balance between the number of frames and the count of visual tokens, within the budget of the limited context window in LLM and GPU memory for video representation."

## 2. Facts

- Dataset/annotation standard: **1 frame per second** for GPT-4o-generated annotation; explicitly denser than earlier datasets (LLaVA-Hound avg 0.008 fps; ShareGPT4Video avg 0.15 fps, sometimes 2 frames from a 30 s video).
- GPT-4o cannot take all 1-fps frames in one request (input size constraints) → annotators describe the video **sequentially** (chunked passes).
- 178K videos / ~1.3M instruction samples in LLaVA-Video-178K (per paper/dataset).
- Inference: SlowFast — high-fps/selected frames + token pooling to fit the context window.

## 3. What it teaches

- A second independent, large-scale choice of **1 fps** as "dense enough to represent the videos" — same default as Gemini (M-127); the paper cites sparser datasets (0.15, 0.008 fps) as the problem being fixed.
- When the model budget can't hold all 1-fps frames, the documented answer is **sequential description** (multi-pass), not re-sampling — a "review in chunks" precedent for long raw footage.
- SlowFast = separate fast stream + slow stream balanced against the context budget — an architecture-level precedent for "which frames matter" (all frames at high rate vs selected frames).

**Cross-check note:** 1 fps ↔ Gemini (M-127) and just below Qwen2-VL's 2 fps (M-126); the "context window limits how many frames fit" problem is exactly what F-16 (M-129) attacks with compression and TCoT (M-131)/Q-Frame (M-132) attack with selection; sequential annotation is the data-side analogue of the review workflow shape.

**M-130** — Gap 16, Tier 4 material gathering — frame extraction for automated visual review (VLM pairing: 1 fps annotation + SlowFast).