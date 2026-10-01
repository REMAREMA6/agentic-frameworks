# ebu-tech-3363-qc-test-definitions — the broadcast QC orchestration framework: a catalogue of named checks, templates, API, and report schema (review-stage orchestration — Gap 21)

- **Source:** European Broadcasting Union (EBU), Tech 3363 "Quality Control Test Definitions" + the QC.EBU.IO platform and the ebu/qc GitHub specifications.
- **Captured from:** https://tech.ebu.ch/publications/tech3363 (publication page, 403 via webfetch → captured via the documented method-4 CDP attach, full body); https://tech.ebu.ch/news/ebu-unveils-qc-criteria-26sep13 (news wording via search excerpts); https://tech.ebu.ch/qc (QC group page via search excerpts); https://github.com/ebu/qc (README via search excerpts).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — standards-body publication (EBU Tech 3000 series) and its official open-source/GitHub specifications; central page captured fully verbatim via CDP; supporting excerpts from official EBU pages.

**Capture note:** Direct webfetch of tech.ebu.ch returned 403; full page captured via the project's documented method-4 CDP attach (dedicated window, novel reader untouched, own window closed). News/group/README wording captured from indexed excerpts of official EBU pages at access time. Legitimacy flag: standards-body publication (primary; CC BY 4.0 for the GitHub specs).

---

## 1. What it says (verbatim excerpts)

> "EBU Tech 3363 is a large collection of QC checks that can be applied to file-based audiovisual content. Examples include the detection of visual test patterns, loudness level compliance checks, colour gamut verification, looking for image sequences that may trigger epileptic seizures, etc." (news page)

> "QUALITY CONTROL TEST DEFINITIONS — EBU Tech 3363 — TECH 3000 SERIES — 11 Sep 2014 — Since 11 Sep 2014 the EBU QC Test Items are no longer defined in an Excel sheet, but using an online platform (which allows for exporting the information as well). Go to: QC.EBU.IO for all details." (publication page, CDP capture)

> "Our QC group helps optimise the use of automated Quality Control systems by maintaining a database of QC Tests, their key parameters, examples and related test material." (QC group page)

> "The QC.EBU.IO tool provides access to hundreds of QC Test Items, each with a detailed description of a test that can be performed on audio/visual material." (QC group page)

> "A public API is available for automated access to the EBU.IO/QC collection. Users can also create sets of QC Items in Templates using the web GUI." (QC group page)

> "The Specifications and Schemas that form the basis of this work can be found in the github.com/ebu/qc repo." (QC group page)

> "EBU Quality Control (QC) — About — Technical specifications and supporting resources for EBU Quality Control (QC). Contents — Data model – The XML Schema and Class model for EBU QC Reports, QC Profiles and QC Item Definitions — Catalogue API – Specification of an API for querying a catalogue of EBU QC Item Definitions (as implemented at https://qc.ebu.io/) — QC Reports: implementation resources." (ebu/qc README)

## 2. Facts

- EBU Tech 3363 (Tech 3000 series, dated 11 Sep 2014) is the EBU's **collection of QC check definitions** for file-based audiovisual content; since 2014 the test items live in an online platform (QC.EBU.IO) rather than a document.
- The platform provides **hundreds of named QC Test Items**, each with a detailed description of a test, key parameters, examples and related test material — e.g. visual test-pattern detection, loudness compliance, colour gamut verification, photosensitive-epilepsy pattern detection.
- The orchestration layer is real: **public API** for automated access, **Templates** to group QC items into check sets, and an **open data model** (XML Schema + class model) covering QC Item Definitions, QC Profiles, and QC Reports — a machine-readable report format.
- Specifications are open source: github.com/ebu/qc (CC BY 4.0), with the Catalogue API spec implemented at qc.ebu.io.

## 3. What it teaches

- The broadcast world already standardizes QC as **a catalogue of named, parameterized checks** + a way to **group them into profiles** + a **machine-readable report format** — exactly the skeleton an automated review stage needs (choose checks, run them, emit a structured report).
- "Sets of QC Items in Templates" is the documented mechanism for building a *review pipeline as a configuration* rather than bespoke code — the review stage should be defined as a named check list.
- The QC **report** is a first-class artifact with a defined schema; the framework's review stage should likewise produce a machine-readable report (defects, timestamps, verdict), matching the Google per-issue taxonomy (M-207) and the P.1203/itu-p1203 JSON output (M-209).

**Cross-check:** individual EBU items already in the KB (M-152 freeze 0044B, Gap-19 items 0044B/0016B/0272B) are entries of this catalogue — Tech 3363/QC.EBU.IO is the umbrella that organizes them; the "no-gap" pixel check of Gap 20 and the metric checks of Gap 18 slot into the same template/check concept.

**M-208** — Gap 21, Tier 4 material gathering — review/QC stage: the EBU's standardized catalogue + templates + API + report-schema orchestration framework for automated QC.