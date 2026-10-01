# multimodalsociety — "dailies" (open-source overnight triage tool; vendor blog)

- **Title:** Overnight Dailies — the `dailies` tool (blog post introducing an open-source tool)
- **Author/Site:** multimodalsociety.com (blog) — vendor of the `dailies` tool (Maarten Goet / Multi Modal Society)
- **Source URLs:** https://multimodalsociety.com/blog/overnight-dailies
- **Date accessed:** 2026-09-10

**Legitimacy flag:** vendor blog announcing the vendor's own open-source tool. The tool is real and open-source (MIT, Python, ffmpeg-only); the blog framing is promotional. Use for the tool's behavior description; verify claims in the repo when needed.

**Capture note:** fetched directly (markdown), full page captured verbatim.

---

## 1. What it says (verbatim excerpts — multimodalsociety.com, 2026-09-10)

The tool's purpose:

> "dailies reviews a batch the way a strict assistant editor would: it kills the dead takes with a timestamped reason, ranks the survivors, and prints its picks for the editor."

Usage example (from the page):

> "`$ dailies review ./b`"

Tech summary:

> "MIT licensed, pure Python, zero dependencies beyond ffmpeg, runs as a command-line tool."

## 2. Facts

- `dailies` = open-source command-line triage tool; MIT license; Python; only dependency beyond Python is ffmpeg.
- Behavior: kills dead takes (with timestamped reason), ranks surviving takes, prints picks for the editor.
- Example invocation: `dailies review ./b` (review a batch directory).
- This is the framework-level precedent for deterministic, explainable dailies triage (reason strings on rejected takes).

## 3. What it teaches

- The junk/keep decision can be automated with explainable output: each killed take carries a timestamped reason — matching the framework's need to justify NG classifications.
- The ranking + "picks" output gives the editor a small candidate set instead of a wall of footage.
- Cross-platform, dependency-light design (ffmpeg + stdlib) is a practical constraint precedent.