# google-movies-tv-qc-standards — a real platform's QC gate: named statuses, named issue codes, and re-delivery routing (review-stage orchestration — Gap 21)

- **Source:** Google, "Quality Control (QC) Standards" — Movies and TV Partner Help, support.google.com/moviestvpartners/answer/3563573.
- **Captured from:** https://support.google.com/moviestvpartners/answer/3563573 — full page, fetched directly and verbatim.
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — official platform documentation published by Google for its movie/TV partner program; full page captured verbatim.

**Capture note:** Direct webfetch of the official help page, full body. Legitimacy flag: platform documentation (primary for how a major VOD pipeline runs its QC gate).

---

## 1. What it says (verbatim excerpts)

> "After a movie or TV episode has passed through the ingestion process, there's one last check before it can go live: quality control. Our QC team checks each file to make sure that it meets our quality standards from a technical and content policy point of view."

> "Regularly check if any of your files have a status of 'FAILED' or 'REJECTED' so you can address any problems quickly. Reach out to your PPH and work with them on re-delivering the corrected files."

> "QC checks for the following standards, the majority of which would prevent a title from publishing. Some more minor issues may be resolved via the appropriate channels of communication with your Partner Operations Contact."

> "Not all rejections will block publishing. Some content will be flagged for minor issues that Google would ideally like to resolve, but which are not critical. These will be marked as 'non-critical rejection' on the portal."

> "A note on content quality: Convert assets from the highest quality master possible. Ask your PPH to test your existing masters. Example: If your content was shot or mastered in HD, you should deliver the HD content. But if your content is SD, deliver the SD content. Don't convert SD content to HD, just for the purpose of making it HD."

## 2. Facts

- QC is literally "one last check before it can go live" — a **final acceptance gate** after ingestion and before publication.
- Named statuses: **FAILED** and **REJECTED**, plus a **non-critical rejection** class that does not block publishing. Rejections have two visibility levels: portal "Offers" messaging vs detailed QC operator notes under "Inventory" ("Look for titles with workflow status 'Rejected for Some Region' and take a look at the 'QC issues' column").
- The remediation path is **re-delivery of corrected files** through the partner operations contact (PPH), and an **appeal** channel ("If you'd like to appeal a QC rejection, please email your regular support alias… we can not guarantee that the content in question will be published").
- The QC standards are a **named issue taxonomy grouped by stream**: Artwork (e.g. ASPECT-RATIO, TITLE-MISMATCH, BORDERS, RESOLUTION, MISSPELLING, CALL-TO-ACTION, watermarks), Audio (e.g. POP-CLICK-TICK, INCORRECT-LANGUAGE, MIX-BALANCE, DISTORTION, LEVEL-SHIFT, SYNC-OFFSET, DROPOUTS, MISSING-DIALOG), Metadata (e.g. MISSING-INFORMATION, TYPOS, INCORRECT-GENRE, INCORRECT-PRODUCT-HIERARCHY), Timed text (e.g. SYNC-OFFSET, MISSING-CONTENT, LINE-COUNT), Video (e.g. ALIASING, BLENDED-FRAMES, INTERLACING, DROPPED-FRAMES, MACROBLOCKING, JUDDER, HITS, COMMERCIAL-BLACKS, "Unnatural or unintended cut or fade to black").
- Several named video issues map directly to the framework's detectors: DROPPED-FRAMES ("missing sequential frames, which results in jerky motion"), MACROBLOCKING, HITS ("Colored blocks or checker patterns… tape capture or file transfer/corruption"), COMMERCIAL-BLACKS ("Black segments between acts… longer than 5 seconds"), "Unnatural or unintended cut or fade to black", POST-ROLL "Excessive black at tail exceeding 60 seconds".

## 3. What it teaches

- A production-grade QC stage has: a **position** (final gate before release), **binary verdicts at title level** (FAILED/REJECTED/pass, plus non-critical), a **structured issue report** (per-stream issue codes with descriptions), and a **closed remediation loop** (correct → re-deliver → re-check; appeal path).
- The verdict granularity is per-issue with codes, not just a scalar — an agent's review report should enumerate named defects with descriptions so the fix is actionable ("re-delivering the corrected files").
- The framework's detectors can be mapped onto a *named* taxonomy: DROPPED-FRAMES ↔ frame-drop detectors, MACROBLOCKING/HITS ↔ quality metrics, COMMERCIAL-BLACKS / cut-to-black ↔ black/blank-frame detectors (Gap 19) and EBU 0272B/0016B definitions.

**Cross-check:** the same gate-then-reroute pattern is described generically by Tektronix (M-206); the per-stream issue taxonomy parallels the EBU QC Test Items catalogue (M-208); the "unintended cut/fade to black" issue connects to Gap 19's black-frame work and Gap 15's render validation.

**M-207** — Gap 21, Tier 4 material gathering — review/QC stage: a real VOD QC gate with named statuses, per-stream issue codes, and a re-delivery loop.