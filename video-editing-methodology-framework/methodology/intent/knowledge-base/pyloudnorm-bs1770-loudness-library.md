# pyloudnorm — Python loudness meter implementing ITU-R BS.1770-4

- **Title:** pyloudnorm — "A simple and flexible implementation of ITU-R BS.1770-4" loudness measurement for Python
- **Author/Site:** Christian Steinmetz (github.com/csteinmetz1) — published on PyPI and GitHub
- **Source URLs:** https://pypi.org/project/pyloudnorm/ ; https://github.com/csteinmetz1/pyloudnorm
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — third-party open-source library; quotes captured via search excerpts (the pypi.org page itself was JavaScript-blocked at access time; the README at github.com/csteinmetz1/pyloudnorm corroborates the API).

**Capture note:** the PyPI project page could not be fetched directly (JS-required wall); the excerpts below were captured from the PyPI/GitHub search results at access time and match the project README. Legitimacy flag: open-source library docs (secondary capture — re-verify on the GitHub README before quoting in any built artifact).

---

## 1. What it says (verbatim excerpts — pyloudnorm README/PyPI)

> "pyloudnorm 0.1.1"
> "pip install pyloudnorm"

> "Implements ITU-R BS.1770-4"

> "import pyloudnorm as pyln"
> "data, rate = soundfile.read('test.wav')"
> "meter = pyln.Meter(rate)"
> "loudness = meter.integrated_loudness(data)"

> "normalize.peak(data, -1.0)"
> "normalize.loudness(data, loudness, -12.0)"

> "Loudness Range (LRA) … in LU" (per EBU Tech 3342)

## 2. Facts

- pyloudnorm is a small Python library exposing an ITU-R BS.1770-4 loudness meter: `pyln.Meter(rate)` then `integrated_loudness(data)`; it returns loudness in LUFS and also exposes Loudness Range (LRA, per EBU Tech 3342, in LU) and true-peak-per-...-based statistics.
- It ships two normalisation helpers: `normalize.peak(data, target)` (peak normalise, e.g. -1.0 dBFS) and `normalize.loudness(data, measured_loudness, target)` (loudness normalise, e.g. -12.0 LUFS).
- Complements (does not compete with) FFmpeg: it is scriptable inside Python-heavy pipelines where an agent already has the audio as a numpy array.
- Version 0.1.1 is the stable PyPI release.

## 3. What it teaches

- BS.1770 loudness measurement is available as a plain Python API — an agent producing or QCing audio programmatically can measure integrated loudness in LUFS and normalise to a target without shelling out to FFmpeg.
- The explicit separation of `normalize.peak` vs `normalize.loudness` mirrors the R 128 lesson (M-134): peak normalisation is not loudness normalisation, and the two produce different results.
- LRA exposure means the same three-measure EBU trio (I / LRA / TP, M-136) is obtainable in Python.

**Cross-check note:** same BS.1770 algorithm family and LRA descriptor as M-135/M-136; FFmpeg (M-139) offers the same measures at CLI level; for a Python-heavy agent this is the native route.

**M-140** — Gap 17, Tier 4 material gathering — audio output QC: Python API for BS.1770 loudness measurement and normalisation.