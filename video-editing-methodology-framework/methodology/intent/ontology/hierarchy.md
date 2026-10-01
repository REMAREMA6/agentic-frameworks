# hierarchy.md — the hierarchy

Part of the ontology of the intent brain: the is-a / part-of structure of the concepts, a
**DERIVED** map, not a rewrite. Every node carries a source link; a node with no source
link is a defect.

Coverage note (TASK-010): this tree now covers **every** knowledge-base material — all 285
files under `knowledge-base/` (M-1..M-278 plus the self-labeled orphan files M-199..M-205).
New branches follow the knowledge-base index's gap order. `(R: …)` after a source is that
material's own Reliability tag from its header, carried verbatim; a missing tag means the
material carries none.

## The editing decision

- **The cut / editing decision** — the basic move of editing (`knowledge-base/murch-rule-of-six.md`)
  - **Editing point** — the precise frame where a transition happens (`knowledge-base/wikipedia-rhythm.md`)
  - **The editor's job** — deciding what is seen and where to cut (`knowledge-base/palomar-editing-primer.md`)
  - **Coverage** — the available footage to choose from (`knowledge-base/palomar-editing-primer.md`)

## The Rule of Six — a priority list of six criteria

- **Rule of Six** (`knowledge-base/murch-rule-of-six.md`)
  1. **Emotion** (`knowledge-base/murch-rule-of-six.md`)
  2. **Story** (`knowledge-base/murch-rule-of-six.md`)
  3. **Rhythm** (`knowledge-base/murch-rule-of-six.md`)
  4. **Eye-trace** (`knowledge-base/murch-rule-of-six.md`)
  5. **Planarity** (`knowledge-base/murch-rule-of-six.md`)
  6. **Three-dimensional (spatial) continuity** (`knowledge-base/murch-rule-of-six.md`)
- **Sacrifice order** — when sacrificing, begin from the bottom of the list and move up (`knowledge-base/murch-rule-of-six.md`)

## Rhythm and pacing

- **Rhythm** — the flow of shots (`knowledge-base/palomar-editing-primer.md`; `knowledge-base/editmentor-rhythm-pacing.md`)
  - **Internal rhythm** — rhythm within a shot, from movement, lens, lighting, camera, composition (`knowledge-base/wikipedia-rhythm.md`; `knowledge-base/editmentor-rhythm-pacing.md`)
  - **External rhythm** — cutting rhythm, from shot durations and cut frequency (`knowledge-base/wikipedia-rhythm.md`; `knowledge-base/editmentor-rhythm-pacing.md`)
- **Pacing** (`knowledge-base/palomar-editing-primer.md`)
  - **Micro pacing** — within a scene (`knowledge-base/editmentor-rhythm-pacing.md`)
  - **Macro pacing** — across the film (`knowledge-base/editmentor-rhythm-pacing.md`)
- **Timing** — frame, duration, placement (`knowledge-base/editmentor-rhythm-pacing.md`)
  - **Expansion / compression of time** (`knowledge-base/editmentor-rhythm-pacing.md`)
- **Average shot length (ASL)** — the measure and its era baselines (`knowledge-base/studiobinder-rhythm.md`; `knowledge-base/wikipedia-rhythm.md`)
- **Ellipsis** — marking breaks in time (`knowledge-base/wikipedia-rhythm.md`)
- **Prelap** — audio that precedes the visual transition (`knowledge-base/wikipedia-rhythm.md`)
- **Rhythm in the soundtrack** (`knowledge-base/palomar-editing-primer.md`)

## Continuity editing — a mode of cutting

- **Continuity editing** (`knowledge-base/palomar-editing-primer.md`; `knowledge-base/techniques/filmdaft-techniques.md`)
  - **180° rule** (`knowledge-base/palomar-editing-primer.md`)
  - **30° rule** (`knowledge-base/palomar-editing-primer.md`)
  - **Matching action / cut on action** (`knowledge-base/palomar-editing-primer.md`)
  - **Eyeline match** (`knowledge-base/palomar-editing-primer.md`)
  - **Continuity of time** (`knowledge-base/palomar-editing-primer.md`)
  - **Continuity of sound (L-cut)** (`knowledge-base/palomar-editing-primer.md`)

## Editing techniques

- **Cuts**
  - **Standard cut** (`knowledge-base/techniques/miracamp-techniques.md`)
  - **Cut on action / match on action** (`knowledge-base/techniques/wacom-techniques.md`; `knowledge-base/techniques/filmlifestyle-techniques.md`)
  - **Jump cut** (`knowledge-base/techniques/miracamp-techniques.md`; `knowledge-base/techniques/filmdaft-techniques.md`)
  - **Match cut** (`knowledge-base/techniques/wacom-techniques.md`; `knowledge-base/techniques/miracamp-techniques.md`)
- **Transitions**
  - **Cross-dissolve / crossfade** (`knowledge-base/techniques/miracamp-techniques.md`)
  - **Fade to black / fade in** (`knowledge-base/techniques/filmlifestyle-techniques.md`)
  - **Wipe** (`knowledge-base/techniques/miracamp-techniques.md`)
  - **Smash cut / Gilligan cut** (`knowledge-base/techniques/filmdaft-techniques.md`)
  - **Freeze frame** (`knowledge-base/techniques/filmlifestyle-techniques.md`)
  - **Elliptical editing** (`knowledge-base/techniques/filmdaft-techniques.md`)
  - **J-cut / L-cut** — overlapping audio (`knowledge-base/techniques/wacom-techniques.md`; `knowledge-base/techniques/miracamp-techniques.md`)
