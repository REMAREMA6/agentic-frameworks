# Kitware C3D-based frame-drop detection (CVPR 2017 Workshop) — learned detection of deleted frames

- **Title:** "A C3D-Based Convolutional Neural Network for Frame Dropping Detection in a Single Video Shot" (CVPR 2017 Workshops, w28)
- **Author/Site:** Chengjiang Long, Eric Smith, Arslan Basharat, Anthony Hoogs — Kitware Inc.
- **Source URLs:** paper page https://openaccess.thecvf.com/content_cvpr_2017_workshops/w28/papers/Hoogs_A_C3D-Based_Convolutional_CVPR_2017_paper.pdf (abstract captured from the official page/search of it)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed CVPR workshop paper (CVPR 2017 Workshops of the IEEE/CVF); abstract captured verbatim.

**Capture note:** The abstract was previously truncated in an earlier capture; the full first pass was recovered verbatim from the official openaccess CVF page (search capture) on 2026-09-10, including the single-shot constraint sentence. The ellipsis in the abstract quote marks the one mid-passage section still elided in the capture. Legitimacy flag: peer-reviewed publication.

---

## 1. What it says (verbatim excerpts — CVPR 2017 Workshops paper)

Abstract:

> "Frame dropping is a type of video manipulation where consecutive frames are deleted to omit content from the original video. In this paper, we propose to adapt the Convolutional 3D Neural Network (C3D) for frame drop detection. In order to further suppress the errors due by the network, we produce a refined video-level confidence score … [mid-passage elided in capture] … without the original video."

Scope restriction:

> "…we consider only videos with a single shot to avoid the confusion between frame drops and shot breaks."

(As described in the Multimedia Forensics chapter — M-176 — the method classifies 16-frame clips with '+' (drop) / '–' (no drop) outputs, and derives a video-level confidence score from peak detection with a scale term.)

## 2. Facts

- Authors: Chengjiang Long, Eric Smith, Arslan Basharat, Anthony Hoogs (Kitware Inc.); CVPR 2017 Workshops, workshop w28 (openaccess.thecvf.com paper page).
- The work adapts the **C3D** (Convolutional 3D) network — a spatiotemporal 3D-convolution architecture — from action recognition to **frame-drop detection**: given a video, decide which consecutive frames were deleted.
- The pipeline: 16-frame clip classification ('+' = frame dropped, '–' = no drop), then a refined video-level confidence score so the frame-level errors are suppressed.
- Detection works "without the original video" — it is a no-reference detector of the manipulation signal left by deletion.
- The declared scope restriction: single-shot videos only, "to avoid the confusion between frame drops and shot breaks."

## 3. What it teaches

- Frame dropping (deletion) is detectable **from the deleted video alone** by a learned 3D-convolution classifier — no reference copy needed. This is the archetype of modern dropped-frame detection, distinct from the signal-processing approach of NTIA (motion-energy, M-174).
- The single-shot restriction names the fundamental ambiguity: a deleted sequence of frames and a shot cut both appear as discontinuities; separating them requires either single-shot input or an explicit shot-boundary model (relevant to Gap 7 detection, M-14..M-21).
- The 16-frame clip + '+/-' labelling structure (per M-176) is the operative design: classify short windows, then aggregate window errors into a video-level verdict — the same localise-then-score pattern as EBU's segment reporting (M-169).
- "Refined video-level confidence score… to suppress the errors due by the network" is a lesson for any learned validator: per-window predictions are noisy; the final verdict should be a de-noised aggregate, not a raw frame decision.

**Cross-check note:** Extended treatment of frame deletion & duplication (including this paper as "Chengjiang et al. 2017") lives in the Multimedia Forensics chapter material (M-176); the same Kitware group's duplication work (2019) is described there; signal-based dropped-frame detection: NTIA drops/dips (M-174) and FFmpeg's frame-difference primitives (M-167/M-168).

**M-175** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: learned (C3D) frame-drop detection — no-reference, clip-classification design, and the drop-vs-shot-break ambiguity.