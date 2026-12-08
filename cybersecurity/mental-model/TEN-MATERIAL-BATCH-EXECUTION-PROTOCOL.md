# CYBERSECURITY KIT — TEN-MATERIAL BATCH EXECUTION PROTOCOL

> **AUTHORITATIVE EXECUTION CHECKPOINT — 2026-12-08 CORRECTION**
> Current execution: **2 completed batches; 10 materials in each; 20 materials total. All 20 materials were partially page-inspected only.** A completed batch means its workflow and phase gates passed for the sampled evidence; it does not mean its PDFs were fully inspected or read cover to cover. The 71-PDF figure is the cumulative repository sample (51 earlier partial inspections + 20 current-execution partial inspections), not the number processed in this execution. Batch 1 and Batch 2 must have distinct Mental Model outputs. The present cumulative P4 extension must not be represented as two independent models; model separation and the discard of the derivative/incorrect model remain pending explicit identification.

**Project:** Cybersecurity Kit Mental Model Reconstruction  
**Repository:** `REMAREMA6/agentic-frameworks`  
**Branch:** `main`  
**Source catalogue:** `cybersecurity/intent/knowledge-base/manifest.tsv`  
**Output directory:** `cybersecurity/mental-model/`  
**Adopted:** 2026-12-08

## 1. Purpose

Process the remaining Cybersecurity Kit source catalogue in small, complete, auditable batches. A batch must be completed end to end before the next batch begins. The purpose is to avoid partial work being mistaken for completion, repeated work, lost checkpoints, or unnecessary session interruptions.

## 2. Catalogue and current progress

The manifest contains 651 entries: two root metadata files and 649 PDF catalogue entries. It records exact source paths, byte sizes and LFS object identifiers.

The current accepted working basis is:
- 71 PDFs partially inspected.
- 180 page-traceable P2 extraction records (EX-001–EX-180).
- P2 gate PASS: run `48015337676`.
- P3 gate PASS for the 71-PDF / 180-record basis: run `48016252720`.
- Final corrected P4 gate PASS for the 71-PDF / 180-record basis: run `48017948361`.
- P1 was admitted into P2 by the user's explicit decision after a mixed judge result; its original disagreement remains in the audit record.
- These passes validate the sampled evidence only; they do not establish complete coverage of the 649-PDF catalogue.

The earlier 25-PDF / 85-record and 51-PDF / 129-record checkpoints are historical and have been superseded by the accepted 71-PDF / 180-record basis. Do not restart from the first catalogue entry or repeat already inspected sources.

Seventy-one of 649 PDFs are partially inspected. The remaining 578 PDFs require further source selection and inspection. Some candidates previously attempted failed LFS integrity checks and remain excluded until upstream objects are repaired; never silently re-baseline their expected hashes.

## 3. Permanent batch size

The user has selected **10 new catalogue PDF materials per processing batch**.

- Ten is the execution batch size, regardless of any earlier 25-material grouping or reporting checkpoint.
- A batch consists of ten new, distinct source paths not already partially inspected.
- Do not count root metadata files as PDF materials.
- Do not count duplicate paths sharing an identical LFS OID as distinct content for retrieval. Keep their catalogue entries visible and document duplicate identity.
- Do not repeat previously inspected or integrity-rejected sources unless a specific, documented reason justifies rechecking them.
- If a selected source fails LFS integrity verification, reject it without changing the expected OID and replace it with another eligible source. Keep the batch open until ten valid sources have been processed or a genuine blocker requires user input.

## 4. What makes a batch complete

A batch is complete only after all ten materials have gone through every applicable step:

