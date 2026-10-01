# procedures.md — the HOW-map

Part of the ontology of the intent brain. This is the **procedures layer** (BM2): the
procedures, mechanisms, workflows, tools, commands, and thresholds that the concepts and
relations point to. Every item carries a source link into `knowledge-base/`; it is a
derived map, not a rewrite. Where a Reliability tag exists on the source material it is
carried verbatim as `(R: …)`; a missing tag means the material carries none.

This file is organised by pipeline stage, in the same order the knowledge-base index uses
(Gaps 1–28 and the orphan files). Procedures named in it are the ones this framework's
agents are allowed to invoke through registered tools.

---

## 1. Content perception (Gaps 1–3)

### 1.1 Temporal content retrieval over hour-long video — Vidi/MemFlow
- Procedure: map a text query to the time ranges in a long video that depict it.
  Mechanism: closed-loop multimodal query refinement — query → candidate window
  retrieval → re-encode the window → refine. Retrieval units and re-encoding unit are
  separate (MemFlow). The system reduces false hits by interleaving fine-grained
  re-encoding with coarse-grained retrieval.
- Source: `knowledge-base/vidi-multimodal.md`.

### 1.2 Frame aesthetic scoring
- Mechanism: per-frame aesthetic prediction from orientation entropy, curvature,
  HSB-colour variance, and symmetry, combined into a beauty score, evaluated over
  large-scale aesthetic databases.
- Source: `knowledge-base/lemarchand-aesthetic-prediction.md`.

### 1.3 Dialogue-aligned content mapping
- Procedure (RoughCut): split raw takes by script line; derive per-line labels —
  speaker, visibility, sentiment, framing; then apply a dialogue score to pick
  candidate line candidates.
- Source: `knowledge-base/roughcut-dialogue-editing.md`.

### 1.4 Speech-to-text transcription
- Tools: Whisper (ASR, transcription with timestamps); Vosk (offline ASR).
- Sources: `knowledge-base/whisper-speech-recognition.md`;
  `knowledge-base/vosk-speech-recognition.md`.

### 1.5 Dialogue chain (Hive)
- Mechanism: ASR → subtitle/OCR correction → speaker diarization → character matching;
  benchmark: DramaAD (drama dialogue understanding). Data pathology: complex ASR
  errors + heavy reliance on visual identity.
- Source: `knowledge-base/hive-dialogue-understanding.md`.

### 1.6 Speech-to-clip cutting (FunClip)
- Procedure: select a spoken sentence (or hotword/entity) from ASR text → extract the
  exact media segment. Hot-word/entity support: entity names, personalized hot words.
- Source: `knowledge-base/funclip-speech-to-clip.md`.

### 1.7 InstaCut architecture
- Mechanism: semantics-driven editing pipeline of three modules — Atomizer (semantic
  metadata extraction) → Librarian (search) → Director (auto-editing & generation).
- Source: `knowledge-base/instacut-ai-video-editor.md`.

### 1.8 Breath and pause detection (Respiro)
- Tool: open-source breath detection library; extracts breath endpoints that can mark
  natural edit points in spoken content.
- Source: `knowledge-base/breath-detection-respiro.md`.

### 1.9 Speech emotion recognition
- Mechanism: 1D CNN over handcrafted acoustic features — MFCC, chromagram,
  mel-spectrogram, Tonnetz, spectral contrast — to classify emotional tone (e.g.,
  happy/angry/sad/neutral) in speech clips.
- Source: `knowledge-base/speech-emotion-recognition.md`.

### 1.10 Prosodic analysis (Praat via Parselmouth)
- Procedure: extract prosodic features with Praat through the Parselmouth Python
  wrapper — F0 contour, intensity, HNR, speech/pause intervals — and correlate them
  with perceptual dimensions (e.g., vocal attractiveness or delivery quality).
- Source: `knowledge-base/prosodic-analysis-praat.md`.

---

## 2. Shot structure (Gaps 6–8)

### 2.1 The ROVI → CDSS → CLDS framework
- Procedure (per the survey): representation → dissimilarity signal → classification.
  (a) represent frames, (b) build a dissimilarity signal between frames, (c) classify
  boundaries. The pipeline is the backbone of shot-boundary detection.
- Source: `knowledge-base/shot-boundary-detection-survey.md`.

### 2.2 Edit-type taxonomy (Lienhart)
- Mechanism: classify transitions into hard cuts, fades, and dissolves before or
  during detection; different features fit different transition types.
- Source: `knowledge-base/shot-boundary-detection-lienhart.md`.

### 2.3 Detector tooling
- PySceneDetect: ContentDetector (buffer size, threshold), AdaptiveDetector
  (adaptive threshold vs average), ThresholdDetector (delta threshold between frames).
  Command-line entry point `scenedetect` with save-images / split-video / export-html
  post-processing.
  - Source: `knowledge-base/pyscenedetect-shot-detection.md`.
- TransNet V2: deep 3D-conv network, 50-frame windows, per-frame C/T/E scores.
  - Source: `knowledge-base/transnetv2-shot-detection.md`.
- Gushchin hybrid: color-histogram statistics + object-boundary features, non-learned.
  - Source: `knowledge-base/shot-boundary-detection-gushchin-mixed-features.md`.
- AutoShot: NAS-searched architecture tuned for short-form video.
  - Source: `knowledge-base/autoshot-shot-boundary-detection.md`.
- CCSR: color-clustering colored signal representation + attention sliding-window.
  - Source: `knowledge-base/shot-boundary-detection-color-clustering-attention.md`.
- Windowed C/T/E dataset: Windows of frames labelled cut/transition/edit for training.
  - Source: `knowledge-base/shot-boundary-detection-windowed-cte-dataset.md`.
- OmniShotCut: relational shot structure captured during detection.
  - Source: `knowledge-base/omnishotcut-relational-shot-boundary.md`.

### 2.4 Shot/segment interchange formats
- OpenTimelineIO: non-destructive editorial interchange; serializes timelines (clips,
  gaps, transitions, markers) as JSON (`otio`), preserving original media references.
  - Source: `knowledge-base/opentimelineio-editorial-interchange.md`.
- EDL CMX3600: simple, text-based edit list (event / reel / TC in / TC out).
- FCP XML / AAF: sophisticated interchange preserving project structure and metadata.
  - Source: `knowledge-base/edit-decision-list-cmx3600.md`.
- AAF: SourceMobs hold the raw media; MasterMobs hold the editorial sequence; clip
  instancing and timecode metadata preserved.
  - Source: `knowledge-base/aaf-advanced-authoring-format.md`.
