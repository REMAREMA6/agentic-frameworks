# video-creator-ffmpeg-mcp — popular (146★) MCP server wrapping ffmpeg: video info, clip, concat, overlay, scale, extract frames (production implementation — Gap 23)

- **Source:** GitHub — video-creator/ffmpeg-mcp. https://github.com/video-creator/ffmpeg-mcp
- **Captured from:** Search crawl of the GitHub README (verbatim excerpts, including tool list).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — verbatim README captured; public repo with 146 stars (community adoption signal); verify maintenance/license details on adoption.

**Capture note:** README tool list captured via search crawl. Popularity (146★) makes this the most-used ffmpeg MCP adapter found.

---

## 1. What it says (verbatim excerpts)

> "Using ffmpeg command line to achieve an mcp server, can be very convenient, through the dialogue to achieve the local video search, tailoring, stitching, playback, clip, overlay, concat and other functions"

> Tools: `find_video_path` (recursive search, returns full path), `get_video_info` ("return the video info, linkes duration/fps/codec/width/height"), `clip_video` ("file path, start time, end time or duration, and returns the trimmed file path"), `concat_videos`, `play_video`, `overlay_video` ("background_video + overlay_video + position/dx/dy → output_path"), `scale_video`, `extract_frames_from_video` ("video_path, fps (extract one frame every N seconds), output_folder, format (PNG/JPG/WEBP), total_frames")

## 2. What it teaches

- **The full tool surface an editing agent needs is already built once as MCP tools:** get_video_info, clip_video (start/end/duration), concat, overlay, scale, extract_frames — the *editing* analog of our framework's ffmpeg layer, all callable by an LLM. This validates both the tool surface and the transport (ask 1 + 3).
- **Overlay contract is positional:** `background_video, overlay_video, position, dx, dy → output` — the structured-args shape for spatial tool calls.
- **extract_frames is keyframe/sampling configurable:** fps param = "extract one frame every specified number of seconds", total_frames limit — frame extraction exposed with explicit sampling control (ask 2).
- **Tool version of internal conventions:** "quick mode synthesis is automatically used when video elements (width, height, framerate) are consistent" — tool-side checks that mirror our own edit-validity rules.

## 3. Facts

- ffmpeg-mcp (video-creator): MCP server over the ffmpeg CLI; 146★ (largest ffmpeg MCP repo found).
- Tools: find_video_path, get_video_info, clip_video, concat_videos, play_video, overlay_video, scale_video, extract_frames_from_video.
- clip_video takes file path + start time + end time or duration → trimmed file path; concat auto-uses quick mode when streams match; extract_frames takes fps interval, output folder, format (PNG/JPG/WEBP), total_frames cap.
- Installed via `uv`; configurable in Claude/Cline/MCP clients as mcpServers entry.

**Cross-check:** overlapping the framework's planned probe/edit/render tool surface; extract_frames sampling = the vision-input stage (feed a judge like Gap 22's VideoJudge M-219); overlay/concat positional args = the structured edit-tool contract; get_video_info ≈ our probe stage.

**M-251** — Gap 23, Tier 4 material gathering — vision tool wiring: the ffmpeg MCP tool surface (probe/clip/concat/overlay/scale/frames) as an existing precedent; sampling-control extraction.