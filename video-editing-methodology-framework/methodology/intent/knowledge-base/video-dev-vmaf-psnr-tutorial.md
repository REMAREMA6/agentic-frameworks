# Video-Dev: Calculating VMAF and PSNR with FFmpeg (Silhavy, Fraunhofer FOKUS, 2019) — worked single-command metrics recipe and its pitfalls

- **Title:** "Calculating VMAF and PSNR with FFmpeg"
- **Author/Site:** Daniel Silhavy — Fraunhofer FOKUS, FAME Video Development Blog (Video-Dev), published August 2, 2019
- **Source URLs:** https://websites.fraunhofer.de/video-dev/calculating-vmaf-and-psnr-with-ffmpeg/
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — first-party engineering-tutorial blog post from a well-known video-engineering research institute; full body captured verbatim at access time.

**Capture note:** Full post captured verbatim at access time, including comments that document real-world pitfalls (JSON output not appearing without absolute path; Y4M input caveats in comments). Legitimacy flag: first-party primary source (practitioner documentation by the author of the recipe).

---

## 1. What it says (verbatim excerpts)

On why metrics exist (matching the Netflix motivation, M-184):

> "The most straightforward way to determine the quality of a video is by watching it and assigning a subjective quality score… this simple scoring system is often referred to as the Mean Opinion Score (MOS). However, it requires us to watch all of our encodes multiple times, which obviously only scales to a certain degree. Even Netflix and YouTube can not afford to put thousands of people in front of a TV and let them rate the quality of their encodes. Hence, we need a more sophisticated approach to determine the quality of a video. Ideally, this process is completely automated and does not require any human interaction."

Key facts and common pitfalls (bullet list, verbatim):

> "In order to compute a PSNR or a VMAF score, the source video and the encoded video need to have the same resolution."

> "Both video quality metrics work on a frame basis. This means that videos are compared frame by frame and compute an overall score. Usually, the overall score is based on the arithmetic mean, alternatives like the harmonic mean are also valid and possible."

> "Some encoders include an additional black frame at the beginning of the video. This can falsify the results as it leads to a frame shift and an unequal number of frames between source- and encoded video."

> "While PSNR is based on the mean squared error, VMAF is a machine learning-based model that was trained on actual MOS scores. Hence, the VMAF scores are usually linked closer to the actual perceived quality of a video."

> "The default VMAF model is trained for video consumption on a 1080p TV device. There are two more models, one for mobile devices (trained on Samsung S5 with resolution 1920×1080), and one for 4k devices."

The recipe (verbatim command):

> `ffmpeg -i encode.mp4 -i reference.mp4 -filter_complex "[0:v]scale=1920x1080:flags=bicubic[main]; [1:v]scale=1920x1080:flags=bicubic,format=pix_fmts=yuv420p,fps=fps=25/1[ref]; [main][ref]libvmaf=psnr=1:phone_model=1:log_fmt=json" -f null - > out.json;`

And the caution on scaling:

> "Please note that you can use different upscaling algorithms (e.g lanczos or bilinear) at this point, but they should be the same for the encode and the reference files… Just remember to make sure that your encode and your reference file have the same format and number of frames."

## 2. Facts

- One FFmpeg command computes VMAF **and** PSNR together on a reference/encode pair and streams JSON; the scaler, pixel format and framerate are normalized inside the filtergraph before the metric runs.
- Preconditions for correct PSNR/VMAF: same resolution, frame-by-frame alignment (frame-shift from an extra leading black frame is a documented failure mode), same scaler flags, same format and frame count.
- Default VMAF model is the 1080p TV-viewing model; phone (Samsung S5 1920x1080) and 4K models are the alternatives — model choice is a real decision, not a detail.
- The comment thread records operational gotchas: JSON not written without an absolute output path; matrix/Y4M input handling problems requiring container conversion.

## 3. What it teaches

- This is the copy-paste starting point for an editing pipeline's automated quality check: one `libvmaf` filter invocation yields both PSNR (signal-level sanity) and VMAF (perceptual), with a machine-readable JSON artifact.
- The enumerated pitfalls are the test-suite checklist for the metric step: assert same resolution, same frame count, no leading black-frame shift, identical scaling flags — each one is a "when the user does X, Y should happen" benchmark.
- The "must have the same resolution" rule directly constrains comparison after resolution changes (scaling) — the exact scenario Gap 18 asked about (quality loss from resizing/transcoding/compositing).

**Cross-check note:** This tutorial's `format=pix_fmts=yuv420p,fps=fps=25/1` normalization and "same scaler" advice is the same discipline Netflix's FFmpeg doc (M-191) enforces with PTS sync; its "same resolution / same frame count" rules intersect the NTIA CVQM requirement (M-185).

**M-189** — Gap 18 material gathering — technical quality metrics: the Fraunhofer Video-Dev worked recipe for VMAF+PSNR in one FFmpeg command, and the alignment/resolution/frame-count preconditions.