- PBCore / MPEG-7 MDS: cataloging and description schemas for segment-level metadata.
  - Sources: `knowledge-base/pbcore-cataloging-standard.md`;
    `knowledge-base/mpeg7-multimedia-description-schemes.md`.
- EBUCore: models media as part-in-time events; edit-unit encoding is the recommended
  timecode form.
  - Source: `knowledge-base/ebu-core-tech3293.md`.

### 2.5 Shot-detection APIs
- Azure Video Indexer: abrupt AND gradual shot detection endpoints, returns start/end.
- Google Video Intelligence: shot change detection with abrupt changes only.
- Sources: `knowledge-base/azure-video-indexer-shot-detection.md`;
  `knowledge-base/google-video-intelligence-shot-change.md`.

### 2.6 From shots to derived outputs (Hecate)
- Pipeline: shot detection → keyframe extraction → per-shot derived products
  (thumbnails, GIFs, summaries).
- Source: `knowledge-base/hecate-thumbnails-gifs-summaries.md`.

### 2.7 Editorial metadata in NLE interchange
- FCP XML: `<clip>`/`<clipitem>`; `logginginfo` carries scene / shottake / good flags;
  `filmdata` carries film-specific metadata.
  - Source: `knowledge-base/fcpxml-editorial-metadata.md`.
- W3C Media Fragments: address media segments in URIs with `t=in,out` (and name /
  track / id dimensions).
  - Source: `knowledge-base/w3c-media-fragments-uri.md`.
- Shotcut MCP / MLT XML: an executor surface where an agent writes MLT XML and Shotcut
  renders it.
  - Source: `knowledge-base/shotcut-forum-ai-assisted-editing.md`.
- Shotstack: the agent produces an edit decision; the renderer executes it as a
  cloud-rendering job (decide/execute separation).
  - Source: `knowledge-base/shotstack-ai-video-agent.md`.

### 2.8 Generation-unit practices
- invideo: generates media in ~15-second chunks; edit units sized to generation units.
  - Source: `knowledge-base/invideo-ai-shot-generation.md`.
- Envato: reference segments of 2–10 s drive the edit (background/edit
  requests reference short clips).
  - Source: `knowledge-base/envato-edit-videos-with-ai.md`.
- OnwardSearch production steps: ~5-second shots, ~10-second caps as conventional
  lengths.
  - Source: `knowledge-base/onwardsearch-ai-video-production-steps.md`.
- Armox inclusion rule: AI for tedious, repeatable, easy-to-review tasks; human for
  story and performance.
  - Source: `knowledge-base/armox-ai-video-effects.md`.

---

## 3. Dailies and logging (Gap 9)

### 3.1 The dailies pipeline (Netflix)
- Procedure: four phases — Project Startup → Technical Prep → Test the Dailies
  Pipeline → Processing Dailies. Validation happens before mass processing.
- Source: `knowledge-base/netflix-dailies-best-practices.md` (R: HIGH).

### 3.2 ALE metadata files
- Mechanism: tab-separated .ale files — a heading block, column descriptors, then data
  rows; metadata only (no media), used to feed edit systems.
- Sources: `knowledge-base/pomfort-ale-files.md`;
  `knowledge-base/flame-loading-ale-files.md`.

### 3.3 Script-synced editing (Avid)
- ScriptSync: script metadata per clip aligned to source; PhraseFind transcribes and
  caches per-clip text; editors jump from script line to matching footage.
- Sources: `knowledge-base/avid-scriptsync-option.md`;
  `knowledge-base/avid-phrasefind-scriptsync-ai-faq.md`;
  `knowledge-base/avid-scriptsync-top-editors.md`.

### 3.4 Assistant-editing workflows
- FSU handbook: the 13-step assistant-editing workflow (ingest, sync, bin structure,
  stringouts, selects, turnovers).
  - Source: `knowledge-base/fsu-film-handbook-assistant-editing.md`.
- Ryan Axe: per-camera-roll bins, synced subclips, script-sync-friendly organisation.
  - Source: `knowledge-base/ryan-axe-assistant-editor.md`.
- Aspect: stringouts → selects workflow for narrative scenes.
  - Source: `knowledge-base/aspect-stringouts-selects.md`.
- Reisz Cutting Room Procedure: the classic pre-digital cutting-room routine (work
  print, trim bin, edge numbers, sequence assembly).
  - Source: `knowledge-base/reisz-technique-of-film-editing.md`.
- Frame.io: dialogue stringout = one timeline per script line with every angle loaded.
  - Source: `knowledge-base/frameio-workflow-stringouts.md`.

### 3.5 Automated rushes processing
- EDITIQ: automated rushes → shot selection via AI toolbox; ACM/IUI pipeline runs
  scripts and AI over dailies.
  - Source: `knowledge-base/editiq-acm-iui.md`.
- Eddie AI: scripted / overnight assembly modes that produce first assemblies
  automatically; v3 "Nightshift" is the overnight-assembly capability.
  - Sources: `knowledge-base/eddie-ai-scripted-mode.md`;
    `knowledge-base/eddie-ai-features.md`;
    `knowledge-base/redshark-eddie-ai-v3-nightshift.md`.
- QTAKE: on-set recording does good/NG marking that carries into post.
  - Source: `knowledge-base/qtake-on-set-post.md`.
- Colorfront Auto QC: automated QC of dailies on-set.
  - Source: `knowledge-base/colorfront-on-set-dailies.md`.

### 3.6 Rushes summarisation benchmarks
- TRECVID 2007/2008 BBC rushes summarisation: summarise raw rushes into short,
  content-complete summaries; evaluation protocols and ground truth defined by the
  benchmark.
- Sources: `knowledge-base/trecvid2007-bbc-rushes.md`;
  `knowledge-base/trecvid2008-bbc-rushes.md`.

### 3.7 Script-as-hub collaboration (Limecraft)
- Mechanism: script is the hub; production and post share the same content structure
  for scene/shot correspondence.
- Source: `knowledge-base/limecraft-ebu-script-collaboration.md`.

### 3.8 Per-clip tagging and triage
- AutoTag: automatic per-clip tagging based on video analysis.
  - Source: `knowledge-base/autotag-springer.md`.
- The `dailies` tool (multimodalsociety): deterministic, explainable triage over
  dailies (no opaque model): ranks/selects by explicit rules.
  - Source: `knowledge-base/multimodalsociety-dailies.md`.

### 3.9 The editing stage machine
- Procedure: Logging → First Assembly → Rough Cut → First Cut → Fine Cut → Final Cut;
  each stage has distinct goals and review practices.
