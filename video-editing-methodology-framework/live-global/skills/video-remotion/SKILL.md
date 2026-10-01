---
name: video-remotion
description: "Authoritative Remotion reference — the operation-to-reference map for compositions, rendering, core API signatures, and caption/audio APIs, with the exact API names for each. Use when building or rendering a Remotion composition and you must not guess at props, hooks, or CLI form."
---

# Remotion — how to use the engine

Technical reference for the Remotion engine: authoritative API signatures and composition
patterns, kept as-is so an agent operates the engine correctly and does not guess. This layer
carries no craft and no methodology.

## How to use this index

1. Identify the technical operation you need from the table below.
2. Open the listed reference under `references/`; it contains the authoritative API names.
3. Prefer local ground truth: `video-probe` (ffprobe) reports durations, streams, dimensions,
   and fps for the actual files. Don't guess at a file's properties.

## Operation → reference map

| Operation | What to consult |
| --- | --- |
| Compose a Remotion video (register `<Composition>`/`<Still>`, props) | `references/official-docs.md` (Composition → id/fps/durationInFrames/height/width/component/defaultProps/calculateMetadata; fundamentals) |
| Render a Remotion composition (CLI or SSR) | `references/official-docs.md` (Render your video: CLI `npx remotion render <id>`, SSR API list) · `references/api-reference.md` (getCompositions/selectComposition/renderMedia) · `references/repo-examples.md` (render.mjs: bundle → selectComposition → renderMedia) |
| Reference Remotion core API signatures (hooks, time, serialization) | `references/api-reference.md` (useCurrentFrame, useVideoConfig, interpolate, Sequence, OffthreadVideo, staticFile) |
| Example patterns for cuts/sequences/media inside Remotion | `references/repo-examples.md` (JumpCuts: trimBefore/trimAfter sections + calculateMetadata; SubframeAudio: Series; OffthreadVideo variants; Root.tsx registration) |
| Audio / captions APIs (SRT parsing, TikTok-style captions) | `references/api-reference.md` (API overview: @remotion/captions — parseSrt, serializeSrt, createTikTokStyleCaptions) |

## Layer boundaries

- This layer is technical only. Craft, methodology, and technique live in
  `video-framework-principles`, `video-editing-vocabulary`, and the process skills — not here.
- The reference material stays as-is (verbatim captures with sources); only this index is
  authored.

## References

- `references/official-docs.md` — remotion.dev documentation (Remotion 4.0.495)
- `references/api-reference.md` — Remotion API reference
- `references/repo-examples.md` — remotion-dev/remotion repository examples
