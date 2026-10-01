# Movie shot classification dataset — magcil/movie_shot_classification_dataset

- **Title:** movie_shot_classification_dataset — "A dataset with classified film shots" (10-class shot-type taxonomy, 1803 shots)
- **Author/Site:** magcil (GitHub) — dataset for film shot type classification; from Petrogianni, Koromilas, Giannakopoulos, "Film Shot Type Classification Based on Camera Movement Styles", IbPRIA 2022.
- **Source URLs:** https://github.com/magcil/movie_shot_classification_dataset (README via raw.githubusercontent.com main branch)
- **Date accessed:** 2026-09-10

**Capture note:** README fetched verbatim to `/tmp/opencode/gap10/magcil-readme.md` (2 KB). The originally-listed URL `magcil/movie-shot-classification` (dash) 404s on API/raw and renders a GitHub auth-wall page — the real repo is `magcil/movie_shot_classification_dataset` (underscores), found via search. Verified: raw README downloaded successfully. Dataset repo (research artifact) — legitimacy flag: real dataset with published companion paper (IbPRIA 2022).

---

## 1. What it says (verbatim excerpts — README.md)

> "# movie_shot_classification_dataset. A dataset with classified film shots."

Class table (abridged to all rows):

> "Static 985 | Handheld 273 | Panoramic 207 | Travelling_in 55 | Vertical_static 52 | Zoom in 51 | Aerial 51 | Travelling_out 46 | Panoramic_lateral 46 | Vertical_moving 37 | **Total 1803**"

Features:

> "After extracting a sequence of 5 frames/sec for all shots, three kinds of pre-computed features are available in a npy format for the dataset: 1. sequential_vgg_features directory contains, for each shot, a sequence of features that are extracted using the first linear layer of the VGG16 network; 2. sequential_features directory contains, for each shot, a sequence of features that are extracted using the visual analysis from multimodal_movie_analysis library; 3. aggregated_features directory contains, for each shot, 6 statistics (mean, std, median by std ratio, top-10 percentile, mean of the delta features and std of the delta features) for the non-object features and the mean values of the object features."

Citation (from README):

> "@inproceedings{petrogianni2022film, title={Film Shot Type Classification Based on Camera Movement Styles}, author={Petrogianni, Antonia and Koromilas, Panagiotis and Giannakopoulos, Theodoros}, booktitle={Iberian Conference on Pattern Recognition and Image Analysis}, pages={602--615}, year={2022}, organization={Springer}}"

## 2. Facts

- Dataset of classified film shots: 10 classes, 1803 total instances — dominated by Static (985), Handheld (273), Panoramic (207); rare classes: Vertical_moving (37), Panoramic_lateral (46), Travelling_out (46).
- Classes are camera-movement/shot-movement styles (Static, Handheld, Panoramic, Travelling_in/out, Zoom in, Aerial, Vertical_static/moving, Panoramic_lateral).
- Pre-computed features at 5 fps: VGG16 first-linear-layer sequences; multimodal_movie_analysis visual feature sequences; aggregated statistics (mean/std/median-by-std/top-10 percentile/delta mean/delta std) plus object features.
- Companion published paper: IbPRIA 2022, pages 602-615.
- Created 2021-12-24; default branch main.

## 3. What it teaches

- A concrete, labeled shot-movement taxonomy (10 classes) with real-class distribution — the empirical prior for how common each camera-movement type is in film (Static and Handheld dominate; movement types are rare).
- The feature representation pattern: sequence-of-frames at 5 fps → per-shot features; aggregated statistics for non-object + object features — a ready-made shot-classification feature recipe.
- Camera movement style is classifiable from visual features — an automated counterpart to editorial shot labels.

**Cross-check note:** complements the QVHighlights/DOVER/EditIQ material (M-85/86/80) on automated shot understanding; no overlap with dailies-flag taxonomy (M-67/68).