- Sources: `knowledge-base/raindance-6-stages-of-editing.md`;
  `knowledge-base/nyfa-rough-cut-to-final-cut.md`.

---

## 4. Take quality (Gap 10)

### 4.1 Take-level flags
- Circle flag: keep-recommendation marked on set (Prodslate/`circle takes`).
- N.G. (No Good): terminal reject flag.
- Print: the verbal call; the circle is its written record.
- Sources: `knowledge-base/circle-takes-prodslate.md`;
  `knowledge-base/ng-no-good-howtofilmschool.md`;
  `knowledge-base/print-howtofilmschool.md`.

### 4.2 Take identity and vocabulary
- The take is the atomic unit — Master / Coverage / Safety / Pick-up.
  - Source: `knowledge-base/studiobinder-takes.md`.
- Slate carries roll/scene/take; the clap creates the sync point.
  - Source: `knowledge-base/nfi-clapperboard.md`.
- Dailies/rushes definition and film-element terminology.
  - Sources: `knowledge-base/wikipedia-dailies.md`;
    `knowledge-base/nara-film-element-terminology.md`.

### 4.3 Automated quality signals
- JNB no-reference blur: just-noticeable-blur contrast thresholds.
  - Source: `knowledge-base/jnb-blur-ferzli-karam.md`.
- ClipDaT: dataset and method for audio clipping detection.
  - Source: `knowledge-base/clipping-detection-hansen.md`.
- PESQ is obsolete; POLQA (ITU-T P.863) is the recommended objective speech-quality
  predictor.
  - Source: `knowledge-base/pesq-polqa-itu.md`.
- Filler detection: uh/um timing over transcripts (Switchboard).
  - Source: `knowledge-base/languagelog-fillers-switchboard.md`.
- Shot-movement taxonomy: 10-class camera-movement classification.
  - Source: `knowledge-base/movie-shot-classification-magcil.md`.

### 4.4 Performance / aesthetic scoring
- Action Quality Assessment (AQA): score the quality of a performance; surveyed in the
  SPIE / ScienceDirect / CVPRW action-valuation reviews.
  - Sources: `knowledge-base/aqa-surveys-spie.md`;
    `knowledge-base/aqa-surveys-sciencedirect.md`;
    `knowledge-base/aqa-surveys-cvprw-action-valuation.md`.
- UMBC: pose features → action-quality regression.
  - Source: `knowledge-base/umbc-action-quality.md`.
- NIMA: predicts the full distribution of opinion scores (MOS + std), not just a mean.
  - Source: `knowledge-base/nima-neural-image-assessment.md`.
- QVHighlights: query-conditioned moment retrieval over highlights.
  - Source: `knowledge-base/qvhighlights.md`.
- DOVER: separates technical and aesthetic quality factors and fuses two estimators.
  - Source: `knowledge-base/dover-iccv2023.md`.

---

## 5. Audio-vs-visual ordering (Gap 4)

### 5.1 Audio-primary ML result (AVVP)
- Mechanism: audio-visual voice-over parsing; the cross-modal learner uses audio with
  less visual support than the reverse — audio is the stronger primary signal.
- Source: `knowledge-base/avvp-cross-modal-learning-lamba.md`.

### 5.2 Fusion-order measurement (rethink-cross-modal-fusion)
- Result: early fusion entangles modalities; messenger-guided mid-fusion outperforms
  early/late fusion, informing where the audio branch is joined.
- Source: `knowledge-base/rethink-cross-modal-fusion-wacv2024.md`.

---

## 6. Frame extraction (Gap 16)

### 6.1 Abstraction classes
- Video abstraction = keyframes vs skims (two families of media summaries).
  - Source: `knowledge-base/truong-venkatesh-2007-video-abstraction.md` (R: LOW).
- Cluster-validity keyframes: pick representative frames as cluster centres.
  - Source: `knowledge-base/hanjalic-zhang-1999-keyframe-cluster-validity.md` (R: LOW).

### 6.2 Extraction taxonomy
- LM-SKE: four classes of keyframe extraction (sequential / cluster-based /
  optimization / deep learning); evaluation over the SKE benchmarks.
  - Source: `knowledge-base/lm-ske-keyframe-extraction-taxonomy.md` (R: MEDIUM).

### 6.3 FFmpeg mechanics (verbatim read)
- `fps` filter: convert to a constant frame rate by duplicating or dropping frames;
  expressions include `source_fps`, and the constants `ntsc` (30000/1001), `pal`
  (25.0), `film` (24.0). Good for normalising varied-fps inputs to the probe grid.
- `thumbnail` filter: selects a representative frame as thumbnail (default window 100
  frames, evaluated in luma).
- `select` filter: frame selection by expression (e.g., scene-change driven); used with
  `expr` predicates.
- `scdet` filter: scene-change detection; computes mean-absolute frame difference
  (`mafd`) between consecutive frames and a scene score; sets per-frame metadata and
  can forward frames downstream.
- Source: `knowledge-base/ffmpeg-frame-extraction-filters.md` (R: HIGH).

### 6.4 Sampling practice for video-LLMs
- Qwen2-VL: ~2 fps sampling for video understanding.
  - Source: `knowledge-base/qwen2-vl-two-fps-sampling.md` (R: MEDIUM).
- Gemini: ~1 fps for long-form understanding.
  - Sources: `knowledge-base/gemini-video-understanding-1fps.md` (R: HIGH);
    `knowledge-base/gemini-video-understanding-agentic-2026.md` (R: HIGH).
- OpenAI GPT-4o: 2–4 fps guidance for frame sampling.
  - Source: `knowledge-base/openai-gpt4o-video-frames-guidance.md` (R: HIGH/MEDIUM).
- F-16: 16 fps high-frame-rate video LLM.
  - Source: `knowledge-base/f16-16fps-high-frame-rate-video-llm.md` (R: HIGH).
- LLaVA-Video: 1 fps annotation scheme.
  - Source: `knowledge-base/llava-video-1fps-annotation.md` (R: HIGH).

### 6.5 Frame-selection research
- TCoT: temporal chain-of-thought — select frames then reason over the sequence.
  - Source: `knowledge-base/temporal-cot-frame-curation.md` (R: MEDIUM).
- Q-Frame: query-aware frame selection for better grounding.
  - Source: `knowledge-base/q-frame-query-aware-frame-selection.md` (R: HIGH).
- VideoAgent: memory-augmented agent — iterative observation + verification loop.
  - Source: `knowledge-base/videoagent-memory-augmented-agent.md` (R: HIGH).