- **Narrative structure**
  - **Montage** (`knowledge-base/techniques/wacom-techniques.md`; `knowledge-base/techniques/miracamp-techniques.md`)
  - **Parallel editing / cross-cutting / intercutting** (`knowledge-base/techniques/wacom-techniques.md`; `knowledge-base/techniques/miracamp-techniques.md`; `knowledge-base/techniques/filmdaft-techniques.md`)
  - **Cutaway** (`knowledge-base/techniques/wacom-techniques.md`; `knowledge-base/techniques/miracamp-techniques.md`)
- **Creative accent**
  - **Cutting to music / beat-synced** (`knowledge-base/techniques/miracamp-techniques.md`; `knowledge-base/techniques/wacom-techniques.md`; `knowledge-base/techniques/filmlifestyle-techniques.md`)
  - **Speed ramping / time remapping / slow motion** (`knowledge-base/techniques/filmlifestyle-techniques.md`)
  - **Kinetic editing** (`knowledge-base/techniques/filmdaft-techniques.md`)
  - **Effects / filters / VFX** (`knowledge-base/techniques/filmlifestyle-techniques.md`)
  - **Color grading** (`knowledge-base/techniques/miracamp-techniques.md`; `knowledge-base/techniques/filmlifestyle-techniques.md`)
  - **Sound design** (`knowledge-base/techniques/miracamp-techniques.md`; `knowledge-base/techniques/filmlifestyle-techniques.md`)

## Intent-guided editing (from the DIRECT paper)

- **Intent-guided editing** (`knowledge-base/direct-paper.md`)
  - **Editing guidance** (`knowledge-base/direct-paper.md`)
    - **Semantic query** (`knowledge-base/direct-paper.md`)
    - **Editing heuristic** (`knowledge-base/direct-paper.md`)
    - **Rhythmic pacing** (`knowledge-base/direct-paper.md`)
  - **Low-level metrics** — semantic relevance, motion continuity, framing consistency, beat-cut synchronization, energy correspondence (`knowledge-base/direct-paper.md`)
  - **High-level goals** — global structural alignment; local segment cohesion (`knowledge-base/direct-paper.md`)
  - **Closed-loop validation** (`knowledge-base/direct-paper.md`)
    - **Reject-and-fix** — rejection relaxes or alters the query, then retries (`knowledge-base/direct-paper.md`)
    - **Error adaptation / diversity protocol** (`knowledge-base/direct-paper.md`)
  - **Reference implementation tiers** — Screenwriter / Director / Editor; the validator detects rigid-constraint failures and prompts query adjustment (`knowledge-base/direct-claw-implementation.md` (R: HIGH))
  - **Validate-before-render gate** — deconstruct → shot_plan → shot_point → validate → render (`knowledge-base/cutclaw-validate-before-render.md` (R: HIGH))

## The watch-before-working principle and the discover-shots capability (Gap 5 wiring)

- **Watch-before-working** — the editor's prerequisite of seeing the shot footage before cutting ("studiously watch the footage covered before working") (`knowledge-base/wikipedia-rhythm.md`)
  - **Discover-shots capability** — locating and structuring shots from raw footage; the perception and shot-discovery work of Gaps 1/2/3/6/7/8; the watch-before-working line is its sourced justification (`knowledge-base/wikipedia-rhythm.md` (wiring); `knowledge-base/vidi-multimodal.md`; `knowledge-base/shot-boundary-detection-survey.md`; `knowledge-base/roughcut-dialogue-editing.md`)

## Perception of content in raw footage (Gaps 1–3)

- **Visual content perception** (`knowledge-base/vidi-multimodal.md`)
  - **Temporal retrieval of content** — text query → time ranges in hour-long video (`knowledge-base/vidi-multimodal.md`)
  - **Per-frame aesthetic scoring** — orientation, curvature, HSB colour, symmetry (`knowledge-base/lemarchand-aesthetic-prediction.md`)
  - **Visual understanding dimensions** — the AURORA typology (`knowledge-base/aurora-action-reasoning-editing.md`)
  - **Raw-dialogue content mapping** — takes split to script lines with speaker/visibility/sentiment/framing labels (`knowledge-base/roughcut-dialogue-editing.md`)
- **Audio / speech perception**
  - **Speech-to-text transcription** — Whisper, Vosk (`knowledge-base/whisper-speech-recognition.md`; `knowledge-base/vosk-speech-recognition.md`)
  - **Dialogue chain** — ASR → subtitle/OCR correction → diarization → character matching; DramaAD benchmark (`knowledge-base/hive-dialogue-understanding.md`)
  - **ASR-driven editing integration** (`knowledge-base/ai-video-editor-integration.md`)
  - **Speech-to-clip cutting** — FunClip (`knowledge-base/funclip-speech-to-clip.md`)
  - **Semantics-driven editing architecture** — Atomizer / Librarian / Director (InstaCut) (`knowledge-base/instacut-ai-video-editor.md`)
- **Audio timing / energy / prosody perception**
  - **Breath and pause detection** (`knowledge-base/breath-detection-respiro.md`)
  - **Emotional tone / vocal energy** — 1D CNN over MFCC/chromagram/mel-spectrogram/Tonnetz/spectral contrast (`knowledge-base/speech-emotion-recognition.md`)
  - **Prosodic features** — F0, intensity, HNR, speech/pause intervals (Praat via Parselmouth) (`knowledge-base/prosodic-analysis-praat.md`)

## Shot structure (Gaps 6–8)

