# F-16 — high-frame-rate video understanding at 16 fps (Li et al., ICML 2025)

- **Title:** How Many Frames Does a Video Need for LLM Understanding? (F-16)
- **Author/Site:** Yixuan Li et al. (ByteDance) — ICML 2025; arXiv 2503.13956 [cs.CV].
- **Source URLs:** https://arxiv.org/abs/2503.13956 (abstract captured; proceedings link to the ICML 2025 volume paper, pp. 35942–35956)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed (ICML 2025); full abstract verbatim from arXiv.

**Capture note:** arXiv abstract page fetched directly; the "how many frames" question is the paper's own title. Note: the earlier hypothesized paper id 2506.10372 was NOT confirmed by search — the author's target paper resolves to F-16 (2503.13956), which directly answers the "how many frames" question. Legitimacy flag: peer-reviewed (ICML 2025) paper.

---

## 1. What it says (verbatim excerpts — F-16, ICML 2025)

Title and abstract:

> "How Many Frames Does a Video Need for LLM Understanding?"
> "Existing methods primarily rely on static features extracted from images sampled at a fixed low frame rate of frame-per-second (FPS) $\leqslant$2, leading to critical visual information loss."
> "In this paper, we introduce F-16, the first multimodal LLM designed for high-frame-rate video understanding. By increasing the frame rate to 16 FPS and compressing visual tokens within each 1-second clip, F-16 efficiently captures dynamic visual features while preserving key semantic information."
> "F-16 achieves state-of-the-art performance among 7-billion-parameter video LLMs on both general and fine-grained video understanding benchmarks, such as Video-MME and TemporalBench."
> "Moreover, F-16 supports videos up to 110 seconds, processing 1,760 visual frames per video."
> "Additionally, we propose a new decoding method for F-16 that enables highly efficient low-frame-rate inference without requiring model retraining."

## 2. Facts

- The paper's explicit claim: fixed sampling at ≤2 fps (the 1–2 fps band used by Gemini, Qwen2-VL, LLaVA-Video, OpenAI guidance) causes "critical visual information loss."
- F-16 = 16 fps; token compression within each 1-second clip keeps the sequence manageable.
- Capacity: 110 s of video → 1,760 visual frames (i.e., 16 fps × 110 s).
- State-of-the-art among 7B-parameter video LLMs on Video-MME and TemporalBench per the paper.
- Low-frame-rate inference decoding exists as a separate, retraining-free method (efficiency path when 16 fps is too expensive).

## 3. What it teaches

- A peer-reviewed, benchmark-backed answer to Gap 16's core question: the 1–2 fps band (everything in M-126/M-127/M-128/M-130) is the *lossy* end; 16 fps + per-second compression is the demonstrated high-quality end for LLM video understanding.
- The cost lever is explicit: 16 fps for 110 s = 1,760 frames — with a documented escape hatch (low-fps decoding without retraining) when cost matters.
- Directs the agent's review-design toward per-clip token compression as the way to afford high frame rates, rather than dropping frames.

**Cross-check note:** directly contradicts/extends the 1–2 fps choice of M-126, M-127, M-128 (citation-level counterpoint); frame counts give the budget numbers for the FFmpeg machinery in M-125; the per-1-second-clip compression is the same granularity Gemini uses for timestamps (M-127). TCoT (M-131) attacks the same problem from the query side instead of the frame-rate side.

**M-129** — Gap 16, Tier 4 material gathering — frame extraction for automated visual review (VLM pairing: how many frames / high frame rate).