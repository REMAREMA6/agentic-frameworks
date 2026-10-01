# E11: audio-output-qc — Reasoning Extraction

## ebu-r128-loudness-normalisation.md
**Reliability**: HIGH
**Patterns**:
- Priority: loudness normalisation over peak normalisation
- Trust validation: measure on actual file, compare against target

## itu-bs1770-loudness-true-peak-algorithm.md
**Reliability**: HIGH
**Patterns**:
- True peak is continuous-time, higher than any sample
- Gated and K-weighted measurement pipeline
- ~0.5 dB under-read justifies 1 dB headroom rule

## ebu-tech-3341-3342-3343-loudness-metering-lra-production.md
**Reliability**: HIGH
**Patterns**:
- Verification triple: integrated loudness + LRA + max true peak
- LRA defends against volume inconsistency
- ±1.0 LU tolerance as practical concession

## clearcast-broadcast-audio-qc-spec.md
**Reliability**: HIGH
**Patterns**:
- Enforcement body: hard thresholds, not recommendations
- Stricter than EBU: -3 dBTP vs -1 dBTP
- Every check maps to FFmpeg primitive
- Failures graded by severity

## godsill-rayner-digital-audio-restoration-click-detection.md
**Reliability**: HIGH
**Patterns**:
- Click detection is serious statistical signal-processing
- Principled formulation: AR model + EM/MAP
- Classical baseline against which learned detectors compared

## ffmpeg-audio-analysis-filters.md
**Reliability**: HIGH
**Patterns**:
- All measurement primitives in one tool
- Measurement and correction must not be conflated
- loudnorm dynamic vs linear modes

## pyloudnorm-bs1770-loudness-library.md
**Reliability**: MEDIUM
**Patterns**:
- Choose native tool for ecosystem
- normalize.peak vs normalize.loudness separation

## nisqa-deep-cnn-self-attention-speech-quality.md
**Reliability**: HIGH
**Patterns**:
- Non-intrusive quality assessment viable
- Per-dimension output maps to defect families
- Trained on speech domain

## dnsmos-non-intrusive-speech-quality-metric.md
**Reliability**: HIGH
**Patterns**:
- SIG/BAK/OVRL decomposition: separate distortion from noise from overall
- Non-intrusive + cross-domain outperformance

## torchaudio-squim-reference-less-quality.md
**Reliability**: HIGH
**Patterns**:
- Reference-less ≠ heuristic: learned estimators
- Keep deterministic meters for loudness/glitch; use learned for perceptual

## mumtaz-ucg-nonintrusive-audio-quality-gru.md
**Reliability**: HIGH
**Patterns**:
- UGC-trained model for heterogeneous content
- Stacked GRU as state of art for non-intrusive UGC

## wolff-ismir-audio-defect-detection-deep-networks.md
**Reliability**: HIGH
**Patterns**:
- Context sensitivity: click may be artifact or defect
- Domain must match material (music vs speech)

## zaviska-audio-declipping-survey.md
**Reliability**: HIGH
**Patterns**:
- Clipping has formal taxonomy
- Evaluation with SDR + perceptual metrics
- Distinguish detection from restoration

## mediqctool-automated-broadcast-qc.md
**Reliability**: MEDIUM
**Patterns**:
- Territory determines target: ATSC A/85 vs EBU R 128
- Freeze + silence in combined output QC

## venera-pulsar-quasar-automated-qc.md
**Reliability**: MEDIUM
**Patterns**:
- Commercial QC: binary pass/fail per check
- Audio checklist: mute/silence/loudness/peak/clipping/dropout

## video-review-os-audio-silence-render-pipeline.md
**Reliability**: MEDIUM
**Patterns**:
- Two-pass detect-then-act loop
- Silence threshold choice controls over/under-trimming

## remotion-skills-silence-detection.md
**Reliability**: MEDIUM
**Patterns**:
- Derive thresholds from file's own measurement
- Adaptive, content-derived thresholds

## auphonic-automated-audio-post-production-service.md
**Reliability**: MEDIUM
**Patterns**:
- Core operations commercially available as service
- Filler-word removal distinct from silence detection
- Reversible, auditable workflow with cut lists