---

## 7. Output verification and quality (Gaps 15, 17–19, 21, 28)

### 7.1 Stream probing and file validation (verbatim reads)
- `ffprobe`: gathers information on multimedia streams and prints it in
  machine/human-readable form; **exits with a positive code if the URL cannot be
  opened or recognized** — the structural validation primitive. Key options:
  `-show_format` (container info), `-count_frames` (per-stream frame counts),
  `-count_packets` (per-stream packet counts), `-select_streams` (choose streams).
  - Source: `knowledge-base/ffprobe-stream-probing.md` (R: HIGH).
- SWGDE frame-MD5 validation: frame-accurate hashing of output vs reference with
  ffmpeg `framehash`/`framemd5`; documented always-on procedure for authenticity.
  - Sources: `knowledge-base/ffmpeg-framemd5-framehash.md` (R: HIGH);
    `knowledge-base/swgde-ffmpeg-frame-md5-validation.md` (R: HIGH);
    `knowledge-base/swgde-best-practices-digital-video-authentication.md` (R: HIGH).
- QCTools: extracts frame-level analytics (via FFmpeg filters) into graphs for
  visual QC review.
  - Source: `knowledge-base/qctools-bavc-audiovisual-analytics.md` (R: HIGH).
- Qube!: render-farm completeness verification (all frames/regions rendered).
  - Source: `knowledge-base/qube-render-farm-verification.md` (R: MEDIUM).
- DCP-o-matic / dcpdoctor / Photon: verify digital-cinema and IMF packages thoroughly
  (image sequence, subtitles, KLV structure, CPL completeness).
  - Sources: `knowledge-base/dcp-o-matic-verifying-dcps.md` (R: HIGH);
    `knowledge-base/dcpdoctor-dcp-validator.md` (R: MEDIUM);
    `knowledge-base/netflix-photon-imf-validation.md` (R: HIGH).
- RapidPipeline: pixel-comparison QC tools for rendered frames.
  - Source: `knowledge-base/rapidpipeline-qc-tools-pixel-comparison.md` (R: MEDIUM).

### 7.2 Defect detection (Gap 19, verbatim reads)
- `blackdetect` filter: detects intervals that are (almost) entirely black; defaults —
  `black_min_duration` 2.0 s, `picture_black_ratio_th` 0.98 (98% of picture black),
  `pixel_black_th` 0.10 (pixel luminance threshold). Logs duration/start/end lines; the
  FFmpeg documentation names chapter transitions, commercials, and invalid recordings
  as use cases.
  - Source: `knowledge-base/ffmpeg-blackdetect-freezedetect-defect-detection-filters.md` (R: HIGH).
- `freezedetect` filter: flags video with "no significant change" against the noise
  floor; defaults — `noise` −60 dB (0.001), `duration` 2 s. It sets
  freeze_start/freeze_duration/freeze_end metadata.
  - Source: `knowledge-base/ffmpeg-blackdetect-freezedetect-defect-detection-filters.md` (R: HIGH).
- `blackframe` / `signalstats` / `mpdecimate`: frame-level statistics and duplicate
  detection (blackframe flags black frames, signalstats computes YUV statistics,
  mpdecimate drops duplicates).
  - Source: `knowledge-base/ffmpeg-blackframe-signalstats-mpdecimate-frame-statistics-duplicate-detection.md` (R: HIGH).
- Standardised parameterisations:
  - EBU.QC 0044B — video freeze detection: freeze if ≥ 5 frames with difference
    below 0.85 (configurable); reports freeze start/duration/end.
  - EBU.QC 0016B — constant-colour (frozen-frame) detection: 3 frames, ≥ 90% of the
    image equal, colour defaults to #000000, with a 10.5% tolerance range.
  - EBU.QC 0272B — black-frames taxonomy for reportable black defects.
  - Sources: `knowledge-base/ebu-qc-platform-0044b-video-freeze.md` (R: HIGH);
    `knowledge-base/ebu-qc-0044b-video-freeze-parameterisation.md` (R: HIGH);
    `knowledge-base/ebu-qc-0016b-constant-colour-frames.md` (R: HIGH);
    `knowledge-base/ebu-qc-0272b-black-frames-report.md` (R: HIGH).
- Deployed heuristics:
  - ComSkip: black-frame-based commercial detection (black level/window thresholds).
    - Source: `knowledge-base/comskip-black-frame-commercial-detection.md` (R: MEDIUM).
  - Auto QC: black/freeze thresholds at 10 of 255 luma levels over ≥ 0.5 s windows.
    - Source: `knowledge-base/autoqc-brightness-black-freeze-thresholds.md` (R: MEDIUM).
- Forensics-grade checks:
  - NTIA dropped-frame NR/RR metric: reduced-reference metric to detect dropped and
    repeated frames.
    - Source: `knowledge-base/ntia-dropped-frame-nr-rr-metric.md` (R: HIGH).
  - Wang & Farid: JPEG double-compression and frame-duplication detection.
    - Source: `knowledge-base/wang-farid-double-compression-duplication.md` (R: HIGH).
  - Frame deletion/duplication forensics.
    - Source: `knowledge-base/multimedia-forensics-chapter-frame-deletion-duplication.md` (R: HIGH).
  - C3D frame-drop detection from compressed-video features.
    - Source: `knowledge-base/kitware-c3d-frame-drop-detection.md` (R: HIGH).
- Learned verdicts: RAPIQUE (UGC video quality) and BRISQUE (no-reference image
  quality) score defects without a reference.
  - Sources: `knowledge-base/rapique-ugc-vqa.md` (R: HIGH);
    `knowledge-base/brisque-nr-iqa.md` (R: HIGH).

### 7.3 Technical quality metrics (Gap 18)
- Full-reference:
  - SSIM / MS-SSIM / VIF / VMAF: runnable fidelity metrics; VMAF published by Netflix
    with the libvmaf reference implementation; VMAF/PSNR calibrations map into the
    35 dB↔ DMOS 10–100 convention used by objective metrics.
    - Sources: `knowledge-base/ssim-structural-similarity.md` (R: HIGH);
      `knowledge-base/msssim-multiscale-structural-similarity.md` (R: HIGH);
      `knowledge-base/vif-visual-information-fidelity.md` (R: HIGH);
      `knowledge-base/netflix-vmaf-techblog.md` (R: HIGH);
      `knowledge-base/netflix-vmaf-github-libvmaf.md` (R: HIGH).
  - VQEG FR-TV2 and NTIA VQM: the validated full-reference test procedures and the
    VQM metric that passed them.
    - Sources: `knowledge-base/vqeg-frtv2.md` (R: HIGH);
      `knowledge-base/ntia-vqm.md` (R: HIGH/MEDIUM).
