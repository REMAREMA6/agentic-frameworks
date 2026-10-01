# Auphonic — automatic audio post-production web service (loudness normalisation, silence/filler cutting)

- **Title:** Auphonic — automatic audio and podcast post-production service
- **Author/Site:** Auphonic (auphonic.com) — commercial web service with REST API
- **Source URLs:** https://auphonic.com (product/API docs captured via websearch excerpt at access time; excerpts partially truncated)
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — vendor product documentation; captured via websearch excerpt (some excerpts truncated).

**Capture note:** capability lists captured via websearch at access time; quoted feature names were visible in the capture but surrounding text was truncated — re-verify on auphonic.com before quoting in any built artifact. Legitimacy flag: vendor docs (secondary capture).

---

## 1. What it says (verbatim excerpts — Auphonic docs, as captured)

> "Auphonic — automatic audio post-production: loudness normalization to ITU-R BS.1770 / EBU R 128 targets …"

> "Speech cleaning — removal of silence, filler words ('um', 'uh') and coughs …"

> "…produces cut lists (start/end/score per cut) and can also export the uncut audio …"; REST API available for integration

## 2. Facts

- Auphonic is a named, commercially operated audio post-production service whose core pipeline for any upload is: **measure and normalise loudness to a BS.1770/EBU R 128 target**, then optionally **remove silence/filler/cough segments**, and it exposes **cut lists** of exactly what it removed.
- It is API-driven (REST), i.e. built to be called by editing/production software — evidence that "automatic loudness fix + automatic silence cut" is a productionised service, not labware.
- It can output the uncut audio alongside the cut version — i.e. a reversible, audit-able edit workflow.

## 3. What it teaches

- The core Gap-17 operations (loudness normalisation to the R 128 target, silence/filler removal with a manifest of cuts) are commercially available as a service — validating the same operation set an editing agent should implement with FFmpeg (M-139) and the specs (M-134..M-136).
- Filler-word removal ("um"/"uh") is a named, sold capability — distinct from plain silence detection (M-149/M-150) and shows the next rung of content-aware audio editing.
- Cut lists with scores (start/end/confidence) are the industry's transparent artifact for automated edits — the same JSON-manifest idea as M-149's silence.json.

**Cross-check note:** loudness specification matches M-134/M-135/M-136; operations match the FFmpeg primitives of M-139 and the pipeline patterns of M-149/M-150; complements the determinate-vs-learned split of M-147/M-148.

**M-151** — Gap 17, Tier 4 material gathering — audio output QC: the commercial service proof that loudness-normalise + silence-clean + cut-manifest is a production operation.