# quality-metrics — Reasoning Extraction

## rapique-ugc-vqa.md
**Reliability**: HIGH
**Patterns**:
- Accuracy-vs-cost trade-off as design driver
- Feature fusion as standard architecture
- Temporal quality must be modelled, not appended
- Content-class awareness for UGC

## brisque-nr-iqa.md
**Reliability**: HIGH
**Patterns**:
- Distortion-genericity as deliberate constraint
- Naturalness-as-quality premise
- Continuous vs categorical signal division of labor

## ssim-structural-similarity.md
**Reliability**: HIGH
**Patterns**:
- Full-reference condition restated as QC precondition
- Reference-choice priority: structural comparison over pixel difference
- Baseline-not-final-word reasoning

## msssim-multiscale-structural-similarity.md
**Reliability**: HIGH
**Patterns**:
- Viewing-condition flexibility as motivation
- Incremental-upgrade reasoning
- Caveat: MS-SSIM performs poorly on SR content

## vif-visual-information-fidelity.md
**Reliability**: HIGH
**Patterns**:
- Information-theoretic branch choice
- Production-scale proof (Netflix) as strongest evidence
- Prefer fusion over standalone use

## netflix-vmaf-techblog.md
**Reliability**: HIGH
**Patterns**:
- Why metrics exist: economics (human review doesn't scale)
- Known-wrong-but-de-facto-standard: PSNR
- Fusion as design technique
- VMAF scores not comparable across different source titles

## msu-codec-metric-comparison.md
**Reliability**: HIGH
**Patterns**:
- Independent confirmation as validation method
- Ordinal decision-making: VMAF > MS-SSIM > SSIM > VIF > PSNR
- Range-dependence caveat

## vqeg-frtv2.md
**Reliability**: HIGH
**Patterns**:
- Formal pre-approval validation science
- Validation must be re-run as conditions change
- Standards-embedding as legitimacy

## ntia-vqm.md
**Reliability**: HIGH
**Patterns**:
- Standards-embedding as credibility strategy
- Reference-quality precondition thinking
- Known-limitation disclosure

## niqe.md
**Reliability**: HIGH
**Patterns**:
- Zero-training blindness as design goal
- Deviation-from-naturalness as monitoring signal

## ffmpeg-quality-filters.md
**Reliability**: HIGH
**Patterns**:
- Zero-install technique choice
- Cheap-vs-fused tiering
- Machine-readable output design

## video-dev-vmaf-psnr-tutorial.md
**Reliability**: HIGH
**Patterns**:
- Automation-over-human-scaling motivation
- Alignment preconditions as test checklist
- Model choice is a real decision (1080p vs phone vs 4K)

## ffmpeg-quality-metrics-slhck.md
**Reliability**: HIGH
**Patterns**:
- Tooling-wraps-preconditions design
- Scenario-based model selection matrix
- 10-bit precision for banding detection

## netflix-vmaf-github-libvmaf.md
**Reliability**: HIGH
**Patterns**:
- One-dependency metric suite
- Timestamp-alignment as named bug source
- Training/tunability as capability

## piq-pytorch-image-quality.md
**Reliability**: MEDIUM
**Patterns**:
- Ecosystem-consistency technique choice
- Metrics-as-losses reasoning

## scikit-image-metrics.md
**Reliability**: HIGH
**Patterns**:
- Zero-footprint programmatic checks
- MSE caveat from independent vendor

## hevc-transcoding-quality-loss.md
**Reliability**: HIGH
**Patterns**:
- First-generation as quality ceiling
- Never re-encode from already-encoded file

## aim2024-sr-qa-challenge.md
**Reliability**: HIGH
**Patterns**:
- Operation-class determines metric suitability
- Plausibility vs pixel-matching for SR

## erqa-sr-quality.md
**Reliability**: HIGH
**Patterns**:
- Same metric, operation-dependent validity
- Validate per operation class

## vmafba-banding.md
**Reliability**: HIGH
**Patterns**:
- Artifact-class augmentation of fused metric
- Banding as measurable defect class with own signal (CAMBI)