- No-reference: NIQE (and the RAPIQUE/BRISQUE entries in 7.2).
  - Source: `knowledge-base/niqe.md` (R: HIGH).
- Runnable tooling:
  - FFmpeg quality-measure filters (`psnr`, `ssim`, `vmaf`, `qplp`) with documented
    usage.
    - Sources: `knowledge-base/ffmpeg-quality-filters.md` (R: HIGH);
      `knowledge-base/video-dev-vmaf-psnr-tutorial.md` (R: HIGH).
  - slhck ffmpeg-quality-metrics wrapper (multi-metric batch capture).
    - Source: `knowledge-base/ffmpeg-quality-metrics-slhck.md` (R: HIGH/MEDIUM-HIGH).
  - piq (PyTorch image quality) and scikit-image metrics.
    - Sources: `knowledge-base/piq-pytorch-image-quality.md` (R: MEDIUM);
      `knowledge-base/scikit-image-metrics.md` (R: HIGH).
- Operation-dependent drops:
  - HEVC transcoding quality loss (cross-platform capture: CPDT).
    - Source: `knowledge-base/hevc-transcoding-quality-loss.md` (R: HIGH).
  - Super-resolution failure detection (AIM2024 SR-QA; ERQA).
    - Sources: `knowledge-base/aim2024-sr-qa-challenge.md` (R: HIGH);
      `knowledge-base/erqa-sr-quality.md` (R: HIGH).
  - Banding visibility (VMAFBA predictive metric).
    - Source: `knowledge-base/vmafba-banding.md` (R: HIGH).

### 7.4 Audio output QC (Gap 17)
- Standards and procedures:
  - EBU R 128: loudness normalisation to −23.0 LUFS with ±1.0 LU tolerance and a
    −1 dBTP true-peak limit.
    - Source: `knowledge-base/ebu-r128-loudness-normalisation.md` (R: HIGH).
  - ITU-R BS.1770: the loudness/true-peak algorithm itself.
    - Source: `knowledge-base/itu-bs1770-loudness-true-peak-algorithm.md` (R: HIGH).
  - EBU Tech 3341 (loudness metering), 3342 (LRA), 3343 (production).
    - Source: `knowledge-base/ebu-tech-3341-3342-3343-loudness-metering-lra-production.md` (R: HIGH).
  - Clearcast operational spec: overall loudness −23 ±0.5 LUFS, true peak ≤ −3 dBTP,
    phase ≥ −0.95, and dialogue-intelligibility checks.
    - Source: `knowledge-base/clearcast-broadcast-audio-qc-spec.md` (R: HIGH).
  - Godsill & Rayner Bayesian click detection for digital-audio restoration.
    - Source: `knowledge-base/godsill-rayner-digital-audio-restoration-click-detection.md` (R: HIGH).
- Measurement primitives (verbatim read): FFmpeg audio-analysis filters —
  - `astats`: per-channel time-domain statistics; window default 0.05 s; exposes
    `lavfi.astats.X.Y` metadata keys — Abs_Peak_count, Abs_Peak_level, Bit_depth,
    Crest_factor, DC_offset, Dynamic_range, Entropy, Flat_factor, Flatness,
    Max_difference, Max_level, Mean_difference, Mid_side, Min_difference, Min_level,
    Noise_floor, Noise_floor_count, Norm_max_level, Norm_min_level, Peak_count,
    Peak_level, RMS_difference, RMS_level, RMS_peak, RMS_trough, Zero_crossings.
  - `loudnorm`: single-or-double-pass loudness normalisation to the R128 target.
  - `ebur128`: R128/BS.1770 loudness measurement (momentary, short-term, integrated,
    true peak, LRA).
  - `silencedetect`: silence intervals (threshold + minimum duration).
  - `volumedetect`: mean/max volume and histogram.
  - Source: `knowledge-base/ffmpeg-audio-analysis-filters.md` (R: HIGH).
  - pyloudnorm: BS.1770 loudness measurement for programmatic checks.
    - Source: `knowledge-base/pyloudnorm-bs1770-loudness-library.md` (R: MEDIUM).
- ML assessment: NISQA (deep CNN + self-attention speech quality), DNSMOS
  (non-intrusive), TorchAudio-Squim (reference-less), Mumtaz stacked-GRU
  (non-intrusive), Wolff deep-net audio-defect detection, declipping taxonomy.
  - Sources: `knowledge-base/nisqa-deep-cnn-self-attention-speech-quality.md` (R: HIGH);
    `knowledge-base/dnsmos-non-intrusive-speech-quality-metric.md` (R: HIGH);
    `knowledge-base/torchaudio-squim-reference-less-quality.md` (R: HIGH);
    `knowledge-base/mumtaz-ucg-nonintrusive-audio-quality-gru.md` (R: HIGH);
    `knowledge-base/wolff-ismir-audio-defect-detection-deep-networks.md` (R: HIGH);
    `knowledge-base/zaviska-audio-declipping-survey.md` (R: HIGH).
- Documented automated pipelines: MediaQCTool, Venera (Pulsar/Quasar), video-review-os
  (silence + render pipeline), remotion-skills (silence detection in Remotion),
  Auphonic (automatic audio post-production).
  - Sources: `knowledge-base/mediqctool-automated-broadcast-qc.md` (R: MEDIUM);
    `knowledge-base/venera-pulsar-quasar-automated-qc.md` (R: MEDIUM);
    `knowledge-base/video-review-os-audio-silence-render-pipeline.md` (R: MEDIUM);
    `knowledge-base/remotion-skills-silence-detection.md` (R: MEDIUM);
    `knowledge-base/auphonic-automated-audio-post-production-service.md` (R: MEDIUM).

### 7.5 Perceptual review / QC stage (Gap 21)
- Stage structure: QC review between finishing and delivery (Tektronix Scott QC
  workflows); platform delivery gates (Google Movies & TV QC standards).
  - Sources: `knowledge-base/tektronix-scott-qc-workflows.md` (R: MEDIUM-HIGH);
    `knowledge-base/google-movies-tv-qc-standards.md` (R: HIGH).
- Fused end-to-end review:
  - ITU-T P.1203: modular integral quality — video module, audio module, integration
    module → predicted MOS from application-layer data.
    - Source: `knowledge-base/itu-t-p1203-integral-quality-modules.md` (R: HIGH).
  - COVER: comprehensive video quality evaluator for generated video.
    - Source: `knowledge-base/cover-comprehensive-video-quality-evaluator.md` (R: HIGH).
