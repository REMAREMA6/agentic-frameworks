# Cybersecurity Kit — Source Map

- **Subject:** Cybersecurity Kit Knowledge Base
- **Subject slug:** `cybersecurity-kit`
- **Target repository:** `REMAREMA6/agentic-frameworks`
- **Branch inspected:** `main`
- **Repository tree SHA inspected:** `4f0253903adc7a967904b5a495c7249388958716`
- **Repository default branch:** `main`
- **Inspection date:** 2026-12-07; selective source inspections extended through 2026-12-08
- **P1 status:** Source boundary and catalogue map drafted; P1 gate not yet passed.

## 1. Scope determination

**Reconstruction output location (not source material):** `cybersecurity/mental-model/`. This dedicated directory stores the Source Map, build tracker, and subsequent phase artifacts. It is deliberately separate from the read-only source catalogue at `cybersecurity/intent/knowledge-base/`.

The Cybersecurity Kit's knowledge-base boundary is:

```text
cybersecurity/
└── intent/
    └── knowledge-base/
        ├── .gitattributes
        ├── README.md
        ├── manifest.tsv
        ├── blackhat/
        ├── comptia/
        ├── cryptography/
        ├── cybersecurity/
        ├── darknet/
        ├── ethical-hacking/
        ├── forensics/
        ├── linux/
        ├── network/
        ├── pentesting/
        ├── python/
        └── web/
```

The repository tree shows no separate Cybersecurity application code, runtime, agent prompt, or skill beneath `cybersecurity/`; `cybersecurity/.gitkeep` is only a placeholder. The knowledge-base catalogue is the only substantive material found under the `cybersecurity/` subtree.

**In-scope source material:** the catalogue README, manifest, Git LFS configuration, and the documents enumerated by the manifest.

**Out of scope:** unrelated repository areas such as `decision/`, `developer-workspace/`, `ontology/`, `openspec/`, `tools/`, the separate judge build kits, and `.opencode/` project skills. These may describe the wider Agentic Frameworks environment, but they are not part of the Cybersecurity Kit knowledge-base source boundary identified here.

## 2. Catalogue facts

The knowledge-base README states:

- The catalogue was collected on **2026-12-07**.
- The upstream source is `https://github.com/Mr-Infect/cyber-security-books`, branch `master`.
- The catalogue contains **651 manifest entries**.
- **645** entries have Git LFS object identifiers.
- Declared source-material size is **5,140,895,519 bytes (5.14 GB)**.
- The manifest columns are `category`, `path`, `size_bytes`, and `lfs_oid`.
- The README says the PDF contents are not copied into the Agentic Frameworks Git tree as ordinary files; the catalogue is the collected knowledge-base index, and the workflow is to retrieve only a specific required item from the upstream source.
- The README explicitly says no licence is stated in the upstream source repository.

Manifest-level validation performed during P1:

- 651 rows and 651 unique paths.
- 645 rows have an LFS OID; 6 rows do not.
- 627 distinct LFS OIDs occur among those 645 references (18 references beyond the distinct-OID count).
- The six rows without an LFS OID are `.gitattributes`, `README.md`, and four PDF entries. One of those PDFs, `Office 365 for Healthcare Professionals by Nidhish Dhru (z-lib.org).pdf`, is recorded as zero bytes.
- `.gitattributes` declares `*.pdf filter=lfs diff=lfs merge=lfs -text`.

The manifest's OID and byte-size fields are catalogue metadata; they do not establish that the corresponding PDF content has been downloaded or read.

## 3. Knowledge-area index

The folder labels and filenames below are the repository's own classification signals. The catalogue does not provide formal definitions for these categories. The descriptions below therefore state only the subject area suggested by the category name and representative titles; they are **not** claims about the detailed contents or reasoning of the PDFs.

