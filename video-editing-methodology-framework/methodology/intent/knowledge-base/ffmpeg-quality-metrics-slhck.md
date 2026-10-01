# slhck/ffmpeg-quality-metrics — MIT-licensed wrapper around FFmpeg for PSNR / SSIM / VIF / MSAD / VMAF

- **Title:** FFmpeg Quality Metrics (ffmpeg-quality-metrics)
- **Author/Site:** Werner Robitza (slhck) — GitHub repository
- **Source URLs:** https://github.com/slhck/ffmpeg-quality-metrics — PyPI: https://pypi.org/project/ffmpeg-quality-metrics
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH for the tool's own README (captured verbatim at access time); tool-level reliability is MEDIUM-HIGH — an actively maintained single-maintainer open-source wrapper (558 stars), passing calls through to FFmpeg/libvmaf rather than re-implementing metrics.

**Capture note:** README captured verbatim at access time, including the metrics table, VMAF model list and option help text. Legitimacy flag: open-source project documentation (MIT license).

---

## 1. What it says (verbatim excerpts — README)

> "Calculate various video quality metrics with FFmpeg. Currently supports: ✅ PSNR ✅ SSIM ✅ VIF ✅ MSAD ✅ VMAF"

> "The distorted file will be automatically scaled to the resolution of the reference, and the default metrics (PSNR, SSIM) will be computed."

> "The files are decoded and trimmed in the filtergraph; neither input is re-encoded. Metrics stop at the end of the shorter aligned stream, so trailing content from the longer file is not compared against a repeated final frame."

On VMAF models (verbatim):

> "The `vmaf_v1.0.16*` files are the new generation of models (VMAF v1), released in June 2026, which offer better accuracy than the v0 models."

> "VMAF v1 should ideally be applied at 10-bit precision for SDR content, which helps more accurately capture the presence of banding. Use the `--vmaf-10bit` option to convert both inputs to 10 bit before calculating VMAF, even if they are 8-bit."

On output (verbatim):

> "It will output: the per-frame metrics; global statistics (min/max/average/standard deviation); a GUI, if you want to visualize the results interactively in a browser."

## 2. Facts

- Python 3.9+, FFmpeg 7.1+ required; installable as `pipx install ffmpeg-quality-metrics` / `pip3 install --user ffmpeg-quality-metrics`; Docker image available; MIT license.
- Metrics with scale conventions: PSNR in dB (higher better); SSIM 0-100 (higher better); VMAF 0-100 (higher better); VIF 0-100 (higher better); MSAD ≥ 0 (higher worse).
- Per-frame output plus global min/max/avg/stddev; JSON or CSV output; optional interactive browser dashboard (Plotly Dash), `--dist-delay` for time alignment, `--start-offset`/`--num-frames` for segment analysis, `--vmaf-features` for extra VMAF features (psnr, psnr_hvs, ciede, cambi, vif, adm, motion, ssim, ms_ssim).
- Bundles the VMAF v0 and v1 model files (v1 models, e.g. `vmaf_v1.0.16_3d0h.json`, released June 2026) and requires libvmaf > 3.2.0 for v1; built-in selection table maps viewing scenario (1080p 3H, phone 5H, 4K 1.5H/3H, HFR variants) to model file.
- The CAMBI feature (banding) is exposed with parameters (e.g. `--vmaf-features cambi:full_ref=true`); `enable_transform=true` model param replaces the old `phone_model`.

## 3. What it teaches

- This is the ready-made, license-clean way to run the full metric battery (PSNR, SSIM, VIF, MSAD, VMAF) as one automated check with JSON output — essentially a turnkey implementation of Gap 18's "named tool" ask.
- The VMAF model table is a practical decision matrix: pick the model by viewing scenario (1080p/phone/4K, plus HFR), not by habit; and prefer 10-bit input for v1 models, especially to catch banding.
- The design decisions (auto-scale distorted to reference, trim to shorter stream, never re-encode) are the same preconditions Video-Dev (M-189) and Netflix (M-191) insist on — the tool encodes those preconditions into defaults.

**Cross-check note:** The tool wraps exactly the FFmpeg filters of M-188 (psnr/ssim/vif/msad/libvmaf); its VMAF v1/CAMBI story ties to the VMAFBA banding research (M-198) and the libvmaf README (M-191).

**M-190** — Gap 18 material gathering — technical quality metrics: the slhck FFmpeg quality-metrics wrapper — supported metrics, per-frame/global JSON output, VMAF v0/v1 model selection and CAMBI.