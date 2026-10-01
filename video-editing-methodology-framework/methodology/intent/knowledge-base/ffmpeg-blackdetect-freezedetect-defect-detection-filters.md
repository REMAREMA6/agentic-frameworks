# FFmpeg «blackdetect» and «freezedetect» — the official defect-detection filters for black intervals and frozen video

- **Title:** FFmpeg filters «blackdetect» and «freezedetect» — official documentation
- **Author/Site:** FFmpeg project (official project documentation; LibreVideo «ayosec» mirror of ffmpeg-filters as fetched)
- **Source URLs:** https://ayosec.github.io/ffmpeg-filters-docs/7.1/Filters/Video/blackdetect.html ; https://ayosec.github.io/ffmpeg-filters-docs/7.1/Filters/Video/freezedetect.html ; source-level defaults from https://ffmpeg.org/doxygen/2.4/vf__blackdetect_8c_source.html
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official FFmpeg filter documentation; both pages fetched directly and the body (past the sidebar) verified verbatim from the saved output.

**Capture note:** Both ayosec 7.1.5 filter pages (blackdetect, freezedetect) were fetched directly; the body sections were read verbatim from the saved fetch output (freezedetect's parameter lines extracted with targeted search of the saved file). The blackdetect defaults were cross-checked against the doxygen source listing (vf__blackdetect_8c). Legitimacy flag: official documentation of the reference open-source video tool.

---

## 1. What it says (verbatim excerpts — FFmpeg filter documentation, 7.1.5)

blackdetect (since FFmpeg 0.11):

> "Detect video intervals that are (almost) completely black. Can be useful to detect chapter transitions, commercials, or invalid recordings."

> "The filter outputs its detection analysis to both the log as well as frame metadata. If a black segment of at least the specified minimum duration is found, a line with the start and end timestamps as well as duration is printed to the log with level info. In addition, a log line with level debug is printed per frame showing the black amount detected for that frame."

> "The filter also attaches metadata to the first frame of a black segment with key lavfi.black_start and to the first frame after the black segment ends with key lavfi.black_end. The value is the frame's timestamp. This metadata is added regardless of the minimum duration specified."

Options (verbatim):

> "black_min_duration, d — Set the minimum detected black duration expressed in seconds. It must be a non-negative floating point number. Default value is 2.0."

> "picture_black_ratio_th, pic_th — Set the threshold for considering a picture "black". Express the minimum value for the ratio: nb_black_pixels / nb_pixels for which a picture is considered black. Default value is 0.98."

> "pixel_black_th, pix_th — Set the threshold for considering a pixel "black". The threshold expresses the maximum pixel luma value for which a pixel is considered "black". The provided value is scaled according to the following equation: absolute_threshold = luma_minimum_value + pixel_black_th * luma_range_size. luma_range_size and luma_minimum_value depend on the input video format, the range is [0-255] for YUV full-range formats and [16-235] for YUV non full-range formats. Default value is 0.10."

Worked example:

> "The following example sets the maximum pixel threshold to the minimum value, and detects only black intervals of 2 or more seconds: blackdetect=d=2:pix_th=0.00"

freezedetect (since FFmpeg 4.2):

> "Detect frozen video."

> "This filter logs a message and sets frame metadata when it detects that the input video has no significant change in content during a specified duration. Video freeze detection calculates the mean average absolute difference of all the components of video frames and compares it to a noise floor."

> "The printed times and duration are expressed in seconds. The lavfi.freezedetect.freeze_start metadata key is set on the first frame whose timestamp equals or exceeds the detection duration and it contains the timestamp of the first frame of the freeze. The lavfi.freezedetect.freeze_duration and lavfi.freezedetect.freeze_end metadata keys are set on the first frame after the freeze."

Options (verbatim):

> "noise, n — Set noise tolerance. Can be specified in dB (in case "dB" is appended to the specified value) or as a difference ratio between 0 and 1. Default is -60dB, or 0.001."

> "duration, d — Set freeze duration until notification (default is 2 seconds)."

## 2. Facts

- blackdetect has existed since FFmpeg 0.11; freezedetect since 4.2.
- blackdetect defaults: minimum black duration **2.0 s**; a picture counts as black when ≥ **98%** of pixels are at or below the pixel threshold; pixel threshold default **0.10**, applied by formula `absolute_threshold = luma_minimum_value + pixel_black_th * luma_range_size` — for YUV full-range that is 0 + 0.10×255 = luma 25.5, for non-full-range 16 + 0.10×219 = luma 37.9. The docs' example `d=2:pix_th=0.00` requires fully-black frames.
- blackdetect output: info-level log lines with start, end, duration of each black segment; per-frame debug lines with the black amount; metadata `lavfi.black_start` / `lavfi.black_end` on the boundary frames — and the metadata is attached "regardless of the minimum duration specified".
- freezedetect: noise floor default **−60 dB** (0.001 as a difference ratio); freeze notification after **2 s**; outputs a message plus metadata `lavfi.freezedetect.freeze_start`, `freeze_duration`, `freeze_end` (seconds).
- Doxygen 2.4 source confirms the blackdetect defaults: `black_min_duration` initialised to 2.0, `picture_black_ratio_th` to 0.98, `pixel_black_th` to 0.10.

## 3. What it teaches

- The two canonical detector primitives — "black in the output" (blackdetect) and "the output stopped moving" (freezedetect) — exist in one installed tool, are scriptable, and return exactly the defect-localisation information (start, end, duration per segment) an output validator needs.
- The documented defaults are a baseline threshold policy: ≥ 2 s of black at ≥ 98% coverage, or ≥ 2 s of freeze under a −60 dB noise floor. Every knob is exposed, so an agent can tune per content type — but the defaults are also the sensible first setting.
- blackdetect's pixel threshold is **format-dependent** (full-range [0-255] vs non-full-range [16-235] scaling): the same `pixel_black_th` means different absolute luma. Comparing blackness across differently-formatted files needs care.
- blackdetect writes segment-boundary metadata even for black shorter than the minimum duration — a separate "raw blackness" signal that lets a validator report short black frames without changing the boolean verdict.
- freezedetect's noise floor is the same concept as EBU 0044B's similarity threshold (M-169): two frames are "the same" when their mean absolute difference stays under a floor. FFmpeg documents a concrete default (−60 dB / 0.001) for that floor.

**Cross-check note:** blackdetect and freezedetect are the exact filter components MediaQCTool runs in its black/freeze checks (M-147, Gap 9 side material); Vidchecker's freeze/corrupt-frame video tests (M-154) implement the same idea at product level; the 2 s / 2 s defaults here sit alongside the EBU frame-based settings (0044B: 5 frames, M-169; 0016B: 3 frames, M-170) — an agent must decide which scale its freeze check uses.

**M-167** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: the canonical FFmpeg detectors for black intervals and frozen video, with defaults, metadata semantics and the format-dependent pixel-threshold equation.