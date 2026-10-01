# Interra BATON — enterprise-class automated file-based QC (container/metadata cross-checks, compliance profiles)

- **Title:** "BATON — Enterprise-class Automated File-based QC" (datasheet, 2021) + BATON product pages
- **Author/Site:** Interra Systems — interrasystems.com
- **Source URLs:** https://sdvi.com/wp-content/uploads/2021/11/Baton_Datasheet-2021.pdf ; https://www.interrasystems.com/file-based-qc-solutions.php ; https://www.interrasystems.com/file-based-qc.php
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — vendor datasheet/product pages (self-published); the check vocabulary and the "Compare System to elementary metadata" container check are concrete and checkable, but no independent verification of capability claims.

**Capture note:** datasheet and product pages captured via websearch excerpts at access time; check names quoted verbatim from the datasheet's container-check list. Legitimacy flag: vendor documentation (capability vocabulary only).

---

## 1. What it says (verbatim excerpts — Interra BATON, as captured)

Positioning:

> "Interra Systems' BATON® is the leading enterprise-class QC solution used globally by broadcasters, OTT, post production houses, IPTV and archiving companies working with file-based media."

Container-level checks (the relevant list for output-file validation):

> "Content layout, Slates, Closed Caption, Duration, File size, Audio/Video duration mismatch, Compare System to elementary metadata, Timecode checks, Teletext, Packet size, Ancillary data, Number of audio/video streams, Synchronization" — with the note "Some of the checks and codecs listed above are not part of the base package and need to be purchased separately"

Compliance profiles:

> "DPP compliance, Digital Cinema compliance, IMF compliance, CableLabs VOD compliance, ARD_ZDF_HDF compliance, AS02 / AS03"

Signal-level checks (product page):

> "Some of the checks BATON can perform are black frames detection, cadence change detection, frame corruption, field order change and so on."

Pre-defined test plans:

> "The system comes packaged with pre-defined test plans for most popular used formats/specs such as VOD, XDCAM, Netflix etc."

BATON 9.0 (2023, from trade coverage as captured):

> "enhanced video quality checks in BATON 9.0 enable the detection and decoding of QR codes, video dropout, black bar, logo detection, burnt-in-text recognition, and more"

## 2. Facts

- BATON is a unified automated+manual QC platform used by broadcasters, OTT, post houses, IPTV and archiving companies; available on-premise and in the cloud (ICS on-demand service).
- Its **container checks** include: Duration, File size, Audio/Video duration mismatch, Compare System to elementary metadata, Timecode checks, Number of audio/video streams, Synchronization — i.e. it cross-references declared/container metadata against the actual elementary streams.
- Compliance profiles include DPP, Digital Cinema, IMF, CableLabs VOD, ARD_ZDF_HDF, AS02/AS03.
- Signal-level checks include black-frames detection, cadence-change detection, frame corruption, field-order change.
- Ships pre-defined test plans for VOD, XDCAM, Netflix and similar; reporting in HTML/XML/PDF/Excel; optional BATON Content Corrector (BCC) corrects detected errors.

## 3. What it teaches

- Professional output validation explicitly includes **declared-vs-actual cross-checks**: "Duration, File size, Audio/Video duration mismatch, Compare System to elementary metadata" — the tool compares what the file *says* (container/system metadata) against what the elementary streams *are*. That is the documented industry formulation of "duration/resolution/frame count vs the plan".
- The compliance-profile concept (DPP, Digital Cinema, IMF, CableLabs, ARD/ZDF/HDF, AS02/03) shows verification is parameterised per delivery target — the same idea as named acceptance specs (M-153's tolerances, M-137's Clearcast limits).
- Frame-error vocabulary at file level: black frames, cadence change, frame corruption, field order change, dropout — the concrete "corrupted segments / dropped frames" axes an output checker must test.

**Cross-check note:** the "duration mismatch / compare system to elementary metadata" axis is the same comparison idea as the CPL-vs-PKL hash checks of M-157 and IMF CPL semantics of M-159; the compliance-profile list overlaps Vidchecker templates (M-154) and DPP checks (M-153).

**M-155** — Gap 15, Tier 4 material gathering — output-file validation: the container/metadata cross-check list (duration, file size, A/V duration mismatch, system-vs-elementary metadata) and per-target compliance profiles.