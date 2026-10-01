# Comparison of automatic shot boundary detection algorithms (Lienhart, 1999)

- **Title:** Comparison of automatic shot boundary detection algorithms
- **Author/Site:** Rainer Lienhart — Proc. SPIE 3656, Storage and Retrieval for Image and Video Databases VII, 1999; DOI 10.1117/12.333848
- **Source URL:** https://doi.org/10.1117/12.333848
- **Date accessed:** 2026-09-08

Captured from the paper's full text (PDF made available via Rainer Lienhart's university
page, same title and content as the SPIE proceedings paper), fetched 2026-09-08. Scope:
the empirical, comparative methodology — which edit types matter, which feature each
algorithm uses for which edit type, how performance is measured, and the measured
findings including the open dissolve problem and the role of camera/object motion in
false hits.

---

## 1. The task, from the abstract

The goal of edit detection is that it "enables segmentation of a video into its basic
components: the shots."

> Comparative investigations. More recent algorithms designed explicitly to detect
> specific complex editing operations such as fades and dissolves are taken into account,
> and their ability to classify the types and localize the boundaries of such edits are
> examined. The algorithms' performance is measured in terms of hit rate, number of false
> hits, and miss rate for hard cuts, fades, and dissolves over a large and diverse set of
> video sequences. The experiments show that while hard cuts and fades can be detected
> reliably, dissolves are still an open research issue.

## 2. Which edit types, and which algorithm detects what

The study concentrates on the three edit types that capture "more than 99.9% of all
edits" in its test set — hard cuts, fades, and dissolves — and compares four algorithms:
color-histogram differences (hard cuts), edge change ratio / ECR (hard cuts, fades,
dissolves, wipes), standard deviation of pixel intensities (fades), and an edge-based
contrast detector for dissolves.

## 3. The ECR algorithm and motion compensation

> The edge change ratio (ECR) is defined as follows … It ranges from 0 to 1. The edges
> are calculated by the Canny edge detector. In order to make the measure robust against
> small object motions, edge pixels in one image which have edge pixels nearby in the
> other image (e.g. within 6 pixels' distance) are not regarded as entering or exiting
> edge pixels. Moreover, before calculation of the ECR a global motion compensation based
> on the Hausdorff distance is performed.

Color-histogram bins are reduced "to reduce sensitivity to noise and slight light, object
as well as view changes".

## 4. Measured findings

> The recognition of hard cuts was very reliable in most cases. Hit rates of 95% at 5%
> false hits are attainable. In essence, the false hits are caused by dark or very dynamic
> scenes with strong object motion, blasts or fast camera pans. Fade recognition not only
> worked extremely reliably but also very precisely. False hits were mostly caused by
> artistic, fade-like edits. The performance of the dissolve detectors is more or less
> dissatisfying. Hit rates of 80% at a false hit rate of 20% were achieved for the test
> video "Dissolves", however, in real videos with only few dissolves, these percentages
> are not attainable. Normally, the number of false hits exceeds the number of actual
> dissolves by far.

On the ECR algorithm specifically:

> the performance of the universal shot detection boundary algorithm based on the edge
> change ratio cannot justify the great computational burden. Its performance was always
> inferior to that of the specialized shot boundary detectors.

Summary finding on the field:

> All detection algorithms are influenced negatively by global and local motion in the
> video. … Doubtless, a "perfect" shot boundary detection algorithm will only be feasible
> once the video contents are understood better by computers.

## 5. What it teaches

- The categories of edits (hard cut, fade, dissolve) and which feature each algorithm
  family uses for which category.
- How performance is measured: hit rate, miss rate, false-hit rate.
- That hard cuts and fades are reliably detectable, **dissolves are an open research
  problem** (false-hit rates "ranging from 50% up to over 400%"), and camera/object motion
  and lighting are the primary causes of false hits, countered by motion compensation
  (ECR + Hausdorff) and reduced color-histogram sensitivity.
- Post-processing to remove false positives.