1. **Select:** choose ten previously uninspected, distinct source PDFs. Record manifest line, category, exact path, declared byte size and LFS OID.
2. **Justify:** state why the source is useful to the current knowledge coverage. Use category and title only as provisional selection signals, not as evidence of contents.
3. **Retrieve:** use the verified selective Git LFS method. Check out upstream with LFS disabled and retrieve only the selected paths. Never download the entire 5.14 GB collection.
4. **Verify:** require non-empty bytes, a valid PDF signature, page-count detection and SHA-256 equality with the manifest LFS OID. A mismatch is a hard exclusion; never change the expected digest to fit retrieved bytes.
5. **Inspect:** read the actual page-indexed text. A title, filename, successful download, LFS pointer or extraction metadata does not mean the source has been inspected.
6. **Extract:** apply the existing Mental Model Agent knowledge-audit, decision-point mapping and what-if probing (ACTA/CDM) methods. Preserve exact page references. Separate source statements from interpretation, probes and cross-source synthesis.
7. **Analyze:** identify supported concepts, principles, procedures, cues, decisions, judgment criteria, trade-offs, dependencies, exceptions, failure signals and reasoning patterns. Do not force unrelated source domains into one universal process.
8. **Record:** update the P2 Extraction Log and a batch-specific report. Record partial page coverage, uncertainty, source date, copyright/licensing notices, integrity failures and limitations.
9. **Validate P2:** submit the expanded extraction basis to all three independent judges. Preserve each verdict and reason. Missing/invalid results block the gate; disagreements require the user's decision; no majority voting.
10. **Extend and validate P3:** update the Cue/Strategy, Decision and Judgment Criteria models only from accepted P2 evidence, then run the independent P3 gate.
11. **Extend and validate P4:** update the Mental Model and Build Report from the accepted P3 basis, then run the independent P4 gate.
12. **Checkpoint:** save all artifacts, verify their repository paths, update the build tracker and record the exact next action. Only then may the next ten-material batch begin.

The ten-material batch is not complete merely because ten retrieval attempts ran, ten PDFs were downloaded, or a P2 extraction draft exists. The batch is complete after P2, P3 and P4 have been extended and their required gates have passed for the expanded evidence basis.

## 5. Historical first batch under this protocol — repository Batch 10 (New Execution Batch 1)

Repository Batch 10 was the first ten-material batch executed under this protocol, and is **New Execution Batch 1**. It extended the accepted sample from 51 to 61 PDFs. It is not a restart of the original catalogue. The selected sources span cryptography, cybersecurity, darknet traffic analysis, ethical-testing context, financial-crime forensics, Linux, networking and web trust. Selection rationale is provisional and must be confirmed or revised after reading actual contents.

| Slot | Manifest line | Category | Exact source path | Manifest LFS OID |
|---:|---:|---|---|---|
| 01 | 10 | cryptography | `cryptography/A Introduction to Modern Cryptography.pdf` | `1d45e22df27fa62029e3f8d520b054f6c6158a7faa05f83c25b7d57572f1f5a2` |
| 02 | 40 | cryptography | `cryptography/Understanding Cryptography.pdf` | `ddffaf5885836e670f98888b4b2d22ee1791b82cfbb097e98737996f9549ddd6` |
| 03 | 42 | cybersecurity | `cybersecurity/2021-12-08-Legal-Loopholes-and-Data-for-Dollars-Report-final.pdf` | `3ebdcf737e96613c9ef3df1dd05b17eab1663a8330406b7ad77ca6fcd3004df9` |
| 04 | 46 | cybersecurity | `cybersecurity/A Dynamic Threshold Decryption Scheme Using Bilinear Pairings.pdf` | `081b10ead13449fa3396b132451fd8f3aaf383e6a07d8ac2b57958c2e61bac4a` |
| 05 | 371 | darknet | `darknet/A Model for Detecting Tor Encrypted Traffic using Supervised Machine Learning.pdf` | `a7b752429312aaabbd6d672978eefd54920065e262bd7705a9ffa9d963dca4c7` |
| 06 | 449 | ethical-hacking | `ethical-hacking/Advanced Penetration Testing. Hacking the World’s Most Secure Networks.pdf` | `aa971f3c1841e3180b2622399a2069ed84b1e59533fde4acc4c592318429b26f` |
| 07 | 491 | forensics | `forensics/A Basic Manual on the Detection And Investigation of the Laundering of Crime Proceeds Using Virtual Currencies.pdf` | `d72c7178fd5b6030ee6d6c044d1c97200887db0c76b94a489bf7b4896edc8402` |
| 08 | 524 | linux | `linux/Linux Firewalls.pdf` | `3755a77acdb2e37a3bd7c288463808abcc8ac1a832995ae364dbd948b11bc0c4` |
| 09 | 567 | network | `network/Defending Tor from Network Adversaries.pdf` | `234f7111e6e6083d41b7826e60a3619403297dc1c0f8de4201bf6caee6ffdb8c` |
| 10 | 643 | web | `web/Anonymous_Webs_of_Trust.pdf` | `2ffaacb1e01bf505744da2ee5bca513ca329a389664bfd5cace8c29bdcd8aba2` |