| Category | Manifest rows | Manifest lines | Catalogue-level indication / examples |
|---|---:|---:|---|
| `(root)` | 2 | 2–3 | Index metadata: `.gitattributes`, `README.md` |
| `blackhat` | 2 | 4–5 | Black Hat Python; Rootkits and Bootkits |
| `comptia` | 2 | 6–7 | CompTIA Pentest+ Study Guide duplicates |
| `cryptography` | 34 | 8–41 | Cryptography, encryption, cryptanalysis, applied cryptography; includes cryptocurrency-related titles |
| `cybersecurity` | 327 | 42–368 | Broad security collection; titles span network security, enterprise security, cyber operations, cybercrime, cryptography, application security, and related subjects |
| `darknet` | 78 | 369–446 | Dark-web/darknet, anonymity, Tor, markets, threat intelligence and related research titles |
| `ethical-hacking` | 42 | 447–488 | Ethical hacking, exploit development, bug hunting, Kali Linux, and penetration-testing titles |
| `forensics` | 11 | 489–499 | Digital forensics, evidence acquisition/recovery, fraud investigation and forensic accounting titles |
| `linux` | 57 | 500–556 | Linux systems, administration, programming, kernel, command line and Linux forensics titles |
| `network` | 51 | 557–607 | Networking, network administration, routing, scanning, network forensics and anonymity-network titles |
| `pentesting` | 3 | 608–610 | Metasploit, Azure application testing, and the Penetration Testing Execution Standard (PTES) |
| `python` | 32 | 611–642 | Python, scripting, automation, data analysis, machine learning and web-development titles; some are general programming material |
| `web` | 10 | 643–652 | Web applications, web tracking, website fingerprinting, social-web data and serverless computing titles |

The category counts sum to 651 because the manifest includes the two root metadata entries. The README's category table uses the same counts.

## 4. Repository and execution context

The target repository's `AGENTS.md` says GitHub is the source of truth, the default branch is `main`, and the local `/home/lordwhitefire/agentic-frameworks` folder is not authoritative and is kept empty. This P1 inspection therefore used the remote GitHub repository.

The inspected repository tree contains separate judge kits at:

- `judge-traceability/`
- `judge-cognitive-content/`
- `judge-domain-relevance/`

Their live judge prompts describe independent single-question evaluations. The Mental Model Agent's gate skill requires each judge to receive only the item/basis and its source pointer, independently, with no other judge's verdict or extractor reasoning. Any disagreement must be surfaced to the user; majority voting is prohibited.

The Mental Model Agent methodology specifies:

- P1 Understand → Source Map
- P2 Extract → Extraction Log, using knowledge audit, decision-point mapping and what-if probing (ACTA/CDM techniques)
- P3 Analyze → Cue/Strategy Model, Decision Model and Judgment Criteria Model
- P4 Represent → Mental Model and Build Report

It also requires every extracted/modelled item to trace to specific source lines, and requires the agent to stop and record a gap rather than invent content when the material does not support an answer.

**Execution limitation:** this ChatGPT session has GitHub read/write tools but does not expose an OpenCode `task`/sub-agent execution interface. The judge kits are present in the repository, but I cannot honestly claim to have spawned their independent live sessions or produced their verdict artifacts here. Therefore the P1 gate is blocked pending execution in the intended OpenCode environment (or an equivalent way to run the three actual judges). No substitute self-verdict is being presented as a judge result.

## 5. Source inventory and inspection status