- **Shot-boundary detection** (`knowledge-base/shot-boundary-detection-survey.md`)
  - **The ROVI→CDSS→CLDS framework** — representation → dissimilarity signal → classification (`knowledge-base/shot-boundary-detection-survey.md`)
  - **Edit-type taxonomy** — hard cuts / fades / dissolves (`knowledge-base/shot-boundary-detection-lienhart.md`)
  - **Detector implementations**
    - Non-learned hybrid (color-histogram + object-boundary) (`knowledge-base/shot-boundary-detection-gushchin-mixed-features.md`)
    - AutoShot (short-form, NAS) (`knowledge-base/autoshot-shot-boundary-detection.md`)
    - CCSR + attention sliding-window (`knowledge-base/shot-boundary-detection-color-clustering-attention.md`)
    - PySceneDetect: ContentDetector / AdaptiveDetector / ThresholdDetector (`knowledge-base/pyscenedetect-shot-detection.md`)
    - TransNet V2 (deep 3D-conv) (`knowledge-base/transnetv2-shot-detection.md`)
    - Windowed C/T/E classification dataset (`knowledge-base/shot-boundary-detection-windowed-cte-dataset.md`)
    - OmniShotCut (relational shot structure) (`knowledge-base/omnishotcut-relational-shot-boundary.md`)
- **Shot cataloging & timeline representation**
  - **OpenTimelineIO** — non-destructive editorial interchange (`knowledge-base/opentimelineio-editorial-interchange.md`)
  - **Edit decision lists** — CMX3600 (simple) vs FCP XML / AAF (sophisticated) (`knowledge-base/edit-decision-list-cmx3600.md`)
  - **Production boundary→shot APIs** — Azure (abrupt + gradual) vs Google (abrupt only) (`knowledge-base/azure-video-indexer-shot-detection.md`; `knowledge-base/google-video-intelligence-shot-change.md`)
  - **Detection→keyframes→derived outputs** — Hecate (`knowledge-base/hecate-thumbnails-gifs-summaries.md`)
  - **Segment description standards** — MPEG-7 MDS; PBCore cataloging (`knowledge-base/mpeg7-multimedia-description-schemes.md`; `knowledge-base/pbcore-cataloging-standard.md`)
  - **Timeline position model** — EBUCore (part-in-time entities; edit-unit encoding preferred) (`knowledge-base/ebu-core-tech3293.md`)
- **Shot / take data model & editorial semantics**
  - **Raw-vs-editorial split** — AAF SourceMob vs MasterMob (`knowledge-base/aaf-advanced-authoring-format.md`)
  - **Clip-level editorial fields** — FCP XML clip/clipitem, logginginfo (scene/shottake/good), filmdata (`knowledge-base/fcpxml-editorial-metadata.md`)
  - **Media-fragment addressing** — W3C t=in,out (`knowledge-base/w3c-media-fragments-uri.md`)
  - **NLE executor surfaces** — Shotcut MCP / MLT XML (`knowledge-base/shotcut-forum-ai-assisted-editing.md`)
  - **Agent-decides / renderer-executes boundary** — Shotstack (`knowledge-base/shotstack-ai-video-agent.md`)
  - **AI-editor pipeline shape** — features → models → UI (`knowledge-base/medium-building-ai-video-editing-application.md`)
  - **Generation-unit vs shot-unit** — invideo 15 s chunks (`knowledge-base/invideo-ai-shot-generation.md`)
  - **Reference-driven edit operations** — Envato 2–10 s reference segments (`knowledge-base/envato-edit-videos-with-ai.md`)
  - **Production shot-length constraints** — ~5 s shots / ~10 s caps (`knowledge-base/onwardsearch-ai-video-production-steps.md`)
  - **Task inclusion rule** — tedious+repeatable+easy-to-review → AI; story/performance → human (`knowledge-base/armox-ai-video-effects.md`)

## Dailies / coverage / selects / logging (Gap 9)

- **The dailies process** — bridge from on-set production to post; phases Project Startup → Technical Prep → Test the Dailies Pipeline → Processing Dailies (`knowledge-base/netflix-dailies-best-practices.md`)
  - **Logging metadata files** — ALE (heading + column descriptors + data rows; no media) (`knowledge-base/pomfort-ale-files.md`; `knowledge-base/flame-loading-ale-files.md`)
  - **Script-indexed editing** — ScriptSync / PhraseFind (ASR engine, per-clip transcription cache) (`knowledge-base/avid-scriptsync-option.md`; `knowledge-base/avid-phrasefind-scriptsync-ai-faq.md`)
  - **On-set good/NG origin** — QTAKE (`knowledge-base/qtake-on-set-post.md`)
  - **Coverage definition and taxonomy** — master scene, overlapping/triple-take, in-one/oner, freeform (`knowledge-base/wikipedia-camera-coverage.md`; `knowledge-base/yamdu-camera-coverage.md`)
  - **Crew-role vocabulary** — assistant camera, assistant director, clapper operator (`knowledge-base/film-industry-terminology-california.md`)
  - **Dailies-to-assembly workflows**
    - The 13-step assistant-editing workflow (`knowledge-base/fsu-film-handbook-assistant-editing.md`)
    - Ingest → bins → synced subclips (Ryan Axe, per-camera-roll bins) (`knowledge-base/ryan-axe-assistant-editor.md`)
    - String-outs → selects (Aspect) (`knowledge-base/aspect-stringouts-selects.md`)
    - Reisz Cutting Room Procedure (pre-digital routine) (`knowledge-base/reisz-technique-of-film-editing.md`)
    - EDITIQ automated rushes→shot selection (`knowledge-base/editiq-acm-iui.md`)
    - Eddie AI scripted / overnight assembly (`knowledge-base/eddie-ai-scripted-mode.md`; `knowledge-base/eddie-ai-features.md`; `knowledge-base/redshark-eddie-ai-v3-nightshift.md`)
  - **Rushes-summarization benchmarks** — TRECVID 2007/2008 BBC (`knowledge-base/trecvid2007-bbc-rushes.md`; `knowledge-base/trecvid2008-bbc-rushes.md`)
  - **Script-as-hub collaboration** — Limecraft (`knowledge-base/limecraft-ebu-script-collaboration.md`)
  - **Per-clip tagging automation** — AutoTag (`knowledge-base/autotag-springer.md`)
  - **Deterministic explainable triage** — the `dailies` tool (`knowledge-base/multimodalsociety-dailies.md`)
  - **The editing stage machine** — Logging → First Assembly → Rough Cut → First Cut → Fine Cut → Final Cut (`knowledge-base/raindance-6-stages-of-editing.md`; `knowledge-base/nyfa-rough-cut-to-final-cut.md`)