Batch 10 retrieval request: `cybersecurity/mental-model/retrieval-requests/inspection-batch-06.json`. The initially selected smart-contract source at manifest line 47 failed SHA-256 verification in run `48005715369` (retrieved `97a127a13a066eaf9e5bef21f286c88fd95592f9b3d785be86fc1b5e5ef50430`, expected `2e130343aba35e1d6885dcd86d8490bbbc07f776a34ef4b045e8787de592dc46`) and is excluded without re-baselining. The replacement at manifest line 46 is now selected. A second candidate, `linux/A cryptographic file system for unix.pdf` (manifest line 500), was followed by an inspection-job failure in run `48005841367`; no artifact or verified inspection result was produced. It is excluded pending separate diagnosis and is not classified as an LFS mismatch. The current Linux replacement is `linux/Linux Firewalls.pdf` at manifest line 524. The previously retrieved `network/A Practical Guide to Advanced Networking.pdf` (line 558) was excluded from the cybersecurity evidence set because the inspected pages did not contain substantive security reasoning; its listed Network Security chapter was not inspected. It remains a catalogue source for later targeted review. It is replaced by `network/Defending Tor from Network Adversaries.pdf` at manifest line 567.

Safety and interpretation boundary: for ethical-hacking, darknet and financial-crime materials, extract defensive, authorized, analytical, forensic and governance knowledge only. Do not reproduce operational instructions for unauthorized access, credential theft, malware deployment, persistence, evasion, exploitation or criminal activity. Preserve the source's actual context and limitations.

## 6. Batch register and status

Maintain one row per material, with these fields:
- Batch number and slot (01–10).
- Exact manifest line, category, source path, byte size and LFS OID.
- Selection rationale.
- Retrieval result and verified SHA-256.
- PDF page count and inspected page ranges.
- Extraction record IDs and exact page references.
- P2, P3 and P4 judge run IDs and individual verdicts.
- Artifact paths, unresolved issues and status.

Use explicit statuses: NOT STARTED, IN PROGRESS, VERIFIED, COMPLETED, BLOCKED, or USER_DECISION_REQUIRED. Do not mark a phase or batch complete until its required work and gate have passed.

## 7. Stop and resume

Do not stop merely because ten materials have been reached. Continue through retrieval, verification, inspection, extraction, analysis, phase gates, artifact saving and tracker updates until the batch is complete.

Stop and ask the user only when a genuine decision or permission is required, such as:
- A judge disagreement that the methodology assigns to the user.
- A licensing/rights decision that cannot be resolved from the source.
- An authorization or access requirement not available to the agent.
- An unresolved source ambiguity that materially changes the work and cannot be established from evidence.

Before any necessary pause, save work and record the exact material slot, phase, gate, artifacts, blockers and next action. On resume, verify the recorded state and continue from the first unfinished step. Do not repeat completed work.

## 8. Source integrity

