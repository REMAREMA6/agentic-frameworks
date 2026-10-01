# vmram95-mcp-video — MCP server for video analysis: get_video_info + extract_frames with configurable interval/quality/range; base64 frames as machine input (production implementation — Gap 23)

- **Source:** GitHub — VMRam95/mcp-video. https://github.com/VMRam95/mcp-video
- **Captured from:** Search crawl of the GitHub README (verbatim excerpts, including tool schemas).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — README captured verbatim with tool schemas; small community project (Phase 1 MVP only — transcribe/analyze tools are "Coming Soon").

**Capture note:** README + tool I/O examples captured via search crawl. Phase 1 = get_video_info + extract_frames only; Phase 2 (transcribe_audio, analyze_video) listed as coming soon.

---

## 1. What it says (verbatim excerpts)

> "An MCP (Model Context Protocol) server that enables LLMs to analyze video content by extracting frames and transcribing audio."

> `get_video_info` input `{path: string}` → output `{"filename", "duration", "duration_seconds", "resolution", "fps", "codec", "audio_codec", "file_size", "has_audio"}`

> `extract_frames` input `{path: string; interval?: number; max_frames?: number; quality?: number; width?: number; start_time?: number; end_time?: number}` → output: "Video metadata as text" + "Array of base64-encoded JPEG images"

> "Configurable: Adjust frame interval, quality, resolution, and time range" — formats: "MP4, WebM, MOV, AVI, MKV, GIF, and more"

## 2. What it teaches

- **A canonical tool schema for the vision-tool interface (ask 1):** `get_video_info(path) → metadata JSON` and `extract_frames(path, interval, max_frames, quality, width, start_time, end_time) → metadata + base64 frames`. This *is* the "input video path/timestamp range → output structured description" contract Gap 23 asked about — frame extraction with an explicit time range, returned as machine-readable images the model can actually see.
- **Time-range parameters are the segmentation mechanism (ask 2):** `start_time`/`end_time` + `interval` let the calling agent request exactly the window it needs — windowing by the caller rather than the server. Together with `max_frames` this is the context-budget control.
- **Path-based input, structured output:** everything is a path string in, JSON/base64 out — no session, no state on the server, trivially shared across agents (ask 3).
- **Bare-bones = the right starting point:** an MVP of two tools already unlocks "what's in this video / show me frames" for any host.

## 3. Facts

- mcp-video (VMRam95): MCP server for video analysis — extract frames + transcribe audio (planned).
- Tools (Phase 1, complete): get_video_info (metadata: duration, resolution, fps, codecs, size, has_audio), extract_frames (interval, max_frames, quality, width, start_time, end_time → base64 JPEG array).
- Phase 2 (coming soon): transcribe_audio (Whisper), analyze_video (combined frames + transcription).
- FFmpeg required; formats: MP4, WebM, MOV, AVI, MKV, GIF, etc.

**Cross-check:** the schema shape (path + time range + params → metadata + frames) = the interface recommendation for our vision tool; time-windowed extraction = caller-side chunking (ask 2), cf. Gemini's 1-FPS static mode (M-244); base64 frames feed any vision-capable judge directly (Gap 22 videojudge M-219 evidence: video input is crucial).

**M-250** — Gap 23, Tier 4 material gathering — vision tool wiring: reference tool schema (path → metadata + base64 frames with time-range params); caller-side windowing.