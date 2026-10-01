# Design — footage-perception-materials

## Objective

Add knowledge-base source materials that give the agent mechanisms to perceive video
content. Each material is listed by **what it addresses** (no strength ranking), so the
ontology and mental-model agents build from all materials neutrally.

## Materials addressed so far — Gap 1 (visual content perception)

Gap 1 is: *"The agent has no way to perceive what is actually in a video's frames."*
Four materials address dimensions of this gap. Each is recorded with its URL and what it
teaches.

### M-1: Vidi — Large Multimodal Models for Video Understanding and Editing
- **What (as a knowledge base source):** the report "Vidi: Large Multimodal Models for
  Video Understanding and Editing" (Vidi Team et al., arXiv 2504.15681, v3 16 Jul 2025)
  introduces a family of Large Multimodal Models (LMMs) for video understanding and
  editing scenarios, processing multiple modalities (vision, audio, text) with flexible
  input lengths including hour-long raw videos. From the abstract, the first release
  "focuses on temporal retrieval, i.e., identifying the time ranges within the input
  videos corresponding to a given text query, which plays a critical role in intelligent
  editing." It also presents the VUE-TR benchmark with five named advancements: longer
  video duration than existing temporal-retrieval datasets; audio support (audio-based
  queries); diverse query lengths/formats; manually annotated ground-truth time ranges;
  and a refined IoU metric for evaluating over multiple time ranges. It reports Vidi
  "significantly outperforms leading proprietary models, e.g., GPT-4o and Gemini, on the
  temporal retrieval task."
- **Addresses (visual content perception):** identifying the time ranges within raw video
  that correspond to a text query — a concrete mechanism for locating content across
  hour-long footage during editing.
- **Facts (context, not restriction):** this is a model *report*; the abstract does not
  describe its per-frame visual encoding approach. It is recorded here for what it
  demonstrates (hour-long temporal retrieval + an audio-aware benchmark), not for
  encoding internals.
- **URL:** https://arxiv.org/abs/2504.15681 (arXiv 2504.15681, v3)

### M-2: From Computational Aesthetic Prediction for Images to Films and Online Videos (Lemarchand, 2017)
- **What:** transfers a photo-trained aesthetic classifier to video — scores each frame
  as low/high aesthetic from low-level visual features (orientation, curvature, HSB
  color, symmetry), computes "percentage of good-quality frames," and tracks aesthetics
  over time.
- **Addresses:** judging visual quality of frames/sequences; concrete computable visual
  features.
- **URL:** https://avant.edu.pl/wp-content/uploads/F-Lemarchand-From-Computational-Aesthetic.pdf (DOI 10.26913/80s02017.0111.0007)

### M-3: Learning Action and Reasoning-Centric Image Editing from Videos and Simulations (AURORA, NeurIPS 2024)
- **What:** dataset + benchmark for instruction-guided image editing; defines a typology
  of visual understanding and change the agent must perceive and reason over.
- **Addresses:** the dimensions of visual understanding the agent reasons about.
- **URL:** https://proceedings.neurips.cc/paper_files/paper/2024/file/434d512d6d79a506fd32f8b39abb7c19-Paper-Datasets_and_Benchmarks_Track.pdf

### M-4: Computational Video Editing for Dialogue-Driven Scenes (Roughcut, Leake et al., ACM TOG 2017)
- **What:** system that edits multi-camera dialogue scenes from a script; its
  segmentation-and-labeling pipeline breaks a script into dialogue lines, splits each
  take into clips time-aligned to each line, and labels clips with high-level content —
  which performer is speaking, whether the speaker is visible, dialogue sentiment, camera
  framing.
- **Addresses:** perceiving content in raw dialogue footage (speaker, visibility,
  sentiment, framing) and mapping raw takes to a script; also speaks to shot splitting
  and selects.
- **URL:** https://graphics.stanford.edu/papers/roughcut/files/roughcut-small.pdf (ACM 36(4):130)

## Materials addressed so far — Gap 2 (audio / speech perception)

Gap 2 is: *"The agent has no way to perceive what is in a video's audio track — the
speech, the dialogue, who is speaking, what is being said."* Six materials address
dimensions of this gap, recorded by what each teaches. No strength ranking. Note: this
knowledge base feeds ontology and mental-model construction; it does not instruct the
agent to use any specific tool. Tool-dependency facts are recorded as context, not as
restrictions.

### M-5: Robust Speech Recognition via Large-Scale Weak Supervision (Whisper, Radford et al., OpenAI 2022)
- **What (as a knowledge base source):** the reference open-source speech-recognition
  approach that turns a video's audio track into text with timestamps. From the paper
  (arXiv 2212.04356): systems "trained simply to predict large amounts of transcripts of
  audio on the internet" that, "when scaled to 680,000 hours of multilingual and
  multitask supervision," generalize well and are "often competitive with prior fully
  supervised results but in a zero-shot transfer setting without the need for any
  fine-tuning." It performs transcription, translation, and language identification. For
  timing: the decoder predicts timestamp tokens interleaved with caption tokens — a start
  time token before each caption's text and an end time token after — "quantizing all
  times to the nearest 20 milliseconds," described as the "native time resolution of
  Whisper models." So timestamps are produced per transcribed segment/caption, not per
  word.
- **Addresses (audio perception):** transcribing what is said, with segment-level
  timestamps quantized to 20 ms for alignment; multilingual recognition; translation;
  detecting speech vs. non-speech; zero-shot transfer.
- **Facts (context, not restriction):** this is OpenAI's Whisper. It is one ASR engine
  among several in the knowledge base. Other materials here (FunClip, Vosk, HIVE's
  method) offer alternative engines. Note: timestamps are segment-level (per caption),
  quantized to 20 ms — not word-level.
- **URL:** https://arxiv.org/abs/2212.04356 (arXiv 2212.04356, v1)

### M-6: From Long Videos to Engaging Clips: A Human-Inspired Video Editing Framework with Multimodal Narrative Understanding (HIVE, Wang et al., 2025)
- **What (as a knowledge base source):** a full automatic video-editing framework
  built on multimodal narrative understanding. Its dialogue-analysis pipeline is directly
  relevant to audio perception: ASR transcription, correction of ASR output against
  on-screen subtitles, speaker diarization, then character–dialogue matching. Also:
  character extraction, narrative summarization, scene segmentation → highlight detection,
  opening/ending selection, pruning. Introduces the DramaAD benchmark.
- **Addresses (audio perception):** the full audio→dialogue-understanding chain —
  transcribe, correct, split by speaker, and match speech to characters.
- **Facts (context, not restriction):** the paper's ASR step is demonstrated with
  Whisper, but the method it teaches (ASR → subtitle/OCR correction → diarization →
  character matching) is not tied to a specific engine. Source discrepancy recorded, not
  resolved: the arXiv abstract says DramaAD comprises "over 800 short drama episodes";
  the v2 PDF text says "over 2500 short drama episodes" (lines 47/83) and "522 are edited
  adver-tisement videos" (line 267). Both values recorded as captured.
- **URL:** https://arxiv.org/abs/2507.02790 (arXiv 2507.02790, v2; v1 = 2507.02790v1)

### M-7: AI Video Editor (Nashine et al., project paper)
- **What (as a knowledge base source):** a working-system description of an automated
  editor that integrates speech-to-text (→ timestamped SRT subtitles), scene detection,
  and activity recognition, then drives trimming/subtitle/render. From the paper's
  evaluation section: for scene recognition it reports a classification with accuracy
  0.94 (94%); for speech-to-text (Whisper) accuracy 0.92 in the confusion-matrix summary
  and 0.90 in the model-comparison table (with WER listed as the primary transcription
  metric); for activity recognition accuracy 0.87 (custom CNN). The conclusion states the
  system demonstrated "an average scene recognition accuracy of 94%, speech-to-text
  transcription accuracy above 90%, and reliable performance in activity detection." The
  paper discusses evaluating transcription across noisy and clean audio segments but does
  not publish a separate clean-vs-noisy WER result table.
- **Addresses (audio perception):** an integration/architecture example — how
  speech-to-text output drives cuts and subtitle generation, with an evaluation
  methodology (WER). Also speaks to visual scene/activity perception (Gap 1).
- **Facts (context, not restriction):** the implementation as written uses Whisper for
  its speech-to-text step; the architecture lesson (ASR → timed text → cut/subtitle)
  is engine-agnostic. Reported accuracy figures (scene 0.94, transcription 0.92/0.90,
  activity 0.87) come from the paper's own tables and conclusion.
- **URL:** [local PDF — AI_Video_Editor_Major_Project_II_Research_Paper.pdf, supplied by user]

