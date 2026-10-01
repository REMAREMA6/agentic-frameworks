# E2: Perception — Dialogue & Speech — Reasoning Extraction

## vidi-multimodal.md
**Reliability**: no tag
**Patterns**:
- Temporal retrieval as priority building block: locate time ranges first, edit later
- Multimodality + flexible input length non-negotiable requirements
- Benchmark design is validation thinking (VUE-TR formula: 5 dimensions)
- Competitive validation: superiority-by-comparison as acceptance criterion
- Source-discipline thinking: separates abstract content from what was removed

## lemarchand-aesthetic-prediction.md
**Reliability**: no tag
**Patterns**:
- Skill-transfer as technique choice: photo-trained classifier → video
- Validation: agreement with human judgment, not internal consistency
- Aesthetics-as-time-series lens
- Metadata triangulation: computed quality signal + outcome signal

## aurora-action-reasoning-editing.md
**Reliability**: no tag
**Patterns**:
- Edit-type taxonomy drives data needs
- Minimal-change as training-data quality principle
- Human rating as primary evaluation
- Caution on automatic metrics for semantically hard tasks

## roughcut-dialogue-editing.md
**Reliability**: no tag
**Patterns**:
- Idioms as encapsulation of editorial rules
- Decomposition pipeline: script → clips → labels → HMM per idiom
- Speed as enabler of creative exploration
- Validation by comparison to skilled human labor
- Named idiom vocabulary: start wide, speaker visible, intensify emotion

## whisper-speech-recognition.md
**Reliability**: no tag
**Patterns**:
- Scale-as-substitute-for-labels (680,000 hours)
- Zero-shot transfer as payoff argument
- Timestamp granularity: segment-level, not word-level (20ms quantization)
- Engine-positioning: one ASR engine among several

## hive-dialogue-understanding.md
**Reliability**: no tag
**Patterns**:
- Failure-mode-driven design: incoherence from neglecting visual context
- Human-inspired decomposition: character extraction → dialogue analysis → summarization
- Dialogue-analysis chain: ASR → correction vs subtitles → diarization → matching
- Engine-agnosticism: method not tied to specific engine
- Source-discrepancy recording: abstract vs PDF counts recorded as captured

## ai-video-editor-integration.md
**Reliability**: no tag
**Patterns**:
- Modularity-and-parallelism as architecture reasoning
- Metadata-driven editing
- Priorities as trade-off: reduce time while maintaining quality
- Multi-faceted evaluation methodology per modality
- Engine-agnostic lesson separated from implementation

## funclip-speech-to-clip.md
**Reliability**: no tag
**Patterns**:
- Speech→edit pipeline as product shape
- Selection-axis flexibility: text, hotwords, or speaker labels
- Technique choice: FunASR Paraformer (task/language-driven, not defaulted)
- Hotword customization as accuracy control
- Validation in diarization caveat: anonymous labels, no identity guarantee

## vosk-speech-recognition.md
**Reliability**: no tag
**Patterns**:
- Offline/on-device as deliberate positioning
- Resource/quality trade-off made explicit (50Mb models)
- Latency as first-class requirement
- Customizability points: vocabulary, speaker identification

## instacut-ai-video-editor.md
**Reliability**: no tag
**Patterns**:
- Three-module separation of concerns: Atomizer/Librarian/Director
- Audio-semantics + visual-semantics fusion
- Speech as semantically segmentable blocks
- Plan-first, then per-cut advice
- Design-sketch self-awareness: README is mostly a stub

## breath-detection-respiro.md
**Reliability**: no tag
**Patterns**:
- Self-training as label-scarcity strategy (rule-based seed + pseudo-labeling)
- Frame-wise granularity as task definition
- Editing-context transfer: breaths as pacing markers
- Post-detection handling as tunable trade-off (full silence vs volume reduction)
- Chunk-and-recombine for arbitrary-length processing

## speech-emotion-recognition.md
**Reliability**: no tag
**Patterns**:
- Feature-combination as representation strategy (MFCC, chromagram, mel, Tonnetz, spectral contrast)
- Raw-audio directness as technique choice
- Incremental refinement methodology
- Simplest-generality as deliberate valuation (deployability vs peak accuracy)
- Honest-claims discipline: records correction of earlier design.md entry

## prosodic-analysis-praat.md
**Reliability**: no tag
**Patterns**:
- Structured prosodic feature extraction as bridge (F0, intensity, HNR, speech/pause durations)
- Engine choice with rationale: Praat for reliability over speed
- Two-level analysis design: per-sentence + corpus-level
- Comparative validation use-case
- Analysis-only scope boundary: produces features, not decisions