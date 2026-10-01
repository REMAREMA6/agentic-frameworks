# Netflix Photon and the IMF Composition Playlist (SMPTE ST 2067) — the plan the render is validated against

- **Title:** Photon — "a Java implementation of the Interoperable Master Format (IMF) standard" (Netflix GitHub README) + SMPTE ST 2067-3 CPL definition
- **Author/Site:** Netflix (open-source, GitHub); SMPTE (ST 2067 series)
- **Source URLs:** https://github.com/Netflix/photon (README captured via direct webfetch); SMPTE ST 2067-3 (Composition Playlist) definition captured via SMPTE standards-page excerpt at access time
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official Netflix open-source repository README (fetched directly) and SMPTE standard definition.

**Capture note:** Photon README opening captured verbatim via direct webfetch; the ST 2067-3 CPL definition captured from the SMPTE standards description as a search excerpt at access time. Legitimacy flag: primary sources (vendor standard implementation + formal standard body).

---

## 1. What it says (verbatim excerpts — Photon README; SMPTE ST 2067-3)

> "Photon is a Java implementation of the Interoperable Master Format (IMF) standard. IMF is a SMPTE standard whose core constraints are defined in the specification st2067-2:2013"

SMPTE ST 2067-3 defines the **Composition Playlist (CPL)**:

> "a representation of a single version of a finished IMF composition… It contains the information necessary to describe the composition and synchronize its underlying essence"

## 2. Facts

- IMF (Interoperable Master Format) is a SMPTE standard family (ST 2067): OV 2067-0 overview, ST 2067-2 Core Constraints, ST 2067-3 Composition Playlist (CPL).
- The CPL is the machine-readable description of one finished composition: it lists which essence (picture/audio/data tracks) belongs in the version and how it is synchronised.
- Netflix's Photon is a Java implementation of the standard — usable in the asset-creation workflow (the README's opening frames it as the IMF implementation in Netflix's toolchain).

## 3. What it teaches

- The "source plan" for a rendered output in professional mastering is itself a machine-readable artifact (the CPL) that the tools treat as data: the plan states exactly which essence goes in and in what sync. Output validation then reduces to comparing the deliverable against the CPL's declared contents — the same plan-vs-output idea as DCP-o-matic (M-157), at the IMF mastering level.
- The existence of an open implementation (Photon) means the plan format is not proprietary: an agent could parse a CPL and check a delivered file against it.
- "Single version of a finished composition" names the unit of validation: the version, not the master — quality checks are per-composition.

**Cross-check note:** same CPL/PKL plan-vs-asset validation family as M-157 and M-158; IMF compliance appears as a named BATON profile (M-155) and a Vidchecker capability (M-154: "Advanced validation of Interoperable Master Format (IMF) metadata and essence").

**M-159** — Gap 15, Tier 4 material gathering — output-file validation: the IMF Composition Playlist as the declared "source specification" of a finished version, with an open validation implementation (Photon).