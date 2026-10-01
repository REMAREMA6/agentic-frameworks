# From Computational Aesthetic Prediction for Images to Films and Online Videos (Lemarchand, 2017)

- **Title:** From Computational Aesthetic Prediction for Images to Films and Online Videos
- **Author/Site:** François Lemarchand, Department of Computing, Electronics and
  Mathematics, Plymouth University, UK — AVANT, Vol. VIII, Special Issue
- **Source URL:** https://avant.edu.pl/wp-content/uploads/F-Lemarchand-From-Computational-Aesthetic.pdf
- **DOI:** 10.26913/80s02017.0111.0007 — received 13 May 2017; accepted 26 September 2017;
  published 21 November 2017
- **Date accessed:** 2026-09-08 (full paper text captured from the PDF; `/tmp/lemarchand.txt`)

Captured from the published paper's abstract and introduction. Scope: the transfer of
computational aesthetic classification from photographs to video, and the two analysis
use-cases (feature films; online video creators).

---

## 1. The abstract (verbatim)

> In the last decade, creating and sharing videos online has become a mainstream movement
> and has led to some creators generating one personal video per day, also called daily
> vlogging. Although robust solutions exist to suggest photographs based on aesthetic
> criteria, the rising number of online videos created and watched means that such
> recommendation systems are required more than ever for videos. The main purpose of this
> paper is to transfer the skill of computational aesthetic classification of photographs
> to videos while developing new ways of investigating video creation. Using a dataset of
> photographs rated on aesthetic criteria by an internet community and recently developed
> feature extraction algorithms, the computational aesthetic classifier is capable of
> state-of-the-art photograph classification depending on aesthetic preferences learnt from
> people's ratings. On a test set of YouTube videos, the same system then displays
> satisfying aesthetic classification results that consist of an attempt to match the
> provided human aesthetic quality ratings. Achieving a transfer of skill from photograph
> to video classification, the computational classifier is used to analyze the evolution of
> aesthetics in feature films; this highlighted the aesthetic classifier's visual
> preferences and caused some interesting patterns to emerge that were related to
> filmmakers' decisions. Aesthetic classification makes it possible to observe the
> evolution of aesthetics over the careers of daily content creators thanks to their
> abundant and regular online video content. It can aid the investigation into the impact of
> aesthetics on the popularity of online videos using the available metadata about the
> internet audience's appreciation. This can also provide a new tool for video content
> creators to assess their work and assist them in the production of content of higher
> aesthetic quality.

Keywords (from the paper): computational aesthetics; skill transferability; video
classification; visual preferences.

## 2. What it teaches

- **Transferring a photo-trained aesthetic classifier to video** — scoring video content
  against aesthetic preferences learnt from people's ratings, and matching human aesthetic
  quality judgments on a test set of YouTube videos.
- Using the classifier to **analyze the evolution of aesthetics over time** — in feature
  films (patterns "related to filmmakers' decisions") and over the careers of daily content
  creators.
- Using aesthetic classification plus audience metadata to **investigate the impact of
  aesthetics on the popularity of online videos**, and as a tool for creators to assess and
  improve the aesthetic quality of their content.

## 3. Facts (context, not restriction)

- Peer-reviewed article in AVANT (Vol. VIII, Special Issue), published 21 November 2017.
- The concrete computable features used by the transferred classifier (low-level visual
  features: orientation, curvature, HSB color, symmetry; "percentage of good-quality
  frames") are recorded in design.md's grounded M-2 entry, from the paper's method.