# FFmpeg quality filters (psnr, ssim, vif, msad, libvmaf) — official metric filters in FFmpeg

- **Title:** FFmpeg Filters Documentation — videotoolsrc filters psnr, ssim, vif, msad; libvmaf filter
- **Author/Site:** FFmpeg project (official docs as mirrored at the ayosec FFmpeg-filters docs site, FFmpeg 8.0.3)
- **Source URLs:** https://ayosec.github.io/ffmpeg-filters-docs/8.0/Filters/Video/psnr.html , .../ssim.html , .../vif.html , .../msad.html , .../libvmaf.html (FFmpeg official docs: https://ffmpeg.org/ffmpeg-filters.html)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official FFmpeg documentation; filter descriptions captured verbatim; the pages were partially truncated in capture (sidebar-only for some sections), recorded as a capture limit.

**Capture note:** Filter descriptions captured verbatim from the official docs mirror at access time; deeper option tables (e.g. full stats_file syntax of some filters) were partially elided in the capture. Legitimacy flag: official software documentation.

---

## 1. What it says (verbatim excerpts — filter descriptions)

psnr:

> "Obtain the average, maximum and minimum PSNR (Peak Signal to Noise Ratio) between two input videos."

ssim:

> "Obtain the SSIM (Structural SImilarity Metric) between two input videos."

vif:

> "Obtain the average VIF (Visual Information Fidelity) between two input videos."

msad:

> "Obtain the MSAD (Mean Sum of Absolute Differences) between two input videos."

libvmaf (filter overview): calculates a VMAF score for a reference/distorted pair using the libvmaf library; the FFmpeg integration doc (M-191) warns filters "synchronize based on timestamps instead of frames" and that `PTS-STARTPTS` is "crucial if… you cut your video out of a long video stream".

psnr option (from the docs' option table):

> "If specified the filter will use the named file to save the PSNR of each individual frame. When filename equals '-' the data is sent to standard output." (stats_file)

## 2. Facts

- FFmpeg ships four simple full-reference metric filters out of the box — `psnr`, `ssim`, `vif`, `msad` — plus the `libvmaf` filter when FFmpeg is built with `--enable-libvmaf`.
- Each compares two input videos and reports per-frame values plus average/max/min (PSNR), with an optional `stats_file` per-frame dump (e.g. to `-` for stdout).
- `libvmaf` gives VMAF, PSNR and more in one pass when the model and build support it (see M-191 and M-190).
- "MSAD" is the Mean Sum of Absolute Differences — a simple pixel-difference metric, one of the least perceptual of the family.

## 3. What it teaches

- An automated editing pipeline can compute real quality metrics with **no extra installs**: FFmpeg already has psnr/ssim/vif/msad and (with libvmaf) VMAF.
- The `stats_file '-'` convention means metric results can be streamed into a JSON/log pipeline as per-frame series — the same machine-readable pattern used by Gap 15/19 detectors.
- The contrast between psnr/ssim/vif/msad (simple FR filters) and libvmaf (the trained, fused metric) is the practical lesson: cheap filters for quick sanity, VMAF when perceptual fidelity matters.

**Cross-check note:** The Video-Dev tutorial (M-189) is a worked single-command VMAF+PSNR recipe using `libvmaf`; slhck's tool (M-190) wraps these same FFmpeg filters into per-frame + global JSON; M-196 shows VMAF correlating best with subjective scores among them.

**M-188** — Gap 18 material gathering — technical quality metrics: FFmpeg's built-in quality-metric filters — psnr, ssim, vif, msad, libvmaf.