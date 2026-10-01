# Shotstack — "How to build an AI Video Agent" (learn article)

- **Title:** How to build an AI Video Agent
- **Author/Site:** Joyce Echessa — Shotstack Learn (shotstack.io/learn)
- **Source URLs:** https://shotstack.io/learn/how-to-build-an-ai-video-agent/
- **Date accessed:** 2026-09-08

Captured via direct webfetch on 2026-09-08. The article (April 15, 2026) walks through
an agent built on Claude (Anthropic) + the Shotstack video generation/render API, with
a worked system prompt. Key passages excerpted verbatim below.

---

## 1. What it says (verbatim excerpts — shotstack.io/learn, 2026-09-08)

On why the AI-video-agent label is mostly consumer toys:

> "Most tools marketed under the 'AI video agent' label are built for consumers (prompt
> in, video out) but offer no control, no APIs, and no way to integrate into real
> systems or reliably reproduce output at scale."

The architectural split:

> "Claude handles intent, structure, and decision-making"

> "Shotstack API handles deterministic video rendering"

> "Claude never touches the video itself. It only produces the structured arguments
> for the tool call. Shotstack's video generation API does the rendering. This
> separation is what makes the system scalable and testable: you can unit-test the
> LLM's structured output independently of the render pipeline."

On the tool description's role in prompting:

> "The tool description is not documentation; it's prompting. Claude reads it to
> decide: when to call the tool; how to structure arguments"

The article's worked agent uses a system prompt with two pre-saved render templates
(PROMO and GENERAL), each with merge fields (product name, product feature, call to
action, product image) filled by Claude before calling the render API:

> "The agent currently selects from two pre-saved templates..."

and shows the render request as a JSON timeline payload via curl, e.g.:

> `"timeline": {"tracks": [{"clips": [{"asset": {"type": "video", "src": "..."},
> "start": 0, "length": "auto"}]}]}`

## 2. Facts (context, not restriction)

- Author: Joyce Echessa; published April 15, 2026.
- Claude is the LLM "brain"; Shotstack's API does the deterministic rendering; the
  agent never renders video itself.
- The two template choices and their merge fields are the only "editing decisions" the
  example agent makes — selection of a template + filling in its fields.
- Shotstack is a cloud video generation/rendering API provider (asset-based timeline
  JSON, `asset.type: video` clips with `start`/`length`).

## 3. What it teaches

- A concrete "agent decides, renderer executes" boundary: intent/structure in the LLM,
  deterministic output in the API — which gives a clean test seam (unit-test the
  LLM's structured output independently of rendering).
- Tool descriptions are part of the prompt, not documentation — engineering the agent
  means engineering what the model reads about the tool.
- The clip is addressed as an asset with `start` and `length` (and `src`) — the same
  "part-in-time on a timeline" model as EBUCore (M-30) and W3C Media Fragments (M-40),
  in a production rendering API.
- Provider context: Shotstack is a commercial API service; its learn articles are
  marketing-adjacent engineering writing (secondary source for the concepts, direct
  source for its own product behavior).