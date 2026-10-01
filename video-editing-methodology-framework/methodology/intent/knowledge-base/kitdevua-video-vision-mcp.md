# kitdevua-video-vision-mcp — MCP server that turns any video into frames + transcript, or native Gemini analysis; "Claude can't watch video natively" motivation (production implementation — Gap 23)

- **Source:** GitHub — KitDevUA/video-vision-mcp. https://github.com/KitDevUA/video-vision-mcp
- **Captured from:** Search crawl of the GitHub README (verbatim excerpts).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM — public community GitHub implementation captured via search crawl; small/unverified project footprint (check maintenance and license on adoption).

**Capture note:** README captured via search crawl. Community project — treat as implementation example, not a dependency decision.

---

## 1. What it says (verbatim excerpts)

> "MCP server that turns any video into sampled frame images + an audio transcript, or — when a Gemini key is present — a native Gemini analysis of the whole video."

> "Claude can't watch video natively (only text + the first frame of an image). This server converts a video into sampled frame images + an audio transcript, or — when a Gemini key is present — a native Gemini analysis of the whole video."

## 2. What it teaches

- **The exact problem our framework has, stated by an implementation:** the host reasoning model cannot consume video natively. The tool's job = *convert video into something the model can read* (frame images + transcript), or delegate to a native VLM (Gemini) and return its analysis.
- **Two-tier tool design (ask 1):** tier 1 = local conversion (frames + transcript) feeding the host's own vision-less reasoning; tier 2 = full native VLM analysis when the stronger capability is available. The tool hides which tier ran — the host just gets an answer.
- **Strategy mirror:** this is the same "frame extraction + audio transcription" pre-digest approach as VMRam95/mcp-video (M-250), with an optional VLM-native shortcut — exactly the hybrid our pipeline would offer (probe locally, escalate to VLM when needed).

## 3. Facts

- Repo: KitDevUA/video-vision-mcp — MCP server (community).
- Input: video file. Output options: sampled frame images + audio transcript; or native Gemini analysis of the whole video when a key is configured.
- Motivating constraint quoted from README: host LLM (Claude) supports only text + first frame of an image natively.

**Cross-check:** the frames+transcript pre-digest = Gap 17 audio + Gap 19 visual signal fusion; the Gemini-native tier = M-244's API contract; "model can't watch video" = the whole reason Gap 23 exists (cf. VideoWebArena M-236 for the hard truth about how far this gets you).

**M-249** — Gap 23, Tier 4 material gathering — vision tool wiring: production-shaped MCP server; frames+transcript pre-digest with optional native VLM tier.