### M-8: FunClip (github.com/modelscope/FunClip)
- **What (as a knowledge base source):** an open-source, locally-deployed automated
  clipping tool from Alibaba's FunAudioLLM family, built on FunASR (Paraformer) ASR.
  Recognizes speech, then clips the video to the chosen text segments or speakers.
  Adds hotword customization, speaker recognition/diarization, SRT subtitle output, and
  LLM-based clipping. Demonstrates a complete speech→edit pipeline.
- **Addresses (audio perception):** production ASR→speaker→clip; how transcription
  results (text/hotwords/speaker) drive actual cuts; SRT generation.
- **Facts (context, not restriction):** this tool uses FunASR/Paraformer, a different
  ASR engine from Whisper.
- **URL:** https://github.com/modelscope/FunClip

### M-9: Vosk Speech Recognition Toolkit (github.com/alphacep/vosk-api)
- **What (as a knowledge base source):** an offline, on-device speech recognition
  toolkit for 20+ languages, with small (~50MB) models, continuous large-vocabulary
  transcription, a streaming/zero-latency API, reconfigurable vocabulary, and speaker
  identification. Bindings in many languages.
- **Addresses (audio perception):** offline/low-footprint streaming ASR; speaker
  identification; vocabulary reconfiguration.
- **Facts (context, not restriction):** this is a distinct ASR toolkit from Whisper.
- **URL:** https://github.com/alphacep/vosk-api

### M-10: InstaCut — AI Video Editor (github.com/snickerdudle/instacut-ai-video-editor)
- **What (as a knowledge base source):** a design sketch (mostly README/plan, largely
  unimplemented) describing an editing architecture in three modules — Atomizer
  (analyze), Librarian (catalog footage), and Director (script generation, per-cut
  recommendations, post-processing). Articulates a workflow that fuses audio semantics
  and visual analysis into editing decisions.
- **Addresses (audio perception):** a conceptual pattern — treating speech as a set of
  semantically-segmentable blocks that, with visual analysis, drive edit
  recommendations.
- **Facts (context, not restriction):** minimal dependency on any specific engine.
- **URL:** https://github.com/snickerdudle/instacut-ai-video-editor

## Materials addressed so far — Gap 3 (audio timing / energy / prosody perception)

Gap 3 is: *"The agent has no way to perceive the timing and energy of the audio — where
silence, breath, pause, emphasis, emotional tone, and vocal energy sit — so it can make
editorial judgments about pacing, trimming dead air, and choosing the most expressive or
energetic take."* Three materials address dimensions of this gap, recorded by what each
teaches. No strength ranking.

### M-11: breath-removal tool + Respiro-en (Frame-Wise Breath Detection with Self-Training)
- **What (as a knowledge base source):** a command-line tool
  (github.com/lukaszliniewicz/breath-removal) using the Respiro-en model from the paper
  "Frame-Wise Breath Detection with Self-Training" (arXiv 2402.00288). It scans audio
  frame-by-frame to locate breath segments, then either silences them or reduces their
  volume. From the paper's abstract: the method is a self-training approach for training
  a breath detection model — "1) annotation of limited breath sounds utilizing a
  rule-based approach, and 2) iterative augmentation of these annotations through
  pseudo-labeling based on the model's predictions"; the model "employs Conformer blocks
  with down-/up-sampling layers, enabling accurate frame-wise breath detection."
- **Addresses (audio timing / energy):** breath and pause detection in speech — locating
  the natural breaks/breaths an editor may cut or keep as pacing markers.
- **Facts (context, not restriction):** the tool itself is one implementation of
  frame-wise breath detection; the paper's method is the reusable knowledge. Author-list
  discrepancy recorded, not resolved: arXiv lists the authors as "Dong Yang, Tomoki
  Koriyama, Yuki Saito"; the tool README credits "Dong Yang, Yuxuan Wang, Jiatong Shi,
  Xin Yuan, Lei Xie, and Xunying Liu". arXiv page treated as primary bibliographic
  record.
- **URL:** https://github.com/lukaszliniewicz/breath-removal · https://arxiv.org/abs/2402.00288

### M-12: Speech Emotion Recognition with Deep Convolutional Neural Networks (Issa, Demirci & Yazici, 2020)
- **What (as a knowledge base source):** the paper "Speech emotion recognition with deep
  convolutional neural networks" (Dias Issa, M. Fatih Demirci, Adnan Yazici, Biomedical
  Signal Processing and Control, vol. 59, article 101894, 2020; DOI
  10.1016/j.bspc.2020.101894). From its abstract (verbatim): the architecture "extracts
  mel-frequency cepstral coefficients, chromagram, mel-scale spectrogram, Tonnetz
  representation, and spectral contrast features from sound files and uses them as inputs
  for the one-dimensional Convolutional Neural Network" for emotion identification using
  the RAVDESS, EMO-DB, and IEMOCAP datasets. Reported results: 71.61% (RAVDESS, 8
  classes), 86.1% (EMO-DB, 535 samples, 7 classes), 95.71% (EMO-DB, 520 samples, 7
  classes), 64.3% (IEMOCAP, 4 classes, speaker-independent); "our best-performing model
  outperforms existing frameworks for RAVDESS and IEMOCAP, thus setting the new
  state-of-the-art." Highlights: the framework "sets the new SOTA on two datasets"; "for
  the third dataset (EMO-DB), the framework obtains the second highest accuracy"; the
  advantages "are its simplicity, applicability, and generality."
- **Addresses (audio timing / energy):** detecting emphasis, emotional tone, and vocal
  energy from raw audio — 1D-CNN classification over combined audio features mapped to
  emotion classes.
- **Facts (context, not restriction):** a packaged video editor that natively selects a
  "best take" by automated emotion classification does not exist to our knowledge; such
  selection is a custom pipeline. This material documents the detection mechanism, not a
  packaged "best take" product. **Correction on record (2026-09-08):** an earlier version
  of this entry described a different paper (a weighted-average ensemble of CNN-FCN /
  LSTM-FCN / GRU-FCN, five datasets TESS/EMO-DB/RAVDESS/SAVEE/CREMA-D with accuracies
  99.46/95.42/95.62/93.22/90.47, "additive white gaussian noise" augmentation, "both
  local and long-term global contextual representations") — none of that content appears
  on this page. The entry was rewritten to match the primary source captured verbatim on
  2026-09-08.
- **URL:** https://www.sciencedirect.com/science/article/abs/pii/S1746809420300501 (DOI 10.1016/j.bspc.2020.101894)

### M-13: prosodic-analysis toolkit + Praat (structured representation of waveform features)
- **What (as a knowledge base source):** an open-source toolkit
  (github.com/pilarOG/prosodic-analysis) wrapping Praat (via Parselmouth) to extract
  structured prosodic features from speech: fundamental-frequency (F0) pitch contours,
  intensity contours, harmonic-to-noise ratio (HNR), and separated speech/pause duration
  intervals. This is a concrete representation format bridging raw audio to discrete,
  computational features.
- **Addresses (audio timing / energy):** structured representation of waveform features —
  the data format (pitch contours, energy, duration of speech vs. pause) that bridges
  raw audio signal to editorial reasoning about pacing and emphasis.
- **Facts (context, not restriction):** Praat TextGrids are a related, widely used
  structured interval format for speech/pause segmentation; this toolkit uses the Praat
  computation through Parselmouth.
- **URL:** https://github.com/pilarOG/prosodic-analysis · Praat (https://www.fon.hum.uva.nl/praat/)

## Excluded Gap 3 candidates (reviewed, not wired) — reason for each

These were offered as Gap 3 sources but were reviewed and left out of the knowledge base.
Recording why keeps the decision transparent and unbiased.

- **SpeechPalette — speech editing / one-shot TTS (Wang et al., IEEE TPAMI 2026):** real
  paper, but it is a **speech synthesis/editing** method, not an **analysis** method for
  detecting rhythm/prosody from existing recordings. Off-topic for audio perception.
  Excluded.
- **tomaszsankowski/Breathing-Classification:** a real VGGish-based breath classifier, but
  an unpolished student project; its mechanism overlaps with M-11 (Respiro-en breath
  detection). Excluded as redundant and less verifiable than M-11.

## Materials addressed so far — Gap 7 (scene / cut-boundary detection)

Gap 7 is: *"The agent has no way to find scene/cut boundaries — to structure a raw,
continuous video file into discrete shots that can then be perceived and edited — which
needs visual perception (Gap 1) to exist first."* This gap is now addressed by **survey
and method-level sources** (M-16..M-21) that teach the concepts and algorithms, plus two
concrete tools (M-14, M-15). No strength ranking: the surveys/methods are the
methodology, the tools are named implementations. Note: this is a Tier 2 concern
(structuring raw footage into shots), which depends on Tier 1 (visual perception) being
in place; the knowledge base notes but does not restrict this dependency.

### M-14: PySceneDetect — Detection Algorithms (ContentDetector, AdaptiveDetector, ThresholdDetector)
- **What (as a knowledge base source):** the PySceneDetect API documentation for its
  detection algorithms. From that doc: the `scenedetect.detectors` module contains scene
  detection algorithms; `ContentDetector` "compares the difference in content between
  adjacent frames against a set threshold/score, which if exceeded, triggers a scene cut"
  and "Detects fast cuts using changes in colour and intensity between frames", where the
  difference is measured in the HSV colour space (per-component weights for hue,
  saturation, luminance, with optional edge difference that is off by default). The
  `AdaptiveDetector` is a "Two-pass detector that calculates frame scores with
  ContentDetector, and then applies a rolling average when processing the result that can
  help mitigate false detections in situations such as camera movement." The
  `ThresholdDetector` "Detects transitions below a set pixel intensity (cuts or fades to
  black)."