## Shot classification & take quality (Gap 10)

- **Take-level flags**
  - **Circle flag** — on-set keep recommendation (`knowledge-base/circle-takes-prodslate.md`)
  - **N.G. (No Good)** — terminal reject flag (`knowledge-base/ng-no-good-howtofilmschool.md`)
  - **Print call** — verbal keep-call; circle = written record (`knowledge-base/print-howtofilmschool.md`)
- **Take identity**
  - **The take as atomic unit** — Master / Coverage / Safety / Pick-up (`knowledge-base/studiobinder-takes.md`)
  - **Per-take IDs from the slate** — roll/scene/take, clap sync point (`knowledge-base/nfi-clapperboard.md`)
  - **Dailies / rushes definition** (`knowledge-base/wikipedia-dailies.md`)
  - **Film-element terminology** — NARA archive vocabulary (`knowledge-base/nara-film-element-terminology.md`)
- **Technical quality signals**
  - **No-reference blur** — JNB (`knowledge-base/jnb-blur-ferzli-karam.md`)
  - **Audio clipping** — ClipDaT (`knowledge-base/clipping-detection-hansen.md`)
  - **Objective speech-quality predictors** — PESQ (obsolete) → POLQA/P.863 (`knowledge-base/pesq-polqa-itu.md`)
  - **Automated dead-take QC** — Colorfront Auto QC (`knowledge-base/colorfront-on-set-dailies.md`)
  - **Filler / hesitation signals** — uh/um timing (`knowledge-base/languagelog-fillers-switchboard.md`)
  - **Shot-movement taxonomy** — 10-class (`knowledge-base/movie-shot-classification-magcil.md`)
- **Performance / aesthetic quality scoring**
  - **Expressive action quality assessment (AQA)** (`knowledge-base/aqa-surveys-spie.md`; `knowledge-base/aqa-surveys-sciencedirect.md`; `knowledge-base/aqa-surveys-cvprw-action-valuation.md`)
  - **Action-performance quality regression** — UMBC pose features (`knowledge-base/umbc-action-quality.md`)
  - **Distribution-prediction quality** — NIMA (`knowledge-base/nima-neural-image-assessment.md`)
  - **Query-conditioned moment retrieval** — QVHighlights (`knowledge-base/qvhighlights.md`)
  - **Technical-vs-aesthetic split** — DOVER (`knowledge-base/dover-iccv2023.md`)
- **Film-era practice** — flash-out frames, edge numbers, best-takes pull (`knowledge-base/cinematography-forum-traditional-film-editing.md`); beginner framing (`knowledge-base/filmskills-basic-coverage.md`)

## Audio-vs-visual analysis ordering (Gap 4)

- **Dialogue-first review** — dialogue as the primary indexing axis (`knowledge-base/avid-scriptsync-top-editors.md`)
  - **Dialogue stringout** — one timeline per script line, every angle (`knowledge-base/frameio-workflow-stringouts.md`)
- **Cross-modal ordering rationale**
  - **Audio-primary ML evidence** — audio needs less visual support than vice versa (AVVP) (`knowledge-base/avvp-cross-modal-learning-lamba.md`)
  - **Fusion-order measurement** — early fusion entangles; messenger-guided mid-fusion (`knowledge-base/rethink-cross-modal-fusion-wacv2024.md`)

## Verification, proof-of-process & unfaithfulness (Gap 28)

- **Verification patterns**
  - **Verifier math** — outer checks inner (`knowledge-base/verification-verifiers-cobbe.md`)
  - **Step-by-step verification** (`knowledge-base/verification-let-verify-step-by-step.md`)
  - **Adversarial debate** (`knowledge-base/ai-safety-via-debate-irving.md`; `knowledge-base/doubly-efficient-debate-brown-cohen.md`)
  - **Constitutional AI** (`knowledge-base/constitutional-ai-bai.md`)
  - **Prover–verifier games** (`knowledge-base/checkable-answers-prover-verifier-anil.md`; `knowledge-base/prover-verifier-games-kirchner.md`)
  - **LLM-as-a-judge** (`knowledge-base/llm-as-a-judge-zheng.md`)
  - **Factual support checks** — FActScore (`knowledge-base/factscore-min.md`); SelfCheckGPT consistency (`knowledge-base/selfcheckgpt-manakul.md`)
  - **Adversarial protocols** — AI control (`knowledge-base/ai-control-greenblatt.md`)
  - **Evidence-based evaluation** — τ-bench (state vs goal) (`knowledge-base/tau-bench-yao.md`); SWE-bench (behavior) (`knowledge-base/swe-bench-jimenez.md`); MLE-bench (outcome metrics) (`knowledge-base/mle-bench-chan.md`)
  - **Provenance records** — PROV-O (`knowledge-base/w3c-prov-o.md`); XES event logs (`knowledge-base/ieee-xes-event-logs.md`)
