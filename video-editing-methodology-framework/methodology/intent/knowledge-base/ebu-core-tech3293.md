# EBU Core Metadata Set (EBUCore) — Tech 3293

- **Title:** EBU Core Metadata Set (EBUCore), EBU Tech 3293, specification v. 1.10
- **Author/Site:** EBU Technology & Innovation (tech.ebu.ch)
- **Source URLs:** https://tech.ebu.ch/publications/tech3293 (landing page) ·
  https://tech.ebu.ch/files/live/sites/tech/files/shared/tech/tech3293.pdf (spec PDF)
- **Date accessed:** 2026-09-08

Captured via the method-4 CDP procedure (landing page returned 403 to direct fetch) and
the spec PDF downloaded directly (1.8 MB, text layer; extracted to /tmp/opencode/
tech3293.txt, 107 KB). EBUCore is the broadcast-industry "timeline + catalog" metadata
specification — the EBU member complement to MPEG-7 MDS (M-28) and PBCore (M-29) in the
Gap 6 cataloging question.

---

## 1. What it is (verbatim — landing page, 2026-09-08)

> "This is version 1.10 of EBUCore. It expands the list of elements originally defined in
> EBU Tech 3293 (version 1.0, 2001)."

> "EBUCore 1.10 takes into account latest developments in the Semantic Web and Linked
> Open Data communities. A link to EBUCore RDF ontology and its documentation is provided
> in the 'download zone'. The EBUCore RDF ontology has been updated to match EBU's CCDM
> (EBU Tech 3351) needs and improve mapping with other ontologies."

> "This document provides links to the EBUCore schema and its HTML documentation. It also
> provides guidelines on how to use EBUCore to implement a variety of features."

Document history shown: Tech 3293 v1.8, v1.9, [v1.10 — this page]. Edition: "16 Apr 2020".

## 2. What it is (verbatim — spec PDF, tech3293.txt)

Title page:

> "TECH 3293 — EBU CORE METADATA SET (EBUCore) — SPECIFICATION v. 1.10 — Source:
> SP Production / MIM-AI — Geneva — April 2020"

Introduction:

> "'The EBUCore is a metadata specification designed for users with different needs'."

> "EBUCore has been designed to describe audio, video and other resources for a wide
> range of broadcasting applications including archives, exchange and production in the
> context of a Service Oriented Architecture. EBUCore is based on the Dublin Core to
> maximise interoperability with the community of Dublin Core users such as the European
> Digital Library 'Europeana'."

Timeline and time-point mechanics (§3.4 "Video and Audio time point references: anything
fixed?"), the passages most relevant to shot/timeline representation:

> "EBUCore uses three methods to identify video and audio time point references:
> • a time duration according to ISO 8601 or IETF RFC 3339
> • timecodes as defined by SMPTE in specification ST 12-1:2008
> • a number of edit units, which are the fraction of time calculated as the inverse of
>   the framerate for video, or the inverse of the sample rate for audio."

> "Audiovisual entities generally embed the property of having a 'Timeline', which comes
> from the fact that the AV work is conceived to be played for a defined 'Duration', and
> all the events characteristic of the AV work itself are located on the Timeline."

> "As B has got its own duration D(B), we can say that A, with its own duration D(A), is
> located at point S of the Timeline of B." / "This means that if A is located on the
> Timeline of B, from S to E, then E=S+D(A)."

> "In EBUCore there are two mechanisms for expressing a position on a Timeline:
> • the 'Elapsed Time', which gives the time elapsed on the Timeline of the reference
>   entity (B in the example above) from its beginning. … the reference point for the
>   elapsed time is always the beginning of the reference entity.
> • the 'Elapsed Units' which give the same information in terms of the number of Edit
>   Units (which are countable) … this is to be preferred because it ensures that
>   Timeline markers fall on the boundary of the Edit Unit."

## 3. Facts (context, not restriction)

- Redistribution with attribution is the default policy but conditions apply (verbatim
  from the PDF: "REDISTRIBUTIONS MUST RETAIN THE ABOVE COPYRIGHT NOTICE, THIS LIST OF
  CONDITIONS AND THE FOLLOWING DISCLAIMER IN THE DOCUMENTATION AND/OR OTHER MATERIALS
  PROVIDED WITH THE DISTRIBUTION."); quotes here retain the specification's identity.
- The RDF ontology (EBUCore RDF) is listed as a Linked Open Vocabulary and RDF-Vocab for
  Ruby developers; it has been updated to match EBU CCDM (Tech 3351) and to improve
  mapping with other ontologies.
- EBUCore 1.10 provides "a unique representation of the ITU-R BS.2076 Audio Data Model
  (ADM)" and lets 'props', 'costumes', 'timed text', 'actions' and 'emotions' be
  "associated to scenes and persons or character."
- Landing page navigation also lists EBU Tech 3390 and EBU-TT under Metadata.
- Russian translation of an earlier version (Tech 3293 RUS-2016) and historical versions
  v1.8 / v1.9 exist.

## 4. What it teaches

- A broadcast-industry spec for describing audio/video resources for archives, exchange,
  and production, designed for "users with different needs" — the EBU side of the
  cataloging question, anchored in Dublin Core for interoperability.
- The standard "timeline" model: AV entities embed a Timeline with a defined Duration;
  a part-in-time entity A is located on the Timeline of a reference entity B (position S,
  duration D(A), end E = S + D(A)) — exactly the representation a detected shot needs.
- The three canonical time-point encodings (ISO 8601/RFC 3339 duration, SMPTE ST 12-1
  timecode, edit-unit counts) and why edit units are preferred for placing markers on
  edit-unit boundaries.