- **Addresses (visual structuring):** detecting hard-cut scene boundaries from
  frame-to-frame visual differences; an adaptive (rolling-average) threshold technique for
  reducing false detections under camera movement; a fade-to-black/from-black detector.
- **Facts (context, not restriction):** content-based, non-learned method; default content
  component weights are hue=1.0, sat=1.0, lum=1.0, edges=0.0 (edge difference off by
  default). Tool-level source; the methodology behind these detectors is covered by the
  surveys M-16/M-17 and the method papers M-18/M-20.
- **URL:** https://www.scenedetect.com/docs/0.6.1/api/detectors.html · https://www.scenedetect.com/

### M-15: TransNet V2 — An effective deep network architecture for fast shot transition detection
- **What (as a knowledge base source):** the paper "TransNet V2: An effective deep network
  architecture for fast shot transition detection" (Souček & Lokoč, arXiv 2008.04838) and
  its reference implementation (github.com/soCzech/TransNetV2). From the paper's abstract:
  deep-learning-based approaches "significantly improved the accuracy of shot transition
  detection using 3D convolutional architectures"; the model addresses "common shot
  transitions like hard cuts or simple gradual changes" and "reaches state-of-the-art
  performance on respected benchmarks." The repository's evaluation table reports
  TransNet V2 F1 scores of 77.9 on ClipShots, 96.2 on BBC Planet Earth, and 93.9 on RAI.
- **Addresses (visual structuring):** shot transition detection covering hard cuts and
  gradual changes, using a 3D-convolutional deep network trained on artificial data, with
  a provided trained model for analyzing large video archives.
- **Facts (context, not restriction):** a deep-learning (3D-convolutional) method; trained
  instance provided for convenient use; evaluates windows of frames rather than a single
  frame pair. The **original TransNet paper** (Souček, Moravec & Lokoč, arXiv 1906.03363,
  2019) is the same line of work: "a simple modular convolutional neural network
  architecture that achieves state-of-the-art results on the RAI dataset with well above
  real-time inference speed even on a single mediocre GPU", using "dilated convolutions"
  on "small resized frames", trained on "randomly generated transitions using selected
  shots from the TRECVID IACC.3 dataset" (citation note: the summary link "TransNet V2 →
  1906.03363" actually points to this 2019 original, not to V2 — V2 is 2008.04838).
  Tool-level source; the methodology is covered by surveys M-16/M-17.
- **URL:** https://arxiv.org/abs/2008.04838 · https://github.com/soCzech/TransNetV2
  · predecessor: https://arxiv.org/abs/1906.03363

### M-16: Comparison of automatic shot boundary detection algorithms (Lienhart, 1999)
- **What (as a knowledge base source):** the paper "Comparison of automatic shot boundary
  detection algorithms" (Rainer Lienhart, Proc. SPIE 3656, Storage and Retrieval for
  Image and Video Databases VII, 1999; DOI 10.1117/12.333848) — an empirical, comparative
  study of shot-boundary detection algorithms. From the paper's abstract and body: the
  goal of edit detection is that it "enables segmentation of a video into its basic
  components: the shots." It concentrates on the three edit types that capture "more
  than 99.9% of all edits" in its test set: hard cuts, fades, and dissolves. It compares
  four algorithms: color-histogram differences (hard cuts), edge change ratio / ECR
  (hard cuts, fades, dissolves, wipes), standard deviation of pixel intensities (fades),
  and an edge-based contrast detector for dissolves (see Table 1 matrix of which
  algorithm detects which edit type). It measures performance in terms of hit rate, miss
  rate, and false-hit rate on a diverse set of full-length video sequences, and describes
  post-processing to remove false positives.
- **Addresses (visual structuring):** the methodology of shot-boundary detection — the
  categories of edits (hard cut, fade, dissolve), which feature each algorithm uses,
  and how performance is measured (hit / miss / false-hit). Directly addresses gradual
  transitions (fades and dissolves) and their specific detectors, plus how camera/object
  motion and scene lighting create false hits and how they are countered (e.g., ECR
  applies "a global motion compensation based on the Hausdorff distance" to be "robust
  against small object motions"; color-histogram bins are reduced "to reduce sensitivity
  to noise and slight light, object as well as view changes").
- **Facts (context, not restriction):** reports concrete findings: hard cuts are very
  reliably detected, "hit rates of 95% at 5% false hits are attainable"; fades are
  detected "extremely reliably and very precisely"; **dissolves are an open research
  problem** — "the false hit rate for dissolves is usually unacceptably high, ranging
  from 50% up to over 400%" and "the number of false hits exceeds the number of actual
  dissolves by far" in real videos. False hits for hard cuts are caused by "dark or very
  dynamic scenes with strong object motion, blasts or fast camera pans." Of the compared
  algorithms, the edge-change-ratio detector "cannot justify the great computational
  burden" and was always inferior to the specialized detectors. A "perfect" detector is
  only "feasible once the video contents are understood better by computers." This is the
  methodology-level source; the named implementations (M-14, M-15) are concrete tools in
  this same problem space.
- **URL:** https://doi.org/10.1117/12.333848 (Proc. SPIE 3656, 1999)

### M-17: Methods and Challenges in Shot Boundary Detection: A Review (Abdulhussain et al., 2018)
- **What (as a knowledge base source):** the review "Methods and Challenges in Shot
  Boundary Detection: A Review" (S. H. Abdulhussain et al., Entropy 20(4):214, 2018;
  MDPI, open access) — a modern survey of the field. Its structure covers: a video
  hierarchy and the types of transitions (section 2); the SBD modules that form a general
  framework — Representation of Visual Information (ROVI), Construction of a
  Dissimilarity/Similarity Signal (CDSS), and Classification of the Signal (CLDS)
  (section 4); the families of approaches: pixel-based, histogram-based, edge-based,
  transform-based, motion-based, and statistical-based (section 5); evaluation metrics
  and datasets (section 6); and open challenges (section 7).
- **Addresses (visual structuring):** a framework for thinking about shot-boundary
  detection (the ROVI→CDSS→CLDS module pipeline) and a taxonomy of algorithm families.
  Directly addresses the hard question of distinguishing genuine boundaries from camera
  and object motion: section 7.4 "Object and Camera Motion" states that "various OCMs
  render SBD algorithms incapable of distinguishing between smooth OCM and STs; this
  issue remains open because of the lack of a clear modeling of spatial features"; "a
  smooth OCM is counted as ST, which increases FAR, or ST is regarded as OCM, which
  increases the number of MSD"; and "a fast OCM or a close-up shot is frequently
  considered as a HT or short-period ST." It describes block-motion-analysis (BMA)
  compensation between frames, and its computational limits. Section 7 also lists related
  challenges: sudden illuminance change, dim lighting frames, comparable background
  frames, and changes in small regions (picture-in-picture).
- **Facts (context, not restriction):** no single accuracy figure is claimed here; the
  review's value is the framework (ROVI/CDSS/CLDS), the algorithm taxonomy, the
  evaluation metrics discussion, and the explicit statement that camera/object-motion
  discrimination remains an open problem. This is the modern methodology survey that
  frames M-14/M-15/M-16 in context.
- **URL:** https://www.mdpi.com/1099-4300/20/4/214

