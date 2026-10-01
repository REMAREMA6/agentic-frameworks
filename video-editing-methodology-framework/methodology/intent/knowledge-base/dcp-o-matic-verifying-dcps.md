# DCP-o-matic — "Verifying DCPs": hashes vs the composition plan (CPL/PKL/asset map)

- **Title:** DCP-o-matic manual, Chapter 19 "Verifying DCPs"
- **Author/Site:** DCP-o-matic (open-source DCP creation/playback suite; manual hosted at dcpomatic.com)
- **Source URLs:** https://dcpomatic.com/manual/html/ch19.html (chapter captured verbatim via direct webfetch)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official product manual of a widely used open-source DCP toolchain; chapter captured in full.

**Capture note:** full chapter body captured via direct webfetch; every error item below is quoted letter-verbatim from the chapter. Legitimacy flag: official tool documentation.

---

## 1. What it says (verbatim excerpts — DCP-o-matic manual ch19)

> "The DCP-o-matic Player … also offers a DCP verifier. To check a DCP, open it and then select Verify DCP from the Tools menu."

> "The verifier will report three kinds of problems: *Errors* — serious problems with the DCP that are likely to cause problems on playback. *Bv2.1 errors* — errors described by the SMPTE Bv2.1 standard. *Warnings* — small problems that may not matter."

> "It will also report some 'good' things, which have been checked and found to be in order."

Selected Error-list items (verbatim):

> "The hash of the CPL in the PKL does not agree with the CPL file."

> "The hash of a main picture asset does not agree with the PKL file."

> "The hash of a main picture is different in the CPL and PKL."

> "The hash of a main sound is different in the CPL and PKL."

> "A file mentioned in an asset map cannot be found."

> "No `ASSETMAP` or `ASSETMAP.xml` was found."

> "An asset's `IntrinsicDuration` is less than 1 second."

> "An asset's `Duration` is less than 1 second."

> "The JPEG2000 data in at least one picture frame is larger than the equivalent of 250Mbit/s."

> "The audio bit depth must be 24."

> "General error during JPEG2000 codestream verification."

> "Invalid `Rsiz` (capabilities) value in 2K JPEG2000 stream." / "Invalid `Rsiz` (capabilities) value in 4K JPEG2000 stream."

> "An ID in an asset map does not match the ID obtained from reading the actual file."

> "The sound assets in the CPL do not have the same audio channel count."

Further items in the list: "The DCP contains both SMPTE and Interop-standard components."; "Some XML fails to validate against its XSD/DTD."; "A PKL has more than one asset with the same ID."; "An ASSETMAP has more than one asset with the same ID."; "A SMPTE CPL does not contain a `<ContentVersion>` tag."

## 2. Facts

- The DCP-o-matic verifier checks a finished Digital Cinema Package against the package's own plan files: the **CPL** (Composition Playlist — what the DCP is supposed to contain/play), the **PKL** (Packaging List — hashes of the assets), and the **ASSETMAP** (asset ID → file mapping).
- Core mechanism: **hash cross-referencing** — the CPL's recorded hash must agree with the PKL's, and both must agree with the actual file content ("An ID in an asset map does not match the ID obtained from reading the actual file").
- Duration checks: asset `IntrinsicDuration` and `Duration` must be ≥ 1 second; subtitle duration must not exceed its reel; CPL-ActiveArea dimensions must be even and ≤ asset dimensions; audio channel counts must agree across assets; audio bit depth must be 24.
- Essence-level verification: JPEG2000 codestream verification (Rsiz capability values, tile-part size, per-frame bitrate ≤ 250 Mbit/s equivalent).
- Output is categorised as Errors (serious), Bv2.1 errors (SMPTE standard), Warnings (may not matter), plus confirmed "good" items.

## 3. What it teaches

- The plan-vs-output comparison, done properly: the **composition plan (CPL) is the source specification**, and verifying the render means recomputing **hashes of the delivered assets** and requiring them to agree with the plan's recorded hashes — bit-exact proof that the delivered file is the intended file.
- The same scheme catches: missing files (asset map references a file that cannot be found), truncated/corrupt assets (hash mismatch), ill-formed durations (IntrinsicDuration < 1 s), and invalid streams (codestream verify failures) — the exact set of "corrupted segments / wrong duration / failed decode" checks Gap 15 needs.
- Error severity grading (error vs warning vs verified-good) is the report design of a validator: output only helps if each finding has a consequence level.

**Cross-check note:** the CPL-as-plan concept is the same standard family as IMF's Composition Playlist (M-159); hash-vs-file comparison mirrors the SWGDE frame-MD5 methodology (M-162) at package level and dcpdoctor's SHA-1 checks (M-158).

**M-157** — Gap 15, Tier 4 material gathering — output-file validation: verifying a rendered package against its own composition plan via CPL/PKL/ASSETMAP hash cross-referencing and duration/codestream checks.