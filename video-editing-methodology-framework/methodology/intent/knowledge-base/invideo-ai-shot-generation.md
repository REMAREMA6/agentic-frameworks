# invideo — "AI shot generation" (blog, 2026)

- **Title:** AI shot generation (blog article; "by invideo", last updated July 15, 2026)
- **Author/Site:** invideo (invideo.io) — AI video creation platform
- **Source URLs:** https://invideo.io/blog/ai-shot-generation/
- **Date accessed:** 2026-09-08

Captured via direct webfetch on 2026-09-08. The article documents invideo's internal
shot-generation workflow. Key passages excerpted verbatim below.

---

## 1. What it says (verbatim excerpts — invideo.io/blog/ai-shot-generation, 2026-09-08)

The core workflow (article intro):

> "AI shot generation works by assembling each prompt in a fixed 9-element order,
> generating in 15-second chunks, and running about 3 generations per usable shot at a
> 25% selection rate. The strongest seconds from multiple takes are composited into
> Frankenstein shots, while POV failures are cracked with phone-mock reference clips.
> The invideo agent routes shots to Seedance 2.0, Veo, or Kling."

The 9-element prompt structure (section "The 9-element prompt structure"): camera
spec, lens & aspect, lighting source, palette, composition, atmosphere, mood register,
film/DP attribution, and the negative prompt. On the negative prompt:

> "The negative prompt carries more weight than most filmmakers give it. One animated
> production's style block read: 'This MUST look and feel like Arcane animation — not
> live action, not photorealistic.'"

> "Every prompt after this started with it."

On shot length and usable candidates:

> "One documented production generated clips at 15 seconds each to produce a single
> 3-minute episode — and each 15-second clip contained 4–7 usable shot candidates, with
> an average of 5 seconds used per clip."

On multi-generation compositing:

> "MOST SHOTS AREN'T ONE SHOT. Prompt → 8 tries → Frankenstein the keepers."

> "more than 40% of the final shots were stitched from 2+ generations"

On difficult POV shots:

> "instead of prompting our way to our goal, why don't we shoot a mock video of it on
> our phone inside the office."

On model routing:

> "Kling AI generates multi-shot sequences natively... Veo is the pick for cinematic
> single-shot motion. Seedance 2.0 is the continuity engine — its reference-to-video
> carries character and location context across clips"

## 2. Facts (context, not restriction)

- By invideo, last updated July 15, 2026 — a first-party description of invideo's own
  shot generation pipeline (primary source for its own product behavior).
- Measured-sounding figures in the article: ~3 generations per usable shot, 25%
  selection rate, 15-second generation chunks, 4–7 usable candidates per clip, ~5
  seconds used per clip, >40% of final shots stitched from 2+ generations, "8 tries"
  in the Frankenstein formula. These are the article's reported numbers, not
  independently verified.
- Model routing: Kling AI (multi-shot sequences), Veo (cinematic single-shot motion),
  Seedance 2.0 (continuity via reference-to-video).

## 3. What it teaches

- A production AI-shot-generation loop: a fixed 9-element prompt structure, chunked
  generation (15 s), discard-most selection (~25% keep), and compositing multiple
  takes into a final shot (Frankenstein shots).
- The "usable shot candidates" notion — a 15-second generated clip can contain several
  independently usable shots, and editors take ~5 usable seconds per clip on average —
  i.e., generation units are not shot units; selection extracts shot units from them.
- Reference-media (phone mock) as a fix for failed generations — grounding a shot in
  physical reference footage rather than re-prompting.
- Product-context flag: this is a vendor blog on its own workflow, useful as a
  working-technique primary for invideo, not as a neutral survey.