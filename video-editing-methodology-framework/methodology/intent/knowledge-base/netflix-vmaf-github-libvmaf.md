# netflix/vmaf (libvmaf) — the VMAF library, its bundled metrics, models and FFmpeg integration doc

- **Title:** VMAF – Video Multi-Method Assessment Fusion (Netflix/vmaf repository, libvmaf)
- **Author/Site:** Netflix — GitHub repository, https://github.com/Netflix/vmaf
- **Source URLs:** https://github.com/Netflix/vmaf (README), https://github.com/Netflix/vmaf/blob/master/resource/doc/ffmpeg.md (FFmpeg integration doc)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — first-party repository of the metric authors; README and ffmpeg.md captured verbatim at access time.

**Capture note:** README intro, versioning history and the ffmpeg.md integration doc captured verbatim at access time. Legitimacy flag: first-party source code repository of the metric's originator.

---

## 1. What it says (verbatim excerpts — README)

> "VMAF is an Emmy-winning perceptual video quality assessment algorithm developed by Netflix. This software package includes a stand-alone C library libvmaf and its wrapping Python library. The Python library also provides a set of tools that allows a user to train and test a custom VMAF model."

> "Also included in libvmaf are implementations of several other metrics: PSNR, PSNR-HVS, SSIM, MS-SSIM and CIEDE2000."

## 2. What it says (verbatim excerpts — resource/doc/ffmpeg.md)

> "PTS-STARTPTS synchronizes the PTS (presentation timestamp) of the two videos (this is crucial if one of your videos does not start at PTS 0, for example, if you cut your video out of a long video stream)."

> "FFmpeg filters synchronize based on timestamps instead of frames."

> (Example filtergraph, verbatim): `scale=576x324,format=yuv420p,libvmaf=log_path=/dev/stdout:log_fmt=json` with `bmul=0` … `PTS-STARTPTS`; default `model_path` `/usr/local/share/model/vmaf_float_v0.6.1.json`.

## 3. Facts

- Netflix/vmaf contains libvmaf (C library) plus a Python library; models live in the `model/` directory; trained/tunable via the Python tools.
- libvmaf is the canonical home of VMAF plus bundled implementations of PSNR, PSNR-HVS, SSIM, MS-SSIM and CIEDE2000 — i.e. one dependency provides a whole metric suite.
- Versioning history captured at access time: 2026-06 news of the new VMAF v1 models; 2023-12-07 libvmaf v3.0.0; earlier 2020-12-03 v2.0.0 (fixed-point SIMD); license BSD+Patent (changed from Apache 2.0 on 2020-02-27).
- The FFmpeg doc flags timestamp-based synchronization: after cutting a clip out of a long stream, PTS offsets must be reset (`PTS-STARTPTS`) or the pair is compared frame against wrong frame.

## 4. What it teaches

- The first-party README state that VMAF is an "Emmy-winning perceptual video quality assessment algorithm" and that libvmaf ships PSNR/SSIM/MS-SSIM/CIEDE2000 as well: one library covers both the perceptual metric and its simpler relatives.
- The PTS warning is a concrete, nameable bug source for an editing pipeline: a trimmed segment compared against a reference without `PTS-STARTPTS` silently misaligns — a strong candidate for a Gap 18 benchmark ("after a cut, metrics align correctly").
- Using the authors' own integration instructions (scale, format, log_path to stdout, JSON) is the documented baseline the tool wrappers (M-190) and tutorials (M-189) mirror.

**Cross-check note:** The TechBlog (M-184) is the design story of VMAF; M-190's model table maps to the v1 models announced in this repo; M-196 and M-198 validate VMAF against subjective scores and extend it with CAMBI for banding.

**M-191** — Gap 18 material gathering — technical quality metrics: netflix/vmaf — libvmaf as metric home (VMAF, PSNR, PSNR-HVS, SSIM, MS-SSIM, CIEDE2000), the v1 model news, and the PTS-alignment caveat for cut clips.