### M-18: Shot boundary detection method based on a new extensive dataset and mixed features (Gushchin, Antsiferova & Vatolin, 2021)
- **What (as a knowledge base source):** the paper "Shot boundary detection method based
  on a new extensive dataset and mixed features" (A. Gushchin, A. Antsiferova, D.
  Vatolin, Lomonosov Moscow State University, arXiv 2109.01057, 2021). From the abstract:
  "A new method for shot boundary detection based on several video features, such as
  color histograms and object boundaries, has been proposed." The algorithm was tested on
  "the open BBC Planet Earth and RAI datasets" plus the MSU CC datasets and videos from
  the IBM set; "the total dataset for algorithm development and testing exceeded the
  known TRECVID datasets." "Based on the test results, the proposed algorithm for scene
  change detection outperformed its counterparts with a final F-score of 0.9794" — Table
  2 shows the proposed method at F-score 0.9794 (precision 0.9784, recall 0.9803, 31 FPS)
  versus VQMT 0.9476, FFmpeg 0.9448, and PySceneDetect 0.9526 on BBC Planet Earth / RAI.
- **Addresses (visual structuring):** a modern hybrid method — combining color-histogram
  features with **object-boundary features** — that outperforms classic tools on a
  dataset larger than TRECVID; the accuracy numbers for raw continuous footage (BBC
  Planet Earth, RAI) give concrete expectations for what a (non-learned-feature) method
  can reach.
- **Facts (context, not restriction):** a heuristic/feature-based method (not deep
  learning); reports F-score 0.9794 vs PySceneDetect 0.9526 on BBC/RAI — a concrete
  comparison of a method against the M-14 tool on the same footage. Also documented in
  CEUR-WS Vol-3027 (paper18) with the same tables.
- **URL:** https://arxiv.org/abs/2109.01057

### M-19: AutoShot — A Short Video Dataset and State-of-the-Art Shot Boundary Detection (Zhu et al., CVPR 2023)
- **What (as a knowledge base source):** the paper "AutoShot: A Short Video Dataset and
  State-of-the-Art Shot Boundary Detection" (W. Zhu et al., Kuaishou / UT Austin /
  Cornell, CVPR 2023, arXiv 2304.06116). From the abstract: it releases "a new public
  Short video sHot bOundary deTection dataset, named SHOT, consisting of 853 complete
  short videos and 11,606 shot annotations, with 2,716 high quality shot boundary
  annotations in 200 test videos." The approach conducts "neural architecture search in a
  search space encapsulating various advanced 3D ConvNets and Transformers"; the searched
  model "named AutoShot, achieves higher F1 scores than previous state-of-the-art
  approaches, e.g., outperforming TransNetV2 by 4.2%" on SHOT. Evaluated on three public
  datasets, "the F1 scores of AutoShot outperform previous state-of-the-art approaches by
  1.1%, 0.9% and 1.2% respectively" (ClipShots, BBC, RAI).
- **Addresses (visual structuring):** shot-boundary detection specifically for
  **short-form / social video** (TikTok/Shorts-style footage) — a different footage
  distribution than studio or documentary; the SHOT dataset with frame-wise annotations;
  and a neural-architecture-search method over 3D ConvNets + Transformers that beats the
  M-15 tool (TransNet V2) by 4.2% F1 on that footage type.
- **Facts (context, not restriction):** deep-learning method with a released dataset
  (github.com/wentaozhu/AutoShot); the "4.2% higher F1 than TransNetV2" figure is on the
  SHOT dataset — a healthy, honest check on the M-15 tool for short-form footage.
- **URL:** https://arxiv.org/abs/2304.06116

### M-20: Shot Boundary Detection Using Color Clustering and Attention Mechanism (ACM TOMM, 2023)
- **What (as a knowledge base source):** the article "Shot Boundary Detection Using Color
  Clustering and Attention Mechanism" (ACM Transactions on Multimedia Computing,
  Communications, and Applications, DOI 10.1145/3595923, 2023). From the article's own
  description: it proposes "a Color Clustering changes in Small Regions (CCSR) method to
  detect abrupt shot changes and gradual shot changes. First, abrupt changes (hard cuts)
  are initially separated from the whole video by filtering the color clustering changes
  in small regions. Then, an attention mechanism model with a sliding window is
  constructed to extract the gradual transitions in the video and distinguish the shot
  types, such as dissolve and fade in/out, respectively." The article also summarizes the
  open problem: distinguishing object/camera motion from gradual transitions "remains
  open because of the lack of clear modeling of spatial features," and notes that
  orthogonal-transformation methods can confuse object/camera motion with gradual
  transitions and miss dim frames.
- **Addresses (visual structuring):** a **small-region (block) color-clustering + sliding
  window attention** approach — directly relevant to detecting hard cuts amid structured
  frame content, extracting gradual transitions (dissolve / fade in-out) with a temporal
  window, and the open camera/object-motion discrimination problem.
- **Facts (context, not restriction):** peer-reviewed method paper (ACM TOMM); provides
  the "color clustering changes in small regions + attention sliding window" formulation
  that the earlier surveys (M-16/M-17) describe at the level of algorithm families.
- **URL:** https://dl.acm.org/doi/full/10.1145/3595923

### M-21: it-just-works/shot-boundary-detection — windowed C/T/E classification dataset (Hugging Face, 2026)
- **What (as a knowledge base source):** the Hugging Face dataset card
  `it-just-works/shot-boundary-detection` (2026). It provides "over 3.4 million uniformly
  structured 61-frame video clips. Each clip is centered on a key frame (the 31st),
  labeled as C (Cut): a direct shot boundary; T (Transition): a gradual transition (e.g.,
  fade, dissolve); E (Empty): no boundary present." Data is sourced "from AutoShot,
  ClipShots, and crawled Pexels videos, with both real and synthetically generated
  examples"; each instance carries 60 frames of temporal context around the labeled frame.
  Evaluation is recommended "using Precision, Recall, F1-score, and confusion matrices."
- **Addresses (visual structuring):** the **windowed classification formulation** of
  shot-boundary detection — a 61-frame clip with the boundary at the center, labeled
  C/T/E — which is the standard training/evaluation shape for learned SBD models
  (including M-19's method), and a concrete train/test split over real footage.
- **Facts (context, not restriction):** a dataset resource (not a method); it aggregates
  AutoShot + ClipShots + Pexels and documents its own windowing/labeling/preprocessing
  decisions and known limitations (annotation noise, synthetic biases, FFMPEG artifacts).
- **URL:** https://huggingface.co/datasets/it-just-works/shot-boundary-detection

## Reviewed for Gap 7 but NOT wired — reasons

Keep the exclusion reasons on record so the decisions stay transparent and unbiased.

- **Boreczky & Rowe, "Comparison of video shot boundary detection techniques" (Proc.
  SPIE Storage and Retrieval for Image and Video Databases IV, 1996, pp. 170-179;
  linked via ResearchGate publication/2857629):** a real early comparison paper, but its
  techniques (frame-difference/histogram/comparison baselines) are fully covered by the
  newer M-16/M-17; the ResearchGate page blocks direct fetch. Excluded as redundant and
  unverifiable-by-fetch.
- **Benoughidene & Titouna, "Shot Boundary Detection: Fundamental Concepts and Survey"
  (CEUR-WS Vol-2589, Paper6, 2020):** a real CC-BY survey, but it is a fundamentals
  survey whose coverage (cut/gradual taxonomy, approach families, challenges) overlaps
  M-17; no new mechanism beyond it. Excluded as redundant to keep the KB lean.
- **DeepVA "Aspect ratio and shot boundary detection" (deepva.ai):** a commercial product
  marketing page ("delivers structured output with confidence scores and timestamps"),
  no methodology content, no verifiable source. Excluded.
- **Label Studio "Video Object Detection and Tracking" template (labelstud.io):** an
  annotation-template doc for drawing bounding boxes on video frames — not shot-boundary
  detection, and it does NOT support the claim that shot lists can be translated to
  EDL/FCP-XML (that claim came from a summary, not from this source). Excluded.
- **TwelveLabs Pegasus "Video Segmentation API" blog post (twelvelabs.io):** a vendor
  marketing article about a commercial VLM segmentation API; claims such as "30%+ better
  segmentation accuracy than Gemini 2.0 Pro" are on an internal benchmark and
  unverifiable; no methodology content that isn't already in M-1/M-6. Excluded; the
  natural-language→timestamps idea is already represented by M-1 (Vidi, temporal
  retrieval) and covered in the schema note below.
- **Gemini-recycled `scenedataset` (PyPI):** a minor third-party PyTorch dataset loader
  (v1.0.2, single-author cookiecutter) that merely wraps PySceneDetect — no new
  detection methodology. Excluded as a methodology; at most a footnote inside the M-21
  dataset material.

## Materials addressed so far — structured representation of detected boundaries

A shot-boundary detector turns raw video into discrete structural data — a list of shots,
each with start/end frame indices and timestamps. Lienhart (M-16) frames the fundamental
task as detecting edits "enables segmentation of a video into its basic components: the
shots," and evaluates detectors against ground truth using hit/miss/false-hit rates —
so the shot, as a time span between detected boundaries, is the unit the methodology
operates on. PySceneDetect's docs describe scene lists and a stats system (a
`StatsManager` and stats files); TransNet V2's repository provides inference that outputs
the detected shot boundaries; the M-21 dataset labels each 61-frame clip C/T/E around the
boundary frame. All conceptually output boundary locations (frame indices / timecodes).
This is the bridge from raw video to discrete shots that downstream perception (what is
in each shot) and edit planning operate on. A canonical/simplified representation of that
shot list is:

