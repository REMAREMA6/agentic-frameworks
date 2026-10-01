# TRECVID 2007 — "The TRECVID 2007 BBC Rushes Summarization Evaluation" (NIST)

- **Title:** The TRECVID 2007 BBC Rushes Summarization Evaluation (TVS07 pilot)
- **Author/Site:** Over, P. (NIST); Smeaton, A.F., Kelly, P. (Dublin City University)
- **Source URLs:** https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=51190
- **Date accessed:** 2026-09-10

**Capture note:** PDF fetched via NIST link, text extracted to `/tmp/opencode/gap9/trecvid2007.txt`; abstract and introduction captured verbatim (full 1460-line extraction available). NIST technical paper — authoritative evaluation report.

---

## 1. What it says (verbatim excerpts — trecvid2007.txt, 2026-09-10)

Abstract:

> "This paper provides an overview of a pilot evaluation of video summaries using rushes from several BBC dramatic series. It was carried out under the auspices of TRECVID. Twenty-two research teams submitted video summaries of up to 4% duration, of 42 individual rushes video files aimed at compressing out redundant and insignificant material."

Definition of a summary:

> "A summary presents a condensed version of some information, such that various judgments about the full information can be made using only the summary and taking less time and effort than would be required using the full information source."

Task framing:

> "In 2007, TRECVID struck off in a related but significantly different direction — a first, or pilot, attempt at a large-scale evaluation of video summarization systems."

Ground truth and judging:

> "Procedures for developing ground truth lists of important segments from each video were developed at Dublin City University and applied to the BBC video. At NIST each summary was judged by three humans with respect to how much of the ground truth was included, how easy the summary was to understand, and how much repeated material the summary contained."

Result:

> "Assessor agreement on finding desired segments averaged 78% and results indicate that while it is difficult to exceed the performance of baselines, a few systems did."

## 2. Facts

- TVS07: first large-scale evaluation of video summarization; rushes from BBC dramatic series.
- 22 teams; 42 rushes files; summaries limited to ≤ 4% of source duration; goal = compress out redundant/insignificant material.
- Baselines from CMU (content-reduction controls); ground-truth procedure developed at DCU, applied at NIST.
- Judging: 3 humans per summary on ground-truth inclusion, understandability, repeated material; objective measures: system build time, assessor judging time, summary duration.
- Assessor agreement 78%; few systems beat the baselines.
- Forms of summary recognized: keyframes (storyboards/slideshows), video skims (fixed/variable speed), multidimensional browsers.

## 3. What it teaches

- The rushes-summarization formulation: compress long rushes to a small percent duration while keeping the "desired segments" — an accepted, evaluated definition of junk-reduction.
- The BBC rushes corpus is a canonical raw-footage benchmark (dramatic series rushes: slate, actor rehearsal, clapper, retakes).
- The evaluation philosophy (ground-truth important segments + human judges on inclusion/redundancy/tempo) is the same judgment surface a dailies filter faces.