| Source | Purpose | Knowledge area | Inspected | Extraction status | Notes |
|---|---|---|---|---|---|
| `cybersecurity/intent/knowledge-base/README.md` | Catalogue description, upstream source, category counts, retrieval instructions and licence note | Index / all categories | Yes | Not started | Read in full |
| `cybersecurity/intent/knowledge-base/manifest.tsv` | Per-entry category, path, byte size and LFS OID | Index / all categories | Yes | Not started | All 651 rows parsed for inventory statistics; PDF contents not inspected |
| `cybersecurity/intent/knowledge-base/.gitattributes` | Git LFS tracking rule for PDFs | Index / all categories | Yes | Not started | One line |
| `cybersecurity/intent/knowledge-base/blackhat/*` | Two catalogue-listed documents | blackhat | Partial (2) | Partial extraction | Both selected documents partially inspected; other catalogue entries remain outside the sample |
| `cybersecurity/intent/knowledge-base/comptia/*` | Two catalogue-listed documents | comptia | Partial (1 distinct source) | Partial extraction | CompTIA PenTest+ selected pages read; duplicate OID means the two entries are not two distinct content sources |
| `cybersecurity/intent/knowledge-base/cryptography/*` | 34 catalogue-listed documents | cryptography | Partial (5) | Partial extraction | Five distinct cryptography sources partially inspected; 29 catalogue entries remain outside the sample |
| `cybersecurity/intent/knowledge-base/cybersecurity/*` | 327 catalogue-listed documents | cybersecurity | Partial (23) | Partial extraction | Twenty-three selected sources partially inspected; 304 catalogue entries remain outside the sample |
| `cybersecurity/intent/knowledge-base/darknet/*` | 78 catalogue-listed documents | darknet | Partial (8) | Partial extraction | Eight selected sources partially inspected; 70 catalogue entries remain outside the sample |
| `cybersecurity/intent/knowledge-base/ethical-hacking/*` | 42 catalogue-listed documents | ethical-hacking | Partial (4) | Partial extraction | Four selected sources partially inspected; 38 catalogue entries remain outside the sample |
| `cybersecurity/intent/knowledge-base/forensics/*` | 11 catalogue-listed documents | forensics | Partial (8) | Partial extraction | Eight selected sources partially inspected; 3 catalogue entries remain outside the sample |
| `cybersecurity/intent/knowledge-base/linux/*` | 57 catalogue-listed documents | linux | Partial (4) | Partial extraction | Four selected sources partially inspected; 53 catalogue entries remain outside the sample |
| `cybersecurity/intent/knowledge-base/network/*` | 51 catalogue-listed documents | network | Partial (7) | Partial extraction | Seven selected sources partially inspected; 44 catalogue entries remain outside the sample |
| `cybersecurity/intent/knowledge-base/pentesting/*` | 3 catalogue-listed documents | pentesting | Partial (2) | Partial extraction | Two selected sources partially inspected; one catalogue entry remains outside the sample |
| `cybersecurity/intent/knowledge-base/python/*` | 32 catalogue-listed documents | python | No | Not started | No source from this category has yet been partially inspected; relevance must be established from contents, not filenames alone |
| `cybersecurity/intent/knowledge-base/web/*` | 10 catalogue-listed documents | web | Partial (5) | Partial extraction | Five selected sources partially inspected; 5 catalogue entries remain outside the sample |

The manifest is the exhaustive file-level inventory for the 651 entries. The table above groups PDF entries by category to avoid duplicating the manifest's complete path list.

## 6. Source access and retrieval constraints

1. The knowledge-base README directs the reader to use `manifest.tsv` to identify a needed item, then retrieve only that item from the upstream repository.
2. The README declares 5.14 GB total material and states that PDF contents are not copied into the target repository's ordinary Git content.
3. GitHub's connected fetch capability used in this session returns UTF-8 text and does not support binary PDF downloads. PDF content therefore has not been inspected in P1.
4. The upstream repository README states that no licence is stated. This is a source-use constraint to resolve before bulk retrieval or redistribution; do not assume permission.
5. Catalogue metadata has duplicates and anomalies: 18 repeated LFS references beyond the number of distinct OIDs, two CompTIA entries with the same OID, four PDFs without OIDs, and one zero-byte PDF entry. These should be reconciled against upstream files before extraction.

## 7. Initial structural observations (not yet knowledge claims)

