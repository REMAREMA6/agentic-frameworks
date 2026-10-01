# dcpdoctor — DCP Validator: structure, hashes, signatures, schemas (PostPerfection)

- **Title:** "dcpdoctor: DCP Validator" — GitHub README feature list
- **Author/Site:** PostPerfection (GitHub) — open-source DCP validation tool
- **Source URLs:** https://github.com/PostPerfection/dcpdoctor (README feature list captured via websearch excerpt at access time)
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — open-source README feature list, captured via search excerpt; the listed capabilities are concrete and checkable in the repo, but no third-party verification.

**Capture note:** the feature bullet list below is quoted verbatim from the README excerpt. Legitimacy flag: open-source project documentation.

---

## 1. What it says (verbatim excerpts — dcpdoctor README, as captured)

> "Structure validation — ASSETMAP, PKL, CPL parsing with full cross-referencing"

> "Hash verification — SHA-1 integrity checking for all assets (with SQLite cache for speed)"

> "XML digital signatures — X.509 certificate chain and signature verification"

> "Schema validation — Full XML validation against SMPTE and Interop schemas"

> "Duplicate detection — Identifies duplicate asset IDs across packages"

## 2. Facts

- dcpdoctor is a DCP validator focused on the package-metadata layer of a Digital Cinema Package.
- Its five named capability groups: (1) structure validation via full cross-referencing of ASSETMAP/PKL/CPL; (2) SHA-1 hash integrity checking of every asset; (3) XML digital-signature verification (X.509 chain); (4) XML schema validation against SMPTE and Interop schemas; (5) duplicate asset-ID detection across packages.
- It is an open-source tool (PostPerfection), i.e. the checks are inspectable and scriptable, not a black box.

## 3. What it teaches

- Beyond content hashing, professional package validation includes **structure cross-referencing** (every file referenced by the plan must exist and be the intended asset) and **schema validation** (the plan XML itself must be well-formed per its schema) — the "is the output even indentifiable as this type of artifact" layer.
- Duplicate IDs across packages is a real, checked failure mode — proof that identity/consistency checks are part of the validation vocabulary, not just hash equality.
- The tool's existence demonstrates the "validator as an independent artifact" pattern: a separate, dedicated checker that is not the same software that produced the DCP.

**Cross-check note:** the ASSETMAP/PKL/CPL hash logic is the same machinery documented in M-157 (DCP-o-matic verifier); schema validation parallels the XML/XSD validation in M-157 and conforms to the independent-validator principle of the Gap 28 materials (e.g. M-88 verifier line).

**M-158** — Gap 15, Tier 4 material gathering — output-file validation: the dedicated open-source DCP validator's five check groups (structure, hashes, signatures, schema, duplicates).