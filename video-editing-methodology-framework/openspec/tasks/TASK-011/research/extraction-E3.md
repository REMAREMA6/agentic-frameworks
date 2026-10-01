# E3: Perception — Shot Boundary — Reasoning Extraction

## shot-boundary-detection-survey.md
**Reliability**: no tag
**Patterns**:
- Three-module decomposition (ROVI → CDSS → CLDS) as comparison framework
- Algorithm family taxonomy as choice framework (pixel/histogram/edge/transform/motion/statistical)
- Camera/object motion as fundamental open confound
- Small-region changes systematically missed
- No single accuracy number; value is the framework itself

## shot-boundary-detection-lienhart.md
**Reliability**: no tag
**Patterns**:
- Edit type determines algorithm choice: cuts/fades/dissolves need different approaches
- Dissolves are persistent hard problem (50-400% false hits)
- Motion compensation essential but bounded (6-pixel tolerance)
- Reduced color-histogram bins for noise robustness
- Universal vs specialized detectors trade generality for accuracy
- Post-processing to remove false positives is standard

## shot-boundary-detection-gushchin-mixed-features.md
**Reliability**: no tag
**Patterns**:
- Feature combination beats single-feature methods (F 0.9794 vs PySceneDetect 0.9526)
- Non-learned methods can still be competitive
- Benchmark against common tools establishes baseline
- Dataset size matters for generalization

## autoshot-shot-boundary-detection.md
**Reliability**: no tag
**Patterns**:
- Domain mismatch is first-class concern (short-form vs studio content)
- Neural architecture search as model design strategy
- New dataset for fair evaluation (SHOT: 853 videos)
- Cross-dataset generalization is real test

## shot-boundary-detection-color-clustering-attention.md
**Reliability**: no tag
**Patterns**:
- Targets documented failure modes explicitly
- Block-level color clustering weakens motion/illumination confounds
- Attention for gradual transitions
- Reduced dependence on threshold parameters
- Quantified improvement over SOTA (+10.35% precision)

## pyscenedetect-shot-detection.md
**Reliability**: no tag
**Patterns**:
- Three-tier detector hierarchy for different transition types
- Adaptive two-pass as concrete anti-motion strategy
- Tunable per-component weighting (H, S, L, edges off by default)
- Tool-level vs methodology-level distinction

## transnetv2-shot-detection.md
**Reliability**: no tag
**Patterns**:
- Window-of-frames as standard learned-SBD formulation
- 3D convolutions as dominant deep paradigm
- Artificial training data is viable
- Pre-trained model as practical enabler
- Benchmark numbers as reference chain

## shot-boundary-detection-windowed-cte-dataset.md
**Reliability**: no tag
**Patterns**:
- C/T/E classification as universal formulation
- 61-frame window with boundary at center
- Aggregated sources with documented provenance
- Known limitations documented upfront
- Standard evaluation metrics recommended