- The catalogue is heterogeneous: category names and titles indicate a mixture of textbooks, certification guides, standards/procedure documents, research papers, incident/case studies, tool guides, and general computing/programming references.
- The `cybersecurity` folder is the largest bucket (327/651 manifest entries); its breadth means its name cannot be treated as a precise topic boundary.
- Several topics recur across category folders, such as cryptography in both `cryptography/` and `cybersecurity/`, Linux in `linux/` and `ethical-hacking/`, and Tor/anonymity-related work in `darknet/`, `network/`, and `ethical-hacking/`. These are catalogue-level cross-listing signals only. Actual conceptual relationships must be established from document contents in P2/P3.
- The README describes the collection as an index for a cybersecurity agent, but no Cybersecurity agent prompt, skills, task instructions, or explicit agent-to-document routing rules were found under `cybersecurity/` in the inspected tree. Agent-application behaviour is therefore not established by the current P1 sources.

## 8. P1 unresolved questions and gaps

1. **PDF access:** How will selected upstream PDFs be retrieved and made available for content inspection without attempting an indiscriminate 5.14 GB download?
2. **Upstream availability:** Do all manifest paths still exist on `Mr-Infect/cyber-security-books` at `master`, and do their sizes/OIDs match the catalogue?
3. **Licensing:** What permissions, if any, govern retrieval, analysis, retention and redistribution? The catalogue README says no licence is stated.
4. **Zero-byte item:** Is the Office 365 PDF an empty source, a catalogue error, or an upstream retrieval issue?
5. **Non-LFS PDFs:** Why are four PDF entries recorded without an LFS OID despite the `.gitattributes` PDF LFS rule?
6. **Agent integration:** Where is the Cybersecurity agent definition or runtime that consumes this catalogue, if it exists outside the `cybersecurity/` subtree or in a separate runtime installation?
7. **Taxonomy:** Are category labels intended as exclusive buckets, rough filing locations, or functional knowledge domains? The README does not define this.

## 9. P1 completion assessment

**Source boundary:** identified at repository-tree level.

**Catalogue structure:** mapped and manifest counts verified.

**Document-level understanding:** not yet established; no PDF content was read.

**P1 gate:** **BLOCKED / NOT PASSED**. The Source Map is a P1 working artifact, not a validated phase output, until the three independent judges have evaluated it using their actual protocol.

**Next action:** run the P1 Source Map through the three independent judge agents in the intended OpenCode environment, passing each only the declared basis/work and source pointers required by the gate skill. Resolve any disagreement with the user. Do not begin P2 until the gate passes.

## 10. Source references

- Target repository: https://github.com/REMAREMA6/agentic-frameworks
- Knowledge-base README: https://github.com/REMAREMA6/agentic-frameworks/blob/main/cybersecurity/intent/knowledge-base/README.md (lines 1–18)
- Knowledge-base manifest: https://github.com/REMAREMA6/agentic-frameworks/blob/main/cybersecurity/intent/knowledge-base/manifest.tsv (lines 1–652)
- Git LFS attributes: https://github.com/REMAREMA6/agentic-frameworks/blob/main/cybersecurity/intent/knowledge-base/.gitattributes (line 1)
- Target repository instructions: https://github.com/REMAREMA6/agentic-frameworks/blob/main/AGENTS.md
- Mental Model Agent identity: https://github.com/REMAREMA6/mental-model-agent/blob/main/payload/agent/mental-model-agent.md
- Mental Model Agent gate skill: https://github.com/REMAREMA6/mental-model-agent/blob/main/payload/skills/mental-model-gates/SKILL.md
- Mental Model Agent README: https://github.com/REMAREMA6/mental-model-agent/blob/main/README.md
- Judge definitions: `judge-traceability/live-global/agent/judge-traceability.md`, `judge-cognitive-content/live-global/agent/judge-cognitive-content.md`, and `judge-domain-relevance/live-global/agent/judge-domain-relevance.md` in the target repository.


## 11. P2 content inspection update — Batch 05 (2026-12-08)

The P1 statements above are preserved as a historical record of what was known at P1 completion. Subsequent P2 work has now retrieved and partially inspected ten additional PDFs.

