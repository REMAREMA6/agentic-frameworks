# Google Cloud Video Intelligence API — label, object, face, logo, text, explicit-content and shot-change analysis (vision-analysis tool — Gap 23)

- **Source:** Google Cloud Video Intelligence API official documentation (cloud.google.com/video-intelligence/docs): Features index page + "Analyze videos for labels" page. Published under CC BY 4.0.
- **Captured from:** https://cloud.google.com/video-intelligence/docs/features (full page verbatim); https://cloud.google.com/video-intelligence/docs/feature-label-detection (full body verbatim); page last updated 2026-08-26.
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official vendor documentation, primary source, full pages captured (the label-detection page was nav-heavy but the feature-call body was captured).
- **Capture note:** Legitimate — direct fetches of the official docs pages. The documentation renders heavy navigation boilerplate; the substantive feature descriptions were extracted verbatim. Label-detection page body was at least partially loaded — recorded as-is.

---

## 1. What it says (verbatim excerpts)

Features index (each line is the page's feature summary):

> "Learn about detecting adult content within a video." (Explicit content detection)

> "Learn face detection and attribute extraction." (Face detection)

> "Learn label annotation." (Label detection)

> "Learn logo detection and tracking." (Logo recognition)

> "Learn object tracking and annotation." (Object tracking)

> "Learn person detection and attribute extraction." (Person detection)

> "Learn about shot change detection and annotation." (Shot change detection)

> "Learn about speech transcription." (Speech Transcription)

> "Learn about text detection." (Text detection)

Label detection page:

> "The Video Intelligence API can identify entities shown in video footage using the LABEL_DETECTION feature and annotate these entities with labels (tags). This feature identifies objects, locations, activities, animal species, products, and more."

> "Label detection differs from Object tracking. Unlike object tracking, label detection provides labels for the entire frame (without bounding boxes)."

> "For example, for a video of a train at a crossing, the Video Intelligence API returns labels such as 'train', 'transportation', 'railroad crossing', and so on. Each label includes a time segment with the time offset (timestamp) for the entity's appearance from the beginning of the video."

Levels:

> "Segment level: User-selected segments of a video can be specified for analysis…"

> "Shot level: Shots (also known as a scene) are automatically detected within every segment (or video). Entities are then identified and labeled within each scene."

> "Frame level: Entities are identified and labeled within each frame (with one frame per second sampling)."

## 2. Facts

- Google Cloud managed video-analytics API; analysis requested through an annotate() call with a features list (e.g. "LABEL_DETECTION", "OBJECT_TRACKING", "SHOT_CHANGE_DETECTION", "SPEECH_TRANSCRIPTION", "TEXT_DETECTION", "EXPLICIT_CONTENT_DETECTION", "FACE_DETECTION", "PERSON_DETECTION", "LOGO_RECOGNITION").
- Label detection: entities (labels) at segment/shot/frame level; shot-level includes auto shot change detection internally; frame level samples one frame per second; labels carry time segments and category entities; entity IDs link to the Google Knowledge Graph.
- Explicit content detection returns likelihood categories per segment; the API is a managed service (no local models to run).
- This material intentionally COVERS the full vision-analysis surface of the same API that Gap 6 material M-25 (google-video-intelligence-shot-change.md) already captures for SHOT_CHANGE_DETECTION alone — the material is the same tool, broader scope.

## 3. What it teaches

- A managed, production-grade vision-analysis tool to wire into the validate step: content labels, object/person/face tracking, logos, on-screen text, speech transcription, adult-content flags, and shot-change detection — all with time segments and per-second frame sampling. No GPU/local model required; per-shot and per-frame granularity suits render-level automated checking.
- The multi-level design maps directly onto the framework's needs: segment level (whole render / user-selected range), shot level (per scene), frame level (1 fps sampling).
- Contrast with local options: CLIP (M-203) is zero-shot classification; Video-LLaVA (M-204) is a 7B open video-LLM; Google VI is the scalable managed API — the three together form the "vision-analysis tool choice set" for Gap 23.

Cross-check: Already in the KB as SHOT_CHANGE_DETECTION via Gap 6 (M-25); pairs with Azure Video Indexer (M-23) for the collection-era tools; complements the VLM stack (M-129..M-132, M-203, M-204) for frame/shot content checks.

**M-205**