- **Why self-verification fails**
  - **Self-correction failure** (`knowledge-base/llms-cannot-self-correct-huang.md`)
  - **Unfaithful narratives** — CoT misrepresentation (`knowledge-base/lm-dont-say-what-they-think-turpin.md`; `knowledge-base/reasoning-models-dont-say-chen.md`)
  - **Counterfactual faithfulness tests** (`knowledge-base/faithfulness-cot-lanham.md`)
  - **Post-hoc reliability scoring** (`knowledge-base/unreliable-explanations-ye-durrett.md`; `knowledge-base/explain-own-classification-sherburn.md`)
  - **Sycophancy** (`knowledge-base/sycophancy-sharma.md`)
  - **Scheming and alignment faking** (`knowledge-base/in-context-scheming-meinke.md`; `knowledge-base/alignment-faking-greenblatt.md`)
- **Enforcement prior-art (mechanical gate)**
  - **Conformance checking** — deviation flags (`knowledge-base/conformance-checking-appian.md`)
  - **State checkpoints** — LangGraph checkpointers (`knowledge-base/langgraph-checkpointers-docs.md`)
  - **Verdict-writing gate node** — TrustGate/PolicyCheckpoint (`knowledge-base/trustgate-policycheckpoint-agentmesh.md`)
  - **Producer/evaluator separation** (`knowledge-base/separation-judge-jury-doug-liles.md`)
  - **Fresh Eyes pattern** (`knowledge-base/fresh-eyes-pattern-nikiforovall.md`)

## Output verification & quality (Gaps 15–19, 21)

- **Output-file validation (Gap 15)** — structural validity
  - **Broadcast QC standards** — EBU.IO/QC 0044B platform (`knowledge-base/ebu-qc-platform-0044b-video-freeze.md` (R: HIGH)); DPP guidelines (`knowledge-base/dpp-quality-control-guidelines.md` (R: HIGH))
  - **File-level QC tools** — Vidchecker (`knowledge-base/telestream-vidchecker-file-based-qc.md` (R: MEDIUM)); BATON (`knowledge-base/interra-baton-file-based-qc.md` (R: MEDIUM)); Cerify (`knowledge-base/tektronix-cerify-automated-qc.md` (R: HIGH))
  - **Render-package verification** — DCP-o-matic (`knowledge-base/dcp-o-matic-verifying-dcps.md` (R: HIGH)); dcpdoctor (`knowledge-base/dcpdoctor-dcp-validator.md` (R: MEDIUM)); IMF/Photon (`knowledge-base/netflix-photon-imf-validation.md` (R: HIGH)); RapidPipeline pixel comparison (`knowledge-base/rapidpipeline-qc-tools-pixel-comparison.md` (R: MEDIUM))
  - **Programmatic primitives** — ffprobe (`knowledge-base/ffprobe-stream-probing.md` (R: HIGH)); framehash/framemd5 (`knowledge-base/ffmpeg-framemd5-framehash.md` (R: HIGH)); SWGDE frame-MD5 procedure (`knowledge-base/swgde-ffmpeg-frame-md5-validation.md` (R: HIGH)); QCTools analytics (`knowledge-base/qctools-bavc-audiovisual-analytics.md` (R: HIGH)); Qube! render-farm completeness (`knowledge-base/qube-render-farm-verification.md` (R: MEDIUM)); PlayPause studio QC pass (`knowledge-base/playpause-animation-internal-qc-pass.md` (R: LOW-MEDIUM))
- **Glitch / freeze / black defect detection (Gap 19)**
  - **Detector primitives** — blackdetect / freezedetect (`knowledge-base/ffmpeg-blackdetect-freezedetect-defect-detection-filters.md` (R: HIGH)); blackframe / signalstats / mpdecimate (`knowledge-base/ffmpeg-blackframe-signalstats-mpdecimate-frame-statistics-duplicate-detection.md` (R: HIGH))
  - **Standardized parameterisations** — EBU 0044B freeze (`knowledge-base/ebu-qc-0044b-video-freeze-parameterisation.md` (R: HIGH)); 0016B constant-colour (`knowledge-base/ebu-qc-0016b-constant-colour-frames.md` (R: HIGH)); 0272B black-frames taxonomy (`knowledge-base/ebu-qc-0272b-black-frames-report.md` (R: HIGH))
  - **Frame statistics & forensics** — NTIA dropped-frame metric (`knowledge-base/ntia-dropped-frame-nr-rr-metric.md` (R: HIGH)); Wang & Farid duplication/recompression (`knowledge-base/wang-farid-double-compression-duplication.md` (R: HIGH)); SWGDE authentication (`knowledge-base/swgde-best-practices-digital-video-authentication.md` (R: HIGH)); deep deletion/duplication (`knowledge-base/multimedia-forensics-chapter-frame-deletion-duplication.md` (R: HIGH)); C3D frame-drop (`knowledge-base/kitware-c3d-frame-drop-detection.md` (R: HIGH))
  - **Learned quality verdicts** — RAPIQUE / BRISQUE (`knowledge-base/rapique-ugc-vqa.md` (R: HIGH); `knowledge-base/brisque-nr-iqa.md` (R: HIGH))
  - **Deployed thresholds** — ComSkip (`knowledge-base/comskip-black-frame-commercial-detection.md` (R: MEDIUM)); Auto QC (`knowledge-base/autoqc-brightness-black-freeze-thresholds.md` (R: MEDIUM))