- Actions run: [47986480743](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47986480743); validate and inspect jobs passed.
- Ten additional PDF files were retrieved from the upstream catalogue, verified against the manifest SHA-256 values, and inspected using selected page ranges.
- The ten sources cover penetration testing, 5G security and orchestration, enterprise network/security management, rootkit/bootkit and firmware forensics, Azure application security, Android application security, cryptography/TLS, Nmap host discovery, enterprise web application security, and cloud VPS forensics.
- The content-derived notes and page-level evidence are in [P2-EXTRACTION-BATCH-05.md](P2-EXTRACTION-BATCH-05.md), with records EX-041–EX-063.
- Across the original sample and Batch 05, fifteen PDFs have now been partially inspected. None of the fifteen has been read cover to cover.
- The original P2 judge PASS applies only to the first five PDFs and EX-001–EX-040. Batch 05 remains pending independent P2 validation.
- The upstream catalogue remains read-only. Only derived summaries and page references are retained in the target repository. Licensing uncertainty remains unresolved.

This update establishes actual document-level understanding for the selected pages only. It does not establish that the ten books, their full subject areas, or the 651-entry catalogue have been comprehensively reconstructed.


## 12. Expanded P2/P3/P4 sample gates (2026-12-08)

The fifteen-PDF / 63-record sample has now passed all three independent gates:
- P2 extraction: run 47987453014 — Traceability, Cognitive Content and Domain Relevance PASS.
- P3 analysis: run 47987961850 — Traceability, Cognitive Content and Domain Relevance PASS.
- P4 representation: run 47988447622 — Traceability, Cognitive Content and Domain Relevance PASS.

These gates validate only the declared sample. The 651-entry source catalogue still has 636 entries outside the current inspection sample. The original P1 Source Map verdict remains unchanged: the user explicitly admitted it into P2 after the P1 Cognitive Content FAIL. The source catalogue remains read-only and upstream licensing remains unresolved.


## 13. Batch 06 source coverage and integrity update (2026-12-08)

Ten more PDFs have been retrieved and hash-verified in Actions run [47989177761](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47989177761). Their page-bounded extraction records EX-064–EX-085 are in [P2-EXTRACTION-BATCH-06.md](P2-EXTRACTION-BATCH-06.md).

Newly inspected areas include dark-web investigative evidence quality, passive darknet intelligence, zero-trust identity/policy, cloud shared responsibility and asset governance, cloud incident telemetry, secure code review, web authentication/CSRF/transport security, and historical breach-pattern analysis.

Three candidate source objects were excluded because the retrieved bytes did not match the catalogue's Git LFS digests. Their expected digests were preserved; no re-baselining occurred. The Linux security cookbook pages inspected in this batch were front matter/contents only, and the Virtual WiFi paper pages did not establish a security model. These gaps remain explicit.

Across the original sample and Batches 05–06, twenty-five PDFs have been partially inspected and 85 extraction records drafted. The first fifteen PDFs / 63 records passed P2, P3 and P4 gates; Batch 06 still requires a fresh P2 gate. The remaining 626 catalogue entries are outside the current inspection sample.


## 14. Batch 06 P2 gate result (2026-12-08)

The expanded twenty-five-PDF / 85-record P2 basis passed the independent three-judge gate in run [47990159815](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47990159815): Traceability PASS, Cognitive Content PASS and Domain Relevance PASS. No judges were missing; majority voting was prohibited.

Across the original sample and Batches 05–06, twenty-five PDFs have been partially inspected. The P2 records EX-001–EX-085 are accepted for P3 analysis. This does not validate uninspected pages, the full 651-entry catalogue, or the three candidate PDFs excluded for LFS integrity mismatch. The remaining 626 catalogue entries are outside the current sample.


## 15. New Execution Batch 2 / repository Batch 11 source inspection (2026-12-08)

Ten new catalogue PDFs were retrieved and SHA-256-verified in Actions run [48013243694](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48013243694). Their page-indexed text was inspected from one-day artifact `cybersecurity-kb-inspection-batch-07`, ID `16146985960`. The new working extraction is [P2-EXTRACTION-BATCH-11.md](P2-EXTRACTION-BATCH-11.md), records EX-153–EX-180.

