# gemini-video-understanding-agentic-2026 — Gemini API video understanding (2026): 1 FPS static sampling, 1M-context hour/3-hour limits, media_resolution control, and agentic video understanding on Flash models (chunking/interface — Gap 23)

- **Source:** Google AI for Developers — "Video understanding | Gemini API" official documentation (2026 Interactions-API era, Gemini 3.x Flash models). https://ai.google.dev/gemini-api/docs/video-understanding
- **Captured from:** Live-crawl (Playwright-backed) of the official docs page — full page content retrieved (table of input methods, code samples, limitations, agentic mode).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — first-party official documentation, live-crawl captured full page.

**Capture note:** This docs page supersedes/extends the Gap 16 material gemini-video-understanding-1fps.md with the 2026 model line (Gemini 3.x, Interactions API) and the agentic-video-understanding capability.

---

## 1. What it says (verbatim excerpts)

> "You can provide videos as input to Gemini in the following ways:" — File API | 20GB (paid) / 2GB (free) | "Large files (100MB+), long videos (10min+), reusable files"; Cloud Storage Registration | 2GB per file | persistent reusable files; Inline Data | < 100MB | "Small files (<100MB), short duration (<1min), one-off inputs"; YouTube URLs | N/A | public videos.

> "Always use the Files API when the total request size (including the file, text prompt, system instructions, etc.) is larger than 20 MB, the video duration is significant, or if you intend to use the same video in multiple prompts."

> "Gemini 3.8 Flash, 3.7 Flash, 3.6 Flash, and 3.5 Flash Lite models also support agentic video understanding, where the model dynamically explores the video timeline, selectively inspecting transcripts and adaptively adjusting frame rates and resolution on the fly based on the prompt."

> "Models with a 1M context window can process videos up to 1 hour long at default media resolution or 3 hours long at low media resolution."

> "File API processing: When using the File API, videos are stored at 1 frame per second (FPS) and audio is processed at 1Kbps (single channel)."

> "By default, video inputs use static processing (extracting frames at 1 FPS)" — "Gemini 3 introduces granular control over multimodal vision processing with the media_resolution parameter."

## 2. What it teaches

- **The provider's own interface contract (ask 1):** the API accepts a file URI / inline bytes / YouTube URL + text prompt, returns text with timestamps ("refer to specific timestamps within a video"). A vision tool wrapping this API = path-or-URI + prompt → text-with-timestamps. No frame management on the caller's side in the standard path.
- **Chunking is BOTH pre-built and negotiable (ask 2):** 1M context ≈ 1 hour default / 3 hours low-res; 1 FPS static sampling; `media_resolution` granular control on Gemini 3. For anything beyond ~1 hour, the caller must segment (or use agentic mode) — this is the hard context ceiling our tool must respect.
- **Agentic video understanding is the 2026 headline:** Flash-class models now explore the timeline themselves, adaptively adjusting fps/resolution "on the fly based on the prompt" — the model does the chunking for you. That changes the design choice: build our own chunking, or hand the timeline to an agentic-capable model.
- **Pricing-free tier reality:** 2GB free storage, inline <100MB — size limits drive where segmentation must happen (our ffmpeg pre-stage).
- Video formats accepted: mp4, mpeg, mov, avi, x-flv, mpg, webm, wmv, 3gpp; up to 10 videos/request on Gemini 2.5+.

## 3. Facts

- Input routes: File API (20GB/2GB), Cloud Storage (2GB/file), Inline (<100MB, <1min), YouTube URLs.
- Static processing default: 1 FPS extraction, audio 1 Kbps mono, timestamps referenced in output.
- 1M context: ~1 hr at default media resolution, ~3 hr at low media resolution.
- Gemini 3 `media_resolution` parameter = granular multimodal vision processing control.
- Agentic video understanding: Gemini 3.8/3.7/3.6 Flash + 3.5 Flash Lite — dynamic timeline exploration, selective transcript inspection, adaptive fps/resolution.
- Files API required above 20MB total request; reuse files across requests via File API.

**Cross-check:** the 1-FPS limit and 1M-context caps update the Gap 16 material gemini-video-understanding-1fps.md; agentic mode = the "try-before-you-build" option for our planned chunking (compare AVP M-235, DVD M-234); timestamps-in-output = the located-evidence contract (GroundVQA M-243, DIRECT validator Gap 22).

**M-244** — Gap 23, Tier 4 material gathering — vision tool wiring: provider-side interface contract, token/context ceilings, media_resolution control, 2026 agentic video understanding on Flash models.