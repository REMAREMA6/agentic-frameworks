# Gemini API video understanding — 1 fps default sampling and agentic video understanding (Google, official docs)

- **Title:** Gemini API video understanding documentation — sampling, tokens, agentic mode
- **Author/Site:** Google (official Gemini API documentation) — https://ai.google.dev/gemini-api/docs/video-understanding
- **Source URLs:** https://ai.google.dev/gemini-api/docs/video-understanding (page captured); https://ai.google.dev/gemini-api/docs/interactions/video-understanding.md.txt (markdown source, token table excerpt via search snippet; direct fetch timed out)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official vendor documentation (primary); page body captured directly. (Markdown source fetch timed out; token numbers also from official-source search excerpts).

**Capture note:** Official docs page fetched directly; agentic-video-understanding paragraph and token numbers captured from page body and search-result excerpts of the official page source. Legitimacy flag: official vendor documentation (primary, authoritative for the product's behavior).

---

## 1. What it says (verbatim excerpts — Gemini API docs)

Default sampling rate:

> "For visual descriptions, the model samples the video at a rate of 1 frame per second (FPS). This default sampling rate works well for most content, but note that it may miss details in videos with rapid motion or quick scene changes."

Static vs agentic processing:

> "By default, video inputs use static processing (extracting frames at 1 FPS)."
> "Gemini 3.8 Flash, Gemini 3.7 Flash, Gemini 3.6 Flash, and Gemini 3.5 Flash Lite can be prompted to use agentic video understanding, where the model dynamically explores the video timeline, selectively inspecting transcripts and adaptively adjusting frame rates and resolution on the fly based on the prompt."

Custom frame-rate / clipping:

> "You can customize video processing in the Gemini API by setting clipping intervals or providing custom frame rate sampling. These customization options are only supported when processing the video in 'static' mode." (excerpt; full option details in page)

Token cost model (markdown source excerpt):

> "Individual frames (sampled at 1 FPS): … frames are tokenized at 66 tokens per frame [low media resolution] / 258 tokens per frame [default]."
> "Audio: … 32 tokens per second."
> "Timestamps: … approximately 1 token per second."

## 2. Facts

- Production video-capable API with a documented **1 fps default sampling** for visual descriptions.
- The docs explicitly warn the 1 fps default "may miss details in videos with rapid motion or quick scene changes."
- Static mode = frames extracted at a fixed rate (default 1 fps); custom `fps` and clipping intervals are offered.
- Agentic video understanding (Flash-family models): dynamic timeline exploration, adaptive frame rate/resolution per prompt, transcript inspection — the model decides what it needs to look at.
- Documented token costs: 258 tokens/frame default, 66 tokens/frame at low resolution, 32 tokens/sec audio, ~1 token/sec timestamps.

## 3. What it teaches

- A major vendor's shipped default for "review a video with a vision model" is exactly **1 fps** — the same band as Qwen2-VL's 2 fps (M-126) and LLaVA-Video's 1 fps (M-130).
- The official docs state the trade-off in one sentence: 1 fps is fine for most content but misses rapid motion / quick scene changes — the exact risk class of raw-footage review (action beats, quick cutaways).
- The vendor's own response to the trade-off is **agentic video understanding**: instead of a fixed extraction rate, the model explores the timeline and adjusts frame rate per prompt — a production precedent for query-driven frame selection (compare TCoT M-131, Q-Frame M-132).
- Token math gives a direct cost model for "how many frames can I afford" — a concrete benchmark for the agent's review-budget design.

**Cross-check note:** 1 fps default matches LLaVA-Video's annotation rate (M-130) and sits just under Qwen2-VL's 2 fps (M-126); agentic mode is the deployed version of the query-driven idea in TCoT (M-131). Contrast the 16 fps claim of F-16 (M-129). Timestamps-per-second ties to the File API behavior (1 fps storage) used across the suite.

**M-127** — Gap 16, Tier 4 material gathering — frame extraction for automated visual review (VLM pairing: production default + agentic alternative).