- Orchestration: EBU Tech 3363 QC test definitions + QC.EBU.IO orchestration;
  TwelveLabs QC node; SonarQube quality gates as a gate mechanism.
  - Sources: `knowledge-base/ebu-tech-3363-qc-test-definitions.md` (R: HIGH);
    `knowledge-base/twelvelabs-qc-node.md` (R: MEDIUM);
    `knowledge-base/sonarqube-quality-gates.md` (R: HIGH).
- Sampling strategy: FAST-VQA learns fragment sampling (spatial fragments at
  arbitrary resolution); learning-where-to-cut selects informative segments;
  Pinson sequence selection grounds scene selection in VQM.
  - Sources: `knowledge-base/fast-vqa-fragment-sampling.md` (R: HIGH);
    `knowledge-base/learning-where-to-cut-huang.md` (R: HIGH);
    `knowledge-base/pinson-sequence-selection-vpqm2013.md` (R: MEDIUM-HIGH).

---

## 8. The content validator (Gap 22)

### 8.1 Verdict formats
- Q-Align: discrete text levels (bad → excellent) mapped to scores; aligned with
  human opinion distributions.
  - Source: `knowledge-base/q-align-discrete-text-levels.md` (R: HIGH).
- G-Eval: chain-of-thought critique first, then form-filling to produce the numeric
  score.
  - Source: `knowledge-base/g-eval-cot-form-filling.md` (R: HIGH).
- Prometheus: rubric-guided evaluation with a reference answer.
  - Source: `knowledge-base/prometheus-rubric-evaluator.md` (R: HIGH).
- VideoJudge: video-native judgment for generated-video evaluation.
  - Source: `knowledge-base/videojudge-video-understanding-judge.md` (R: HIGH-MEDIUM).

### 8.2 Judge bias and mitigation
- JudgeLM / Judging-the-Judges: quantify judge biases (position, verbosity,
  self-enhancement) and apply debiasing.
- LLM-as-a-judge survey: consolidated evidence on judge reliability and pitfalls.
- Sources: `knowledge-base/judgelm-judge-bias-mitigation.md` (R: HIGH);
  `knowledge-base/judging-the-judges-debiasing.md` (R: HIGH);
  `knowledge-base/llm-as-a-judge-survey.md` (R: HIGH).

### 8.3 Open evaluators and critic loops
- Evaluation Agent: open evaluator that reads evidence (not just the answer).
- TDVE-Assessor: video-editing QA assistant with rubric-driven checks.
- AuDirector: critic loop on generated audio that re-ingests criticism and retries.
- DREAM: agentic evaluation with capability-parity metrics.
- DirectorBench: multi-agent diagnostic benchmarks for generated videos.
- Sources: `knowledge-base/evaluation-agent-open-evaluator.md` (R: HIGH);
  `knowledge-base/tdve-assessor-video-editing-qa.md` (R: HIGH);
  `knowledge-base/audirector-critic-loop-audio.md` (R: MEDIUM-HIGH);
  `knowledge-base/dream-agentic-evaluation.md` (R: HIGH);
  `knowledge-base/directorbench-multi-agent-eval.md` (R: HIGH-MEDIUM).

### 8.4 Alignment and description support
- VQAScore: text-to-image/video alignment as an answerability scoring task.
- Tarsier2: video description backbone for judges.
- Video-LLM hallucination survey: documented failure modes (over-claiming,
  mislocating, inventing) that validator prompts must counter.
- Sources: `knowledge-base/vqascore-alignment-metric.md` (R: HIGH);
  `knowledge-base/tarsier2-video-description.md` (R: HIGH);
  `knowledge-base/video-llm-hallucination-survey.md` (R: HIGH).

### 8.5 Closed-loop validator patterns (DIRECT line)
- DIRECT-Claw tiers: Screenwriter / Director / Editor implementers with a validator
  that detects rigid-constraint failures and prompts query adjustment before render.
- CutClaw validate-before-render: deconstruct → shot_plan → shot_point → validate →
  render gate.
- Sources: `knowledge-base/direct-claw-implementation.md` (R: HIGH);
  `knowledge-base/cutclaw-validate-before-render.md` (R: HIGH).

---

## 9. Vision tool wiring (Gap 23)

### 9.1 Tool interface patterns
- vmram95 MCP video tools: structured in/out schema (path + time range → metadata).
- kitdevua: two-tier video vision MCP.
- video-creator: FFmpeg MCP with edit-capable surface.
- noahworkman: typed-JSON FFmpeg MCP with a QC-oriented contract.
- gamhoi: screenshot primitive (frame → image) for vision tools.
- The MCP-FFmpeg ecosystem survey: the field of FFmpeg MCP servers saturating, with
  common failure modes (tool-count bloat, ambiguous param types).
- Sources: `knowledge-base/vmram95-mcp-video.md` (R: MEDIUM-HIGH);
  `knowledge-base/kitdevua-video-vision-mcp.md` (R: MEDIUM);
  `knowledge-base/video-creator-ffmpeg-mcp.md` (R: MEDIUM-HIGH);
  `knowledge-base/noahworkman-mcp-ffmpeg.md` (R: MEDIUM-HIGH);
  `knowledge-base/gamhoi-mcp-ffmpeg-tools.md` (R: MEDIUM);
  `knowledge-base/mcp-ffmpeg-ecosystem.md` (R: MEDIUM).

### 9.2 Chunking / segmentation before a model
- Gemini provider caps: model input limits force fixed-window chunking; agentic
  video-understanding schedules confirmations per chunk.
- Deep Video Discovery: hierarchical ladder from clip-level to database-level index.
- AVI (agentic video intelligence): recipe -- sample frames → query → escalate windows.
- AVP (active video perception): uncertainty-gated windowing over long streams.
- EGAgent: entity-scene-graph multi-source retrieval.
- VideoDeepResearch: text-LRM toolkit with a research loop.
- Sources: `knowledge-base/gemini-video-understanding-agentic-2026.md` (R: HIGH);
  `knowledge-base/deep-video-discovery-clip-database.md` (R: HIGH);
  `knowledge-base/agentic-video-intelligence-avi.md` (R: MEDIUM-HIGH);
  `knowledge-base/avp-active-video-perception.md` (R: HIGH);
  `knowledge-base/egagent-entity-scene-graph.md` (R: MEDIUM);
  `knowledge-base/videodeepresearch-text-lrm-toolkit.md` (R: MEDIUM-HIGH).