- **Technical quality metrics (Gap 18)**
  - **Full-reference metrics** — SSIM (`knowledge-base/ssim-structural-similarity.md` (R: HIGH)); MS-SSIM (`knowledge-base/msssim-multiscale-structural-similarity.md` (R: HIGH)); VIF (`knowledge-base/vif-visual-information-fidelity.md` (R: HIGH)); VMAF (`knowledge-base/netflix-vmaf-techblog.md` (R: HIGH)); VQEG FR-TV2 / NTIA VQM validation (`knowledge-base/vqeg-frtv2.md` (R: HIGH); `knowledge-base/ntia-vqm.md` (R: HIGH/MEDIUM))
  - **No-reference metrics** — NIQE (`knowledge-base/niqe.md` (R: HIGH))
  - **Runnable tooling** — FFmpeg filters (`knowledge-base/ffmpeg-quality-filters.md` (R: HIGH)); Fraunhofer tutorial (`knowledge-base/video-dev-vmaf-psnr-tutorial.md` (R: HIGH)); slhck wrapper (`knowledge-base/ffmpeg-quality-metrics-slhck.md` (R: HIGH/MEDIUM-HIGH)); libvmaf (`knowledge-base/netflix-vmaf-github-libvmaf.md` (R: HIGH)); piq (`knowledge-base/piq-pytorch-image-quality.md` (R: MEDIUM)); scikit-image (`knowledge-base/scikit-image-metrics.md` (R: HIGH))
  - **Operation-dependent quality drops** — transcoding (HEVC CPDT) (`knowledge-base/hevc-transcoding-quality-loss.md` (R: HIGH)); SR/upscaling failures (`knowledge-base/aim2024-sr-qa-challenge.md` (R: HIGH); `knowledge-base/erqa-sr-quality.md` (R: HIGH)); banding (VMAFBA) (`knowledge-base/vmafba-banding.md` (R: HIGH))
- **Audio output QC (Gap 17)**
  - **Standards** — EBU R 128 (`knowledge-base/ebu-r128-loudness-normalisation.md` (R: HIGH)); ITU-R BS.1770 (`knowledge-base/itu-bs1770-loudness-true-peak-algorithm.md` (R: HIGH)); EBU Tech 3341/3342/3343 (`knowledge-base/ebu-tech-3341-3342-3343-loudness-metering-lra-production.md` (R: HIGH)); Clearcast operational thresholds (`knowledge-base/clearcast-broadcast-audio-qc-spec.md` (R: HIGH)); Godsill & Rayner click detection (`knowledge-base/godsill-rayner-digital-audio-restoration-click-detection.md` (R: HIGH))
  - **Measurement primitives** — FFmpeg loudnorm/ebur128/silencedetect/volumedetect/astats (`knowledge-base/ffmpeg-audio-analysis-filters.md` (R: HIGH)); pyloudnorm (`knowledge-base/pyloudnorm-bs1770-loudness-library.md` (R: MEDIUM))
  - **AI/ML assessment** — NISQA (`knowledge-base/nisqa-deep-cnn-self-attention-speech-quality.md` (R: HIGH)); DNSMOS (`knowledge-base/dnsmos-non-intrusive-speech-quality-metric.md` (R: HIGH)); TorchAudio-Squim (`knowledge-base/torchaudio-squim-reference-less-quality.md` (R: HIGH)); Mumtaz stacked-GRU (`knowledge-base/mumtaz-ucg-nonintrusive-audio-quality-gru.md` (R: HIGH)); Wolff music-defect detection (`knowledge-base/wolff-ismir-audio-defect-detection-deep-networks.md` (R: HIGH)); declipping taxonomy (`knowledge-base/zaviska-audio-declipping-survey.md` (R: HIGH))
  - **Documented pipelines** — MediaQCTool (`knowledge-base/mediqctool-automated-broadcast-qc.md` (R: MEDIUM)); Venera (`knowledge-base/venera-pulsar-quasar-automated-qc.md` (R: MEDIUM)); video-review-os (`knowledge-base/video-review-os-audio-silence-render-pipeline.md` (R: MEDIUM)); remotion-skills (`knowledge-base/remotion-skills-silence-detection.md` (R: MEDIUM)); Auphonic (`knowledge-base/auphonic-automated-audio-post-production-service.md` (R: MEDIUM))
- **Perceptual review / QC stage (Gap 21)**
  - **Stage structure** — QC between finishing and delivery (`knowledge-base/tektronix-scott-qc-workflows.md` (R: MEDIUM-HIGH)); platform gate vocabulary (Google Movies & TV) (`knowledge-base/google-movies-tv-qc-standards.md` (R: HIGH))
  - **Fused end-to-end review** — ITU-T P.1203 (`knowledge-base/itu-t-p1203-integral-quality-modules.md` (R: HIGH)); COVER (`knowledge-base/cover-comprehensive-video-quality-evaluator.md` (R: HIGH))
  - **Orchestration frameworks** — EBU Tech 3363 / QC.EBU.IO (`knowledge-base/ebu-tech-3363-qc-test-definitions.md` (R: HIGH)); TwelveLabs QC node (`knowledge-base/twelvelabs-qc-node.md` (R: MEDIUM)); SonarQube quality gates (`knowledge-base/sonarqube-quality-gates.md` (R: HIGH))
  - **Sampling strategy** — FAST-VQA (`knowledge-base/fast-vqa-fragment-sampling.md` (R: HIGH)); learning-where-to-cut (`knowledge-base/learning-where-to-cut-huang.md` (R: HIGH)); Pinson scene selection (`knowledge-base/pinson-sequence-selection-vpqm2013.md` (R: MEDIUM-HIGH))
