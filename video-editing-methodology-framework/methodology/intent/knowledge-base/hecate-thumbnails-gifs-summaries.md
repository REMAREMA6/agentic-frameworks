# HECATE (Yahoo Research) — thumbnails, animated GIFs, and summaries; shot boundary detection + keyframe extraction

- **Title:** yahoo/hecate — Automagically generate thumbnails, animated GIFs, and
  summaries from videos (README)
- **Author/Site:** Yahoo Research, New York (developed by Yale Song); GitHub
- **Source URL:** https://github.com/yahoo/hecate
- **Date accessed:** 2026-09-08

Captured from the yahoo/hecate GitHub README. Hecate is a single open-source video
processing library whose pipeline begins with shot boundary detection and keyframe
extraction ("often the first steps towards various video processing methods") and then
produces thumbnails, GIFs, and video summaries — a documented, named system covering the
"after detection" step.

---

## 1. What it is (verbatim)

> "Hecate [hek-uh-tee] is a video processing library that auto-magically generates
> thumbnails, animated GIFs, and video summaries from videos. This library is developed
> and maintained by Yahoo Research, New York."

> "The source code is Copyright 2016 Yahoo Inc. and is licensed under the terms of the
> Apache 2.0 License."

Citation block (verbatim):

> "To Click or Not To Click: Automatic Selection of Beautiful Thumbnails from Videos."
> Yale Song, Miriam Redi, Jordi Vallmitjana, Alejandro Jaimes, Proceedings of the 25th
> ACM International on Conference on Information and Knowledge Management, CIKM 2016

Installation (verbatim): "Hecate has one dependency: OpenCV library with an FFMPEG
support."

## 2. Shot boundary detection and keyframe extraction (verbatim)

> "Shot boundary detection and keyframe extraction are often the first steps towards
> various video processing methods. With Hecate, obtaining shot and keyframe information
> is easier than ever!"

Command:

> `$ ./distribute/bin/hecate -i examples/video.mp4 --print_shot_info --print_keyfrm_info`

Result (verbatim):

> `shots: [0:81],[84:93],[96:102],[108:270],[272:418],...,[9966:10131],[10135:10164]`
> `keyframes: [52,85,98,128,165,208,242,259,265,273,...,10127,10141]`

> "The units are frame indices (zero-based). You will notice that shot ranges are
> non-continuous; there are 'gaps' between shots, e.g., two frames are missing between
> the first two shots [0:81] and [84:93]. This is normal and intentional: Hecate discards
> low-quality frames that aren't ideal in producing nicely looking thumbnails, animated
> GIFs, and video summaries."

## 3. Thumbnail selection rationale (verbatim)

> "Hecate uses computer vision to determine frames that are most 'suitable' as video
> thumbnails. By suitable, we mean a frame that is the most relevant to the video content
> and that is the most beautiful in terms of computational aesthetics; technical details
> are explained in our CIKM 2016 paper."

## 4. CLI options (verbatim from the README)

```
USAGE: hecate -i infile [options]

  -i  --in_video      (string)    Input video file
  -o  --out_dir       (string)    Output directory (./output)
  -s  --step          (int)       Frame subsampling step size (1)
  -n  --njpg          (int)       Number of thumbnails to be generated (5)
  -q  --ngif          (int)       Number of GIFs to be generated (5)
  -r  --lmov          (int)       Length of video summary to be generated (in seconds) (15)
  -u  --jpg_width_px  (int)       Pixel width of thumbnail images (360)
  -v  --gif_width_px  (int)       Pixel width of animated GIFs (360)
  -w  --mov_width_px  (int)       Pixel width of summary video (360)
  --generate_jpg                  Generate thumbnail images
  --generate_gif                  Generate animated GIFs
  --generate_mov                  Generate a summary video
  --generate_gifsum               Generate animated GIFs summary
  --generate_gifall               Generate all possible animated GIFs
  --print_shot_info               Print shot boundary detection results
  --print_keyfrm_info             Print keyframe indices
```

## 5. Facts (context, not restriction)

- Open-source C++ library, Apache-2.0 license. At capture time: 496 stars, 116 forks,
  34 commits; topics include animated-gifs, hecate, keyframes, shot-boundary-detection,
  thumbnail-images, video-summaries.
- Correction on record (2026-09-08): the user's Gemini block cited DOI
  10.1145/3524273.3528182 for Hecate. That DOI is **not** the Hecate paper (it is an
  ICMR-2022-era identifier and blocks to direct fetch — unrelated). The README cites the
  CIKM 2016 paper (title in section 1). The CIKM 2016 DOI was not quoted here because it
  was not fetched/verified at capture time.
- The library also shows the design choice that detected shot lists need not be gapless:
  Hecate "discards low-quality frames," producing non-continuous shot ranges with
  intentional gaps.

## 6. What it teaches

- A single-library pipeline: detection → keyframes → derived outputs (thumbnails / GIFs /
  summaries), i.e., one documented system covering the "after the boundary list" step.
- The shot output format: non-continuous frame-index ranges with gaps, plus separately
  printed keyframe indices per shot.
- Computational-aesthetics selection of representative frames ("most relevant… and most
  beautiful in terms of computational aesthetics") as a concrete, citable selection
  criterion (CIKM 2016).