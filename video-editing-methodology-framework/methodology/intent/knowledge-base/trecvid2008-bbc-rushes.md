# TRECVID 2008 — "The TRECVid 2008 BBC Rushes Summarization Evaluation" (NIST)

- **Title:** The TRECVid 2008 BBC Rushes Summarization Evaluation (TVS08)
- **Author/Site:** Over, P. (NIST); Smeaton, A.F., Awad, G. (DCU / NIST)
- **Source URLs:** https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=890024
- **Date accessed:** 2026-09-10

**Capture note:** PDF fetched via NIST link, text extracted to `/tmp/opencode/gap9/trecvid2008.txt`; abstract and introduction captured verbatim (full 1743-line extraction available). NIST technical paper — authoritative evaluation report.

---

## 1. What it says (verbatim excerpts — trecvid2008.txt, 2026-09-10)

Abstract:

> "This paper describes an evaluation of automatic video summarization systems run on rushes from several BBC dramatic series. It was carried out under the auspices of the TREC Video Retrieval Evaluation (TRECVid) as a followup to the 2007 video summarization workshop held at ACM Multimedia 2007. 31 research teams submitted video summaries of 40 individual rushes video files, aiming to compress out redundant and insignificant material. Each summary had a duration of at most 2% of the original."

Baselining:

> "The output of a baseline system, which simply presented each full video at 50 times normal speed was contributed by Carnegie Mellon University (CMU) as a control."

Judging:

> "At Dublin City University (DCU) each summary was judged by 3 humans with respect to how much of the ground truth was included and how well-formed the summary was."

Result:

> "Assessor agreement on finding desired segments averaged 81%. Results indicated that while it was still difficult to exceed the performance of the baseline on including ground truth, the baseline was outperformed by most other systems with respect to avoiding redundancy/junk and presenting the summary with a pleasant tempo/rhythm."

## 2. Facts

- TVS08: follow-up to TVS07; 31 teams; 40 rushes files; summaries ≤ 2% of source duration.
- CMU baseline = full video at 50× normal speed (a purely temporal baseline).
- Ground truth lists from TVS07 procedure applied at NIST; summaries judged at DCU by 3 humans (ground-truth inclusion + "well-formedness").
- Assessor agreement 81%; most systems beat the baseline on avoiding redundancy/junk and on tempo/rhythm, but not on including ground truth.
- New test data vs 2007, larger participant set, improved evaluation.

## 3. What it teaches

- The junk-reduction success criterion sharpened: "avoiding redundancy/junk" and "pleasant tempo/rhythm" were separable from "include the important segments" — and systems succeeded at the former while struggling with the latter.
- The 2% compression limit quantifies how much of rushes is normally expendable.
- "Well-formed summary" judged by humans is a real evaluation dimension for any automatic dailies edit.