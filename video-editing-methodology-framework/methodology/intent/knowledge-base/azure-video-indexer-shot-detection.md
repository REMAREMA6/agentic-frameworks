# Azure AI Video Indexer — scene, shot, and keyframe detection insights

- **Title:** Get scene, shot, and keyframe detection insights in Azure AI Video Indexer —
  Microsoft Learn
- **Author/Site:** Microsoft Learn — Azure AI Video Indexer documentation
- **Source URL:** https://learn.microsoft.com/en-us/azure/azure-video-indexer/scene-shot-keyframe-detection-insight
- **Date accessed:** 2026-09-08

A documented production service (Azure AI Video Indexer) that turns raw video into
structured scene/shot/keyframe metadata with start/end times, keyframe thumbnails, and
editorial shot-type tags, exposed as JSON — a complete, named example of the "boundary
list → structured shot units with catalog metadata" step.

---

## 1. Scene, shot, and keyframe detection (verbatim)

> "As a video editor or content creator, understanding where scene, shot, and keyframe
> boundaries occur in your video helps you organize, browse, and edit your content more
> efficiently. Azure AI Video Indexer automatically detects these visual boundaries and
> provides metadata you can use to find key moments, create clips, and manage your media
> library."

**Shot detection** (verbatim):

> "Azure AI Video Indexer determines when a shot changes in the video based on visual
> cues. It does so by detecting both abrupt and gradual transitions in the color scheme
> and other visual feature of adjacent frames. The shot's metadata includes a start and
> end time, and the list of keyframes included in that shot. The shots are consecutive
> frames taken from the same camera at the same time."

The doc's note (verbatim):

> "There might be a gap between shots which includes frames that are part of the
> transition. Therefore, these frames aren't considered part of the shot."

**Scene detection** (verbatim):

> "A scene depicts a single event composed of a series of consecutive shots, which are
> semantically related. A scene thumbnail is the first keyframe of its underlying shot.
> Azure AI Video Indexer segments a video into scenes based on color coherence across
> consecutive shots and retrieves the beginning and end time of each scene. Videos must
> contain at least three scenes."

## 2. Keyframe editorial shot type detection (verbatim)

> "The shot type is determined based on analysis of the first keyframe of each shot.
> Shots get identified by the scale, size, and location of the faces appearing in their
> first keyframe. The shot size and scale are determined based on the distance between
> the camera and the faces appearing in the frame."

Detected shot types (verbatim):

- "Wide: shows an entire person's body."
- "Medium: shows a person's upper-body and face."
- "Close up: mainly shows a person's face."
- "Extreme close-up: shows a person's face filling the screen."
- "Left face: a person appears in the left side of the frame."
- "Center face: a person appears in the central region of the frame."
- "Right face: a person appears in the right side of the frame."
- "Outdoor: a person appears in an outdoor setting."
- "Indoor: a person appears in an indoor setting."
- "Two shots: shows two persons' faces of medium size."
- "Multiple faces: more than two persons."

## 3. Output shape (verbatim extract of the example response)

The insight JSON contains `scenes[]` (id + instances with adjustedStart/adjustedEnd/
start/end), `shots[]` (id, tags such as `["Wide","Medium"]`, keyFrames[] with
`thumbnailId` and instances, and instances with times), e.g.:

```json
"scenes": [ { "id": 1, "instances": [ { "adjustedStart": "0:00:00", "adjustedEnd": "0:00:09.1333333", "start": "0:00:00", "end": "0:00:09.1333333" } ] } ... ],
"shots": [ { "id": 1, "tags": [ "Wide", "Medium" ], "keyFrames": [ { "id": 1, "instances": [ { "thumbnailId": "60152925-0e6d-48cf-be33-aa6c00dfb334", "adjustedStart": "0:00:00.1666667", "adjustedEnd": "0:00:00.2", "start": "0:00:00.1666667", "end": "0:00:00.2" } ] } ], "instances": [ { "adjustedStart": "0:00:00", "adjustedEnd": "0:00:01.9333333", "start": "0:00:00", "end": "0:00:01.9333333" } ] } ... ]
```

API usage (verbatim key lines): "Use a Get Video Index request. Pass
`&includeSummarizedInsights=false`." "To download each keyframe, use the keyframe IDs
with a Get Thumbnails API request."

## 4. Detection notes (verbatim)

- "The detector works best on media files that have shots and scenes within them."
- "If the video is filmed with one camera that never moves, the shot segmentation works
  poorly, and the keyframes might not be representative."
- "Keyframes are selected by taking into account the blurriness level of the frames."
- "The time of each shot/scene/keyframe might shift (less than a second)."

## 5. Facts (context, not restriction)

- Commercial cloud service (Azure AI Video Indexer); the page is the feature's primary
  documentation, not a research method.
- The output is exactly "boundary list → structured shot units with metadata": shots
  carry start/end times + keyframe lists + editorial shot-type tags; scenes group
  consecutive shots by color coherence; keyframes are downloadable thumbnails.
- Documented limits: <1 s time shift; poor results on static single-camera content; and
  the docs warn "Don't use data directly from the artifacts folder for production
  purposes" (artifacts are intermediate indices and "the artifacts schema might change
  over time").

## 6. What it teaches

- A production boundary-detection → shot-cataloging workflow with explicit per-shot
  metadata (start/end times, keyframe list, shot-type tags) and per-scene grouping.
- The "gap between shots" concept: transition frames belong to neither shot.
- Editorial shot typing from the first keyframe's face scale/position — the bridge from
  detection output to editing grammar (wide / medium / close-up / etc.).