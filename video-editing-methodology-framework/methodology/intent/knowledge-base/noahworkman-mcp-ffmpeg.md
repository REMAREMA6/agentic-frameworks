# noahworkman-mcp-ffmpeg — MCP server wrapping ffmpeg/ffprobe: typed JSON tool results, probe, keyframe search, render-ready validation (production implementation — Gap 23)

- **Source:** GitHub — NoahWorkman/mcp-ffmpeg (mcp-server-ffmpeg). https://github.com/NoahWorkman/mcp-ffmpeg
- **Captured from:** Search crawl of the GitHub README + source layout (verbatim excerpts).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — verbatim README captured (MIT); new repo (3 commits, Mar 2026); evaluate maturity before adoption.

**Capture note:** README + src/ architecture captured via search crawl. MIT license; typed-JSON-over-ffmpeg design is the notable idea.

---

## 1. What it says (verbatim excerpts)

> "An MCP server that wraps FFmpeg and FFprobe, giving AI assistants structured access to media inspection and transformation tools."

> "Instead of parsing raw terminal output from ffmpeg commands, this server returns typed JSON with metadata, validation results, and actionable diagnostics."

> Inspection tools (read-only, fast): "probe" — and "ffprobe.ts — Probe, keyframe search, render-ready validation"

> Transformation tools: "strip_audio — Removes the audio track … Video stream is copied without re-encoding. Use for b-roll clips where separate narration plays over the footage." / "reencode_h264 — Re-encodes video to H.264 with configurable CRF quality. Fixes VP9/WebM files that cause render failures. Includes faststart flag for web playback." / "resample_audio — Resamples audio to a target sample rate (default 48kHz) … Fixes the silent audio drift that occurs with 44.1kHz sources." / "crop_portrait — Crops landscape (16:9) video to portrait (9:16) … Calculates crop dimensions from source resolution. Audio is stripped (b-roll pattern)." / "extract_audio — Extracts the audio track … always resamples to 48kHz."

> "src/index.ts -- Server setup, tool registration, MCP protocol; execute.ts -- Single execute() function, concurrency semaphore, kill escalation; ffprobe.ts -- Probe, keyframe search, render-ready validation; ffmpeg.ts -- Transform operations (args builders + validation gate)"

## 2. What it teaches

- **Typed-JSON-over-ffmpeg is the QC-grade contract (ask 1):** don't return raw ffmpeg text — return typed JSON with "metadata, validation results, and actionable diagnostics". This is precisely the probe→validate→report shape of our framework, and it validates the decision to type the tool outputs.
- **Render-ready validation as a tool-side feature:** the server has a "render-ready validation" step (faststart, codec sanity, keyframe search) — the same validate-before-render logic as CutClaw (M-232) implemented *inside the tools themselves*.
- **Named tool semantics with intent baked in:** strip_audio is described for b-roll usage; crop_portrait "calculates crop dimensions from source resolution" — tool descriptions carry the *why*, not just the *what* (helpful for LLM tool selection).
- **Robustness details:** single execute() with a concurrency semaphore + kill escalation — long ffmpeg runs need cancellation/concurrency control; "creates new files, never overwrites input" — the safety default our pipeline should keep.
- **The transformation list mirrors our edit surface:** strip audio, reencode h264 (with faststart), resample 48kHz, crop portrait, extract audio — almost exactly the framework's known fix-it operations.

## 3. Facts

- mcp-ffmpeg (NoahWorkman): MCP server wrapping FFmpeg/FFprobe; MIT license; TypeScript; created Mar 2026 (early-stage).
- Design: typed JSON returns (not raw CLI output); inspection tools (probe, keyframe search, render-ready validation) + transformation tools (strip_audio, reencode_h264, resample_audio, crop_portrait, extract_audio).
- Safety: transformation creates new files, never overwrites input; concurrency semaphore + kill escalation; defaults: reencode CRF 23 + faststart, resample 48kHz.
- Also includes probe → "render-ready validation" logic inside ffprobe.ts.

**Cross-check:** typed-JSON probe/validate = the framework's probe stage contract; render-ready validation = validate-before-render (Gap 22, M-232 CutClaw); b-roll-aware audio strip = the framework's audio-layer fixes (Gap 17); never-overwrite = the framework's output-safety rule.

**M-252** — Gap 23, Tier 4 material gathering — vision tool wiring: typed-JSON tool results, in-tool validation/kill-escalation, safety defaults; render-ready validation precedent.