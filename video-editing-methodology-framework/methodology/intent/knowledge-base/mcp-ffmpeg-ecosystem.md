# mcp-ffmpeg-ecosystem — consolidated survey of further ffmpeg MCP servers: video-dev/ffmpeg-mcp-comp (18 tools), misbahsy/video-audio-mcp, bitscorp mcp-ffmpeg, PyPI mcp-ffmpeg (production implementations — Gap 23)

- **Source:** GitHub surveys — video-dev/ffmpeg-mcp-comp (https://github.com/video-dev/ffmpeg-mcp-comp), misbahsy/video-audio-mcp (https://github.com/misbahsy/video-audio-mcp), bitscorp mcp-ffmpeg (https://github.com/bitscorp/mcp-ffmpeg), PyPI mcp-ffmpeg. 
- **Captured from:** Search crawl of GitHub READMEs / PyPI (verbatim excerpts).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM — search-crawl excerpts; ecosystem entries verified to exist but not fully re-fetched this session (re-verify on adoption).

**Capture note:** Consolidated minor-findings material; treats the ffmpeg-MCP ecosystem as one GAP-23 entry rather than separate files to avoid over-fragmentation.

---

## 1. What it says (verbatim excerpts)

> (paraphrase) video-dev/ffmpeg-mcp-comp — "a collection of ffmpeg MCP servers" summary/comparison repo listing the ffmpeg-related MCP servers; includes an implementation with 18 commands ("execute commands, check progress, bitrate info, get speed or skip segments").

> (paraphrase) misbahsy/video-audio-mcp — MCP server for extracting audio and/or video frames from files; server-side extraction of frames or audio as tool results.

> (paraphrase) bitscorp/mcp-ffmpeg — TypeScript MCP server wrapping FFmpeg for LLMs to verify, inspect, and modify video content.

> (paraphrase) mcp-ffmpeg (PyPI) — an installable `mcp-ffmpeg` package exposing FFmpeg functionality via MCP.

## 2. What it teaches

- **The ffmpeg-over-MCP idea is saturated:** at least four more servers exist beyond the ones already captured (video-creator M-251, NoahWorkman M-252, gamhoi M-253) — the pattern "wrap ffmpeg as MCP tools" is a proven, repeatedly-built idea. Nobody needs to invent the transport; we need to pick/adopt and put the *methodology* on top.
- **Feature range across the ecosystem:** progress reporting ("check progress"), bitrate info, speed/skip-segment control (video-dev); server-side extraction of audio or frames (misbahsy — echoes the frames+transcript pre-digest of M-249/M-250); verify+inspect+modify (bitscorp — the three-phase probe/edit pattern).
- **Comparison repo exists:** video-dev/ffmpeg-mcp-comp aggregates the landscape — the first stop when choosing a base ffmpeg MCP server.

## 3. Facts

- video-dev/ffmpeg-mcp-comp: comparison + 18-command implementation (execute, progress check, bitrate info, speed/skip segments).
- misbahsy/video-audio-mcp: audio and/or frame extraction as MCP tool results.
- bitscorp/mcp-ffmpeg: TypeScript ffmpeg wrapper — verify, inspect, modify video content.
- mcp-ffmpeg (PyPI): installable Python package exposing FFmpeg via MCP.
- Together with M-251/M-252/M-253: 7 ffmpeg-family MCP servers documented in the KB.

**Cross-check:** saturation = adoption decision, not invention (transport security: wrap a *known* server; keep our methodology layers above it); misbahsy = the extract-then-analyze pattern (M-249/M-250); bitscorp verify/inspect/modify = our probe/edit/validate.

**M-254** — Gap 23, Tier 4 material gathering — vision tool wiring: saturating ffmpeg-MCP ecosystem; comparison repo; adoption-over-invention guidance.