| Source | Category | Inspected PDF pages | Extraction records | Content focus |
|---|---|---|---|---|
| SRC-097 — A Study of Network Security Systems | cybersecurity | 1–10 | EX-153–EX-154 | Firewall policy complexity, throughput and inspection availability |
| SRC-098 — Assessing and Mitigating Impact of Time Delay Attack against Cyber-Physical Systems | cybersecurity | 1–12 | EX-155–EX-158 | Delayed control data, stability/safety and mitigation trade-offs |
| SRC-099 — An Advanced Introduction to GnuPG | cybersecurity | 1–28, 100–112 | EX-159–EX-162 | Encryption, authentication, key verification and threat-model-sensitive UX |
| SRC-100 — Analyzing China’s Blocking of Unpublished Tor Bridges | darknet | 1–7 | EX-163–EX-164 | Censorship measurement and bridge reachability |
| SRC-101 — DPSelect | darknet | 1–19 | EX-165–EX-167 | Differential privacy, guard selection and worst-case leakage |
| SRC-102 — SSD Forensics 2014 | forensics | 1–19 | EX-168–EX-170 | TRIM, garbage collection and acquisition limitations |
| SRC-103 — Linux iptables Pocket Reference | linux | 1–35, 51–63 | EX-171–EX-173 | Netfilter, packet flow, rule order and connection tracking |
| SRC-104 — Application-Layer Routing Attacks on Tor | network | 1–2 | EX-174–EX-175 | Preliminary application-layer routing threat concept |
| SRC-105 — RBP website fingerprinting obfuscation method | web | 1–15 | EX-176–EX-178 | Encrypted traffic metadata, defense and overhead evaluation |
| SRC-106 — Side Channel Cryptanalysis of Product Ciphers | cryptography | 1–15 | EX-179–EX-180 | Implementation leakage and cryptographic assurance |

**Working sample:** 71 of 649 catalogue PDFs have now been partially inspected; 578 PDFs remain outside the sample. This is not a full-catalogue reconstruction. The P2 gate for EX-153–EX-180 passed unanimously in run 48015337676. P2 and P3 are accepted for 71 PDFs / EX-001–EX-180 (P3 run 48016252720); P4 remains accepted only for 61 PDFs / EX-001–EX-152 until its fresh gate passes. No PDF has been read cover to cover. Licensing and current operational validation remain unresolved.


## 16. Batch 11 P2 gate result (2026-12-08)

The independent P2 gate passed unanimously in run [48015337676](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48015337676): Traceability PASS, Cognitive Content PASS and Domain Relevance PASS. No judges were missing; majority voting was prohibited. The accepted P2 basis is now 71 partially inspected PDFs / EX-001–EX-180. P3 and P4 remain accepted only for 61 PDFs / EX-001–EX-152 until their expanded-basis gates pass.


## 17. Batch 11 P3 gate result (2026-12-08)

The independent P3 gate passed unanimously in run [48016252720](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48016252720): Traceability PASS, Cognitive Content PASS and Domain Relevance PASS. No judges were missing; majority voting was prohibited. P3 is accepted for 71 partially inspected PDFs / EX-001–EX-180. P4 is accepted for 71 PDFs / EX-001–EX-180 in final corrected run 48017948361.


## 18. Batch 11 P4 gate result — final corrected (2026-12-08)

The corrected P4 representation passed unanimously in run [48017948361](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/48017948361): Traceability PASS, Cognitive Content PASS and Domain Relevance PASS. No judges were missing; majority voting was prohibited. P4 is accepted for 71 partially inspected PDFs / EX-001–EX-180. The first Batch 11 P4 PASS in run 48017363783 was superseded after removal of duplicate domain-summary entries; the corrected model was independently revalidated. New Execution Batch 2 / repository Batch 11 is complete for the inspected sample.
