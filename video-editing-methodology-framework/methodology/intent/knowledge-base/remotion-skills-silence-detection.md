# remotion-skills — adaptive silence detection via loudnorm's measured threshold

- **Title:** remotion-skills — silence detection skill: loudnorm measurement → silencedetect with the measured input_thresh
- **Author/Site:** Remotion community skills collection (GitHub) — repo README/docs
- **Source URLs:** remotion skill docs (silence-detection) captured via websearch excerpt at access time
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — community-provided skill documentation (open source); captured via search excerpt (partially truncated).

**Capture note:** the silence-detection skill README captured via websearch at access time; the concrete two-step technique below is quoted as captured. Re-verify on the repo before quoting in any built artifact. Legitimacy flag: open-source skill docs (secondary capture).

---

## 1. What it says (verbatim excerpts — silence-detection skill, as captured)

> "1. Analyze the loudness of the input media: run loudnorm with print_format=json over the whole file … read the measured 'input_thresh' value from the JSON output."
> "2. Use that measured threshold as the noise level for silence detection: silencedetect=noise=${THRESH}dB:d=0.5 …"
> "3. Trim the detected silences with trimBefore/trimAfter …"

## 2. Facts

- The skill computes the silencedetect noise threshold **adaptively from the content itself**: instead of a fixed -30 dB (M-149), it lets loudnorm's measurement pass expose the file's actual noise floor (`input_thresh`) and feeds it back into silencedetect.
- This is measurement-loop feedback of exactly the FFmpeg JSON metadata documented in M-139 (loudnorm print_format=json → input_thresh).
- Fixed-threshold silence cutting is the classic failure mode: too-high thresholds treat quiet speech as silence; the adaptive route is the fix, at the cost of a two-pass analysis.

## 3. What it teaches

- The measurable, reproducible way to set a silence threshold is to derive it from the file's own noise floor (loudnorm's measured input_thresh) rather than a hard-coded dB value — an agent should do the same instead of guessing -30 dB.
- The technique generalises: any RFC-appropriate threshold (loudness target, TP limit) can be derived from measurement of the same file (single-measurement, then act) — the "measure first" discipline of M-139 and the loudness specs M-134/M-136.
- Cutting decisions belong after detection, with the measured context (both noise floor and content domain) in hand — same two-pass loop as M-149 but with an adaptive threshold.

**Cross-check note:** reuses loudnorm/silencedetect (M-139) and the EBU loudness framework (M-134/M-136); improves on M-149's fixed threshold; matches the "deterministic detection, then act" pattern of M-147.

**M-150** — Gap 17, Tier 4 material gathering — audio output QC: adaptive silence-detection technique from measured loudness thresholds.