```json
{
  "video_path": "raw_footage_take1.mp4",
  "fps": 24.0,
  "scenes": [
    {"scene_id": 1, "start_frame": 0, "end_frame": 88, "start_time": "00:00:00.000", "end_time": "00:00:03.669"},
    {"scene_id": 2, "start_frame": 89, "end_frame": 208, "start_time": "00:00:03.704", "end_time": "00:00:08.675"}
  ]
}
```

This JSON is a canonical/simplified form illustrating the concept (each shot as a
start/end frame-index and timecode pair); it is not presented as the literal default
output of either tool. The methodology sources (M-16..M-21) treat the shot as the segment
between detected boundaries; this JSON is one way to record that segment list. Note: the
"translate shot lists to EDL/FCP-XML for a human editor's NLE" idea was stated in the
summary material but its cited source (Label Studio) does not support it; treat it as an
open representation question, not a source-backed fact.

## Materials addressed so far — Gap 6 (shot representation, cataloging, and non-destructive timeline output)

Gap 6 is: *"The agent has no way to represent detected shots and scene structure as
standard, non-destructive timeline data (EDL/XML), attach catalog metadata (EBU Core /
PBCore / MPEG-7 MDS), and hand a timeline to an executor without altering master files."*
It is the downstream sibling of Gap 7: Gap 7 detects boundaries and produces a shot list;
Gap 6 is what happens after — representing that list as standard editorial/catalog
structures. Nine materials address this gap (M-22..M-30). No strength ranking.

### M-22: OpenTimelineIO (OTIO) — editorial timeline interchange API and format
- **What:** OTIO docs (opentimelineio.readthedocs.io, ASWF project): "an API and
  interchange format for editorial cut information. You can think of it as a modern Edit
  Decision List (EDL) that also includes an API for reading, writing, and manipulating
  editorial data. It also includes a plugin system for translating to/from existing
  editorial formats." "OTIO supports clips, timing, tracks, transitions, markers,
  metadata, etc. but not embedded video or audio. Video and audio media are referenced
  externally."
- **Addresses:** representing detected shots as a non-destructive timeline; the
  adapter-plugin bridge to existing editorial formats (EDL family, FCP XML, AAF, etc.).
- **Facts:** external media references make OTIO inherently non-destructive; Wikipedia's
  EDL article lists it as "an open-source data model, file format, and API implementing
  reading and writing of many EDLs types."
- **URL:** https://opentimelineio.readthedocs.io/en/latest/ · http://opentimeline.io/

### M-23: Edit Decision List (EDL) — CMX 3600 and related formats
- **What:** the EDL concept: "an ordered list of reel and timecode data representing
  where each video clip can be obtained in order to conform the final cut"; "Some
  formats, such as CMX3600, can represent simple editing decisions only. Final Cut Pro
  XML, the Advanced Authoring Format (AAF), and AviSynth scripts are relatively advanced
  file formats that can contain sophisticated EDLs." Plus the simple time- and
  frame-based EDL encodings (actions 0 cut / 1 mute / 2 scene marker / 3 skip).
- **Addresses:** picking/emitting the industry-standard decision-list format; parsing
  EDL-ish machine outputs (MPlayer-family .edl, NLE EDL exports).
- **Facts:** the CMX 3600 spec PDF (57 pp, 43.8 MB) was downloaded 2026-09-08 to
  /tmp/opencode/CMX3600.pdf — image-only scan, no text layer. **OCR COMPLETED
  2026-09-10:** pages rendered at 300 dpi (pdftoppm) and transcribed via the NVIDIA
  hosted vision model `meta/llama-3.2-11b-vision-instruct` — 57/57 pages →
  /tmp/opencode/cmx3600-nvidia/cmx3600-p-01.txt..p-57.txt (~88,277 chars; mechanism
  documented in openspec/working-procedures/nvidia-vision-ocr.md). The earlier Gemini
  seam attempt (2026-09-09) was dropped at 11/57 (daily quota); `google/diffusiongemma-26b-a4b-it`
  was tested and rejected (drops words / misreads / hallucinated numerics). Page 21's
  printed alignment-ruler rows (`1'222222222…`, `:----:----:…`) broke the model; its
  bottom half was hand-transcribed by the user (user's transcription is authoritative —
  `1'` over the model's `1*`). A copy of the PDF is at ~/Downloads/CMX3600.pdf for
  manual use. On FCP, CMX3600 reel names are limited to 8 characters and the 8th may be
  replaced for B-roll. Correction on record: the matsuoka blog cited in the user's block
  is an essay and does NOT contain the format example.
- **URL:** https://en.wikipedia.org/wiki/Edit_decision_list · http://xmil.biz/EDL-X/CMX3600.pdf

### M-24: Azure AI Video Indexer — scene, shot, and keyframe detection insights
- **What:** Microsoft Learn describes shot detection "by detecting both abrupt and
  gradual transitions in the color scheme and other visual feature of adjacent frames";
  "The shot's metadata includes a start and end time, and the list of keyframes included
  in that shot"; editorial shot typing from the first keyframe (wide / medium / close-up /
  extreme close-up; left/center/right face; outdoor/indoor; two shots; multiple faces);
  scenes segmented "based on color coherence across consecutive shots"; the insight JSON
  exposes scenes/shots/keyFrames (with thumbnailId) and keyframes are downloadable.
- **Addresses:** a production API's boundary→shot-unit metadata shape — per-shot times,
  keyframes, shot-type tags — plus the documented "gap between shots" (transition frames
  that belong to neither shot).
- **Facts:** commercial cloud service; docs note times "might shift (less than a second)".
- **URL:** https://learn.microsoft.com/en-us/azure/azure-video-indexer/scene-shot-keyframe-detection-insight

### M-25: Google Cloud Video Intelligence — shot change detection
- **What:** SHOT_CHANGE_DETECTION "annotates a video with video segments that are
  generated when detecting abrupt shot changes in the video. In the output annotation,
  the beginning frame of each video segment indicates an abrupt shot change"; call
  `annotate` with SHOT_CHANGE_DETECTION in the features field.
- **Addresses:** a second production formulation, with the segment-start = boundary
  output convention; explicit scope is abrupt changes only.
- **Facts:** commercial cloud API; companion resources (analyze-shots, shot-detection
  tutorial, streaming + live shot-change).
- **URL:** https://docs.cloud.google.com/video-intelligence/docs/feature-shot-change

### M-26: HECATE (Yahoo Research) — thumbnails, GIFs, summaries; shot boundary detection + keyframe extraction
- **What:** yahoo/hecate README: shot boundary detection and keyframe extraction are
  "often the first steps towards various video processing methods"; prints non-continuous
  frame-index shot ranges with gaps ("Hecate discards low-quality frames"); generates
  thumbnails / GIFs / video summaries; thumbnails are frames "most relevant to the video
  content and that is the most beautiful in terms of computational aesthetics."
- **Addresses:** one named library doing detection → keyframing → derived outputs — a
  documented "after detection" pipeline; shot lists with intentional gaps.
- **Facts:** Apache-2.0, Yahoo Research NY (Yale Song). Correction on record: the
  block's DOI 10.1145/3524273.3528182 is NOT the Hecate paper; the README cites CIKM 2016
  ("To Click or Not To Click: Automatic Selection of Beautiful Thumbnails from Videos").
- **URL:** https://github.com/yahoo/hecate

### M-27: OmniShotCut — Holistic Relational Shot Boundary Detection with Shot-Query Transformer
- **What:** arXiv 2604.24762: SBD "formulate[d] as structured relational prediction,
  jointly estimating shot ranges with intra-shot relations and inter-shot relations, by a
  shot query-based dense video Transformer"; a fully synthetic transition synthesis
  pipeline; and OmniShotCutBench, "a modern wide-domain benchmark enabling holistic and
  diagnostic evaluation."
- **Addresses:** shot lists that carry relational structure (not just boundary times) —
  the structured-timeline output shape; and the abstract's explicit goal to "divide a
  video into coherent shots."
- **Facts:** correction on record — this is NOT "detailed in AutoShot" as the user's
  block claimed; it is a separate 2026 paper that benchmarks against AutoShot/TransNet V2/
  PySceneDetect (project-page reported F1 0.883 vs 0.814 / 0.814 / 0.754 — re-verify
  against the PDF when fully stored).
