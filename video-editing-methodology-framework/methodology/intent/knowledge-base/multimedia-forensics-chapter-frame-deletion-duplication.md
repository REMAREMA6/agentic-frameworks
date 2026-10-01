# Multimedia Forensics, Chapter 13 "Video Frame Deletion and Duplication" — the deep-learning treatment of deleted and duplicated frames

- **Title:** Chapter 13 "Video Frame Deletion and Duplication", in *Multimedia Forensics* (Springer Singapore, 2022)
- **Author/Site:** Chengjiang Long (Meta AI), Arslan Basharat (Kitware Inc.), Anthony Hoogs (Kitware Inc.); book editors Husrev T. Sencar, Luisa Verdoliva, Nasir Memon
- **Source URLs:** https://link.springer.com/chapter/10.1007/978-981-16-7621-5_13 (page and PDF are both JS-challenge-blocked; identity and quotes captured from search excerpts of the official page/PDF)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed, editor-aggregated, Open Access book chapter (Springer, Advances in Computer Vision and Pattern Recognition series); captured via official-page search excerpts (direct fetch blocked by the site's JS client challenge).

**Capture note:** The link.springer.com chapter page and its Open Access PDF both refused direct webfetch with a "Client Challenge" JS gate. The chapter's identity (book, editors, ISBN, page range, first-online date), the verbatim intro lines and the method descriptions below were captured from search excerpts of the official Springer page/PDF on 2026-09-10 — secondary capture, flagged. Some method sentences are presented as capture-summary where the excerpt was truncated. Legitimacy flag: formal open-access academic publication.

---

## 1. What it says (verbatim excerpts — Multimedia Forensics (2022), Chapter 13)

Chapter identity (captured metadata): *Multimedia Forensics*, Springer Singapore, 2022 (Advances in Computer Vision and Pattern Recognition); eBook ISBN 978-981-16-7621-5; Chapter 13 "Video Frame Deletion and Duplication", pp. 333-362; first online 02 April 2022; Open Access.

The chapter's stated agenda (verbatim fragment):

> "…dive into the details of two deep-learning-based approaches for detecting and localizing frame deletion (Chengjiang et al. 2017) and duplication (Chengjiang et al. 2019) manipulations"

Method content (as captured):
- Frame-deletion approach (Chengjiang et al. 2017 — see M-175): classifies **16-frame clips** with '+' (frame dropped) / '–' (no drop) outputs, then produces a confidence score via **peak detection with a scale term**.
- Frame-duplication approach (Chengjiang et al. 2019): a **coarse-to-fine** detection of duplicated frames.
- Both are evaluated as deep CNN pipelines; an **I3D** variant incorporating **optical flow** is described.

## 2. Facts

- The chapter is part of the 2022 Springer Open Access volume *Multimedia Forensics* (eds. Sencar, Verdoliva, Memon), pp. 333-362, eBook ISBN 978-981-16-7621-5.
- It covers two manipulation classes: **frame deletion** (dropping frames to omit content) and **frame duplication** (copying frames to cover a deletion), each with a 2010s deep-learning detection approach from the Kitware group.
- Deletion approach (2017): 16-frame clip classification with binary '+/-' outputs; video-level confidence via peak detection + scale term.
- Duplication approach (2019): coarse-to-fine detection; an I3D (Inflated 3D ConvNet) variant incorporating optical flow is presented.

## 3. What it teaches

- Frame deletion and duplication are treated as *manipulation forensics*: the deleted/duplicated-video question is the same signal an output validator needs when it suspects content was silently removed or padded — "is this cut suspicious?"
- The localise-then-aggregate design (16-frame clip decisions → confidence score) is the deep-learning counterpart to EBU's segment reporting (M-169) and to FFmpeg's per-frame statistics (M-168).
- The duplication detector's role is specific: **duplicated frames are a forensic footprint** — copying frames to conceal a cut leaves repeated-frame runs, which the same block/frame-similarity machinery as mpdecimate (M-168) and freezedetect (M-167) can surface.
- Coarse-to-fine + optical-flow variants are the engineering path when pure appearance similarity is insufficient (e.g. motion-heavy footage).

**Cross-check note:** The 2017 deletion paper is stored as M-175 with its CVPRW abstract; duplication via repeated frames pairs with mpdecimate's similar-frame criterion (M-168) and NTIA's repeated-frame freeze mechanism (M-174); the forensic exact-match framing contrasts with EBU's "near-identical" tolerance stance (M-169).

**M-176** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: the book-chapter treatment of frame deletion & duplication — deep-learning detection, coarse-to-fine duplication, and the forensic meaning of repeated-frame runs.