### 9.3 Sharing one tool across agents
- MCP tools architecture; OpenAI Agents SDK function tools; LangGraph ToolNode;
  CrewAI tools.
- Sources: `knowledge-base/mcp-tools-architecture.md` (R: HIGH);
  `knowledge-base/openai-agents-sdk-tools.md` (R: MEDIUM-HIGH);
  `knowledge-base/langgraph-toolnode-shared-tools.md` (R: MEDIUM-HIGH);
  `knowledge-base/crewai-tools-docs.md` (R: MEDIUM).

### 9.4 VLM-as-tool systems and evaluation
- VideoAgent2: uncertainty-aware chain-of-thought prompting for vision tools.
- MoReVQA: modular decomposed reasoning (multiple VLM calls per answer).
- Vript: dense video captioning to make video "worth a thousand words".
- LensWalk: scheduled observation with reasoning.
- GroundVQA: temporal grounding from vision.
- VideoWebArena: benchmark bound — agentic video-editing-browser tasks.
- Sources: `knowledge-base/videoagent2-uncertainty-cot.md` (R: HIGH);
  `knowledge-base/morevqa-modular-reasoning.md` (R: HIGH);
  `knowledge-base/vript-video-is-worth-thousands.md` (R: MEDIUM-HIGH);
  `knowledge-base/lenswalk-reason-scheduled-observation.md` (R: MEDIUM);
  `knowledge-base/groundvqa-temporal-grounding.md` (R: MEDIUM);
  `knowledge-base/videowebarena-benchmark.md` (R: HIGH).

---

## 10. Knowledge lookup trigger criteria (Gap 27)

### 10.1 Trigger signals (when to consult the KB)
- Self-RAG: reflection tokens (Retrieve/ISREL/ISSUP) gate retrieval.
- FLARE: confidence-based active retrieval when the model is unsure.
- DRAGIN: attention-based trigger for retrieval during generation.
- SeaKR: internal-state self-aware retrieval.
- CRAG: corrective retrieval — when retrieved docs are wrong, retry / refine.
- Toolformer: perplexity test on masked tool calls (calibrated tool use).
- Semantic entropy / Kadavath P(True): calibrated self-evaluation signals.
- Sources: `knowledge-base/self-rag-reflection.md` (R: HIGH);
  `knowledge-base/flare-active-retrieval.md` (R: HIGH);
  `knowledge-base/dragin-trigger-retrieval.md` (R: MEDIUM-HIGH);
  `knowledge-base/seakr-self-aware-retrieval.md` (R: MEDIUM-HIGH);
  `knowledge-base/crag-corrective-retrieval.md` (R: MEDIUM-HIGH);
  `knowledge-base/toolformer-tool-calls.md` (R: HIGH);
  `knowledge-base/semantic-entropy-uncertainty.md` (R: HIGH);
  `knowledge-base/kadavath-self-evaluation.md` (R: HIGH).

### 10.2 Answerability criteria (can the KB answer?)
- Groninger & Fox competency questions: the ontology answers its CQs; CQs double as
  acceptance tests.
- CQ survey: competency-question cataloguing.
- Runnable-CQ evaluation: execute CQs to score an ontology.
- SQuAD 2.0 abstention / SelfAware taxonomy / MIGRES: abstain when the KB lacks the
  answer rather than guessing.
- Sources: `knowledge-base/gruninger-fox-competency-questions.md` (R: HIGH);
  `knowledge-base/gruninger-fox-ontology-methodology.md` (R: HIGH);
  `knowledge-base/competency-questions-survey.md` (R: MEDIUM-HIGH);
  `knowledge-base/evaluating-ontologies-competency-questions.md` (R: MEDIUM-HIGH);
  `knowledge-base/squad20-abstention.md` (R: HIGH);
  `knowledge-base/yin-selfaware-unanswerable.md` (R: MEDIUM-HIGH);
  `knowledge-base/migres-missing-information.md` (R: MEDIUM-HIGH).

### 10.3 Adaptive / selective retrieval
- Adaptive-RAG: route by query complexity (no-retrieval / single / multi).
- Mallen: entity-frequency threshold decides parametric vs retrieval answer.
- SKR: self-knowledge gate — retrieve only when the model's own knowledge is weak.
- MBA-RAG: multi-armed-bandit adaptation.
- Source (survey): `knowledge-base/adaptive-retrieval-uncertainty-zoo.md` (R: MEDIUM).
- Sources: `knowledge-base/adaptive-rag-complexity.md` (R: MEDIUM-HIGH);
  `knowledge-base/mallen-parametric-nonparametric.md` (R: HIGH);
  `knowledge-base/skr-self-knowledge-retrieval.md` (R: MEDIUM-HIGH);
  `knowledge-base/mba-rag-bandit.md` (R: MEDIUM-HIGH).

### 10.4 Trigger validity caveats
- Introspection unreliability: LLMs often cannot know what they don't know.
- Kalai-Vempala: calibrated models must hallucinate (calibration vs hallucination
  trade-off).
- SlimPLM: proxy gating for retrieval.
- MT-InfoSeek: ask-vs-lookup trade-off in multilingual settings.
- Sources: `knowledge-base/llms-do-not-know-unknowns.md` (R: MEDIUM);
  `knowledge-base/kalai-vempala-calibrated-hallucinate.md` (R: MEDIUM-HIGH);
  `knowledge-base/slimplm-proxy-retrieval.md` (R: MEDIUM);
  `knowledge-base/mt-infoseek-information-seeking.md` (R: MEDIUM).

---

## 11. Verification, proof-of-process and enforcement (Gap 28)

### 11.1 Verification mechanics
- Verifier math (Cobbe): outer verifier scores inner-solver rollouts; large-N sampling
  + verification beats sampling alone.
- Step-by-step verification: verify each reduction step, not only the answer.
- Debate: two agents argue; a judge decides — the judge must be cheaper than the
  solver.
- Constitutional AI: train to self-improve against an explicit principle list.
- Prover–verifier games: iterative checkable-output training loop.
- LLM-as-a-judge baseline.
- Sources: `knowledge-base/verification-verifiers-cobbe.md` (R: HIGH);
  `knowledge-base/verification-let-verify-step-by-step.md` (R: HIGH);
  `knowledge-base/ai-safety-via-debate-irving.md` (R: HIGH);
  `knowledge-base/doubly-efficient-debate-brown-cohen.md` (R: HIGH);
  `knowledge-base/constitutional-ai-bai.md` (R: HIGH);
  `knowledge-base/checkable-answers-prover-verifier-anil.md` (R: HIGH);
  `knowledge-base/prover-verifier-games-kirchner.md` (R: HIGH);
  `knowledge-base/llm-as-a-judge-zheng.md` (R: HIGH).

