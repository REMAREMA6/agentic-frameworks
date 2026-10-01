# Shotcut forum — "AI assisted video editing" (thread 51556)

- **Title:** AI assisted video editing (discussion thread)
- **Author/Site:** Shotcut forum (forum.shotcut.org) — Shotcut open-source video
  editor community; the `shotcut` account is the official project account
- **Source URLs:** https://forum.shotcut.org/t/ai-assisted-video-editing/51556
- **Date accessed:** 2026-09-08

Captured via direct webfetch on 2026-09-08 (output was truncated mid-thread in the
displayed result; the posts below were confirmed verbatim in the captured output).
The thread runs May 31 – August 21, 2026 and continues after the capture.

---

## 1. What it says (verbatim excerpts — thread 51556, 2026-09-08)

The thread began with the question (Amit, May 31, 2026):

> "Are there any plans to get timeline produced full of changes (filters applied to
> videos imported in playlist) as I describe them in natural language?"

Amit's proposed mechanism:

> "On video editing software level, I see it as extra interface support which takes an
> AI generated `.json` or `.yaml` (consisting file paths of assets and filter names
> with various values) and produces that `.mlt` file."

A reply (4a5a85c8c080b252c6ca, June 6, 2026):

> "That is expensive"

The official Shotcut account (June 6, 2026):

> "Our plan is to add a MCP server. Then, you can use the chat/voice/agent tool of your
> choice."

and:

> "AI can already directly generate MLT XML."

linking to the HKUDS/CLI-Anything `cli-anything-shotcut` skill
(https://github.com/HKUDS/CLI-Anything/blob/main/skills/cli-anything-shotcut/SKILL.md),
the MLT framework documentation (https://mltframework.org/docs/), Shotcut's MLT XML
Annotations documentation, and immich.

A community user (bentacular, June 9, 2026):

> "An MCP server will be amazing! I can experiment with Claude Code."

Later, a community member (matrodrigs, July 26, 2026) announced the Shotcut MCP
project (https://matrodrigs.github.io/shotcut-mcp ·
https://github.com/matrodrigs/shotcut-mcp):

> "an independent open-source project for creating and editing saved Shotcut projects
> through MCP clients. It can apply effects, preview changes, validate projects with
> MLT, and render while keeping the result as a normal editable `.mlt` file."

Thread topics also covered (post content as captured — topic-level, not quoted): a
knowledge base of effects; a ghost-trail effect question (Amit, June 9); a list of
quick ideas for MCP automation — scripted batch automation, MLT project file
manipulation, AI-powered pre-edit scripting, LUT generation pipeline, subtitle/caption
automation, EDL generation for short-form repurposing, project template generator
(bentacular, June 11); and a summary comment (Myar_joyia, August 21).

## 2. Facts (context, not restriction)

- The official Shotcut roadmap position (June 6, 2026): an MCP server is planned so
  that "the chat/voice/agent tool of your choice" can drive Shotcut.
- Shotcut projects are MLT XML files; the official account states AI "can already
  directly generate MLT XML" — the project file is a plain-text, directly generatable
  target.
- shotcut-mcp is an independent open-source project (matrodrigs) built around the MCP
  protocol; it edits saved Shotcut project files and is not a shotcut.org project.
- The CLI-Anything repository ships a Shotcut-specific SKILL.md as an example of an LLM
  tool-calling agent applying filters and edits to a Shotcut project.

## 3. What it teaches

- A real NLE vendor's planned integration model: natural language / agent → MCP server
  → project file — not direct programmatic editing of the running application.
- The `.mlt` project file is the integration surface: agents generate or edit MLT XML,
  and the NLE renders the result as a normal editable project.
- This is the executor-side twin of the methodology's timeline-output question: a
  detected-and-planned edit must end up as an open, editable project representation —
  exactly the "non-destructive timeline" concern of M-22 (OTIO) and M-23 (EDL), here
  answered by a vendor with a plain-text project format.