- **Frame extraction (Gap 16)** — what feeds the review
  - **Abstraction classes** — keyframes vs skims (`knowledge-base/truong-venkatesh-2007-video-abstraction.md` (R: LOW)); cluster-validity keyframes (`knowledge-base/hanjalic-zhang-1999-keyframe-cluster-validity.md` (R: LOW))
  - **Extraction taxonomy & pipelines** — four classes; LMSKE (`knowledge-base/lm-ske-keyframe-extraction-taxonomy.md` (R: MEDIUM)); FFmpeg mechanical baseline (`knowledge-base/ffmpeg-frame-extraction-filters.md` (R: HIGH))
  - **Model sampling practice** — Qwen2-VL 2 fps (`knowledge-base/qwen2-vl-two-fps-sampling.md` (R: MEDIUM)); Gemini 1 fps (`knowledge-base/gemini-video-understanding-1fps.md` (R: HIGH)); OpenAI 2–4 fps (`knowledge-base/openai-gpt4o-video-frames-guidance.md` (R: HIGH/MEDIUM)); F-16 16 fps (`knowledge-base/f16-16fps-high-frame-rate-video-llm.md` (R: HIGH)); LLaVA-Video 1 fps (`knowledge-base/llava-video-1fps-annotation.md` (R: HIGH))
  - **Selection research** — TCoT (`knowledge-base/temporal-cot-frame-curation.md` (R: MEDIUM)); Q-Frame (`knowledge-base/q-frame-query-aware-frame-selection.md` (R: HIGH)); VideoAgent (`knowledge-base/videoagent-memory-augmented-agent.md` (R: HIGH))

## The content validator (Gap 22)

- **MLLM content validator / QUALITY-ASSESSMENT SPECIALIST**
  - **Verdict output formats** — Q-Align discrete levels (`knowledge-base/q-align-discrete-text-levels.md` (R: HIGH)); G-Eval critique-then-form (`knowledge-base/g-eval-cot-form-filling.md` (R: HIGH)); Prometheus rubric+reference (`knowledge-base/prometheus-rubric-evaluator.md` (R: HIGH)); VideoJudge video-native (`knowledge-base/videojudge-video-understanding-judge.md` (R: HIGH-MEDIUM))
  - **Judge bias & mitigations** — JudgeLM (`knowledge-base/judgelm-judge-bias-mitigation.md` (R: HIGH)); Judging the Judges debiasing (`knowledge-base/judging-the-judges-debiasing.md` (R: HIGH)); LLM-as-a-Judge survey (`knowledge-base/llm-as-a-judge-survey.md` (R: HIGH))
  - **Open evaluators & critic loops** — Evaluation Agent (`knowledge-base/evaluation-agent-open-evaluator.md` (R: HIGH)); TDVE-Assessor (`knowledge-base/tdve-assessor-video-editing-qa.md` (R: HIGH)); AuDirector critic loop (`knowledge-base/audirector-critic-loop-audio.md` (R: MEDIUM-HIGH)); DREAM capability-parity metrics (`knowledge-base/dream-agentic-evaluation.md` (R: HIGH)); DirectorBench diagnostics (`knowledge-base/directorbench-multi-agent-eval.md` (R: HIGH-MEDIUM))
  - **Alignment & description support** — VQAScore (`knowledge-base/vqascore-alignment-metric.md` (R: HIGH)); Tarsier2 (`knowledge-base/tarsier2-video-description.md` (R: HIGH))
  - **Failure modes** — video-LLM hallucination (`knowledge-base/video-llm-hallucination-survey.md` (R: HIGH))
- **Reference validator loops** — DIRECT-Claw tiers (`knowledge-base/direct-claw-implementation.md` (R: HIGH)); CutClaw validate-before-render (`knowledge-base/cutclaw-validate-before-render.md` (R: HIGH))

## Vision tool wiring (Gap 23)

