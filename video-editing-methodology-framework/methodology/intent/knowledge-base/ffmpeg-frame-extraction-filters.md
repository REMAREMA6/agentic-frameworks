# FFmpeg official documentation — frame extraction filters (fps, thumbnail, select, scdet)

- **Title:** FFmpeg Filters Documentation — fps, thumbnail, select/aselect, scdet filters
- **Author/Site:** FFmpeg project (official documentation) — https://ffmpeg.org/ffmpeg-filters.html
- **Source URLs:** https://ffmpeg.org/ffmpeg-filters.html (full page captured to local tool output; sections: fps 11.99, scdet 11.224, thumbnail 11.255, select/aselect 20.17); https://ffmpeg.org/ffmpeg.html (options, -r example via search excerpt)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official FFmpeg documentation (primary); every quote letter-verified against the captured filters page.

**Capture note:** Full ffmpeg-filters.html body fetched and saved to local tool output; verbatim quotes below are taken directly from the captured sections. This is the official FFmpeg documentation, not a tutorial site. Legitimacy flag: official tool documentation (primary).

---

## 1. What it says (verbatim excerpts — FFmpeg Filters Documentation)

`fps` filter (section 11.99):

> "Convert the video to specified constant frame rate by duplicating or dropping frames as necessary."
> "fps — The desired output frame rate. It accepts expressions containing the following constants: 'source_fps' — The input's frame rate; 'ntsc' — NTSC frame rate of `30000/1001`; 'pal' — PAL frame rate of `25.0`; 'film' — Film frame rate of `24.0`; 'ntsc_film'"

`scdet` filter (section 11.224):

> "Detect video scene change."
> "This filter sets frame metadata with mafd between frame, the scene score, and forward the frame to the next filter, so they can use these metadata to detect scene change or others."
> "In addition, this filter logs a message and sets frame metadata when it detects a scene change by threshold."
> "threshold, t — Set the scene change detection threshold as a percentage of maximum change. Good values are in the `[8.0, 14.0]` range. The range for threshold is `[0., 100.]`. Default value is `10.`"
> "sc_pass, s — Set the flag to pass scene change frames to the next filter. Default value is `0`. You can enable it if you want to get snapshot of scene change frames only."

`thumbnail` filter (section 11.255):

> "Select the most representative frame in a given sequence of consecutive frames."
> "n — Set the frames batch size to analyze; in a set of n frames, the filter will pick one of them, and then handle the next batch of n frames until the end. Default is `100`."
> "Since the filter keeps track of the whole frames sequence, a bigger n value will result in a higher memory usage, so a high value is not recommended."
> Examples: "Extract one picture each 50 frames: `thumbnail=50`"; "Complete example of a thumbnail creation with `ffmpeg`: `ffmpeg -i in.avi -vf thumbnail,scale=300:200 -frames:v 1 out.png`"

`select, aselect` filter (section 20.17):

> "Select frames to pass in output."
> "scene *(video only)* — value between 0 and 1 to indicate a new scene; a low value reflects a low probability for the current frame to introduce a new scene, while a higher value means the current frame is more likely to be one (see the example below)"
> "key — This is 1 if the filtered frame is a key-frame, 0 otherwise."
> Examples: "Select only I-frames: `select='eq(pict_type\,I)'`"; "Select one frame every 100: `select='not(mod(n\,100))'`"; "Select only frames contained in the 10-20 time interval: `select=between(t\,10\,20)`"; "Select frames with a minimum distance of 10 seconds: `select='isnan(prev_selected_t)+gte(t-prev_selected_t\,10)'`"; "Create a mosaic of the first scenes: `ffmpeg -i video.avi -vf select='gt(scene\,0.4)',scale=160:120,tile -frames:v 1 preview.png`"; "Comparing scene against a value between 0.3 and 0.5 is generally a sane choice."

`-r` output option (ffmpeg.html, search excerpt):

> "Force the frame rate of the output file to 24 fps: `ffmpeg -i input.avi -r 24 output.mp4`"

## 2. Facts

- Official FFmpeg ships four documented frame-extraction mechanisms: constant-rate conversion (`fps`), representative-frame selection per batch (`thumbnail`), expression-based selection (`select`, including scene-score, key-frame flag, every-nth and time-interval expressions), and scene-change detection with pass-through (`scdet`).
- `scdet` default threshold is 10; documented good range is `[8.0, 14.0]`; `sc_pass=1` passes only scene-change frames.
- `thumbnail` default batch `n=100`; memory cost grows with batch size.
- `select` scene constant is a 0..1 probability-style score; documented "sane choice" comparison is 0.3–0.5.
- All are pure filter-graph mechanics — no learning, no model.

## 3. What it teaches

- Every mechanical extraction strategy the agent might need for review frames is documented in one place with exact syntax: every-Nth (`select='not(mod(n\,100))'`), time-window (`between(t\,10\,20)`), key-frame only, scene-change only (`select=gt(scene\,X)` or `scdet` + `sc_pass`), contact-sheet/mosaic (`tile`), and constant-rate re-timing (`fps`, `-r`).
- The two scene mechanisms differ: `scdet` uses MADF-based scoring per frame with a threshold; `select`'s `scene` constant is a per-frame probability-style measure — the pair is the "scene-change frames" option for review.
- Gives Gap 16 a no-dependency baseline: any of these filters can produce the frame set for the multimodal review step without installing extra libraries.

**Cross-check note:** scene-change extraction here complements M-14 PySceneDetect and M-84 Hecate (dedicated shot detectors); the thumbnails/contact sheet tie to M-125's keyframe family and the keyframe concept in M-86 (MPEG-7 MDS) and M-122. The `fps`-based constant-rate path is the mechanism behind the fixed-rate sampling documented in M-126/M-127.

**M-125** — Gap 16, Tier 4 material gathering — frame extraction for automated visual review (documented tools: FFmpeg extraction filters).