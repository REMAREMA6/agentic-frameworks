# CYBERSECURITY KIT — TEN-MATERIAL BATCH EXECUTION PROTOCOL

**Project:** Cybersecurity Kit Mental Model Reconstruction  
**Repository:** `REMAREMA6/agentic-frameworks`  
**Branch:** `cybersecurity-mental-model-p1`  
**Source catalogue:** `cybersecurity/intent/knowledge-base/manifest.tsv`  
**Output directory:** `cybersecurity/mental-model/`  
**Adopted:** 2026-12-08

## 1. Purpose

Process the Cybersecurity Kit's catalogue in small, complete, auditable batches so work can continue without repeatedly stopping, losing position, or redoing completed material.

## 2. Catalogue count and batch size

The repository manifest contains **651 entries**. This count includes two root metadata files (`.gitattributes` and `README.md`) and 649 PDF catalogue entries. The source tracker also records 645 LFS references, six entries without LFS OIDs, and 627 distinct LFS OIDs.

The user has selected **10 catalogue materials per processing batch**. This is the execution batch size regardless of any larger grouping or display grouping used elsewhere. A reference to 25-material groups does not override the ten-material execution rule. The current manifest and tracker do not establish a separate 25-material processing unit.

Plan on 65 full batches of 10 PDF catalogue entries and a final partial batch of 9 PDF entries, if the 649 PDF entries remain the confirmed scope. Do not count the two root metadata files as PDF materials. Recalculate if source inventory validation changes the count.

## 3. Batch completion definition

A batch is not complete until every catalogue entry assigned to it has passed all applicable steps:

1. Identify the exact entries and record their manifest line numbers, category, path, size, and LFS OID.
2. Resolve duplicate OIDs and missing/invalid catalogue metadata without silently dropping entries. If two paths share one OID, retrieve the object once where appropriate, inspect it once, and record both catalogue references and the duplicate relationship.
3. Retrieve only the selected source PDFs from the upstream repository using the verified selective Git LFS method. Never download the entire 5.14 GB collection.
4. Verify each retrieved object: non-empty file, PDF identification/header, and SHA-256 matching the manifest LFS OID where one is declared.
5. Inspect the actual document contents. A filename, catalogue title, LFS pointer, or successful download is not evidence that the PDF has been read.
6. Extract only source-supported knowledge, preserving page numbers and exact evidence. Separate source text, interpretation, and uncertainty.
7. Capture relevant concepts, principles, procedures, decision points, judgment criteria, reasoning patterns, dependencies, and agent-application claims only where the material supports them.
8. Record contradictions, inaccessible pages, extraction failures, licensing concerns, duplicate content, and knowledge gaps.
9. Complete the applicable Mental Model Agent knowledge elicitation work and prepare the phase output for its required gate. Do not replace the existing methodology with a batch-specific shortcut.
10. Run the required independent judges through the established GitHub Actions runner. Preserve each judge's independent verdict and explanation plus the consolidated gate report. No majority voting.
11. Save artifacts, update the batch register and build tracker, and verify saved locations before declaring the batch complete.

A batch with an inaccessible, invalid, unreadable, or unresolved material remains IN PROGRESS or BLOCKED. Do not claim all ten are complete merely because ten retrieval attempts were made.

## 4. Phase-gate dependency

Batching changes the size and checkpoint cadence of the work; it does not change the Mental Model Agent methodology or phase gates.

- P1 — Understand must pass its required independent gate before P2 begins.
- P2 — Extract processes approved source materials in batches of ten. The P2 Extraction Log must preserve per-material and page-level traceability. The applicable phase gate must pass before P3.
- P3 — Analyze uses validated extraction evidence and retains source traceability. Its gate must pass before P4.
- P4 — Represent assembles the knowledge architecture and final Mental Model. Final validation remains mandatory.

**Current checkpoint (2026-12-08): P1 is IN PROGRESS; its validation gate is BLOCKED. P2 is NOT STARTED.** Therefore, the first ten-PDF batch is reserved but must not begin until P1 passes. The immediate prerequisite is a real P1 Source Map evaluation by all three independent judges.

## 5. First batch selection rule

After P1 passes, select the first ten PDF catalogue entries in manifest order, excluding the two root metadata rows. Record the exact ten manifest lines and paths in the batch register before retrieval.

The current manifest's first ten PDF entries include two CompTIA catalogue paths with the same LFS OID. Do not silently count them as unrelated content: retain both catalogue entries in the register, note their shared object identity, and avoid downloading identical bytes twice. Whether the duplicate path represents an intentional duplicate or a catalogue anomaly must remain explicit.

## 6. Batch register

Maintain one row per material entry with these fields:

| Field | Required record |
|---|---|
| Batch | Stable batch number, e.g. B001 |
| Material slot | 01–10 |
| Manifest line | Exact line number |
| Category | Exact manifest category |
| Source path | Exact upstream-relative path |
| Size | Manifest byte count |
| LFS OID | Exact OID or explicit missing value |
| Retrieval | NOT STARTED / IN PROGRESS / VERIFIED / BLOCKED |
| Inspection | NOT STARTED / IN PROGRESS / COMPLETED |
| Extraction | NOT STARTED / IN PROGRESS / COMPLETED |
| Evidence | Exact page references and extraction artifact |
| Judge gate | NOT RUN / PASS / FAIL / USER_DECISION_REQUIRED / BLOCKED |
| Notes | Duplicate, anomaly, uncertainty, or blocker |

Use a batch summary with the count completed, blocked, and remaining. Keep a session log and exact next action.

## 7. Stop/resume rule

Do not stop merely because ten materials have been reached. Continue through retrieval, inspection, extraction, validation, artifact saving, and tracker update until the batch is complete.

If a genuine blocker requires user input (for example, a judge disagreement, missing credential/permission, source ambiguity that cannot be resolved from evidence, or licensing decision), stop at that exact point and ask one focused question. Do not invent a workaround or mark unfinished work complete.

Before any planned session boundary, save the work and update the tracker with the exact material slot, phase, gate, artifacts, blockers, and next action. On resume, verify the recorded state and continue from the first unfinished step.

## 8. Source integrity and safety

- Treat the source knowledge base as read-only.
- Do not modify, rename, delete, or reorganize source materials.
- Retrieve only selected PDFs via Git LFS selective include.
- Verify actual PDF bytes before reading.
- Preserve original source paths and page-level references.
- Do not publish full-book text or original PDFs as public artifacts.
- The upstream repository has no declared licence in its README; do not assume redistribution rights.
- Keep judge inputs independent and credentials out of logs/artifacts.
- Never claim a retrieval, inspection, extraction, judge run, or gate pass that has not been verified.

## 9. Current first action

Complete and verify the P1 Source Map gate using the three independent GitHub Actions judges. The workflow and runner are present on the default branch, but a real live execution and valid judge artifacts must be confirmed. Only after a unanimous valid P1 PASS may B001 begin.
