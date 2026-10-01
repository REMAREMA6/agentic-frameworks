# gamhoi-mcp-ffmpeg-tools — MCP server exposing ffmpeg and ffprobe as tools: execute_ffmpeg, execute_ffprobe, get_screenshot (production implementation — Gap 23)

- **Source:** GitHub — gamhoi/mcp-ffmpeg-tools. https://github.com/gamhoi/mcp-ffmpeg-tools
- **Captured from:** Search crawl of the GitHub README (verbatim excerpts).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM — public community implementation captured via search crawl; small project footprint (check maintenance/license on adoption).

**Capture note:** README captured via search crawl. Minor implementation; included for the get_screenshot pattern (thumbnail extraction for visual validation).

---

## 1. What it says (verbatim excerpts)

> "An MCP server providing ffmpeg and ffprobe tools for video/audio processing."

> Tools (paraphrase from capture): `execute_ffmpeg` — build and run ffmpeg commands as tools; `execute_ffprobe` — run ffprobe to inspect media metadata; `get_screenshot` — capture a screenshot/thumbnail from a video at a given time.

## 2. What it teaches

- **A screenshot/thumbnail tool is a distinct primitive (ask 1):** `get_screenshot` — capture a frame at a chosen timestamp — is exactly the cheap "show me what is at this timecode" capability the framework's QC and vision stages need before deeper analysis.
- **ffprobe-as-a-tool:** exposing ffprobe directly as `execute_ffprobe` gives agents metadata inspection without raw shell — the same probe capability as the other servers, in its most minimal form.
- **Generic command execution tools vs semantic tools:** this server exposes raw execute_* tools (agent writes the args), whereas video-creator (M-251) and NoahWorkman (M-252) expose *semantic* tools (clip/concat/overlay, typed JSON). Gradation: generic → typed → semantic. Our framework should sit at the semantic end.

## 3. Facts

- mcp-ffmpeg-tools (gamhoi): MCP server with ffmpeg/ffprobe tools.
- Tool set: execute_ffmpeg, execute_ffprobe, get_screenshot.
- Community project; functional equivalent of the other ffmpeg wrappers with a smaller surface.

**Cross-check:** get_screenshot = thumbnail stage (Gap 21 UI analog: contact sheets); execute_* verbosity vs semantic tools (compare M-251/M-252); probe = the framework's probe stage.

**M-253** — Gap 23, Tier 4 material gathering — vision tool wiring: screenshot-at-timecode primitive; ffprobe-as-tool; generic-vs-semantic tool gradation.