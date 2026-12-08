# Cybersecurity Kit — Source Map (Fresh Build)

- **Build:** Fresh Mental Model reconstruction
- **Execution batch:** Batch 1
- **Scope:** Exactly the ten source PDFs listed below (SRC-087–SRC-096)
- **Total source pages:** 1399
- **Source repository:** `REMAREMA6/agentic-frameworks`
- **Source root:** `cybersecurity/intent/knowledge-base/`
- **Upstream LFS source:** `Mr-Infect/cyber-security-books`, branch `master`
- **Status:** IN PROGRESS — no source is marked completed yet

## Scope boundary

This fresh build excludes all previous Mental Model extraction, analysis, and representation artifacts as evidence. In particular, it does not use EX-001–EX-129, the prior 51-PDF basis, or the prior cumulative 71-PDF model. Prior artifacts are preserved on branch `mental-model-pre-reset-2026-12-08` for audit history only.

The source PDFs remain read-only. Only the ten listed materials are in scope for this Batch 1 build. Batch 2 and later materials are out of scope until Batch 1 has completed its required work and gates.

## Batch 1 source inventory

| Source ID | Exact upstream PDF path | PDF pages | Pages fully inspected | Material status | Notes |
|---|---|---:|---:|---|---|
| SRC-087 | `cryptography/A Introduction to Modern Cryptography.pdf` | 31 | 0/31 | NOT STARTED | SHA-256 target recorded below |
| SRC-088 | `cryptography/Understanding Cryptography.pdf` | 382 | 0/382 | NOT STARTED | SHA-256 target recorded below |
| SRC-089 | `cybersecurity/2021-12-08-Legal-Loopholes-and-Data-for-Dollars-Report-final.pdf` | 51 | 0/51 | NOT STARTED | SHA-256 target recorded below |
| SRC-090 | `cybersecurity/A Dynamic Threshold Decryption Scheme Using Bilinear Pairings.pdf` | 8 | 0/8 | NOT STARTED | SHA-256 target recorded below |
| SRC-091 | `darknet/A Model for Detecting Tor Encrypted Traffic using Supervised Machine Learning.pdf` | 15 | 0/15 | NOT STARTED | SHA-256 target recorded below |
| SRC-092 | `ethical-hacking/Advanced Penetration Testing. Hacking the World’s Most Secure Networks.pdf` | 297 | 0/297 | NOT STARTED | SHA-256 target recorded below |
| SRC-093 | `forensics/A Basic Manual on the Detection And Investigation of the Laundering of Crime Proceeds Using Virtual Currencies.pdf` | 229 | 0/229 | NOT STARTED | SHA-256 target recorded below |
| SRC-094 | `linux/Linux Firewalls.pdf` | 338 | 0/338 | NOT STARTED | SHA-256 target recorded below |
| SRC-095 | `network/Defending Tor from Network Adversaries.pdf` | 17 | 0/17 | NOT STARTED | SHA-256 target recorded below |
| SRC-096 | `web/Anonymous_Webs_of_Trust.pdf` | 31 | 0/31 | NOT STARTED | SHA-256 target recorded below |

## Integrity manifest

| Source ID | Expected SHA-256 (LFS OID) |
|---|---|
| SRC-087 | `1d45e22df27fa62029e3f8d520b054f6c6158a7faa05f83c25b7d57572f1f5a2` |
| SRC-088 | `ddffaf5885836e670f98888b4b2d22ee1791b82cfbb097e98737996f9549ddd6` |
| SRC-089 | `3ebdcf737e96613c9ef3df1dd05b17eab1663a8330406b7ad77ca6fcd3004df9` |
| SRC-090 | `081b10ead13449fa3396b132451fd8f3aaf383e6a07d8ac2b57958c2e61bac4a` |
| SRC-091 | `a7b752429312aaabbd6d672978eefd54920065e262bd7705a9ffa9d963dca4c7` |
| SRC-092 | `aa971f3c1841e3180b2622399a2069ed84b1e59533fde4acc4c592318429b26f` |
| SRC-093 | `d72c7178fd5b6030ee6d6c044d1c97200887db0c76b94a489bf7b4896edc8402` |
| SRC-094 | `3755a77acdb2e37a3bd7c288463808abcc8ac1a832995ae364dbd948b11bc0c4` |
| SRC-095 | `234f7111e6e6083d41b7826e60a3619403297dc1c0f8de4201bf6caee6ffdb8c` |
| SRC-096 | `2ffaacb1e01bf505744da2ee5bca513ca329a389664bfd5cace8c29bdcd8aba2` |

## Completion rule

A source may be marked **COMPLETED** only after the exact PDF has been retrieved, its SHA-256 has matched the manifest, every page has been inspected (including OCR/visual review where text extraction is incomplete), the source-specific extraction has been completed with page-level traceability, and the required independent P2 gate has passed. A sampled page range is not completion. If any page cannot be inspected, the source remains IN PROGRESS or BLOCKED and the gap is recorded.

## Safety and evidence boundaries

- Preserve each source's date, jurisdiction, assumptions, methodology, and limitations.
- Separate direct source statements from analyst interpretation.
- Do not infer content from a filename or title.
- For dual-use offensive material, retain only source-grounded, high-level defensive knowledge; do not reproduce operational exploitation, payload, persistence, evasion, credential theft, or criminal instructions.
- Do not use external cybersecurity knowledge as if it came from these sources.
