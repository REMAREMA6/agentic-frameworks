# FFmpeg — audio analysis filters for QC (astats, loudnorm, silencedetect, volumedetect, ebur128)

- **Title:** FFmpeg Filters Documentation — audio analysis filters (astats, loudnorm, silencedetect, volumedetect, ebur128)
- **Author/Site:** FFmpeg project — https://ffmpeg.org/ffmpeg-filters.html
- **Source URLs:** https://ffmpeg.org/ffmpeg-filters.html (captured copy: /home/lordwhitefire/.local/share/opencode/tool-output/tool_08bdc7d75001zbwq11phcAAtnf — astats §8.59, loudnorm §8.97, silencedetect §8.107, volumedetect §8.121, ebur128 §20.10)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official project documentation, captured verbatim from the doc body.

**Capture note:** the ffmpeg-filters.html page was captured in full via webfetch and the body read with the read tool at the listed section lines (clean text). These are the official filter definitions, not paraphrases. Legitimacy flag: official tool documentation (primary).

---

## 1. What it says (verbatim excerpts — ffmpeg-filters.html)

astats (§8.59):

> "Display time domain statistical information about the audio channels. Statistics are calculated and printed for each audio channel."

> "A metadata key per channel … is also added, 'lavfi.astats.X.Y', with X the channel number starting from 0 and Y the name of the statistics."

> "length — Set the length of the window in seconds … Default value is 0.05."

> "The Keys … Abs_Peak_count, Abs_Peak_level, Bit_depth, Crest_factor, DC_offset, Dynamic_range, Entropy, Flat_factor, Flatness, Max_difference, Max_level, Mean_difference, Mid_side, Min_difference, Min_level, Noise_floor, Noise_floor_count, Norm_max_level, Norm_min_level, Peak_count, Peak_level, RMS_difference, RMS_level, RMS_peak, RMS_trough, Zero_crossings, Zero_crossings_rate"

loudnorm (§8.97):

> "EBU R128 loudness normalization. Includes both dynamic and linear normalization modes. Support for both single pass (livestreams, files) and double pass (files) modes. This algorithm can target IL, LRA, and maximum true peak. In dynamic mode, to accurately detect true peaks, the audio stream will be upsampled to 192 kHz."

> "I — Sets the target integrated loudness … target of -24 LUFS (I = -24) / LRA — target loudness range −23 … limitation / TP — target maximum true peak −19 … limitation" (defaults I=-24, LRA=7, TP=-2)

> "linear — Normalize by exactly the measured amount of true peak to true peak … If print_format is set to json, the JSON will include the measured values input_i, input_tp, input_lra, input_thresh, output_i, output_tp, output_lra, output_thresh, target_offset."

silencedetect (§8.107):

> "Detect silence in an audio stream."

> "noise must be between 0 and 1 … default is 0.001 (about -60dB)" / "duration — set the duration of silence … default duration is 2 seconds" / "mono — if set, the silence detection is done on each channel separately"

> "silencedetect=n=-50dB:d=5" (example) and "ffmpeg -i silence.mp3 -af silencedetect=noise=0.0001 -f null -" (example)

volumedetect (§8.121):

> "Detect the volume of the input video."

> "mean_volume: -27 dB" / "max_volume: -4 dB" / "histogram_4db: 6" / "In other words, raising the volume by +4 dB does not cause any clipping, raising it by +5 dB causes clipping for 6 samples, etc."

ebur128 (§20.10):

> "EBU R128 scanner filter. This filter performs an analysis of the input audio and applies loudness changes in order to make it compliant with the EBU R128 recommendation."

> "By default, it logs a message at a frequency of 10Hz with the Momentary loudness (identified by M), Short-term loudness (S), Integrated loudness (I) and Loudness Range (LRA)."

> "ffplay -f lavfi -i 'amovie=input.mp3,ebur128=video=1:meter=18 [out0][out1]'" (example) / "ffmpeg -nostats -i input.mp3 -filter_complex ebur128=peak=+0.1 -f null -" (example) / "ebur128=metadata=1" → per-block "lavfi.r128.M" metadata for adrawgraph (line 12697 of the capture)

## 2. Facts

- FFmpeg ships a complete, official toolchain to measure every audio-QC quantity in the EBU/ITU/industry specs: astats (statistical/time-domain, incl. clipping-related Abs_Peak_count/Peak_count and phase-related Mid_side), loudnorm and ebur128 (R 128 loudness/I-LRA-TP), silencedetect (start/end/silence durations), volumedetect (RMS vs peak levels, clipping histogram).
- loudnorm is a corrector (dynamic or linear) with a measurement mode; ebur128 is the scanner/meter that logs M/S/I/LRA at 10 Hz and true-peak per BS.1770; both are the practical engines for the -23 LUFS / dBTP checks.
- volumedetect's histogram is effectively a clipping detector: any histogram bucket above 0 dB means clipped samples (the doc's own example explains the +4 dB vs +5 dB cases).
- silencedetect's output (silence_start/silence_end/silence_duration) is the standard input for automated silence-removal pipelines (M-149 uses exactly this + loudnorm).

## 3. What it teaches

- An agent has all the measurement primitives it needs in one installed tool — no special audio-QC software required to enforce the Clearcast/EBU threshold set (M-137 combines them into a spec).
- The right filter per defect class: loudness drift → ebur128 I/LRA; clipping → astats/volumedetect histograms; silence → silencedetect; phase → astats Mid_side (and the Clearcast mean-phase floor); inter-sample true peak → ebur128/loudnorm (BS.1770 oversampled TP).
- Measurement and correction must not be conflated: ebur128 measures, loudnorm normalises; a QC agent should measure first (single pass), decide, then apply loudnorm's linear (library) normalization in a second pass.

**Cross-check note:** the numbers these filters implement come from M-134/M-135/M-136 (R 128, BS.1770, Tech trio); their output schema is reused by real pipelines in M-149 (video-review-os) and M-150 (remotion-skills).

**M-139** — Gap 17, Tier 4 material gathering — audio output QC: the official FFmpeg filter definitions for measuring loudness, silence, clipping/volume and statistical defects.