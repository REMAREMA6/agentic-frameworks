# PySceneDetect — Detection Algorithms (ContentDetector, AdaptiveDetector, ThresholdDetector)

- **Title:** PySceneDetect v0.6.1 API documentation — Detection Algorithms
- **Author/Site:** PySceneDetect project (scenedetect.com, GitHub: Breakthrough/PySceneDetect)
- **Source URL:** https://www.scenedetect.com/docs/0.6.1/api/detectors.html · https://www.scenedetect.com/
- **Date accessed:** 2026-09-08

Captured from the PySceneDetect API documentation pages for the `scenedetect.detectors`
module. Scope: the three published detection algorithms — what signal each one compares,
how the threshold is applied, and what each is designed to catch. Tool-level material:
the underlying methodology (color-histogram differences, adaptive rolling-average
thresholding, intensity thresholds) is covered at the methodology level by the surveys
(M-16 Lienhart, M-17 Abdulhussain) and the method papers (M-18, M-20).

---

## 1. What each detector does

> **ContentDetector** — "compares the difference in content between adjacent frames
> against a set threshold/score, which if exceeded, triggers a scene cut." It "Detects fast
> cuts using changes in colour and intensity between frames", where the difference is
> measured in the HSV colour space with per-component weights for hue, saturation, and
> luminance, and an optional edge difference that is off by default.

> **AdaptiveDetector** — a "Two-pass detector that calculates frame scores with
> ContentDetector, and then applies a rolling average when processing the result that can
> help mitigate false detections in situations such as camera movement."

> **ThresholdDetector** — "Detects transitions below a set pixel intensity (cuts or fades
> to black)."

## 2. Facts (context, not restriction)

- Content-based, non-learned method. Default content component weights are hue=1.0,
  sat=1.0, lum=1.0, edges=0.0 (edge difference off by default).
- The `AdaptiveDetector` is the concrete, tool-level form of the adaptive-threshold idea
  that the survey literature describes generically as a CLDS method (see M-17).
- The `ThresholdDetector` targets fades to/from black — the edit type that M-16 (Lienhart)
  describes detecting via standard deviation of pixel intensities.
- Tool-level source; the methodology behind these detectors is covered by M-16/M-17 and
  the method papers M-18/M-20.

## 3. What it teaches

- Detecting hard-cut scene boundaries from frame-to-frame visual differences (HSV color +
  intensity), with a tunable per-component weighting scheme.
- An adaptive (two-pass, rolling-average) threshold technique for reducing false
  detections under camera movement.
- A fade-to-black/from-black transition detector via pixel-intensity thresholding.