### 11.2 Faithfulness and failure modes
- Self-correction fails for LLMs (no external feedback).
- CoT often misrepresents the true reasoning (Turpin; Chen).
- Counterfactual faithfulness tests (Lanham).
- Post-hoc explanations can be unreliable (Ye-Durrett; Sherburn).
- Sycophancy biases answers toward the questioner.
- In-context scheming and alignment faking are empirical phenomena the process must
  guard against.
- Sources: `knowledge-base/llms-cannot-self-correct-huang.md` (R: HIGH);
  `knowledge-base/lm-dont-say-what-they-think-turpin.md` (R: HIGH);
  `knowledge-base/reasoning-models-dont-say-chen.md` (R: HIGH);
  `knowledge-base/faithfulness-cot-lanham.md` (R: HIGH);
  `knowledge-base/unreliable-explanations-ye-durrett.md` (R: HIGH);
  `knowledge-base/explain-own-classification-sherburn.md` (R: HIGH);
  `knowledge-base/sycophancy-sharma.md` (R: HIGH);
  `knowledge-base/in-context-scheming-meinke.md` (R: HIGH);
  `knowledge-base/alignment-faking-greenblatt.md` (R: HIGH).

### 11.3 Process evidence
- Factual support: FActScore (atomic fact precision); SelfCheckGPT (consistency
  sampling).
- Behavioural evaluation: τ-bench (state alignment), SWE-bench (repository behavior),
  MLE-bench (outcome metrics).
- AI-control adversarial protocols for red-teaming the process.
- Provenance: PROV-O records; XES event logs for audit trails.
- Sources: `knowledge-base/factscore-min.md` (R: HIGH);
  `knowledge-base/selfcheckgpt-manakul.md` (R: HIGH);
  `knowledge-base/tau-bench-yao.md` (R: HIGH);
  `knowledge-base/swe-bench-jimenez.md` (R: HIGH);
  `knowledge-base/mle-bench-chan.md` (R: HIGH);
  `knowledge-base/ai-control-greenblatt.md` (R: HIGH);
  `knowledge-base/w3c-prov-o.md` (R: HIGH);
  `knowledge-base/ieee-xes-event-logs.md` (R: HIGH).

### 11.4 Enforcement prior-art (the mechanical gate)
- Conformance checking: compare the observed event stream to the process model and
  flag deviations (defect/false-positive).
  - Source: `knowledge-base/conformance-checking-appian.md` (R: HIGH).
- State checkpoints: LangGraph checkpointers persist state at super-steps; resume and
  re-run from any checkpoint.
  - Source: `knowledge-base/langgraph-checkpointers-docs.md` (R: HIGH).
- Verdict-writing gate node: TrustGate / PolicyCheckpoint — a deterministic gate that
  enforces policy verdicts before any further pipeline step.
  - Source: `knowledge-base/trustgate-policycheckpoint-agentmesh.md` (R: HIGH).
- Producer/evaluator separation: never let the producer judge its own output.
  - Source: `knowledge-base/separation-judge-jury-doug-liles.md` (R: HIGH).
- Fresh Eyes: a second pass with a cleared context ("fresh eyes" review pattern).
  - Source: `knowledge-base/fresh-eyes-pattern-nikiforovall.md` (R: HIGH).

---

## 12. Methodology and ontology procedure (grounds the ontology itself)

- Uschold & King methodology: build the ontology by identifying purpose, capturing,
  coding, integrating, and evaluating; use competency questions to scope it.
- Gruninger & Fox: competency questions as the specification; each concept/relation/
  constraint in the ontology must answer the CQs.
- Evaluation: check the ontology against its CQs (runnable CQs where possible),
  confidence in the taxonomy, and consistency of reuse.
- Sources: `knowledge-base/gruninger-fox-ontology-methodology.md` (R: HIGH);
  `knowledge-base/gruninger-fox-competency-questions.md` (R: HIGH);
  `knowledge-base/competency-questions-survey.md` (R: MEDIUM-HIGH);
  `knowledge-base/evaluating-ontologies-competency-questions.md` (R: MEDIUM-HIGH).

---

## 13. Subjective assessment and candidate vision tools (orphan files M-199..M-205)

### 13.1 Subjective assessment procedures
- ITU-R BT.500: methodology for subjective assessment of the quality of television
  pictures — rating scales, viewing conditions, and statistical processing of
  scores.
  - Source: `knowledge-base/itu-r-bt500-subjective-assessment.md` (R: HIGH).
- ITU-T P.910: subjective video quality assessment methods for multimedia
  applications.
  - Source: `knowledge-base/itu-t-p910-subjective-assessment-multimedia.md` (R: HIGH).
- NTIA/ITS subjective testing: test designs and analysis for video quality
  experiments.
  - Source: `knowledge-base/ntia-subjective-testing-standards.md` (R: HIGH).
- Test-screening practice: structured audience screenings as a QC/feedback step.
  - Source: `knowledge-base/test-screening-practice.md` (R: MEDIUM).

### 13.2 Candidate vision models/APIs
- CLIP: zero-shot vision-language scoring for content semantics.
  - Source: `knowledge-base/clip-openai-zero-shot-vision.md` (R: HIGH).
- Video-LLaVA: unified vision-language video understanding baseline.
  - Source: `knowledge-base/video-llava-unified-vision-language.md` (R: HIGH).
- Google Video Intelligence API: shot-change and label detection service.
  - Source: `knowledge-base/google-video-intelligence-vision-api.md` (R: HIGH).

---

## 14. Watch-before-working → discover-shots (Gap 5 wiring)

- Procedure: before making any cut/rhythm decision, discover and structure the shot
  content (visual, audio, dialogue, and timing perception over the raw footage).
  The sourced justification is Wikipedia's rhythm article: an editor must
  "studiously watch the footage covered before working".
- Mechanism (mapped): watch-before-working holds → the discover-shots capability is
  obligated → perception (Gaps 1–3) and shooting (Gaps 6–8) procedures above supply
  the required observations.
- Sources: `knowledge-base/wikipedia-rhythm.md`;
  `knowledge-base/vidi-multimodal.md`;
  `knowledge-base/shot-boundary-detection-survey.md`;
  `knowledge-base/roughcut-dialogue-editing.md`.