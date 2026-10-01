# EBU QC platform — open catalogue of QC test definitions, item 0044B "Video Freeze" (EBU Tech 3363)

- **Title:** EBU.IO/QC — the EBU's open quality control platform and test-definition catalogue (EBU Tech 3363); item 0044B "Video Freeze"
- **Author/Site:** European Broadcasting Union (EBU), Strategic Programme for Quality Control — lead editor Andy Quested (BBC)
- **Source URLs:** https://qc.ebu.io/items/0044B (item page captured via direct webfetch); https://tech.ebu.ch/publications/qc (platform/catalogue page); EBU Tech 3363 = the collection of QC check definitions
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official EBU platform and test definitions; item page fetched directly (verbatim).

**Capture note:** `qc.ebu.io/items/0044B` was fetched directly and the definition line captured verbatim. The EBU's 2013 news page about Tech 3363 itself returned 403 on direct fetch; its wording is captured here from a websearch excerpt of the official page (flagged separately below). Legitimacy flag: official standards-body publication (platform openly published by the EBU).

---

## 1. What it says (verbatim excerpts — EBU QC platform, item 0044B)

The platform's framing of the QC-test catalogue (tech.ebu.ch publications page, captured via websearch excerpt of the official page):

> "EBU Tech 3363 is a large collection of QC checks that can be applied to file-based audiovisual content."

The Web-based EBU.IO/QC platform exposes these as structured, versioned test definitions, each with an identifier, status, category (objective/subjective), owner/editor, and a normative "System shall…" definition. Item **0044B "Video Freeze"**, v2.0, published, category **objective**, lead editor **Andy Quested (BBC)**:

> "Used as Check, the System shall verify if 'frozen' (i.e. non-moving) pictures appear in the video for multiple adjacent identical (or near-identical) frames."

## 2. Facts

- The EBU runs an open QC platform (EBU.IO/QC) publishing a large catalogue of QC test definitions — the basis of EBU Tech 3363, "a large collection of QC checks that can be applied to file-based audiovisual content."
- Each test has a stable identifier (e.g. 0044B), a version, a publication status, a category (objective = machine-checkable), an editor/owner, and a normative check definition phrased as "The System shall verify…".
- 0044B "Video Freeze" defines a frozen-picture (freeze-frame) check: multiple adjacent identical or near-identical frames.
- The EBU work was led by Andy Quested (BBC) — the same person cited as leading the EBU side of the DPP QC Guidelines (M-153).

## 3. What it teaches

- There is a public, machine-readable catalogue of the individual QC checks a post-production pipeline should apply to a finished file — a ready-made checklist of what "validate the output file" means at broadcast level, not a hand-written one-off list.
- The check-definition format ("Used as Check, the System shall verify if…") is itself the pattern to follow when writing an agent's verification step: name the test, state the condition deterministically.
- Freeze-frame detection is a formally standardised check (0044B), i.e. "did the output stop moving" is a named, canonical QC test — directly relevant to output validation of an exported edit (dropped/frozen frames).

**Cross-check note:** 0044B is a formal standardised version of the freeze-frame detectors seen in MediaQCTool (M-147) and Vidchecker (M-154); the DPP QC Guidelines (M-153) are explicitly derived from these EBU definitions ("The DPP has taken the EBU definitions and created a minimum set of tests and tolerance levels required for UK broadcasters").

**M-152** — Gap 15, Tier 4 material gathering — output-file validation: the open EBU catalogue of QC test definitions, and the canonical freeze-frame check as a worked example of the check format.