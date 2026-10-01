# FFmpeg «blackframe», «signalstats» and «mpdecimate» — per-frame blackness, digitization-defect statistics and similar-frame (duplicate) detection

- **Title:** FFmpeg filters «blackframe», «signalstats», «mpdecimate» — official documentation
- **Author/Site:** FFmpeg project (official project documentation; LibreVideo «ayosec» mirror of ffmpeg-filters as fetched)
- **Source URLs:** https://ayosec.github.io/ffmpeg-filters-docs/7.1/Filters/Video/blackframe.html ; https://ayosec.github.io/ffmpeg-filters-docs/7.1/Filters/Video/signalstats.html ; https://ayosec.github.io/ffmpeg-filters-docs/7.1/Filters/Video/mpdecimate.html ; https://ffmpeg.org/doxygen/2.4/vf__blackframe_8c_source.html ; https://ffmpeg.org/ffmpeg-filters.html (4.3 metadata note)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official FFmpeg filter documentation; bodies verified verbatim from the saved fetch output.

**Capture note:** The three ayosec 7.1.5 pages were fetched directly; bodies (past the sidebar) were extracted with targeted search and verified letter-by-letter from the saved files. The blackframe implementation details come from the doxygen source listing; the `lavfi.blackframe.pblack` metadata note comes from the 4.3 filter docs. Legitimacy flag: official documentation of the reference open-source video tool.

---

## 1. What it says (verbatim excerpts — FFmpeg filter documentation, 7.1.5; implementation from doxygen)

### blackframe (since FFmpeg 0.7)

> "Detect frames that are (almost) completely black. Can be useful to detect chapter transitions or commercials. Output lines consist of the frame number of the detected frame, the percentage of blackness, the position in the file if known or -1 and the timestamp in seconds. In order to display the output lines, you need to set the loglevel at least to the AV_LOG_INFO value."

From the 4.3 documentation (metadata export):

> "This filter exports frame metadata lavfi.blackframe.pblack. The exported value is the percentage of pixels in the picture that are below the threshold value."

From the source (doxygen): initialisation `bamount = 98` (amount = per cent of pixels below threshold), `bthresh = 32` (threshold = pixel luma value); bounds checks `bamount > 100 || bthresh > 255`; per-pixel accumulation `pblack += p[x] < blackframe->bthresh`; decision `if (pblack >= blackframe->bamount)`.

### signalstats

> "Evaluate various visual metrics that assist in determining issues associated with the digitization of analog video media."

YMIN — "Display the minimal Y value contained within the input frame. Expressed in range of [0-255]."

YDIF — "Display the average of sample value difference between all values of the Y plane in the current frame and corresponding values of the previous input frame. Expressed in range of [0-255]."

tout — "Identify temporal outliers pixels. A temporal outlier is a pixel unlike the neighboring pixels of the same field. Examples of temporal outliers include the results of video dropouts, head clogs, or tape tracking issues."

vrep — "Identify vertical line repetition. Vertical line repetition includes similar rows of pixels within a frame. In born-digital video vertical line repetition is common, but this pattern is uncommon in video digitized from an analog source. When it occurs in video that results from the digitization of an analog source it can indicate concealment from a dropout compensator."

brng — "Identify pixels that fall outside of legal broadcast range."

Usage examples (verbatim): `ffprobe -f lavfi movie=example.mov,signalstats="stat=tout+vrep+brng" -show_frames` ; `ffprobe movie.mov -vf signalstats -show_entries frame_tags=lavfi.signalstats.YMAX,lavfi.signalstats.YMIN` ; `ffplay example.mov -vf signalstats="out=brng:color=red"`

### mpdecimate

> "Drop frames that do not differ greatly from the previous frame in order to reduce frame rate."

max — "Set the maximum number of consecutive frames which can be dropped (if positive), or the minimum interval between dropped frames (if negative). If the value is 0, the frame is dropped disregarding the number of previous sequentially dropped frames."

hi, lo, frac — "Set the dropping threshold values." "Values for hi and lo are for 8x8 pixel blocks and represent actual pixel value differences, so a threshold of 64 corresponds to 1 unit of difference for each pixel, or the same spread out differently over the block." "A frame is a candidate for dropping if no 8x8 blocks differ by more than a threshold of hi, and if no more than frac blocks (1 meaning the whole image) differ by more than a threshold of lo." "Default value for hi is 64\*12, default value for lo is 64\*5, and default value for frac is 0.33."

## 2. Facts

- blackframe: per-frame percentage-of-blackness. `amount` (default **98**) = per cent of pixels at/below the threshold; `threshold` (default **32**) = pixel luma value; since 0.7. Exports `lavfi.blackframe.pblack` metadata since 4.3. Values are bounds-checked (amount ≤ 100, threshold ≤ 255).
- signalstats: a family of per-frame statistics. YMIN/YMAX — luma extremes ([0-255]); YDIF — mean absolute luma difference vs the previous frame (a direct inter-frame similarity measure); tout — temporal outliers (dropouts, head clogs, tape tracking); vrep — vertical line repetition (dropout-compensator concealment in digitized analog); brng — pixels outside legal broadcast range. Readable via ffprobe `-show_entries frame_tags=lavfi.signalstats.*` or visualised by ffplay with `out=brng:color=red`.
- mpdecimate: block-based similar-frame detector over 8×8 blocks; "similar" is quantified in actual pixel-value units — **64 = 1 unit of difference per pixel** (or the same spread over the block). Defaults: hi = 64×12 (=768), lo = 64×5 (=320), frac = 0.33 (i.e. at most one third of blocks may differ by more than lo); max default 0 means drop regardless of consecutive-frame count.

## 3. What it teaches

- Three complementary frame-statistics primitives: blackframe says how black a *single frame* is (percentage plus exported `pblack` metadata); signalstats provides a per-frame statistic vector — including YDIF, a literal freeze-detector building block; mpdecimate shows the block-based criterion for "this frame is a duplicate of the previous" — the same signal used to detect duplicated frames and to express similarity thresholds.
- The block-similarity quantification ("a threshold of 64 corresponds to 1 unit of difference for each pixel") is the concrete reference when translating "near-identical" thresholds (EBU 0044B's 0.85, M-169) or a freeze detector's noise floor (M-167) into an implementation.
- signalstats frames analog-digitization defects (dropouts, head clogs, tracking → tout; dropout concealment → vrep) as measurable categories. For born-digital output only brng / YMIN / YMAX / YDIF apply, but the vocabulary carries over when validating digitized analog material.
- All three are read-only analysis filters: they compute statistics/metadata without altering the stream — usable in a pure validation pass over a finished file.

**Cross-check note:** signalstats' tout/vrep/brng appear identically in QCTools (M-165, Gap 15); mpdecimate is the similar-frame cousin of freezedetect's similarity test (M-167); similarity-threshold policy at product level appears in EBU 0044B (0.85, M-169) and Auto QC (M-173).

**M-168** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: per-frame blackness (blackframe), the digitization-defect statistics family (signalstats) and the block-similarity duplicate criterion (mpdecimate).