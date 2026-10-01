# Telestream Vidchecker — automated file-based QC with correction (2nd-generation broadcast QC)

- **Title:** "Automated QC for File-based Media" (vendor presentation, November 2016) + Vidchecker product/specs pages + acquisition release (2016)
- **Author/Site:** Telestream (acquired Vidcheck Ltd, September 2016) — telestream.net
- **Source URLs:** https://www.telestream.net/pdfs/technical/vidchecker-automated-qc-for-file-based-media.pdf ; https://www.telestream.net/vidchecker/overview.htm ; https://www.telestream.net/vidchecker/specs.htm ; http://telestream.net/company/press/2016-09-05-Vidcheck.htm ; Vidchecker 7.5 release notes (PDF)
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — vendor documentation; the check lists are specific and checkable, and the Cerify lineage is independently corroborated (M-156), but numbers/claims are self-published.

**Capture note:** feature lists captured from the vendor's formal PDF slide deck and product/specs pages via websearch captures at access time; press release and release-notes excerpts captured too. Quotes kept to the captured wording; where excerpts appear truncated that is flagged. Legitimacy flag: vendor documentation (capability vocabulary only, no verified quantities).

---

## 1. What it says (verbatim excerpts — Telestream Vidchecker, as captured)

The definition of file-based QC:

> "QC for file based workflows involves validating that a media file is fit for its intended purpose." — with the sub-checks: "Compliant to specification / Correct file type / Correct Time Code / Correct layout (slate, bars, etc.) / Video errors (Color Gamut, Artifacts) / Audio Errors (Loudness, pops, clicks, silence)"

Automated vs manual QC:

> "Automated QC — Software validates file based media with little or no human intervention. Fast and efficient, but it can't check for everything" ; "Manual QC — Human operator manually reviews the content of a file. Time consuming, but can pick up issues that are hard to detect with automated systems (sync issues or color shifts)."

Its lineage and position:

> "Worlds first QC product for file based media, Cerify develop in 2004. The team that developed Cerify later went on found Vidcheck and develop the Vidchecker QC products. 100's of organizations worldwide use Vidchecker for automated QC"

Video-side checks (file-level + frame-level):

> "File Level Testing — File Type; Codec, Frame Rate, Frame Size; MXF structural tests; Bitstream syntax errors" ; "Video Tests — Bit Rate, GOP structure, encode settings; Chroma subsampling, color gamut, black levels; Blocking artifacts, freeze frames, corrupt frames; Dropouts, stripe errors, cadence issues; Photosensitive epilepsy risk"

Audio-side checks:

> "Audio Tests — Bit-rate, sample-rate, bit depth; Silent / missing channels; Clicks, pops and clipping artifacts; Loudness and peak level"

Correcting (not just detecting):

> "Vidchecker not only checks for many problems in media files, it can also optionally correct a number of issues: Layout (bars, slate etc.); Color gamut errors; Loudness and peak level non-compliance; Photosensitive epilepsy risk"

Release-notes specifics:

> "MXF timecode continuity check" ; "Advanced validation of Interoperable Master Format (IMF) metadata and essence." ; "Visually corrupt frame test (advanced visual checking)" ; "Additional checking of MXF header versus essence meta-data (mismatch check)"

Acquisition context (2016 press release):

> "Established in 2009, Vidcheck is recognized as a leading developer in automated QC solutions within file-based production workflows. Its system solutions are used by broadcasters, facilities and content owners worldwide, such as ITV, BBC, CBS and many others."

Delivery-standard templates:

> "Need to check your files meet iTunes, Netflix or AS-11 DPP requirements? Vidchecker-post and Vidchecker include templates and specific tests for these requirements. They are AMWA AS-11 DPP certified."

## 2. Facts

- Vidchecker is a 2nd-generation automated QC product: it validates files against specs, runs file-level/metadata/video/audio test groups, and can also correct (layout, gamut, loudness/peak, PSE risk).
- Its product line is the direct descendant of Tektronix Cerify (2004) — the same team founded Vidcheck (2009), acquired by Telestream in September 2016; customers named: ITV, BBC, CBS.
- File-level checks cover container, codec, frame rate, frame size, MXF structural tests and bitstream syntax; frame-level video checks include freeze frames, corrupt frames, dropouts, cadence, plus PSE risk.
- Timecode is checked for start value and continuity (MXF timecode continuity check); MXF header vs essence metadata are cross-checked for mismatch.
- It ships templates for delivery standards: AS-11 DPP (AMWA certified), iTunes, Netflix, ATSC/CALM, EBU R 128.

## 3. What it teaches

- The complete file-level validation taxonomy of a professional QC tool: file type, codec, frame rate, frame size, container structure, bitstream syntax — the exact axis "did this file come out right" is checked at the container level first, then the decoded signal level.
- "Validate the finished output" means layered checks against the *intended* specification — compliance to spec, correct timecode/layout, then signal errors (gamut, artifacts, loudness, clicks) — and, importantly, the frame-level failure modes of interest for output files: **corrupt frames, freeze frames, dropouts, cadence breaks**.
- Automated QC is explicitly bounded: "it can't check for everything" — sync and color-shift issues are the named manual-QC residue, i.e. an automated output checker plus a targeted human pass is the documented industry pattern.
- Duration/frame-count verification is exercised through frame rate + frame size + codec checks, timecode continuity, MXF structural tests and header-vs-essence mismatch — matching the frame-count axis of Gap 15.

**Cross-check note:** Cerify lineage corroborates M-156; loudness/click/pop/silence checks connect to Gap 17 (Clearcast M-137, FFmpeg filters M-139, MediaQCTool M-147); EBU R 128 template ties to M-134..M-136; AS-11 compliance ties to M-153.

**M-154** — Gap 15, Tier 4 material gathering — output-file validation: the professional automated QC product's check taxonomy (file level → metadata → video → audio) and its detect-then-correct loop.