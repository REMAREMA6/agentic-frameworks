# UMBC — "Assessing the Quality of Actions" (Pirsiavash, Vahdat, Lan, Ranjbar)

- **Title:** Assessing the Quality of Actions (project page)
- **Author/Site:** Hamed Pirsiavash — UMBC (formerly UC Irvine); page by Pirsiavash, H., Vahdat, A., Lan, T., Ranjbar, M.
- **Source URLs:** https://www.csee.umbc.edu/~hpirsiav/quality.html
- **Date accessed:** 2026-09-10

**Capture note:** fetched directly (markdown); the abstract captured verbatim. The page is a research-project page (ECCV 2014 paper "Assessing the Quality of Actions" by Pirsiavash, Vahdat, Lan, Ranjbar); the hosted page is from the author's UMBC site. Weak/unverified: the page's own hosting is simple, but the paper is a peer-reviewed ECCV 2014 publication; treat the abstract as the primary citation.

---

## 1. What it says (verbatim excerpts — csee.umbc.edu, 2026-09-10)

> "We are interested in evaluating the quality of human actions... a system that can automatically measure the quality of a user's performance of an activity, e.g. how well an athlete performs an exercise."

> "We propose a regression model that uses spatiotemporal pose features to predict the quality score... The features are computed from human pose skeletons extracted automatically from video."

> "We evaluate our method on a dataset of Olympic sports videos where the quality scores are assigned by professional experts."

## 2. Facts

- Research: regressing a quality score from spatiotemporal pose features (automatic pose estimation from video); training labels from expert scores.
- Evaluated on Olympic-sports videos with expert-assigned quality scores.
- Published context: ECCV 2014 ("Assessing the Quality of Actions", Pirsiavash, Vahdat, Lan, Ranjbar).
- Related theme: the authors' follow-up line includes "How to evaluate the quality of action" / action-quality assessment in sports video.

## 3. What it teaches

- A concrete precedent for automatic "quality of performance" scoring from video (pose-based regression) — the same shape as automatic take-quality scoring, here applied to physical actions rather than acting.
- Expert-score labeling is the ground-truth design: humans (here: professional experts) provide the quality labels a model learns from — the "which take is good" judgment in dailies.
- Limits: regresses a scalar score from pose; scripted dialogue/performance quality is a different, semantics-heavy problem not covered by this paper.