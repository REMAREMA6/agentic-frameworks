# OpenTimelineIO (OTIO) — editorial timeline interchange API and format

- **Title:** OpenTimelineIO documentation — Welcome / Overview
- **Author/Site:** OpenTimelineIO project (ASWF; home page http://opentimeline.io/)
- **Source URL:** https://opentimelineio.readthedocs.io/en/latest/ · http://opentimeline.io/
- **Date accessed:** 2026-09-08

Captured from the OpenTimelineIO documentation main page. This is the framework the
Gemini-sourced Gap 6 block missed entirely — the modern, standards-era answer to "how a
boundary list becomes a non-destructive timeline" — and it was found by independent
verification. Media is referenced externally, so an OTIO timeline is inherently
non-destructive: shot units are references to media ranges, not physical copies.

---

## 1. Overview (verbatim)

> "OpenTimelineIO (OTIO) is an API and interchange format for editorial cut information.
> You can think of it as a modern Edit Decision List (EDL) that also includes an API for
> reading, writing, and manipulating editorial data. It also includes a plugin system for
> translating to/from existing editorial formats as well as a plugin system for linking
> to proprietary media storage schemas."

> "OTIO supports clips, timing, tracks, transitions, markers, metadata, etc. but not
> embedded video or audio. Video and audio media are referenced externally. We encourage
> 3rd party vendors, animation studios and visual effects studios to work together as a
> community to provide adaptors for each video editing tool and pipeline."

From the docs "Links" section (verbatim): "OpenTimelineIO Home Page"; "OpenTimelineIO
Discussion Group" (https://lists.aswf.io/g/otio-discussion).

## 2. Facts (context, not restriction)

- Hosted under the Academy Software Foundation (ASWF); discussion group at
  lists.aswf.io/g/otio-discussion (both per the docs "Links" section).
- The docs include a tutorial on adapters (built-in, batteries-included, additional,
  custom) and a tutorial on media linkers ("linking to proprietary media storage
  schemas") — the format-adapter architecture is a first-class feature.
- The OTIO schema reference includes a file-format specification and a serialized-schema
  reference; the project ships a command-line tool (`otiotool`) for listing/filtering/
  manipulating timelines.
- Wikipedia's EDL article (M-23) lists OTIO in its external links as: "an open-source
  data model, file format, and API implementing reading and writing of many EDLs types."
- Tool/framework-level source; the EDL formats themselves are covered by M-23; cataloging
  hooks (markers, metadata) pair with M-28 (MPEG-7 MDS) and M-29 (PBCore).

## 3. What it teaches

- The modern interchange representation: a timeline of shot/clip references carrying
  timing, tracks, transitions, markers, and metadata — the structured, non-destructive
  form that a detected boundary list turns into.
- A plugin-adapter architecture for converting to/from existing editorial formats (the
  EDL family, FCP XML, AAF, etc.).
- Media linkage as a separate concern from the cut-decision structure: "video and audio
  media are referenced externally."