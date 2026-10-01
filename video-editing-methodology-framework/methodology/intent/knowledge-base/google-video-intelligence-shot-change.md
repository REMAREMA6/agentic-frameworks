# Google Cloud Video Intelligence API — shot change detection (SHOT_CHANGE_DETECTION)

- **Title:** Shot change detection — Video Intelligence API, Google Cloud Documentation
- **Author/Site:** Google Cloud Documentation — Video Intelligence API
- **Source URL:** https://docs.cloud.google.com/video-intelligence/docs/feature-shot-change
  (companion how-to: https://docs.cloud.google.com/video-intelligence/docs/analyze-shots)
- **Date accessed:** 2026-09-08

A documented production API (Google Cloud Video Intelligence) that returns shot segments
for a video — the output convention is that each detected boundary becomes the start of a
new video segment.

---

## 1. Shot change detection (verbatim)

> "By default, the Video Intelligence API examines a video, or video segments, by frame.
> That is, each complete picture in the series that forms the video is examined. You can
> also have Video Intelligence annotate a video, or video segment, according to each shot
> that it detects in the input video."

> "Shot change detection annotates a video with video segments that are generated when
> detecting abrupt shot changes in the video. In the output annotation, the beginning
> frame of each video segment indicates an abrupt shot change (i.e., the frames before
> and after that frame are visually different)."

> "To detect shot changes in a video, call the annotate method and specify
> SHOT_CHANGE_DETECTION in the features field."

## 2. Facts (context, not restriction)

- Commercial cloud API (Google Cloud Video Intelligence); primary documentation source.
- The docs navigation includes the companion resources: "Detect shot changes" how-to
  (/video-intelligence/docs/analyze-shots), a "Shot change detection tutorial"
  (/video-intelligence/docs/shot_detection), a streaming shot-change feature, and live
  shot-change detection (beta) — the feature spans batch and streaming APIs.
- Scope note: this feature targets **abrupt** shot changes ("the frames before and after
  that frame are visually different"); it does not promise gradual-transition detection
  (contrast M-24 Azure, which claims both abrupt and gradual transitions). The annotated
  output is per-shot segments, each with its own start/end structure.
- The docs also mention the Video Intelligence API can annotate "according to each shot
  that it detects in the input video" — the per-shot annotation level is a documented
  capability (alongside per-video, per-segment, and per-frame levels).

## 3. What it teaches

- The feature-based API formulation of shot change detection (a `SHOT_CHANGE_DETECTION`
  feature on `videos.annotate`).
- The output convention: a new video segment per detected change; segment start =
  boundary frame.
- That abrupt changes are the explicit target here — a documented contrast with APIs that
  also handle gradual transitions — so an agent choosing a detection service knows what
  each one promises.