- **URL:** https://arxiv.org/abs/2604.24762

### M-28: MPEG-7 — ISO/IEC 15938-5 Multimedia Description Schemes (MDS)
- **What:** ISO page for ISO/IEC 15938-5:2003 (Edition 1, 2003, 730 pages, confirmed at
  review 2019, 5 amendments). The abstract defines MDS tools including "structure
  description tools (spatio-temporal segments of multimedia content)" and "linking and
  media localization tools (spatial and temporal localization)"; media/creation/usage
  metadata is attachable "to an individual video or video segment."
- **Addresses:** the standards-level way to attach catalog metadata to video segments /
  time intervals.
- **Facts:** paywalled commercial standard; quotes here are from the public abstract
  only; ISO forbids using its content for ML/AI training without written permission.
  The specific DS/element names cited in the user's block (VideoSegment, MediaTime)
  need OBP-preview verification before quoting.
- **URL:** https://www.iso.org/standard/34232.html

### M-29: PBCore — cataloging standard for audiovisual content
- **What:** pbcore.org: "a cataloging standard for the description of audiovisual
  content, a data sharing tool, and much more"; "composed of elements, attributes, and
  controlled vocabularies"; used by public-broadcast archives (Louisiana Public
  Broadcasting, American Archive of Public Broadcasting); CC BY 4.0.
- **Addresses:** the metadata vocabulary/schema for per-shot and per-instantiation
  catalog records.
- **Facts:** the proper /elements URL 404s even in a real browser (method-4 confirmed
  2026-09-08) — the site's nav hardcodes a broken path. The authoritative element
  definitions were instead read from the site's Jekyll source repo
  (github.com/PBCore-AV-Metadata/pbcore-av-metadata.github.io, `_elements/`, 75 element
  files). Verified: startTime/endTime are *attributes* on pbcoreTitle and pbcorePart
  (with `timeAnnotation`); `instantiationTimeStart` is a real element (example
  `<instantiationTimeStart>00:23:30:15</instantiationTimeStart>`); `partTitle` does not
  exist as a name (per-part titles are the required `pbcoreTitle` sub-element inside
  `pbcorePart`, distinguished by `titleType`); `thumbnailRef` does not exist in the
  75-element vocabulary.
- **URL:** https://pbcore.org/

## Excluded Gap 6 candidates (reviewed, not wired) — reason for each

