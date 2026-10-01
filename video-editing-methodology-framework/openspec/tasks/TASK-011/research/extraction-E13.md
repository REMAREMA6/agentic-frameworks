# defect-detection — Reasoning Extraction

## ffmpeg-blackdetect-freezedetect-defect-detection-filters.md
**Reliability**: HIGH
**Patterns**:
- Two canonical detectors in one scriptable tool: blackdetect + freezedetect
- Defaults are baseline threshold policy, every knob exposed
- Comparison across formats needs care (luma range scaling)
- Decouple boolean verdict from raw signal (metadata written regardless)
- Scale of detection is explicit design decision
- Noise-floor concept shared across methods

## ffmpeg-blackframe-signalstats-mpdecimate-frame-statistics-duplicate-detection.md
**Reliability**: HIGH
**Patterns**:
- Complementary primitives by what each answers
- Concrete similarity quantification enables threshold translation
- Scope defect vocabulary to content type
- Prefer read-only analysis filters for validation

## ebu-qc-0044b-video-freeze-parameterisation.md
**Reliability**: HIGH
**Patterns**:
- Freeze check as thresholds problem, not binary test
- Check vs Measure semantics differ deliberately
- Default scale is critical trade-off (5 frames vs FFmpeg 2s)
- Near-identical decisions must tolerate re-encoding
- Resolve inter-check ambiguity by exclusion

## ebu-qc-0016b-constant-colour-frames.md
**Reliability**: HIGH
**Patterns**:
- Black detection as four-way conjunction
- "Black" is narrow colour window, not "very dark"
- Constant-colour runs as evidence of pipeline failure
- Duration is frame-scaled, not seconds-scaled

## ebu-qc-0272b-black-frames-report.md
**Reliability**: HIGH
**Patterns**:
- Separate intentional from unexpected black before judging
- "Black frames found" is not automatically a failure
- Use EBU taxonomy as classification vocabulary

## ntia-dropped-frame-nr-rr-metric.md
**Reliability**: HIGH
**Patterns**:
- Formalise what per-frame statistics hint at
- Attribute repeated-frame runs to mechanism before calling defect
- Refine tolerance by drop duration
- Ground truth has subjective element

## wang-farid-double-compression-duplication.md
**Reliability**: HIGH
**Patterns**:
- Duplication detectable via correlation structure
- Design against documented failure modes (static scenes, post-processing)
- Bitstream-level vs pixel-level evidence are complementary

## swgde-best-practices-digital-video-authentication.md
**Reliability**: HIGH
**Patterns**:
- Structure "is this genuine" as category workflow
- Prove equality exactly, detect manipulation heuristically
- Citing established framework makes report defensible

## multimedia-forensics-chapter-frame-deletion-duplication.md
**Reliability**: HIGH
**Patterns**:
- Deletion/duplication as manipulation forensics
- Localise-then-aggregate design
- Duplicated frames as forensic footprint
- Escalate to stronger models when appearance similarity fails

## kitware-c3d-frame-drop-detection.md
**Reliability**: HIGH
**Patterns**:
- No-reference detection when source unavailable
- Name fundamental ambiguity: frame drops vs shot breaks
- De-noise the final verdict

## comskip-black-frame-commercial-detection.md
**Reliability**: MEDIUM
**Patterns**:
- Commercial black as recognisable deployed category
- Choose decision surface deliberately
- Handle spurious bright pixels with exclusion rule
- Calibrate threshold strictness to material class

## autoqc-brightness-black-freeze-thresholds.md
**Reliability**: MEDIUM
**Patterns**:
- Detection thresholds as product policy, not science
- Same "black" question, multiple operationalisations
- Durational span braces sensitivity axis
- Detection = duration ∩ area is general constraint