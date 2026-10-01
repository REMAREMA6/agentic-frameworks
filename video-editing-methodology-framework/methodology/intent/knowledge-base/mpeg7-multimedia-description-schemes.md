# MPEG-7 — ISO/IEC 15938-5 Multimedia Description Schemes (MDS)

- **Title:** ISO/IEC 15938-5:2003 — Information technology — Multimedia content
  description interface — Part 5: Multimedia description schemes
- **Author/Site:** ISO / IEC (ISO/IEC JTC 1/SC 29 — Coding of audio, picture,
  multimedia and hypermedia information)
- **Source URL:** https://www.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/03/42/34232.html
  (canonical: https://www.iso.org/standard/34232.html)
- **Date accessed:** 2026-09-08

Captured from the ISO store page for ISO/IEC 15938-5:2003 (MPEG-7 Part 5, Multimedia
Description Schemes). This is the standards-level metadata system for describing
multimedia content structure — including structure description tools over spatio-temporal
segments of multimedia content — the "how to attach catalog metadata to video segments"
design that the Gap 6 cataloging question asks about.

---

## 1. Abstract (verbatim)

> "ISO/IEC 15938-5:2003 specifies a metadata system for describing multimedia content.
> ISO/IEC 15938-5:2003 specifies the Multimedia Description Schemes (MDS) description
> tools (Description Schemes, Descriptors, and datatypes) that comprise ISO/IEC 15938-5:2003
> by specifying the normative syntax of each description tool using Description Definition
> Language (DDL) (see ISO/IEC 15938-2) and the normative semantics including semantics of
> each component of each description tool (attributes and elements). ISO/IEC 15938-5:2003
> also provides informative examples that illustrate the instantiation of description
> tools in creating descriptions conforming to ISO/IEC 15938-5:2003.

> "ISO/IEC 15938-5:2003 defines the following basic elements: schema tools (the root
> element, top-level types, description metadata, and packages), basic datatypes
> (integers, reals, vectors, matrices), linking and media localization tools (spatial and
> temporal localization), basic description tools (language, text, classification
> schemes). ISO/IEC 15938-5:2003 defines the following content description tools, which
> describe the features of the multimedia content and the immutable metadata related to
> the multimedia content: structure description tools (spatio-temporal segments of
> multimedia content) and semantic description tools ("real-world" semantics related to
> or captured by the multimedia content, including objects, events, concepts, and so
> forth). ISO/IEC 15938-5:2003 defines additionally the following description tools for
> content metadata: media description (storage format, encoding), creation and production
> (title, creator, classification, purpose), and usage (access rights, publication). The
> content description and metadata tools are related in the sense that the content
> description tools use the content metadata tools. For example, a description of
> creation and production or media information can be attached to an individual video or
> video segment in order to describe the structure and creation and production of the
> multimedia content. ISO/IEC 15938-5:2003 also defines description tools for navigation
> and access (browsing, summarization), content organization (collections and models),
> and user interaction (user preferences pertaining to consumption of multimedia and
> usage history). Finally, ISO/IEC 15938-5:2003 defines classification schemes, which
> organize terms that are used by the description tools."

## 2. Facts (context, not restriction)

- Edition 1, published 2003-05; **730 pages**; confirmed at last review 2019-03-18;
  under systematic review (2024); 5 amendments (Amd 1:2004 … Amd 5:2015) and
  Cor 1:2004. ICS 35.040.40 (coding of audio, video, multimedia and hypermedia
  information).
- The abstract confirms the two relevant mechanisms at the level the public page shows:
  **structure description tools (spatio-temporal segments of multimedia content)** and
  **linking and media localization tools (spatial and temporal localization)**. The
  specific element/DS names the user's Gap-6 block cited (VideoSegment DS, MediaTime)
  live inside the (paywalled) standard text — verify against the Online Browsing
  Platform (OBP) preview before quoting exact names.
- Related open overviews exist (e.g., IEEE MultiMedia 2002, Martínez et al., "MPEG-7:
  The Generic Multimedia Content Description Standard, Part 1/2") that describe the MDS
  structure tools — a candidate companion source, not yet stored.
- Usage restriction on the ISO page (verbatim note): ISO content may not be used for
  machine learning / AI training without written permission — relevant to capturing this
  material: verbatim quotes only, no scraping beyond the public abstract.
- Standards-level source. The commercial standard text is paywalled; this material is
  captured from the public ISO abstract, which is the verifiable primary at this level.

## 3. What it teaches

- A 20-year-stable standard pattern for describing video structure: content described as
  **spatio-temporal segments**, with **temporal (and spatial) localization** tools and
  attachable media/creation/usage metadata.
- The MDS tool categories: schema tools, datatypes, linking/media localization, basic
  description tools, structure + semantic content tools, media/creation/usage metadata,
  navigation/access (browsing, summarization), content organization, user interaction,
  classification schemes.
- That "segment + time + attached metadata" is a standardized design for shot catalogs —
  an alternative/complement to the simpler ad-hoc JSON shot list already recorded in the
  footage-perception change design.