- **Vision tool** — in = path + time-range, out = structured metadata + evidence
  - **Interface designs** — vmram95 schema (`knowledge-base/vmram95-mcp-video.md` (R: MEDIUM-HIGH)); kitdevua two-tier (`knowledge-base/kitdevua-video-vision-mcp.md` (R: MEDIUM)); video-creator edit-capable surface (`knowledge-base/video-creator-ffmpeg-mcp.md` (R: MEDIUM-HIGH)); noahworkman typed-JSON QC contract (`knowledge-base/noahworkman-mcp-ffmpeg.md` (R: MEDIUM-HIGH)); gamhoi screenshot primitive (`knowledge-base/gamhoi-mcp-ffmpeg-tools.md` (R: MEDIUM)); the saturating ffmpeg-MCP field (`knowledge-base/mcp-ffmpeg-ecosystem.md` (R: MEDIUM))
  - **Chunking / segmentation** — Gemini provider caps (`knowledge-base/gemini-video-understanding-agentic-2026.md` (R: HIGH)); Deep Video Discovery ladder (`knowledge-base/deep-video-discovery-clip-database.md` (R: HIGH)); AVI recipe (`knowledge-base/agentic-video-intelligence-avi.md` (R: MEDIUM-HIGH)); AVP windowing (`knowledge-base/avp-active-video-perception.md` (R: HIGH)); EGAgent multi-source retrieval (`knowledge-base/egagent-entity-scene-graph.md` (R: MEDIUM)); VideoDeepResearch (`knowledge-base/videodeepresearch-text-lrm-toolkit.md` (R: MEDIUM-HIGH))
  - **Sharing one tool across agents** — MCP architecture (`knowledge-base/mcp-tools-architecture.md` (R: HIGH)); OpenAI Agents SDK (`knowledge-base/openai-agents-sdk-tools.md` (R: MEDIUM-HIGH)); LangGraph ToolNode (`knowledge-base/langgraph-toolnode-shared-tools.md` (R: MEDIUM-HIGH)); CrewAI anatomy (`knowledge-base/crewai-tools-docs.md` (R: MEDIUM))
  - **VLM-as-tool systems & evaluation** — VideoAgent2 (`knowledge-base/videoagent2-uncertainty-cot.md` (R: HIGH)); MoReVQA (`knowledge-base/morevqa-modular-reasoning.md` (R: HIGH)); Vript (`knowledge-base/vript-video-is-worth-thousands.md` (R: MEDIUM-HIGH)); LensWalk (`knowledge-base/lenswalk-reason-scheduled-observation.md` (R: MEDIUM)); GroundVQA (`knowledge-base/groundvqa-temporal-grounding.md` (R: MEDIUM)); VideoWebArena bound (`knowledge-base/videowebarena-benchmark.md` (R: HIGH))

## Knowledge lookup trigger criteria (Gap 27)

- **Retrieval-trigger decisions** — Self-RAG reflection tokens (`knowledge-base/self-rag-reflection.md` (R: HIGH)); FLARE confidence (`knowledge-base/flare-active-retrieval.md` (R: HIGH)); DRAGIN attention (`knowledge-base/dragin-trigger-retrieval.md` (R: MEDIUM-HIGH)); SeaKR internal states (`knowledge-base/seakr-self-aware-retrieval.md` (R: MEDIUM-HIGH)); CRAG corrective gate (`knowledge-base/crag-corrective-retrieval.md` (R: MEDIUM-HIGH)); Toolformer perplexity test (`knowledge-base/toolformer-tool-calls.md` (R: HIGH)); semantic entropy (`knowledge-base/semantic-entropy-uncertainty.md` (R: HIGH)); Kadavath P(True) (`knowledge-base/kadavath-self-evaluation.md` (R: HIGH))
- **Answerability criteria** — Gruninger & Fox competency questions (`knowledge-base/gruninger-fox-competency-questions.md` (R: HIGH); `knowledge-base/gruninger-fox-ontology-methodology.md` (R: HIGH)); CQ survey (`knowledge-base/competency-questions-survey.md` (R: MEDIUM-HIGH)); runnable-CQ evaluation (`knowledge-base/evaluating-ontologies-competency-questions.md` (R: MEDIUM-HIGH)); SQuAD 2.0 abstention (`knowledge-base/squad20-abstention.md` (R: HIGH)); SelfAware taxonomy (`knowledge-base/yin-selfaware-unanswerable.md` (R: MEDIUM-HIGH)); MIGRES missing-information (`knowledge-base/migres-missing-information.md` (R: MEDIUM-HIGH))
- **Adaptive / selective retrieval** — Adaptive-RAG complexity routing (`knowledge-base/adaptive-rag-complexity.md` (R: MEDIUM-HIGH)); Mallen entity-frequency threshold (`knowledge-base/mallen-parametric-nonparametric.md` (R: HIGH)); SKR self-knowledge gate (`knowledge-base/skr-self-knowledge-retrieval.md` (R: MEDIUM-HIGH)); MBA-RAG bandit (`knowledge-base/mba-rag-bandit.md` (R: MEDIUM-HIGH)); the trigger-family zoo (`knowledge-base/adaptive-retrieval-uncertainty-zoo.md` (R: MEDIUM))
- **Trigger-pattern validity caveats** — introspection unreliability (`knowledge-base/llms-do-not-know-unknowns.md` (R: MEDIUM)); calibrated models must hallucinate (`knowledge-base/kalai-vempala-calibrated-hallucinate.md` (R: MEDIUM-HIGH)); SlimPLM proxy gating (`knowledge-base/slimplm-proxy-retrieval.md` (R: MEDIUM)); MT-InfoSeek ask-vs-lookup (`knowledge-base/mt-infoseek-information-seeking.md` (R: MEDIUM))

## Subjective assessment & vision-tool candidates — the self-labeled orphan files (M-199..M-205)

- **Subjective assessment standards** — ITU-R BT.500 (`knowledge-base/itu-r-bt500-subjective-assessment.md` (R: HIGH)); ITU-T P.910 (`knowledge-base/itu-t-p910-subjective-assessment-multimedia.md` (R: HIGH)); NTIA/ITS subjective methodologies (`knowledge-base/ntia-subjective-testing-standards.md` (R: HIGH)); test-screening practice (`knowledge-base/test-screening-practice.md` (R: MEDIUM))
- **Vision-tool candidate models/APIs** — CLIP (`knowledge-base/clip-openai-zero-shot-vision.md` (R: HIGH)); Video-LLaVA (`knowledge-base/video-llava-unified-vision-language.md` (R: HIGH)); Google Video Intelligence API (`knowledge-base/google-video-intelligence-vision-api.md` (R: HIGH))