- **LIME (as described in the user's block):** does not exist as a video-segmentation
  system. The real "LIME (Lightweight Interactive Multimedia Environment)" is ITU-T
  H.762 (2009), an IPTV scripting standard — unrelated. The block's citations [3]/[4]
  do not support any system called LIME. Excluded.
- **matsuoka blog ("When Prompting Replaces Tooling", hyperdev.matsuoka.com):** a real
  essay on AI video editing, but contains no format details and no CMX 3600 example —
  it was cited as the source of the EDL format. Not a format primary; the CMX 3600 spec
  PDF (M-23) replaces it.
- **FFmpeg JSON→clip execution arrays (offered at the end of the user's block):** the
  physical executor (`-ss`/`-to`, segment muxer) is real and documented at ffmpeg.org,
  but it is implementation plumbing (build-time execution), not a perception/
  representation material; recorded here as a note, not wired as a material.

### M-30: EBU Core Metadata Set (EBUCore) — Tech 3293
- **What:** the EBU broadcast metadata specification v1.10 (2020): "a metadata
  specification designed for users with different needs", describing "audio, video and
  other resources for a wide range of broadcasting applications including archives,
  exchange and production"; based on Dublin Core; RDF ontology matched to EBU CCDM
  (Tech 3351). Its timeline model (spec §3.4): "Audiovisual entities generally embed
  the property of having a 'Timeline' … all the events characteristic of the AV work
  itself are located on the Timeline"; a part-in-time entity A sits at point S of entity
  B's timeline, E = S + D(A). Three time-point encodings: ISO 8601/RFC 3339 duration,
  SMPTE ST 12-1:2008 timecode, edit units (preferred: "it ensures that Timeline markers
  fall on the boundary of the Edit Unit").
- **Addresses:** the broadcast-industry way to position a detected shot as a
  part-in-time entity on a reference timeline; canonical timecode encodings for shot
  boundaries.
- **Facts:** landing page (https://tech.ebu.ch/publications/tech3293) returned 403 to
  webfetch on 2026-09-08; captured via the method-4 CDP procedure (real content, no
  captcha), and the spec PDF (tech3293.pdf, 1.8 MB, real text layer →
  /tmp/opencode/tech3293.txt, 107 KB) downloaded directly. Redistribution policy:
  permitted provided the copyright notice and disclaimer are retained.
- **URL:** https://tech.ebu.ch/publications/tech3293 · https://tech.ebu.ch/files/live/sites/tech/files/shared/tech/tech3293.pdf

## Materials addressed so far — Gap 8 (shot/take data model & editorial semantics)

Gap 8 is: *"The agent has no way to represent a shot's raw-registration identity (which
physical take/recording it came from) separately from its editorial selection state
(which take was chosen; scene/take identifiers; good/bad selection status) in the
standard interchange formats — raw detection must become an editorial selection."* Gap 7
produces the boundary list; Gap 6 externalizes it as timeline/catalog data; Gap 8 adds
the shot/take identity and selection semantics on top of that representation. Ten
materials address this gap (M-31..M-40). No strength ranking; source-quality flags are
recorded as facts.

### M-31: Shotcut forum thread 51556 — "AI assisted video editing"
- **What:** thread May 31 – Aug 21, 2026. Official Shotcut account (June 6): "Our plan
  is to add a MCP server. Then, you can use the chat/voice/agent tool of your choice."
  and "AI can already directly generate MLT XML." (linking HKUDS/CLI-Anything
  cli-anything-shotcut SKILL.md + MLT docs). Community shotcut-mcp (matrodrigs, July
  26): "an independent open-source project for creating and editing saved Shotcut
  projects through MCP clients. It can apply effects, preview changes, validate
  projects with MLT, and render while keeping the result as a normal editable `.mlt`
  file." OP (Amit, May 31) proposed an AI-generated `.json`/`.yaml` (asset paths +
  filter values) → `.mlt`.
- **Addresses:** the NLE-side executor surface for agent-driven edits (MCP server +
  plain-text MLT project file) — the downstream hand-off target for Gap 6/8 output.
- **Facts:** forum thread, official + community voices; some later posts captured at
  topic level only (bentacular June 9/11, Myar_joyia Aug 21) — noted in the material.
- **URL:** https://forum.shotcut.org/t/ai-assisted-video-editing/51556

### M-32: Shotstack Learn — "How to build an AI Video Agent" (Joyce Echessa, Apr 15 2026)
- **What:** agent split: "Claude handles intent, structure, and decision-making" /
  "Shotstack API handles deterministic video rendering"; "you can unit-test the LLM's
  structured output independently of the render pipeline"; "The tool description is
  not documentation; it's prompting"; two pre-saved templates (PROMO/GENERAL) with
  merge fields; render request as timeline JSON (asset.type video, start, length).
- **Addresses:** the agent-decides / renderer-executes boundary and a testable seam
  for the editor's structured decisions.
- **Facts:** vendor Learn article (marketing-adjacent engineering); the ~10s/5s
  generation constraints and asset/start/length addressing corroborate M-34/M-40.
- **URL:** https://shotstack.io/learn/how-to-build-an-ai-video-agent/

### M-33: Medium — "Building an AI video editing application" (Kalyanjit Hatibaruah, Aug 10 2023)
- **What:** tutorial pipeline: training data w/ editing metadata → extract features
  (visual, audio, metadata, "editing patterns — transitions, cuts, duration of
  scenes") → models (classification, seq2seq editing patterns, GANs/VAEs,
  personalization) → editor UI (media bins, timeline, AI-assisted tools) → deploy.
  Full article text stored verbatim.
- **Addresses:** the named overview pipeline the perception gaps slot into; the
  "editing patterns" meta-feature (cuts/durations) as a first-class feature class.
- **Facts:** Medium blocked direct fetch → method-4 CDP capture 2026-09-08 (158,418
  bytes HTML → /tmp/opencode/medium-kalyanjit.txt); low technical depth, overview
  only (recorded as context, not a ranking).
- **URL:** https://medium.com/ (post "Building an AI video editing application")

### M-34: invideo — "AI shot generation" (updated July 15, 2026)
- **What:** first-party workflow: fixed 9-element prompt structure (camera spec, lens
  & aspect, lighting, palette, composition, atmosphere, mood register, film/DP
  attribution, negative prompt); 15-second generation chunks; "about 3 generations per
  usable shot at a 25% selection rate"; "MOST SHOTS AREN'T ONE SHOT. Prompt → 8 tries →
  Frankenstein the keepers." with "more than 40% of the final shots were stitched from
  2+ generations"; phone-mock reference clips for POV failures; routing to Kling
  (multi-shot), Veo (cinematic single-shot motion), Seedance 2.0 (continuity).
- **Addresses:** the generation-unit vs shot-unit distinction and take-selection
  mechanics — raw generated clips must be selected/composited into usable shots.
- **Facts:** vendor blog (primary for invideo's own process); numbers are the
  article's reported figures, not independently verified.
- **URL:** https://invideo.io/blog/ai-shot-generation/

### M-35: Envato Elements — "Edit Stock Videos with AI" (What's new at Envato, 1 Sep 2026)
- **What:** product capability verbatim: on any stock video click "Edit with AI",
  "trim it to a 2–10 second segment, and use it as a reference for your next video
  generation", then describe changes — change an object, extend scenes, match style or
  motion. Not available for transparent stock videos.
- **Addresses:** product-level shot-unit scale (2–10 s reference segments) and
  reference-driven edit operations — corroborates M-34's reference-media grounding.
- **Facts:** marketing page; page date 1 Sep 2026 (search snippet said 18 Aug 2026 —
  page wins).
- **URL:** https://elements.envato.com/learn/whats-new-at-envato

### M-36: Onward Search — "AI Video Production: 5 Steps" (Feb 2026)
- **What:** five steps — ideation ("rooted in human insight"), script, storyboarding,
  generation, editing; "a single shot won't be more than 5 seconds. Many models won't
  generate more than 10 seconds at a time..."; "the judgment behind timing, rhythm,
  and storytelling still belongs to people."
- **Addresses:** the human-in-the-loop boundary for editorial judgment and independent
  corroboration of the ~5s shot / ~10s generation-cap constraints.
- **Facts:** creative-staffing agency blog (industry context, low authority for
  mechanics).
- **URL:** https://onwardsearch.com/blog/2026/02/ai-video-production-steps/

### M-37: Armox — "AI VFX: How AI is Changing Video Effects" (May 12, 2026)
- **What:** practical inclusion rule verbatim: "If a task is tedious, repeatable, and
  easy to review, AI usually has a place. If a task depends on story intent or subtle
  performance judgment, keep a human firmly in charge."; node pipeline Input → Prep →
  Isolation → Generation → Finish; rotoscoping/matting as model-assisted.
- **Addresses:** the decision rule for which post tasks go to AI and the
  isolation/finish workflow vocabulary.
- **Facts:** **legitimacy flag** — Armox Labs OÜ is a real company (Estonia, AI
  Creative Suite) but the blog is marketing/SEO with secondary citations (IndustryARC
  forecast: "USD 714.2 million by 2030, expanding at a 25% CAGR"; a Deloitte 62% claim
  via Gitnux); low authority for verifiable claims — stored as technique vocabulary
  only, and recorded as such in the material.
- **URL:** https://armox.ai/blog/ai-vfx

### M-38: AAF Edit Protocol — Mob types (SourceMob vs MasterMob)
- **What:** verbatim §6: "A clip shall be specified using a MasterMob with no
  Mob::UsageCode property"; clips reference only file/import/tape/film sources; "A
  MasterMob shall not reference more than one essence track of a particular file source
  from each time position"; templates = MasterMob + Usage_Template, converted to clips
  once sources exist; top-level composition = Usage_TopLevel; file/recording/import
  sources are SourceMobs (FileDescriptor/RecordingDescriptor/ImportDescriptor); the
  zero-value SourceClip ends the derivation chain.
- **Addresses:** the named raw-vs-editorial distinction: **SourceMob = physical/
  recording**, **MasterMob = editorial clip** — the take/selection sits in the
  MasterMob, not the SourceMob.
- **Facts:** AAF Association/AMWA Edit Protocol document (4,371-line text capture,
  /tmp/opencode/aafeditprotocol.txt); companion to M-23's "advanced EDL family."
- **URL:** https://aafassociation.org/

### M-39: Final Cut Pro 7 XML Interchange Format — Elements Catalog
- **What:** verbatim from the corrected archive URL (the prior URL had a missing
  `AppleApplications/Reference/` path segment and 404'd): `clip` "Encodes a clip in
  the Browser." vs `clipitem` "Encodes a clip in a track."; `logginginfo` subelements —
  scene ("A string specifying a scene identifier or name for a clip."), shottake ("A
  string specifying a shot or take identifier."), lognote, **good** ("A Boolean value
  specifying the state for a clip."), scenenote/shotnote/takenote (Cinema Tools
  fields); `filmdata` "Encodes metadata imported from Cinema Tools" with filmslate
  (scene/take/slate), cameraroll/labroll/dailyroll/keycode; `itemhistory` UUID chain.
- **Addresses:** the standard clip-level editorial fields — scene, shot/take, and the
  `good` selection Boolean — exactly Gap 8's editorial-status primitives; asset vs
  placement (clip vs clipitem) mirrors SourceMob/MasterMob.
- **Facts:** **Retired Document** (FCP 7 era) — current FCPXML reference pages exist
  but were not fetched this pass (open item). Full capture saved
  tool_082c094c5001KS4ctMC36W8S06.
- **URL:** https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/FinalCutPro_XML/Elements/Elements.html

### M-40: W3C Media Fragments URI 1.0 (basic)
- **What:** verbatim from the W3C Recommendation 25 September 2012: abstract,
  dimensions (temporal `t` / spatial `xywh` / advanced `track` + `id`); "Temporal
  clipping is denoted by the name `t`, and specified as an interval with a begin time
  and an end time (or an in-point and an out-point in video editing terms)"; "The
  interval is half-open"; `t=10,20` → `[10,20)`; npt default + SMPTE/clock in advanced;
  "Reasonable Clipping" conformance.
- **Addresses:** the canonical URI encoding of a shot as a time range — `#t=in,out`
  with half-open semantics, and the time-format grammar (npt-sec/npt-hhmmss).
- **Facts:** W3C Recommendation; basic version is temporal+spatial; NPT "does not
  signal frame accuracy" (convenience only).
- **URL:** https://www.w3.org/TR/media-frags/ · https://www.w3.org/TR/2012/REC-media-frags-20120925/

## How each maps to the knowledge base

Materials are captured as Markdown in `methodology/intent/knowledge-base/`, following the
existing material format, and indexed in `methodology/intent/knowledge-base/index.md`
recorded by what each teaches (no ranking). Tool dependencies are recorded as context
facts, not as restrictions, so the ontology and mental-model agents reason over all
materials neutrally. Excluded candidates are documented (above) but not stored or
indexed.

## Open items

- More gaps and materials to document as you bring links. The ontology and mental model
  are built only after all materials are gathered (phase 2).
- Side items (2026-09-10): CLOSED — the CMX 3600 spec PDF OCR, **COMPLETED 2026-09-10**:
  57/57 pages transcribed via the NVIDIA hosted vision model
  `meta/llama-3.2-11b-vision-instruct` (mechanism in
  openspec/working-procedures/nvidia-vision-ocr.md; transcripts at
  /tmp/opencode/cmx3600-nvidia/). The earlier Gemini seam attempt (11/57 pages,
  2026-09-09) was dropped at its daily quota; DiffusionGemma tested and rejected; page
  21's bottom half hand-transcribed by the user. Carried forward: MeMAD/Limecraft
  primary-source hunt unverified; HIVE's "EMNLP 2025 Industry Track" claim unverified
  (M-6 stores what the paper text says); the modern FCPXML reference page
  (developer.apple.com/documentation/professional-video-applications/fcpxml-reference)
  was not fetched this pass (M-39 uses the retired FCP 7 XML catalog, which the page
  itself labels "may not represent best practices for current development").

## Operational note — fetching blocked web pages

When a web fetch fails during this change's grounding work (or anywhere in this project),
do NOT invent new fetch tricks. Use the procedure in
`openspec/working-procedures/web-fetching.md` (method 4 of novel_reader.py, verbatim):
profile is ONLY `~/.config/google-chrome-automation` (must already exist — never
created); if Chrome is not listening on CDP :9222, the mechanics launch it ourselves
with the existing profile and the exact flag set, detached, wait up to ~20s; then
`connect_over_cdp`, reuse the open window, wait indefinitely for real content while the
user solves any captcha, capture, then detach only — never close Chrome, never use
stealth. Abort (and ask the user) only when the profile dir is missing or CDP never
comes up.

## Operational note — OCR of image-only PDF sources

When a kept source is an image-only PDF scan and verbatim quoting of its pages is
needed, use the procedure in `openspec/working-procedures/nvidia-vision-ocr.md`
(NVIDIA hosted vision API, model `meta/llama-3.2-11b-vision-instruct` — the only model
verified working for this account). Do not guess at new models or paid seams; proven
2026-09-10 with the CMX 3600 spec PDF (57/57 pages transcribed).

## Grounding status (2026-09-08)

All M-1..M-21 entries have been re-grounded against their primary sources during this
pass. Entries state only what the material says; Gemini-sourced/unverifiable claims have
been removed. Notable corrections applied this pass:
- M-1 (Vidi): abstract focuses on temporal retrieval + the VUE-TR benchmark; the earlier
  "1 fps + SigLIP / dense captioning / Whisper audio encoding" description was removed —
  not in the abstract.
- M-3 (AURORA): verified against the captured full text — it is the NeurIPS 2024
  Datasets-and-Benchmarks paper "Learning Action and Reasoning-Centric Image Editing from
  Videos and Simulations" (Vattikonda, Lara, Jampani, Pal, Reddy, Krojer, Portelance;
  Mila/McGill, Stability AI, ServiceNow Research).
- M-4 (Roughcut), M-5 (Whisper), M-6 (HIVE), M-7 (AI Video Editor), and Gap 7
  (M-14/M-15) carry citation-verified descriptions.
- M-5 (Whisper): timestamps are segment/caption-level, quantized to the nearest 20 ms —
  not word-level; verified against the paper text (lines 183–184 of the captured text:
  timestamp tokens interleaved with caption tokens; start before each caption, end
  after).
- M-6 (HIVE): source discrepancy recorded — DramaAD size reads "over 800 short drama
  episodes" on the arXiv abstract page vs "over 2500 short drama episodes" in the v2 PDF
  text (with "522 are edited adver-tisement videos"). Both values recorded as captured.
- M-7 (AI Video Editor): reported scene accuracy 0.94, transcription 0.92/0.90, activity
  0.87 from the paper's tables and conclusion; no separate published clean-vs-noisy WER.
- M-8 (FunClip), M-9 (Vosk), M-10 (InstaCut), M-11 (breath-removal + Respiro-en), M-13
  (prosodic-analysis): stored with full verbatim README/abstract captures on 2026-09-08.
  M-11 records the arXiv-vs-tool README author-list discrepancy (Dong Yang, Tomoki
  Koriyama, Yuki Saito vs Dong Yang, Yuxuan Wang, Jiatong Shi, Xin Yuan, Lei Xie, Xunying
  Liu).
- M-12 (SER): **CORRECTED this pass.** A fresh method-4 CDP capture of the DOI page
  (https://www.sciencedirect.com/science/article/abs/pii/S1746809420300501, saved
  /tmp/opencode/ser-issa6.html, 2026-09-08) shows the entry previously described a
  DIFFERENT paper (a weighted-average CNN-FCN/LSTM-FCN/GRU-FCN ensemble on five datasets
  with 99.46/95.42/95.62/93.22/90.47) that does not appear on this page. The page's actual
  content: Issa, Demirci & Yazici 2020 — 1D CNN over mel-frequency cepstral coefficients,
  chromagram, mel-scale spectrogram, Tonnetz, and spectral contrast features; RAVDESS /
  EMO-DB / IEMOCAP; 71.61% (RAVDESS, 8 classes), 86.1% and 95.71% (EMO-DB variants), 64.3%
  (IEMOCAP, 4 classes). The design entry and the knowledge-base material now match the
  captured page verbatim.
- **Gap 7 grew from tools to methodology:** added M-16 (Lienhart 1999, empirical
  comparison covering hard cuts/fades/dissolves + camera-motion false hits with measured
  rates), M-17 (Abdulhussain 2018 survey, the ROVI→CDSS→CLDS framework + algorithm
  taxonomy + open challenges incl. object/camera motion), M-18 (Gushchin 2021, mixed
  color-histogram + object-boundary features, F-score 0.9794 on BBC/RAI), M-19 (AutoShot
  CVPR 2023, SHOT short-video dataset + NAS over 3D ConvNets/Transformers, +4.2% F1 over
  TransNet V2 on SHOT), M-20 (ACM TOMM 2023, CCSR: color clustering in small regions +
  attention sliding window for hard cuts/gradual transitions), and M-21 (HF windowed
  C/T/E dataset). Both Lienhart and Abdulhussain primary sources were fetched/verified
  directly on 2026-09-08 (Lienhart PDF from uni-augsburg; Abdulhussain page via the
  method-4 CDP procedure after MDPI blocked direct fetch); Gushchin/AutoShot abstracts
  verified from arXiv; the ACM-TOMM M-20 page was blocked to direct fetch (403) and was
  then captured in full via the method-4 CDP procedure on 2026-09-08 (295 KB HTML saved
  to /tmp/opencode/acm-tomm-ccsr.html, Cloudflare check passed during polling), giving
  the verbatim abstract with the measured +10.35% precision / +8.85% recall, +2.64%
  F-score, and >10% time-efficiency results. All stores into `methodology/intent/knowledge-base/`
  happen directly by the Architect (permanent user directive 2026-09-08: architect
  fetches and stores, no more waiting).

- **Gap 6 wired (2026-09-08):** added M-22..M-30 — OTIO
  (opentimelineio.readthedocs.io), EDL/CMX3600 (Wikipedia overview + spec PDF downloaded
  /tmp/opencode/CMX3600.pdf), Azure AI Video Indexer (learn.microsoft.com), Google Cloud
  Video Intelligence shot change (docs.cloud.google.com), Hecate
  (github.com/yahoo/hecate), OmniShotCut (arXiv 2604.24762), MPEG-7 MDS (iso.org),
  PBCore (pbcore.org + Jekyll source repo `_elements/`), EBU Core Tech 3293
  (tech.ebu.ch + spec PDF). Fetched direct / via method-4 on 2026-09-08 and stored
  verbatim by the Architect — M-30 was the only blocked candidate and is now captured.
  Corrections on record: LIME excluded (ITU-T H.762 collision — no such
  video-segmentation system), OmniShotCut is NOT from AutoShot, the block's Hecate DOI
  10.1145/3524273.3528182 is wrong (README cites CIKM 2016), the matsuoka blog is an
  essay not a format spec, and the block's PBCore field names were approximate (verified
  against the 75-element vocabulary — startTime/endTime are attributes,
  instantiationTimeStart is the timecode element, partTitle/thumbnailRef are not
  element names).

- **Gap 8 wired (2026-09-08):** added M-31..M-40 — Shotcut forum thread 51556 (shotcut
  MCP roadmap + MLT XML), Shotstack Learn AI-video-agent article, the Medium
  AI-video-editor tutorial (via method-4 CDP — direct fetch blocked), invideo's AI
  shot-generation workflow, Envato Elements "Edit with AI", OnwardSearch's 5-step AI
  production workflow, Armox's AI-VFX blog (with legitimacy flag: real company,
  marketing/SEO blog, secondary citations — technique vocabulary only), the AAF Edit
  Protocol §6 (SourceMob physical vs MasterMob editorial — the named raw-vs-editorial
  answer), the Final Cut Pro 7 XML Elements Catalog (correct archive URL re-located:
  prior URL 404'd from a missing `AppleApplications/Reference/` path segment; `good`
  = "A Boolean value specifying the state for a clip"; scene/shottake/lognote in
  `logginginfo`; filmdata/cinema-tools film origin), and the W3C Media Fragments URI
  1.0 Recommendation (`t=in,out` half-open intervals, npt/SMPTE/clock). Stored verbatim
  by the Architect in `methodology/intent/knowledge-base/` and indexed in index.md's
  new "Shot / take data model & editorial semantics" section (no ranking). Fixed the
  M-33 fetch: Medium blocked direct webfetch → method-4 CDP capture succeeded
  (article extracted verbatim). The generation-unit vs shot-unit distinction
  (invideo/onwardsearch/shotstack: ~10 s generation caps, ~2–10 s reference segments,
  ~5 s used per clip) and the asset-vs-placement split (FCP XML clip vs clipitem,
  AAF SourceMob vs MasterMob) are the two structural findings this pass.

## Operations change (2026-09-08) — architect fetches and stores

Permanent user directive: the Architect is in charge of the architecture AND of fetching
and storing all knowledge-base materials directly into
`methodology/intent/knowledge-base/` as sources are verified — no more waiting for a
builder round-trip. Materials are captured in the existing format (verbatim key quotes,
metadata, what-it-teaches), and the index at `methodology/intent/knowledge-base/index.md`
is updated with each store. Materials are stored with full verbatim quotes from primary
sources — never summarized or paraphrased (user directive 2026-09-08, applied to all
material files).