# PBCore — cataloging standard for audiovisual content

- **Title:** PBCore Metadata Standard — homepage ("What is PBCore?")
- **Author/Site:** PBCore (pbcore.org)
- **Source URL:** https://pbcore.org/
- **Date accessed:** 2026-09-08

Captured from the PBCore homepage. PBCore is a cataloging standard and data-sharing tool
for audiovisual content — the "what metadata attaches to each shot / instantiation"
vocabulary side of the Gap 6 cataloging question. The site's own elements/attributes/
controlled-vocabulary pages are the element-level primary (see Facts below).

---

## 1. What PBCore is (verbatim)

> "PBCore is a cataloging standard for the description of audiovisual content, a data
> sharing tool, and much more. Since its development in the early 2000s, dozens of
> organizations have been using PBCore's comprehensive and flexible features for their
> archiving needs."

The homepage lists its uses (verbatim list):

- "A guideline for cataloging or describing audiovisual content (as a content standard)"
- "A model for building custom databases/applications"
- "A guideline for identifying a set of vocabularies for fields describing AV assets"
- "A data model for a configurable collection management system (Omeka, Collective
  Access, etc.)"
- "An exchange (import or export) mechanism between applications"
- "A guideline for creating inventory spreadsheets"

> "The PBCore standard is composed of elements, attributes, and controlled vocabularies
> that make up its powerful descriptive system, or schema."

> "Louisiana Public Broadcasting, the American Archive of Public Broadcasting, and other
> organizations have chosen PBCore for its focus on audiovisual content and the ease with
> which they can share their records."

Site footer (verbatim): "PBCore is licensed under a Creative Commons Attribution 4.0
International license."

## 2. Facts (context, not restriction)

- License: CC BY 4.0 (per the site footer) — content can be reused with attribution.
- The site's navigation documents elements (/elements), attributes (/attributes),
  controlled vocabularies (/pbcore-controlled-vocabularies), the XML Schema (/xsd), and a
  data-model visualization (/data-model), plus resources such as a cataloging tool,
  spreadsheet templates, an XML validator, sample records, tutorials, and a handbook.
- **Fetch note:** the direct fetch of https://pbcore.org/elements/ returned 404, and the
  method-4 CDP procedure (2026-09-08) confirmed the same 404 in a real browser — the
  site's own nav hardcodes /elements, /attributes, /xsd, /data-model but the live URLs
  return "Page not found :(". The site is a Jekyll site; its authoritative element
  definitions live in the GitHub source repo
  https://github.com/PBCore-AV-Metadata/pbcore-av-metadata.github.io under `_elements/`
  (fetched 2026-09-08, 75 element files). Element-level quotes below come from that
  source.
- Correction note on record (2026-09-08, now verified against the `_elements/` sources):
- `startTime` and `endTime` ARE real PBCore attribute names — but as *attributes* on
  `pbcoreTitle` and `pbcorePart` (with `timeAnnotation`), not standalone elements. From
  `pbcoreTitle.md`: attributes include `titleType`, `titleTypeSource`, `titleTypeRef`,
  `titleTypeVersion`, `titleTypeAnnotation`, `source`, `ref`, `version`, `annotation`,
  `startTime`, `endTime`, `timeAnnotation`.
- `instantiationTimeStart` IS a real element: example
  `<instantiationTimeStart>00:23:30:15</instantiationTimeStart>` (SMPTE-style timecode
  content). Its attributes are `source`, `ref`, `version`, `annotation`.
- `partTitle` does not exist as an element name; per-part titles are the required
  `pbcoreTitle` sub-element inside `pbcorePart`, distinguished by the `titleType`
  attribute (e.g. `titleType="Program"`).
- `thumbnailRef` does not exist: the 75-element vocabulary contains no thumbnail
  element at all. (Thumbnails in the broader PBCore ecosystem are handled outside the
  schema, e.g. via extensions.)
- Real example element definitions (verbatim from the sources):
  - `<pbcoreTitle titleType="Full" source="Box">American Experience: The Boys of
    '36</pbcoreTitle>`
  - `pbcorePart` (`partType` attribute; `startTime`/`endTime`/`timeAnnotation`
    attributes) sub-elements: `pbcoreAssetType` (optional), `pbcoreAssetDate`
    (optional), `pbcoreIdentifier` (**required**), `pbcoreTitle` (**required**),
    `pbcoreSubject` (optional), `pbcoreDescription` (**required**), `pbcoreGenre`,
    `pbcoreRelation`, `pbcoreCoverage`, `pbcoreAudienceLevel`, `pbcoreAudienceRating`,
    `pbcoreCreator`, `pbcoreContributor`, `pbcorePublisher`, `pbcoreRightsSummary`,
    `pbcoreInstantiation`, `pbcoreAnnotation`, `pbcorePart`, `pbcoreExtension` (all
    optional unless noted).

## 3. What it teaches

- Cataloging metadata as a structured schema: elements + attributes + controlled
  vocabularies — the "what to attach to each shot/instantiation" standard.
- The standard is itself a data model (usable as a DB/app model), an exchange mechanism
  (import/export), and an inventory-spreadsheet guideline — i.e., PBCore is both a
  vocabulary and a data-sharing shape.
- Real adopters in public broadcasting (Louisiana Public Broadcasting, American Archive
  of Public Broadcasting) — a production precedent for per-item/per-part AV catalog
  records.