- The upstream source catalogue is read-only.
- Retrieve only selected PDFs through selective Git LFS.
- Verify every PDF before inspection.
- Preserve exact source paths and page references.
- Do not publish original PDFs or full-book text as repository files or public workflow artifacts.
- The upstream catalogue README does not state a licence. Do not assume redistribution rights.
- Keep judge inputs independent; never expose credentials in logs or artifacts.
- Never claim a retrieval, inspection, extraction, judge execution or gate pass unless verified.

## 9. Immediate execution checkpoint

Current accepted basis: 71 partially inspected PDFs / EX-001–EX-180. P2, P3 and final corrected P4 gates all pass for this basis.

Execution numbering is independent of historical repository numbering:
- **New Execution Batch 1 = repository Batch 10 — COMPLETED.**
- **New Execution Batch 2 = repository Batch 11 — COMPLETED.**
- The next future unit after this one will be New Execution Batch 3 = repository Batch 12.

New Execution Batch 2 / repository Batch 11 is complete. Its ten sources, retrieval request, page-indexed extraction, 28 P2 records and P2/P3/final corrected P4 gates are recorded in `P2-EXTRACTION-BATCH-11.md`, `P2-GATE-REPORT-BATCH-11.md`, `P3-GATE-REPORT-BATCH-11.md` and `P4-GATE-REPORT-BATCH-11.md`. The final corrected P4 run is `48017948361`.


## Final repository Batch 10 checkpoint — 2026-12-08

- Ten-material protocol documented and committed to `main`.
- Batch 10: ten new, SHA-256-verified PDFs; 23 page-traceable P2 records EX-130–EX-152.
- P2 gate: PASS, run `48008154340`.
- P3 gate: PASS, run `48009075596`.
- Final corrected P4 gate: PASS, run `48010304648`.
- All three independent judges passed in each phase; no missing judges; majority voting prohibited.
- Accepted working sample after Batch 10: 61 partially inspected PDFs / EX-001–EX-152.
- Remaining catalogue at that historical checkpoint: 588 PDF entries outside the partial-inspection sample.
- Batch 10 status: **COMPLETED**. This checkpoint predates the user's instruction to start Batch 11.


## 10. Execution numbering and audit mapping

The user requested straightforward numbering for work performed under this ten-material protocol. Preserve existing repository batch names and historical records, but report execution progress using the following mapping:

| New execution number | Historical repository batch | Status |
|---:|---:|---|
| Batch 1 | Batch 10 | COMPLETED — P2/P3/P4 gates PASS |
| Batch 2 | Batch 11 | COMPLETED — P2/P3/final corrected P4 gates PASS for 71 PDFs / EX-001–EX-180 |
| Batch 3 | Batch 12 | NEXT — not started |

Do not describe repository Batches 01–09 as completed ten-material execution batches under this protocol. They are historical extraction groupings. Do not renumber or rewrite their audit records.


## 11. Final New Execution Batch 2 checkpoint — 2026-12-08

- New Execution Batch 2 maps to historical repository Batch 11.
- Ten new PDFs retrieved and verified in Actions run `48013243694`; 10/10 manifest SHA-256 checks passed.
- P2: PASS, run `48015337676`; 28 new records EX-153–EX-180 accepted.
- P3: PASS, run `48016252720`; models extended with CS-58–CS-69, D-75–D-85 and JC-74–JC-84.
- P4: PASS, final corrected run `48017948361`; 70 cognitive demands and 69 branches (67 source-specific plus two cross-source synthesis branches).
- The first Batch 11 P4 PASS in run `48017363783` was superseded after duplicate domain-summary entries were removed and the corrected model was independently revalidated.
- All final gates had Traceability PASS, Cognitive Content PASS and Domain Relevance PASS; no missing judges; majority voting prohibited.
- New Execution Batch 2 / repository Batch 11: **COMPLETED**.
- Accepted sample: 71 of 649 PDFs partially inspected; 578 remain outside the sample. No PDF was read cover to cover.
- Next execution unit: New Execution Batch 3 / repository Batch 12. Do not start it until the user asks to continue.
