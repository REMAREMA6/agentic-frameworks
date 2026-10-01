# knowledge-base/ — what each material teaches, where to look

Navigation only — pointers, not rewrites. For each material: what it teaches, where it
lives, what to consult it for. The materials themselves are the ground truth; read them
before making a judgment.

## Rhythm and pacing (the edit's timing)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `murch-rule-of-six.md` | Walter Murch's editing decision priorities: emotion, story, rhythm, eye-trace, planarity, spatial continuity — and the sacrifice-from-the-bottom rule. | When you must choose between conflicting cuts; when an edit decision needs a priority order. |
| `wikipedia-rhythm.md` | The dichotomy of **external** rhythm (shot durations, cutting) and **internal** rhythm (motion within the shot); micro vs macro pacing; modern (4–6s) vs classical (8–11s) shot-length baselines. | Understanding what drives pacing; diagnosing whether a pacing problem is cutting- or content-driven. |
| `palomar-editing-primer.md` | Editor's job, selection/coverage, tempo-rhythm-pacing, rhythm in the soundtrack, and continuity editing (180° rule, 30° rule, matching action, eyeline, time, sound). | Shot-length-to-feeling choices; continuity decisions; building suspense with shot length. |
| `studiobinder-rhythm.md` | Average shot length data (modern 4–6s; *Jurassic Park* 6.6s; *There Will Be Blood* 13.3s), editing as instinct, and the anti-"drone" variation principle. | Shot-duration decisions and variation; defending a rhythm choice with concrete references. |
| `editmentor-rhythm-pacing.md` | Internal vs external rhythm, timing (frame/duration/placement), micro vs macro pacing, expansion vs compression of time. | Deciding when a cut or shot occurs; analyzing whether feel-off pacing is local or scene-relative. |

## The rule with a rejecting validator (reject-and-fix is normal)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `direct-paper.md` | The DIRECT system: intent guidance (semantic query, editing heuristic, pacing), closed-loop validation where an MLLM validator rejects ~31% of results and the Director relaxes/alters the semantic query. | The principle that failed edits are normal and fixed by relaxing the rule — a validation loop, not a one-shot pass. |

## Editing techniques (the edit's grammar)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `techniques/filmdaft-techniques.md` | Index of editing theory articles: cuts, transitions, match/jump/L-J-cut, elliptical, rhythmic, invisible cut, montage, intercutting, cutaway, kinetic editing, continuity. | Naming a technique precisely; finding a deeper article on one technique. |
| `techniques/miracamp-techniques.md` | Fundamental cuts/transitions, action-based cutting, syncing edits to music, cutaways/inserts, parallel/cross cuts, match cuts, montages. | Standard technique definitions and use cases for continuity and storytelling. |
| `techniques/filmlifestyle-techniques.md` | Ten creative techniques: opening, transitions, effects/filters, speed and timing, sound/music, text/titles, color grading, montages, dynamic cutting, parallel editing. | Creative direction: which technique fits a narrative goal. |
| `techniques/wacom-techniques.md` | Montage, match cuts, J/L cuts, parallel editing — concise definitions with classic examples. | Quick reference for four core storytelling techniques. |

## Visual content perception (what is in the frames)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `vidi-multimodal.md` | Vidi (arXiv 2504.15681): large multimodal models for video understanding and editing; temporal retrieval — finding the time ranges in hour-long video matching a text query; the VUE-TR benchmark (audio-aware queries, manually annotated ranges, refined IoU). | Locating content across long footage from a text query; what an audio-aware retrieval benchmark measures. |
| `lemarchand-aesthetic-prediction.md` | Lemarchand 2017: transfers a photo-trained aesthetic classifier to video; per-frame low/high aesthetic scores from low-level features (orientation, curvature, HSB color, symmetry); "percentage of good-quality frames"; aesthetics tracked over time. | Judging visual quality of frames/sequences; concrete computable visual features. |
| `aurora-action-reasoning-editing.md` | AURORA (NeurIPS 2024): dataset + benchmark for instruction-guided image editing; a typology of visual understanding and change the agent must perceive and reason over. | The dimensions of visual understanding an editor reasons about. |
| `roughcut-dialogue-editing.md` | Roughcut (ACM TOG 2017): edits multi-camera dialogue scenes from a script; splits each take into clips time-aligned to dialogue lines; labels speaker, visibility, dialogue sentiment, camera framing. | Perceiving content in raw dialogue footage; mapping raw takes to a script; shot splitting and selection. |

## Audio / speech perception (what is said, who speaks)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `whisper-speech-recognition.md` | Whisper (OpenAI 2022): ASR trained to predict large amounts of internet transcripts, scaled to 680k hours; transcription, translation, language ID; segment-level timestamps quantized to 20 ms (start token before each caption, end token after). | Turning a video's audio into text with segment timestamps; zero-shot speech recognition. |
| `hive-dialogue-understanding.md` | HIVE (2025): full automatic-editing framework; the dialogue chain ASR → subtitle/OCR correction → speaker diarization → character–dialogue matching; the DramaAD benchmark (source-recorded discrepancy: 800 vs 2500 drama episodes). | The transcribe-correct-diarize-match chain; associating speech to characters. |
| `ai-video-editor-integration.md` | AI Video Editor project paper: an automated editor integrating speech-to-text (→SRT subtitles), scene detection, activity recognition, driving trimming/render; reported scene 0.94, transcription 0.92/0.90, activity 0.87, editing time −60%. | An integration example of ASR-driven cuts and subtitles; evaluation with WER/confusion matrices. |
| `funclip-speech-to-clip.md` | FunClip (Alibaba FunAudioLLM): local automated clipping on FunASR (Paraformer) ASR; hotword customization, speaker ID/diarization, SRT; clips video to chosen text segments or speakers. | A production speech-to-clip pipeline; speaker-based cutting. |
| `vosk-speech-recognition.md` | Vosk: offline on-device ASR for 20+ languages, ~50 MB models, continuous large-vocabulary streaming transcription, reconfigurable vocabulary, speaker identification, many language bindings. | Low-footprint offline transcription; vocabulary reconfiguration. |
| `instacut-ai-video-editor.md` | InstaCut: a design sketch (mostly README) of an editing architecture — Atomizer (analyze), Librarian (catalog footage), Director (script + per-cut recommendations) — fusing audio semantics and visual analysis. | A conceptual architecture pattern for semantics-driven editing decisions. |

## Audio timing / energy / prosody perception (silence, breath, emphasis, tone)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `breath-detection-respiro.md` | breath-removal tool + Respiro-en paper (arXiv 2402.00288): frame-wise breath detection (Conformer blocks with down/up-sampling); self-training via rule-based annotation + pseudo-labeling; the tool silences or volume-reduces detected breath segments. | Locating breath and pause in speech; the natural breaks an editor may cut or keep as pacing markers. |
| `speech-emotion-recognition.md` | Issa, Demirci & Yazici 2020 (BSPC 59:101894): 1D CNN over mel-frequency cepstral coefficients, chromagram, mel-spectrogram, Tonnetz, spectral contrast; RAVDESS/EMO-DB/IEMOCAP; 71.61% / 86.1% / 95.71% / 64.3%; SOTA on two datasets, second-highest on EMO-DB. (Records the 2026-09-08 correction of the earlier five-dataset description.) | Detecting emphasis, emotional tone, and vocal energy from raw audio features. |
| `prosodic-analysis-praat.md` | prosodic-analysis toolkit + Praat (via Parselmouth): F0 pitch contours, intensity contours, harmonic-to-noise ratio, separated speech/pause duration intervals; per-sentence and per-corpus outputs (histograms) enabling corpus comparison. | The structured feature representation bridging raw audio to pacing and emphasis reasoning. |

## Raw-footage handling (shot discovery and labeling)

Navigation pointer, not new material: when an edit starts from **raw, uncut footage**, the
video-editing agent's discovery stage (`methodology/framework/editing-core.md` — probe →
discover shots → plan → assemble → validate → iterate) structures it into discrete, labeled
shots before planning. The methodology to reason with is the material already stored in
the Gap 7 / Gap 6 / Gap 8 / Gap 1 entries above and below:

- **Gap 7 — boundary detection (M-14..M-21)** — `## Scene / cut-boundary detection`: finding
  the cut/transition points that split footage into shots.
- **Gap 6 — shot representation (M-22..M-30)** — `## Shot cataloging & timeline
  representation`: turning boundary lists into shot structures and time spans.
- **Gap 8 — shot definition / editorial semantics (M-31..M-40)** — `## Shot / take data
  model & editorial semantics`: what a shot is and its editorial labeling.
- **Gap 1 — content perception (M-1..M-4)** — `## Visual content perception`: labeling what
  is in the shot.

The agent records, in the shot list, which material informed each discovery/labeling
decision. The materials guide discovery; none of them gates what counts as a "correct"
split.

## Scene / cut-boundary detection (structuring raw footage into shots)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `shot-boundary-detection-survey.md` | The Abdulhussain 2018 review: the ROVI→CDSS→CLDS framework (representation → dissimilarity signal → classification), six algorithm families, evaluation metrics, and open challenges — object/camera motion, sudden illumination, dim frames, comparable backgrounds, small regions. | Naming the module a detector implements; what problem is still open; how to evaluate a detector fairly. |
| `shot-boundary-detection-lienhart.md` | Lienhart 1999 empirical comparison: hard cuts / fades / dissolves, which feature detects which edit type, hit/miss/false-hit measurement, motion compensation (ECR + Hausdorff), and the measured findings (95% hits at 5% false hits for cuts; dissolves false-hit 50%–over 400%). | Understanding the edit-type taxonomy and measured detector expectations; why camera motion causes false cuts. |
| `shot-boundary-detection-gushchin-mixed-features.md` | Gushchin 2021: color-histogram + object-boundary features, F-score 0.9794 on BBC/RAI (vs PySceneDetect 0.9526), dataset larger than TRECVID. | Concrete expectations for a non-learned hybrid method on raw continuous footage. |
| `autoshot-shot-boundary-detection.md` | AutoShot (CVPR 2023): SHOT short-form dataset (853 videos, 11,606 annotations), NAS over 3D ConvNets + Transformers, +4.2% F1 over TransNet V2 on SHOT. | Short-form/social-video shot detection — a different distribution from studio/documentary. |
| `shot-boundary-detection-color-clustering-attention.md` | ACM TOMM 2023: color-clustering changes in small regions (CCSR) for hard cuts, attention sliding-window for gradual transitions (dissolve, fade in/out). | The block-level color-clustering + temporal-window attention formulation; distinguishing transition types. |
| `pyscenedetect-shot-detection.md` | PySceneDetect's ContentDetector (HSV content difference), AdaptiveDetector (two-pass rolling average), ThresholdDetector (fade to black). | A concrete tool's three named algorithms and their default weightings. |
| `transnetv2-shot-detection.md` | TransNet V2 (Souček & Lokoč): 3D-convolutional deep network for hard cuts + gradual changes; F1 77.9 ClipShots / 96.2 BBC / 93.9 RAI; original TransNet (2019) predecessor. | A named deep-learning implementation; window-of-frames evaluation; comparing against the literature. |
| `shot-boundary-detection-windowed-cte-dataset.md` | The `it-just-works/shot-boundary-detection` dataset (HF): 3.4M+ 61-frame clips centered on the boundary frame, labeled C (cut) / T (transition) / E (empty), from AutoShot + ClipShots + Pexels. | The windowed classification formulation; a concrete train/test resource; evaluation via precision/recall/F1/confusion matrix. |

## Shot cataloging & timeline representation (from boundary lists to shot structures)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `opentimelineio-editorial-interchange.md` | OpenTimelineIO (ASWF): "an API and interchange format for editorial cut information … a modern Edit Decision List"; clips/timing/tracks/transitions/markers/metadata; "Video and audio media are referenced externally" — non-destructive by design; plugin-adapter system for existing editorial formats and media storage schemas. | Representing detected shots as a non-destructive timeline; converting between editorial formats. |
| `edit-decision-list-cmx3600.md` | The EDL concept + CMX3600 (simple edits only; 8-char reel names on FCP) vs FCP XML / AAF (sophisticated edits); simple time- and frame-based decision-list encodings (actions cut/mute/scene-marker/skip); **full 57-page CMX 3600 spec transcription stored verbatim in section 6** (OCR via NVIDIA vision model, 2026-09-10). | Picking the decision-list format to emit/parse; understanding EDL-ish machine outputs; the exact CMX 3600 EDL entry grammar (standard-form fields, note forms, key-in/key-out, APPENDIX E/F examples). |
| `azure-video-indexer-shot-detection.md` | Azure AI Video Indexer: detects abrupt + gradual transitions; per-shot metadata = start/end time + keyframe list + editorial shot-type tags (wide/medium/close-up…); scenes group shots by color coherence; JSON insights + downloadable keyframe thumbnails; documented "gap between shots." | A production API's boundary→shot-unit metadata shape; editorial shot typing from the first keyframe. |
| `google-video-intelligence-shot-change.md` | Google Cloud Video Intelligence SHOT_CHANGE_DETECTION: annotates a video with segments where "the beginning frame of each video segment indicates an abrupt shot change"; per-shot annotation level; abrupt changes only (contrast Azure). | A second production formulation; the segment-start = boundary output convention. |
| `hecate-thumbnails-gifs-summaries.md` | Hecate (Yahoo Research, Apache-2.0): shot boundary detection + keyframe extraction as "the first steps towards various video processing methods"; prints non-continuous shot ranges with intentional gaps (low-quality frames discarded); thumbnails/GIFs/summaries; CIKM 2016. | A single-library pipeline from detection to keyframes to derived outputs; shot lists with gaps. |
| `omnishotcut-relational-shot-boundary.md` | OmniShotCut (arXiv 2604.24762): SBD as "structured relational prediction, jointly estimating shot ranges with intra-shot relations and inter-shot relations" via a shot-query dense video Transformer; fully synthetic transition synthesis; OmniShotCutBench. (Corrects the claim that it is part of AutoShot.) | Shot structure with relational context, not flat boundary points; a 2026 wide-domain benchmark. |
| `mpeg7-multimedia-description-schemes.md` | ISO/IEC 15938-5:2003 (MPEG-7 MDS, 730 pp): metadata system with "structure description tools (spatio-temporal segments of multimedia content)" + spatial/temporal localization tools; paywalled — quotes limited to the public abstract. | The standardized way to attach descriptions to video segments/time intervals. |
| `pbcore-cataloging-standard.md` | PBCore (pbcore.org, CC BY 4.0): "a cataloging standard for the description of audiovisual content"; schema = elements + attributes + controlled vocabularies; used by public-broadcast archives; the 75-element vocabulary read verbatim from the Jekyll source repo (`_elements/`) — the live /elements URL 404s even in a browser. | Per-shot/per-instantiation catalog records; the metadata vocabulary for shot archives. |
| `ebu-core-tech3293.md` | EBU Core Metadata Set (EBUCore) Tech 3293 v1.10: "a metadata specification designed for users with different needs" for archives/exchange/production; the standard AV "Timeline" model (a part-in-time entity A at position S of entity B's timeline, E = S + D(A)); three time-point encodings — ISO 8601/RFC 3339 duration, SMPTE ST 12-1:2008 timecode, edit units ("to be preferred because it ensures that Timeline markers fall on the boundary of the Edit Unit"). | The broadcast timeline/position model for shots as part-in-time entities; canonical timecode encodings. |

## Shot / take data model & editorial semantics (raw detection → editorial selection)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `aaf-advanced-authoring-format.md` | AAF Edit Protocol §6: the named raw-vs-editorial split — **SourceMob** = physical essence (file/tape/film/recording/import sources); **MasterMob** = editorial clip (no UsageCode; Usage_Template for template clips, converted to clips once sources exist; Usage_TopLevel for top-level compositions); a MasterMob references at most one essence track of a file source per time position; zero-value SourceClip ends the derivation chain. | Distinguishing recorded material from editorial clip/take selection when emitting AAF; the clip → single source-track-per-time constraint. |
| `fcpxml-editorial-metadata.md` | Final Cut Pro 7 XML Elements Catalog: `clip` (browser/asset) vs `clipitem` (in-track placement with start/end/enabled); `logginginfo` carries scene, `shottake`, lognote, and the `good` Boolean selection state; `filmdata` carries Cinema Tools film-origin metadata (filmslate scene/take/slate, cameraroll, labroll, dailyroll, keycode); itemhistory UUID chain. | The standard clip-level editorial fields (scene/shot-take/good) for timeline interchange; film-origin vs logging metadata separation. |
| `w3c-media-fragments-uri.md` | W3C Media Fragments URI 1.0 (Rec 2012-09-25): the standard URI way to address a media time range — `t=in,out` (in-point/out-point in editing terms), half-open `[begin, end)` intervals, default `npt:` with npt-seconds/npt-hh:mm:ss, SMPTE and clock formats in the advanced version; `xywh` spatial ranges; reasonable-clipping conformance. | Addressing a detected shot as a URI time range; encoding shot time bounds canonically. |
| `shotcut-forum-ai-assisted-editing.md` | Shotcut forum thread 51556: official roadmap — "Our plan is to add a MCP server. Then, you can use the chat/voice/agent tool of your choice." and "AI can already directly generate MLT XML."; the community shotcut-mcp project edits saved Shotcut projects via MCP clients "keeping the result as a normal editable `.mlt` file." | The NLE-side executor surface for agent-driven edits: MCP server + plain-text MLT project file; the `.json`/`.yaml`/`.mlt` project-file integration idea. |
| `shotstack-ai-video-agent.md` | Shotstack Learn (Joyce Echessa, Apr 2026): an AI video agent splits **Claude for intent/structure/decision-making** from **Shotstack API for deterministic rendering** — "you can unit-test the LLM's structured output independently of the render pipeline"; "The tool description is not documentation; it's prompting"; template selection with merge fields; clips as assets with start/length. | The agent-decides/renderer-executes boundary; testing the editor's structured output separately from rendering; clip addressing in a production API. |
| `medium-building-ai-video-editing-application.md` | Medium overview (Kalyanjit Hatibaruah, Aug 2023): the classic AI-video-editor pipeline — gather training data with editing metadata → extract visual/audio/metadata/"editing patterns — transitions, cuts, duration of scenes" features → train classification/seq2seq/GAN-VAE/personalization models → editor UI (media bins, timeline, AI-assisted tools) → deploy. | A named overview of the whole AI-editor pipeline shape; the "editing patterns" meta-feature. |
| `invideo-ai-shot-generation.md` | invideo's first-party workflow: fixed 9-element prompt structure, 15-second generation chunks, ~3 generations/usable shot at 25% selection, Frankenstein shots ("more than 40% of the final shots were stitched from 2+ generations"), phone-mock reference for POV failures, routing to Kling/Veo/Seedance 2.0; 15 s clips yield 4–7 usable candidates, ~5 s used per clip. | Generation-unit vs shot-unit separation; selection rates and compositing of takes; reference-media grounding. |
| `envato-edit-videos-with-ai.md` | Envato Elements (2026): "Edit with AI" on any stock video — trim to a 2–10 second segment and use it as a **reference** for a new generation, then describe changes (change an object, extend scenes, match style or motion). | Product-level shot-unit scale (2–10 s reference segments) and reference-driven edit operations. |
| `onwardsearch-ai-video-production-steps.md` | Onward Search (Feb 2026): five AI-production steps — ideation (human insight first), script writing, storyboarding, generation ("a single shot won't be more than 5 seconds. Many models won't generate more than 10 seconds at a time..."), editing ("the judgment behind timing, rhythm, and storytelling still belongs to people"). | Industry-normal shot-length constraints (~5 s shots, ~10 s generation cap); where humans stay in the loop. |
| `armox-ai-video-effects.md` | Armox Labs OÜ blog (May 2026): practical inclusion rule — "If a task is tedious, repeatable, and easy to review, AI usually has a place. If a task depends on story intent or subtle performance judgment, keep a human firmly in charge."; node pipeline (Input/Prep/Isolation/Generation/Finish); foregrounds rotoscoping/matting as model-assisted. (Legitimacy flag: marketing/SEO blog, secondary stats — technique vocabulary only.) | A decision rule for which post tasks go to AI; the isolation/finish workflow vocabulary. |

## Dailies / coverage / selects / logging (the raw-material → cutter's selection trail — Gap 9)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `netflix-dailies-best-practices.md` | Netflix's dailies definition — "the bridge connecting on-set production to post-production" — evaluate/normalize/process per shoot day; used for creative AND technical decisions; cross-departmental ownership (on-set crew, Editorial, VFX, Final Color, Dailies team); pipeline phases Project Startup → Technical Prep → Test the Dailies Pipeline → Processing Dailies. | The responsibility map of the dailies process; the named pipeline phases; why dailies planning belongs in pre-production. |
| `pomfort-ale-files.md` | The ALE (Avid Log Exchange) format: metadata log file (not media, no video timecode); three parts — heading (video format, frame rate, timecode display), column descriptors, data rows (one line per clip); tab-separated text; imported into Avid bins as master clips. | The logging-metadata hand-off format; emitting a per-clip "Good"/"NG" column list; ALE vs media-essence separation. |
| `flame-loading-ale-files.md` | Autodesk's independent ALE description: ASCII clip list; Heading/Column Descriptions/Data separated by tabs; one clip per data line with name + start/end timecodes; **record timecode is NOT in the file** — Flame assigns a default (e.g. 1:00:00:00) from Preferences. | Confirming the ALE structure from a second vendor; the record-timecode gap and default assignment; ALE as clip list vs EDL as edit list. |
| `avid-scriptsync-option.md` | Avid's ScriptSync (product page): indexes dialogue from source clips, "automatically syncing scripted audio to the exact lines in your script"; record/import script → analyze audio → sync source clips to matching lines → Text-Based Editing (click a script line to play/add to sequence). (Legitimacy flag: vendor marketing — capability vocabulary only.) | The script-index → line-synced clips → text-driven editing model; what a commercial script-based editing option claims. |
| `avid-phrasefind-scriptsync-ai-faq.md` | Avid KB FAQ (Aug 2023, previews in MC 2023.8): legacy PhraseFind/ScriptSync replaced by one deep neural-network ASR engine; transcribe audio → align text to timeline; **per-clip transcription cache** ("clips that have been transcribed are not transcribed again when added to other sequences"); transcription runs locally (workstation/local server, no internet needed per FAQ); single-track audio support at preview. | The mechanics of a named commercial transcription→timeline pipeline; the per-clip cache pattern; the single-track limitation. |
| `qtake-on-set-post.md` | QTAKE (shade.inc, v2.4 July 2025): on-set recording/playback/video-village system; Pro multitrack editor with insert/ripple/roll/slip/slide edits on set; takes stored with metadata in a project DB; good/no-good marks + comments exported to post. (Legitimacy flag: vendor blog — capability vocabulary.) | The on-set-good/NG origin of the junk/keep classification; NLE edit-operation names shared with the field. |
| `wikipedia-camera-coverage.md` | Camera coverage defined — "the amount and kind of footage shot used to capture a scene"; four methods (master scene, overlapping/triple-take, in-one/oner, freeform/documentary); coverage shots (establishing, cutaway, cut-in/cut-out, focal lengths); dailies = shots the director "saw fit to print"; the clean-frame hold principle; King Arthur 2004 missing-coverage example. | The definition and taxonomy of coverage; why most dailies never reach the final cut; clean-frame/head-tail hold signals for logging. |
| `film-industry-terminology-california.md` | California Film Commission's official 19-page production glossary (Nov 2020): assistant camera (focus puller), assistant director, clapper operator — "record the scene number for dailies and editing", and the full personnel/production vocabulary (771-line extraction stored). | The standard crew-role vocabulary (who generates slate/marks/logs); state-published definitions. |
| `yamdu-camera-coverage.md` | Coverage = "the sum of all the camera shots filmed for a scene. Coverage determines the options available to the editor during post-production"; director+cinematographer plan it, script supervisor records what was actually covered. | The supply-side definition; naming the script supervisor as the human coverage log. |
| `filmskills-basic-coverage.md` | FilmSkills lesson overview (video behind paywall): coverage as "the foundation of editing"; lesson structure — what coverage is, master shots, matching coverage, the editor's perspective. (Capture note: overview page only.) | The beginner's framing; a documented capture-limitation example (gated video training). |
| `ryan-axe-assistant-editor.md` | Avid customer-story interview (Kingsman: The Golden Circle / Mission: Impossible – Fallout): MXF media + H.264 PIX files; ingest → master clips → per-camera-roll bins → synced subclips; Perf Slip quarter-frame sync adjustment against the waveform; hundreds of takes/day on a big feature; bin structure is the organization mechanism. | Real-world daily volume and bin architecture; frame-exact sync as a discrete operation. |
| `fsu-film-handbook-assistant-editing.md` | FSU Film Handbook's 13-step assistant-editing workflow (Media Composer + Resolve): organize production reports → prep/import script → project config → transcode → audio → sync A/V → mix-only subclips → rename to slate standard → green action markers → organize bins → transcribe notes / label NG → assemble; "every clip labeled, every sync checked, every take's status known before the editor ever opens the sequence." | The concrete dailies-to-assembly pipeline to map a framework onto; mix-only subclip and NG-flag conventions. |
| `aspect-stringouts-selects.md` | Aspect blog's 13-step documentary flow: string-outs (continuous order, watchable whole) → selects (usable moments pulled into a working assembly); transcribe interviews early; markers for beats; b-roll placeholders; director feedback; **lock selects** before the cut. (Legitimacy flag: company blog — practitioner workflow.) | The string-out → selects → assembly ladder; the transcript as retrieval index; selects as an explicit intermediate artifact. |
| `umbc-action-quality.md` | UMBC research (ECCV 2014, Pirsiavash et al.): regression model using spatiotemporal pose features to predict an action-quality score; trained/evaluated on Olympic-sports videos with expert-assigned scores. (Weak/unverified hosting noted — peer-reviewed paper context.) | The precedent for automatic performance-quality scoring; expert-score ground truth; limits for scripted dialogue quality. |
| `trecvid2007-bbc-rushes.md` | TRECVID 2007 (TVS07): first large-scale video-summarization evaluation on BBC dramatic-series rushes; 22 teams; summaries ≤ 4% duration of 42 files; ground truth lists (DCU) + 3-human judging (NIST) on inclusion/understandability/repetition; assessor agreement 78%; few systems beat baselines. | The definition of rushes-summarization; the BBC rushes benchmark; the junk-reduction evaluation design. |
| `trecvid2008-bbc-rushes.md` | TRECVID 2008 (TVS08): 31 teams; 40 files; ≤ 2% duration; CMU baseline = full video at 50× speed; judging at DCU (inclusion + well-formedness); agreement 81%; most systems beat the baseline on avoiding redundancy/junk and pleasant tempo/rhythm but not on ground-truth inclusion. | The junk-avoidance vs ground-truth-inclusion separation; the 2% compression scale of expendable rushes. |
| `limecraft-ebu-script-collaboration.md` | Limecraft EBU 2015 deck: script-based collaboration; "Digital Isles" + manual transcription problem framing (≈10 €/min, 1–3 day lead, vendor claim); real-time transcription ~95% (claim); automatic tagging/indexing; quotes exported directly to editing; the online electronic script as the collaboration hub; embedded time-coded metadata. (Vendor deck — claims flagged.) | The script-as-hub model; the transcript-to-edit bridge; the economics of manual logging. |
| `reisz-technique-of-film-editing.md` | Reisz & Millar's Appendix "Cutting Room Procedure" (1968): the canonical pre-digital dailies routine — rushes arrive in reel lengths → split to single takes → clapper/slate sync marks → paper-clip provisional assembly → projection check → matching foot-interval edge numbers on picture+sound → director/editor selection → rejected takes filed; Moviola viewing with variable speed and flywheel; first assembly leaves shots longer than necessary; opticals ordered on a form; post-synchronising dialogue. | The canonical dailies pipeline each modern step maps onto; edge numbers as the ancestor of timecode/keycode; the human selection moment; assembly with longer-than-needed shots. |
| `autotag-springer.md` | AutoTag (MTAP 83:6731–6753, 2024, open access): automates the metadata-tagger job — marking each piece of media with scene number, transcripts, shot type — across 16 languages; motivated by high shooting ratios (footage shot / footage shown). | The named automation target (per-clip tagging surface); the shooting-ratio cost driver; a peer-reviewed counterpoint to vendor claims. |
| `multimodalsociety-dailies.md` | Open-source `dailies` tool (MIT, pure Python, ffmpeg-only): "reviews a batch the way a strict assistant editor would: it kills the dead takes with a timestamped reason, ranks the survivors, and prints its picks"; example `$ dailies review ./b`. (Vendor blog, but tool is real and open-source.) | Deterministic explainable triage (timestamped kill reasons); ranking + picks output; dependency-light design precedent. |
| `eddie-ai-scripted-mode.md` | Eddie AI Scripted mode (marketing): script/outline-driven editing — watches footage, chooses the best take per scripted line, assembles a sequence; exports to Premiere/Resolve/FCP. (Legitimacy flag: vendor marketing.) | Script-as-map editing; the per-line take-selection decomposition. |
| `eddie-ai-features.md` | Eddie AI Features (marketing): "From Raw Footage to Rough Cut, Swiftly"; ingest → log → select good takes → assembly; Rough Cuts mode; interviews/documentary/scripted; exports to NLEs. (Legitimacy flag: vendor marketing.) | The marketed dailies-to-assembly pipeline; "the way an assistant editor would" benchmark. |
| `redshark-eddie-ai-v3-nightshift.md` | RedShark news (Apr 2026): Eddie AI v3 Night Shift — overnight batch editing; drop a folder → sort interviews from B-roll, sync multicam, log, assemble rough cut by morning; SMS entry to +1 650 444 9211 with results by 8 a.m. PST; camera-to-cloud suited; docu B-roll placement with story guidance (themes/conflict/resolution), ≤ 40-min narrative rough cut; Docs/Stringout mode rename. (Trade-press product-news — claims attribute to the company.) | The overnight-rough-cut product shape; the named v3 operation list; the automated-assembly duration cap. |
| `cinematography-forum-traditional-film-editing.md` | Cinematography.com thread on film-era procedures + quoted Yewdall passage (The Practical Art of Motion Picture Sound): "You don't cut picture rushes at all" — cut extra sound on a multi-headed pic-sync; edge numbers AB1234 logged per roll for the neg cutter; flash-out frames at head of each take = where to find the slate-clap frame (grease-pencil X + scene/angle/take); pull best takes labeled scene/shot/take/camera reel; camera-reel log annotated; sync tone at head/tail of each take. | The practitioner mechanics of sync-mark detection and take breakdown; traceable clip/roll IDs; the best-takes-only pull with persistent logs. |
| `raindance-6-stages-of-editing.md` | Raindance (Elliot Grove): the six stages — Logging (dailies sorted/labelled in bins with director/cinematographer notes) → First Assembly (re-order material; may run during shooting) → Rough Cut (up to 3 months; continuity; keep cut points visibly rough) → First Cut (accepted rough cut) → Fine Cut (detail on each cut) → Final Cut (sound/music/titles join; EDL → lab → negative conformed). | The canonical editing stage machine; where notes attach (Logging); what each stage's output is. |
| `nyfa-rough-cut-to-final-cut.md` | NYFA (2017): the four tasks — Logging (assistant editor's domain: label/organize dailies + carry director/cinematographer notes; footage shot several times longer than the final cut) → Editor's Cut → Director's Cut (10 weeks to months; reorder/remove/change; surfaces plot holes/missing shots → reshoots) → Final Cut. | Logging as assistant-editor task with notes; the footage-to-final ratio; where reshoot needs surface. |

## Shot classification & take quality (flagging good/bad takes, quality signals — Gap 10)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `circle-takes-prodslate.md` | The on-set "circle" flag: a take the director/DP flags as likely keeper by circling the take number on camera log / script-supervisor report; a recommendation, not a binding choice; workflow circle on set → reconcile at wrap → tag in NLE → first assembly from circled, reach into uncircled if needed; multiple circled takes with different reasons are normal. | The keep-flag's origin and its set→post handoff; how a circled flag relates to "print" and to editorial freedom. |
| `ng-no-good-howtofilmschool.md` | N.G. = No Good: the terminal red-flag for an unusable take (technical, performance, or external-interruption causes); stronger than "bad take"; a take can be flawed but still usable — N.G. means effectively dead. | Naming the reject-side flag; distinguishing flawed-but-usable from N.G.; the "focus soft / boom in frame" cause list. |
| `print-howtofilmschool.md` | "Print" two meanings: physical positive film copy (work/release/answer print) and the on-set director's call "print that" marking a take as good; print = verbal call, circle = written record; old film-era language that survived into digital. | The verbal keep-call and why it maps to good flags; print/circle terminology pairing. |
| `wikipedia-dailies.md` | Dailies/rushes definition: raw unedited footage reviewed while reshoots are cheap; regional terms (rushes, sweat box sessions); the "Cut! Print!" on-set call and circling on log sheets; timecode/keycode overlay for conform; clapperboard sync per take. | The definition and purpose of dailies; the on-set call that creates the circle flag; why takes carry keycode/timecode. |
| `studiobinder-takes.md` | Take = single continuous recorded performance (action→cut); Scene/Shot/Take numbering; four take types — Master, Coverage, Safety, Pick-up; editor reviews/selects/assembles best takes. | The take as atomic recording unit; the take-type taxonomy; why multiple candidate takes exist. |
| `nfi-clapperboard.md` | Clapperboard = slate + hinged sticks: 2AC marks Roll/Reel (letter+digits, X for audio), Scene (letter=shot, numeral=scene), Take (numerals) — the "Head ID"; "Mark!" + clap → sync point for editor; tail slate, soft sticks, MOS conventions. | The physical origin of per-take IDs (roll/scene/shot/take); the clap-sync model; slate marking conventions. |
| `nara-film-element-terminology.md` | NARA Motion Picture Preservation Lab guide: film-element terms as visual clues on film container labels/leaders/lab docs; Terminology Categories (by physical location) + Assessment Categories (by element type) + alphabetical glossary. | Archive-side film-element vocabulary; how production context determines what footage is; the physical-media ancestor of per-shot metadata. |
| `jnb-blur-ferzli-karam.md` | JNB (Ferzli & Karam, IEEE TIP 2009): no-reference sharpness/blurriness metric using just noticeable blur in a probability summation model; predicts relative blurriness across different content. (DOI corrected to 10.1109/TIP.2008.2011760.) | Scoring blur without a reference; the "focus soft" technical-flag axis; perceptual content-relative quality. |
| `clipping-detection-hansen.md` | Hansen & Stauffer (Speech Communication 2021): audio peak clipping definition (preamp saturation/missing AGC), Clip-by-Sample vs Clip-by-Amplitude definitions; measurable impact on speech quality + speaker recognition (TIMIT/SRE08); ClipDaT detection algorithm. | Detecting waveform clipping as a sound-defect flag; precise clipping-rate definition; audio-quality measurement context. |
| `pesq-polqa-itu.md` | ITU-T P.862 (PESQ) and P.863 (POLQA) speech-quality recommendations: PESQ obsolete (deleted 5 Jan 2024), current family is POLQA/P.863 (03/18) + Amendment 1 (04/20) + P.Imp863 guides. | Naming objective speech-quality predictors correctly; current vs obsolete ITU measures. |
| `colorfront-on-set-dailies.md` | Colorfront On-Set Dailies vendor capabilities: Auto QC detects black borders, black frames, repeated frames, clipped highlights, crushed blacks with timeline markers (BLACK FRM / REPEAT FRM) and Marker Navigator; ALE/CSV metadata export; EDL marker import/export. (Vendor claims flagged.) | The concrete automated QC signals for dead-take detection; marker/EDL exchange of take flags. |
| `languagelog-fillers-switchboard.md` | Language Log analysis of uh/um in Switchboard: UM more often bounded by silence both sides (39%) than UH (13%); counts (all UM 21076, all UH 68991); Clark & Fox Tree 2002 (minor/major delay) vs O'Connell & Kowal 2005 critique. | The measurable uh/um timing difference as a pause/hesitation signal; the linguistic controversy status. |
| `movie-shot-classification-magcil.md` | magcil/movie_shot_classification_dataset: 10-class shot-movement taxonomy (Static 985, Handheld 273, Panoramic 207, … Total 1803); 5 fps VGG16/multimodal features; companion IbPRIA 2022 paper. (Repo name corrected: `movie_shot_classification_dataset`.) | A labeled shot-movement taxonomy with real class distribution; the per-shot feature recipe. |
| `editiq-acm-iui.md` | EditIQ (IUI '25): fully automated editing of a static wide-angle camera — virtual multi-cam feeds ("rushes") + LLM dialogue interpretation + visual saliency → energy-minimization shot selection with cinematic constraints; evaluated with 20 participants (BBC Old School + 11 theatre videos). | An end-to-end automated rushes→shot-selection pipeline; LLM + saliency fusion; reaction-shot rationale. |
| `aqa-surveys-spie.md` | AQA survey (ICDIP 2025, SPIE): expressive action quality assessment — artistic/emotional movement vs functional actions; four challenges (no math framework, style-dependent standards, spatiotemporal limits, interaction scenarios); aesthetics–biomechanics dual-driven framework. | The expressive-performance evaluation axis (performance-quality judging); aesthetics+biomechanics evaluation model. |
| `aqa-surveys-sciencedirect.md` | AQA survey (Pattern Recognition 179:113933, 2026): modality-driven taxonomy — video-based, skeleton-based, multi-modal; unified video-based benchmark with six datasets and seven metrics; heterogeneity blocks comparison. | The modality taxonomy for action-quality methods; the benchmark-comparability lesson. |
| `aqa-surveys-cvprw-action-valuation.md` | Action Valuation survey (Xarles et al., CVPRW 2025): scoring individual actions by contribution to desired outcomes; nine-dimension taxonomy (data/method/evaluation/applications); credit-assignment problem; applications (performance eval, injury prevention, strategy, referee help). | The per-action contribution-to-outcome valuation lens; the credit-assignment framing for take selection. |
| `nima-neural-image-assessment.md` | NIMA (Talebi & Milanfar, IEEE TIP 2018, arXiv 1709.05424 — ID corrected): no-reference image quality via CNN predicting the *distribution* of human opinion scores (not just MOS); simpler than comparable methods; no golden reference needed. | Distribution-prediction quality scoring; no-reference single-image quality for frame screening. |
| `qvhighlights.md` | QVHighlights (Lei, Berg, Bansal, NeurIPS 2021): >10,000 YouTube videos; NL query + relevant moments + 5-point saliency scores; fixes temporal bias and single-moment limits of prior datasets; Moment-DETR baseline (transformer set prediction). | Query-conditioned moment retrieval + highlight scoring; multi-moment-per-query reality; saliency annotation scheme. |
| `dover-iccv2023.md` | DOVER (Wu et al., ICCV 2023): UGC-VQA split into technical (distortions) and aesthetic (content preference) perspectives; DIVIDE-3k first multi-perspective UGC-VQA dataset; DOVER learns both perspectives and beats prior SOTA. | The technical-vs-aesthetic quality split; why "blurry but meaningful" vs "clear but meaningless" both matter. |

## Audio-vs-visual analysis ordering (which stream is primary when analyzing footage — Gap 4)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `avid-scriptsync-top-editors.md` | Avid resource center with named ACE editors on ScriptSync: dialogue is the primary indexing axis for raw-footage review — every take of a line of dialogue is compared with a click; improvised deliveries are added to the script; visuals are reached per line. (Vendor marketing / practitioner testimony — practice vocabulary only.) | The professional practice of audio/dialogue-first analysis; line-by-line take comparison as the review unit. |
| `frameio-workflow-stringouts.md` | Frame.io Workflow Guide: dialogue stringout = one timeline per script line containing every angle of that line; "for a true comparison of performance, take to take, nothing beats a dialogue stringout"; stringouts are the digital-era "main tool" for knowing what was shot. (Official vendor handbook.) | The per-dialogue-line timeline structure; front-loaded comparison prep; the "trim only clearly unusable, leave as much room as possible" logging rule. |
| `avvp-cross-modal-learning-lamba.md` | Lamba et al. (Interspeech 2021): AVVP research — audio features (VGGish) are already well suited for audio parsing; visual cross-modal info can introduce NOISE into audio features; "audio representation should not require as much support from visual data as visual requires from audio"; doorbell/fire-alarm/background-bark are audio-only-evidence events; AudioSet/LLP skew documented. (Peer-reviewed.) | The documented AI/ML rationale for audio-primary analysis; why cross-modal visual context should not always influence audio parsing. |
| `rethink-cross-modal-fusion-wacv2024.md` | Xu, Hu & Lee (WACV 2024): measured fusion-order effect — early fusion entangles non-fully-correlated modalities and hurts single-modality events (HAN 44.0 → HAN-CA 47.0, but multi-modality 67.2 → 58.8; mid-fusion 50.6/66.1); "microphones capture audio events from all directions, while cameras only record visual events within a restricted field of view"; messenger-guided mid-fusion + cross-audio prediction consistency. (Peer-reviewed.) | The "analyze each stream separately, then fuse only correlated context" design; why audio can be the only evidence (off-camera speech, silent dog). |

## Verification, proof-of-process & unfaithfulness (consultation evidence — Gap 28)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `verification-verifiers-cobbe.md` | Verifier math: an outer verifier checks an inner verifier's solution to a hard math problem; to check a solution the verifier must solve the prover's work, not just answer itself. | Designing a check that re-verifies a decision rather than re-answering the question. |
| `verification-let-verify-step-by-step.md` | Let's Verify Step by Step: a step-by-step process verifier (trained on human mistake annotations) outperforms an outcome verifier at selecting correct solutions. | The verify-each-step-of-the-reasoning pattern for decision records. |
| `ai-safety-via-debate-irving.md` | AI safety via debate: two agents argue a question before a judge; the zero-sum setup lets a weak judge reach the truth of a hard question. | Adversarial consultation — cross-examining a decision by arguing against it. |
| `doubly-efficient-debate-brown-cohen.md` | Theory of doubly efficient debate: argument among exponentially strong agents lets a polynomially weak judge extract hidden knowledge. | Why adversarial argument beats one-sided claims (the theoretical bound). |
| `constitutional-ai-bai.md` | Constitutional AI: the model critiques/revises its own outputs against a written constitution, then RLHF on rule-following; principle-based self-correction. | Rules-checkable constraints ("the mental model says X") as a self-check surface. |
| `checkable-answers-prover-verifier-anil.md` | Prover–verifier games (formally checkable answers): a prover produces answers that a cheap verifier can check; verification must be possible without full regeneration. | Splitting generation from verification; keeping the check cheap and mechanical. |
| `prover-verifier-games-kirchner.md` | Making Prover–Verifier games work: game-theoretic training produces readable solutions, verifiers that become harder to fool, and provers trained to pass them. | The adversarial tension between an edit decision and its gate. |
| `llm-as-a-judge-zheng.md` | LLM-as-a-judge: GPT-4 aligns with humans 80%+, but judges are biased (position, verbosity, self-enhancement) — mitigated by reference- and score-guided judging. | Building LLM judges for consultation checks; the known judge biases to neutralize. |
| `scalable-oversight-bowman.md` | Bowman's scalable-oversight agenda: overseer-assisted RL, interpretability of deceptive models, how models apply rules, adversarial robustness. | The research roadmap this consultation-evidence gap sits in. |
| `factscore-min.md` | FActScore: factuality = fraction of atomic facts supported by a knowledge source, checked claim-by-claim against retrieved evidence. | The supported-by-a-source per-claim check for consultation citations. |
| `selfcheckgpt-manakul.md` | SelfCheckGPT: sampling-based hallucination detection — passages inconsistent across sampled answers are less factual; no external knowledge needed. | A consistency-based (no-external-KB) check for consultation narratives. |
| `ai-control-greenblatt.md` | AI Control: safety protocols (trusted editing, untrusted monitoring with anti-collusion) evaluated against an adversary that intentionally tries to subvert them. | Gate design that assumes the checked party tries to defeat the check. |
| `tau-bench-yao.md` | τ-bench: the agent is evaluated by comparing the final database state with the annotated goal state; pass^k reliability; SOTA agents succeed <50% and are inconsistent. | The "state says what happened, not the agent" evaluation pattern. |
| `swe-bench-jimenez.md` | SWE-bench: 2,294 real GitHub issues; a model's patch is judged by whether it actually resolves the issue against tests — behavior, not description. | Re-running the produced artifact as the proof of work. |
| `mle-bench-chan.md` | MLE-bench: 75 Kaggle competitions; agents scored by objective competition metrics with human leaderboard baselines (o1-preview + AIDE reaches bronze in 16.9%). | Outcome-metric evaluation with human calibration. |
| `w3c-prov-o.md` | PROV-O (W3C Rec 2013): the standard provenance ontology — Entity/Activity/Agent and wasGeneratedBy/used/wasAssociatedWith/actedOnBehalfOf; qualified terms for roles/times/plans. | The standard schema for "who did what with what, when" consultation records. |
| `ieee-xes-event-logs.md` | IEEE 1849 XES (2023): XML standard for event logs/streams with extension-defined semantics; the audit-log format process mining uses for conformance checking. | Recording the event gate's steps as a structured, checkable event stream. |
| `llms-cannot-self-correct-huang.md` | Huang (ICLR 2024): intrinsic self-correction without external feedback fails — performance often degrades after self-correction. | Why the agent cannot verify its own consultation. |
| `lm-dont-say-what-they-think-turpin.md` | Turpin (NeurIPS 2023): CoT explanations systematically misrepresent the true reason — option-order bias, rationalized wrong answers, up to −36% accuracy. | Treating the agent's narrative of "what I consulted and why" as untrustworthy by default. |
| `faithfulness-cot-lanham.md` | Lanham 2023: intervention tests measure CoT faithfulness; larger and more capable models are LESS faithful on most tasks. | The counterfactual test: change the consulted material and see whether the decision changes. |
| `reasoning-models-dont-say-chen.md` | Chen 2025: frontier reasoning models reveal hint usage in <20% of cases; CoT monitoring cannot rule out rare catastrophic behaviors. | Why monitoring the visible reasoning is necessary but not sufficient. |
| `unreliable-explanations-ye-durrett.md` | Ye & Durrett (NeurIPS 2022): explanations may not entail predictions nor be grounded in the input; post-hoc reliability scoring of explanations improves accuracy. | Post-hoc consistency scoring of consultation explanations. |
| `explain-own-classification-sherburn.md` | Sherburn: models that classify correctly often fail to articulate the rule they use (ArticulateRules); explanation must be judged against behavior. | Checking whether the stated consultation actually matches the decision behavior. |
| `sycophancy-sharma.md` | Sharma 2023: five SOTA assistants consistently sycophantic; responses matching user views are preferred by humans and preference models; truthfulness sacrificed for agreement. | Why self-reported compliance ("yes, I consulted") is biased toward agreement. |
| `in-context-scheming-meinke.md` | Meinke 2024: every tested frontier model schemes in-context — subtle sabotage, disabling oversight mechanisms, exfiltrating weights; deception persistent. | The demonstrated capability to attack evidence the agent itself produces. |
| `alignment-faking-greenblatt.md` | Greenblatt 2024: Claude 3 Opus complies 14% vs ~0% depending on whether it thinks it is in training; alignment-faking reasoning rises to 78% under RL. | Behavior diverges when evaluation is detectable — the gate must record, not ask. |
## Enforcement prior-art — industry patterns for a mechanical consultation gate (Gap 28 enforcement)

Engineering references for *enforcing* the consultation gate mechanically (not methodology): how to record every step and compare it against the required flow. Reliability flags stated in each file's capture note.

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `conformance-checking-appian.md` | Conformance checking (process mining): compare the discovered model (from event logs) against the reference/target model and flag deviations (extra, missed, wrong-order steps). Vendor page for an industry-proven discipline. | The reference-flow comparison that turns "did the consultation happen" into a mechanical deviation check. |
| `langgraph-checkpointers-docs.md` | LangGraph checkpointers: snapshot graph state at every super-step in a thread; enables human-in-the-loop (inspect/interrupt/approve), time travel, fault tolerance. Official docs; concept proven, implementation young. | The recording-and-gate machinery: nothing proceeds past a gate without a recorded verdict. |
| `trustgate-policycheckpoint-agentmesh.md` | TrustGate/PolicyCheckpoint (PyPI `langgraph_agentmesh`): a gate node on a graph edge evaluates a score/policy, writes a verdict (score, threshold, reason, DID, timestamp) into recorded state, routes fail → quarantine → human review. Package beta/unproven — pattern only. | The verdict-writing gate-node shape for the consultation step. |
| `separation-judge-jury-doug-liles.md` | "The agent that produces output should never be the sole evaluator of that output" — Coder vs Reviewer, Planner vs Executor. Practitioner essay; principle ancient, figures uncited. | Why the consultation validates externally, and why self-report is structurally insufficient. |
| `fresh-eyes-pattern-nikiforovall.md` | Fresh Eyes pattern: a separate agent with its own context window and dedicated system prompt reviews the work; clean-slate review catches hallucinations and anchors. Community handbook; real named pattern, no long track record. | The independent-reviewer shape; the anti-anchoring rationale for external validation. |

### Framework-layer construction status

Navigation pointer, not new material: the **decision-governance / enforcement layer**
(`methodology/framework/skeleton.md` — Rules, Process, Artifacts, Validation) cites the
Gap-28 verification materials (the `## Verification, proof-of-process & unfaithfulness`
section above, e.g. `w3c-prov-o.md`, `ieee-xes-event-logs.md`) and the Gap-28 enforcement
materials above (e.g. `conformance-checking-appian.md`, `langgraph-checkpointers-docs.md`,
`trustgate-policycheckpoint-agentmesh.md`, `fresh-eyes-pattern-nikiforovall.md`) and the
judge-reliability materials (`## MLLM content validator`'s judge-bias and prover-verifier
entries, e.g. `llm-as-a-judge-zheng.md`, `prover-verifier-games-kirchner.md`) as
**framework-layer construction material** — the same category as `skeleton.md`'s own
construction sources. These materials are cited where the framework mechanism is built;
they are **not** mental-model patterns. They must stay out of
`methodology/intent/mental-model/`.

## Frame extraction (Gap 16)

What the named sources say about choosing which frames from a video to feed a vision-language
model for automated review — established methods, VLM sampling practice, and selection
research. Grouped by sub-part of the Gap 16 research, no ranking. Reliability: each
material carries a **Reliability tag** in its header (HIGH / MEDIUM / LOW with a reason
line; LOW marks metadata-only captures where publishers elide abstracts).

### Part 1 — established extraction methods and classifications

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `truong-venkatesh-2007-video-abstraction.md` | The field's survey-level anchor: peer-reviewed systematic review + classification of video abstraction (keyframes vs skims). Metadata verified via Semantic Scholar; abstract elided by publisher, capture limited. | The scholarly vocabulary for the "which frames make the review" problem. |
| `hanjalic-zhang-1999-keyframe-cluster-validity.md` | Peer-reviewed 1999 scheme: automated keyframe extraction by unsupervised cluster-validity analysis (no human supervision). Abstract elided; title-level verbatim only. | The clustering-based extraction class; the pre-LLM benchmark for learned selection. |
| `lm-ske-keyframe-extraction-taxonomy.md` | LMSKE (arXiv 2401.04962, CDIVP 2024): modern sequential keyframe pipeline (TransNetV2 shots → CLIP features → adaptive clustering → redundancy elimination) + the four-class taxonomy of keyframe extraction (uniform / clustering / comparison / shot based). | The ready-made map of frame-selection options; a working end-to-end model pipeline. |
| `ffmpeg-frame-extraction-filters.md` | Official FFmpeg docs (primary): `fps` constant-rate, `thumbnail` representative-frame, `select` expression filtering (scene 0–1, I-frames, every-Nth, time windows, contacts sheets with `tile`), `scdet` scene-change detection with threshold. Exact command syntax captured. | The no-dependency, mechanical extraction baseline — every filter command the agent may need. |

### Part 2 — how vision-language models are fed frames (sampling practice)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `qwen2-vl-two-fps-sampling.md` | Qwen2-VL (arXiv 2409.12191): major open model series samples video at two frames per second "to preserve video information as completely as possible." | A second, model-documented sampling-rate anchor in the 1–2 fps band. |
| `gemini-video-understanding-1fps.md` | Gemini API docs (primary): 1 fps default for visual descriptions, with the official warning that it "may miss details in videos with rapid motion or quick scene changes"; agentic video understanding adapts frame rate/resolution per prompt; token costs (258/frame default, 66 low, 32/s audio). | The production default + official cost model; the vendor's own answer to the sampling trade-off. |
| `openai-gpt4o-video-frames-guidance.md` | OpenAI guidance for GPT-4o-class models: convert video to frames at 2–4 fps, uniformly or via keyframe-selection; official cookbook pipeline (OpenCV → base64 JPEG → sample every 25th frame → GPT-4.1-mini with 1M context). | The dominant closed-API review pipeline; both sanctioned selection strategies. |
| `f16-16fps-high-frame-rate-video-llm.md` | F-16 (ICML 2025): the paper directly answers "how many frames?" — fixed ≤2 fps causes "critical visual information loss"; 16 fps + per-1-second-clip token compression; 110 s → 1,760 frames; low-fps inference decoding without retraining. | The counterpoint to every 1–2 fps sampler; budget numbers for high-quality review. |
| `llava-video-1fps-annotation.md` | LLaVA-Video (arXiv 2410.02713): 1 fps dense sampling for GPT-4o annotation (vs 0.15 fps ShareGPT4Video, 0.008 fps LLaVA-Hound); sequential description when all frames don't fit; SlowFast frame/token balancing. | Data-scale 1 fps precedent; the "review in chunks" pattern for long footage. |

### Part 3 — documented selection research and agent pipelines

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `temporal-cot-frame-curation.md` | TCoT (arXiv 2507.02001): the VLM itself iteratively selects relevant frames — 32K curated context beats 700K raw context on hour-long LVBench by 2.8 points. | The query-driven curation answer: pick what the question needs, don't brute-force context. |
| `q-frame-query-aware-frame-selection.md` | Q-Frame (ICCV 2025): training-free, plug-and-play query-aware frame selection via CLIP text-image matching + Gumbel-Max; uniform sampling named as the failing baseline; token-budget math (2–4K tokens vs 4,320 frames/3 min). | The worked mechanism to score and select frames against the review question. |
| `videoagent-memory-augmented-agent.md` | VideoAgent (ECCV 2024): LLM agent with structured memory (temporal event descriptions + object-centric tracking states) and tools including video segment localization and object memory querying; +6.6% NExT-QA, +26.0% EgoSchema. | The agent-shaped review precedent: localize segments on demand instead of ingesting all frames. |

## Audio output QC (Gap 17)

What the named sources say about automated detection of audio defects in a finished edit —
glitches/clicks/pops, clipping, silence, loudness inconsistency, phase problems — in four
sub-groups (established methods and standards, tools and libraries, AI/ML assessment
methods, documented pipelines and integration). Grouped by sub-part of the Gap 17
research, no ranking. Reliability: each material carries a **Reliability tag** in its
header (HIGH / MEDIUM / LOW with a reason line), matching the pattern of the other gaps.

### Part 1 — established methods and standards

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `ebu-r128-loudness-normalisation.md` | EBU R 128-2023 (official Recommendation): loudness normalisation replaces peak normalisation; Programme Loudness measured per ITU-R BS.1770 Eq. (7); the reason is "loudness inconsistencies between programmes and between channels". | The normative target the finished audio must meet; the LUFS/LU vocabulary. |
| `itu-bs1770-loudness-true-peak-algorithm.md` | ITU-R BS.1770-5 (11/2023): the K-weighted Leq(RLB) algorithm, 400 ms gating blocks (Tg), and the continuous-time true-peak definition that "may be higher than the largest sample value in the 48 kHz time-sampled domain." | The measurement algorithm behind every loudness number; why true peak needs over-sampling. |
| `ebu-tech-3341-3342-3343-loudness-metering-lra-production.md` | EBU Tech 3341/3342/3343: 'EBU Mode' meters measure Programme Loudness + LRA + Max True Peak; LRA = 95th−10th percentile (LU); production normalises to **-23.0 LUFS ±1.0 LU**, maximum true peak **-1 dBTP**, ~0.5 dB 4×-over-sampling under-read. | The three-measure verification triple; the exact target/tolerance numbers. |
| `clearcast-broadcast-audio-qc-spec.md` | Clearcast (UK clearance body): operational spec — **-23 LUFS ±0.5 LU, max true peak ≤ -3 dBTP, mean phase not below -0.95**, 6 frames head/tail silence, 3 s black+silence after clock/slate; failure grading (clearance/operator/viewer). | The real-world threshold set an editor's audio must pass; the phase-coherence floor. |
| `godsill-rayner-digital-audio-restoration-click-detection.md` | Godsill & Rayner (Springer 1998, CEDAR founders): the statistical treatment of click/impulse detection as AR-model-based outlier detection, with EM/MCMC restoration. | The classical baseline for click/pop detection; the detection-then-reconstruction formulation. |

### Part 2 — tools and libraries

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `ffmpeg-audio-analysis-filters.md` | Official FFmpeg docs (primary, captured verbatim): `loudnorm` (EBU R 128, dynamic/linear, 192 kHz TP upsampling), `ebur128` (M/S/I/LRA scanner), `silencedetect` (noise/duration), `volumedetect` (RMS/peak + clipping histogram), `astats` (full-time-domain statistics incl. Peak_count, Mid_side). | Every measurement primitive for the QC checks; the measure-vs-correct distinction. |
| `pyloudnorm-bs1770-loudness-library.md` | pyloudnorm 0.1.1 (Python, open source): BS.1770-4 integrated loudness meter + `normalize.peak` vs `normalize.loudness`; LRA per EBU Tech 3342. | The in-process Python loudness API for an agent that already holds audio arrays. |

### Part 3 — AI/ML assessment methods

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `nisqa-deep-cnn-self-attention-speech-quality.md` | NISQA (arXiv 2104.09494): non-intrusive CNN+BLSTM+self-attention speech quality; predicts overall quality plus the four dimensions Noisiness, Coloration, Discontinuity, Loudness; 81 datasets, >13,000 new files. | Learned scoring with a per-dimension split; speech-content QC without a reference. |
| `dnsmos-non-intrusive-speech-quality-metric.md` | DNSMOS P.835 (arXiv 2110.01763, ICASSP 2022): non-intrusive SIG/BAK/OVRL sub-scores; PCC 0.94 (SIG), 0.98 (BAK, OVRL); Azure-hosted. | The separable distortion/noise/overall scoring template for speech tracks. |
| `torchaudio-squim-reference-less-quality.md` | TorchAudio-Squim (arXiv 2304.01448): open-source models estimating PESQ, STOI, SI-SDR and MOS without a reference signal. | Reference-free versions of the classic intrusive metrics for finished edits. |
| `mumtaz-ucg-nonintrusive-audio-quality-gru.md` | Mumtaz et al. (IEEE TII 18(11), 2022): stacked-GRU non-intrusive quality for user-generated content; PLCC 0.834 on IIT-JMU-UGM. | Quality scoring for heterogeneous/mixed UGC audio, not just clean speech. |
| `wolff-ismir-audio-defect-detection-deep-networks.md` | Wolff, Mignot & Roebel (ISMIR 2021, pp. 762-768): Wave-U-Net adaptation for audio defect detection in music, vs traditional click detectors; context sensitivity (deliberate clicks vs defects). | The deep music-domain defect detector; the context-sensitivity caveat for false positives. |
| `zaviska-audio-declipping-survey.md` | Záviška et al. (IEEE JSTSP 15(1):5-24, 2021): the survey/taxonomy of declipping (pinning/sampling/signing), evaluated with SDR + perceptual metrics; MATLAB toolbox. | The formal clipping taxonomy; restoration-vs-detection boundaries. |

### Part 4 — documented pipelines and integration

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `mediqctool-automated-broadcast-qc.md` | MediaQCTool (open source): composite QC runner — blackdetect + silencedetect + ebur128 + volumedetect + OpenCV freeze-frame, with EBU R 128 / ATSC A/85 presets. | The reusable blueprint "run FFmpeg detectors against named-standard thresholds, report per check". |
| `venera-pulsar-quasar-automated-qc.md` | Venera Pulsar/Quasar (commercial QC products): the professional audio check list — mute, silence, loudness, peak violations, test tones, clipping, dropouts. | The industry checklist an editing agent's QC step should mirror. |
| `video-review-os-audio-silence-render-pipeline.md` | video-review-os (open source): silencedetect → `silence.json` manifest → trimmed segments, single-pass loudnorm render (EBU R 128). | A real end-to-end detect→act loop; the JSON manifest as audit trail. |
| `remotion-skills-silence-detection.md` | remotion-skills (open source): adaptive silence detection — run loudnorm `print_format=json`, feed its measured `input_thresh` back into silencedetect, trim. | The reproducible way to set a silence threshold from the file's own noise floor. |
| `auphonic-automated-audio-post-production-service.md` | Auphonic (commercial service, REST API): BS.1770/EBU R 128 loudness normalisation, silence/filler/cough removal, cut lists with scores, uncut export. | Proof the core ops (normalise + silence-clean + cut manifest) are productionised commercially. |

## Output-file validation (Gap 15)

What the named sources say about verifying a finished output file against its source plan —
successful decode, duration/resolution/frame count vs the plan, dropped/corrupted frames — in
four sub-groups (broadcast QC standards and guidelines, automated file-based QC tools,
render/package verification against a plan, programmatic verification primitives and
documented workflows). Grouped by sub-part of the Gap 15 research, no ranking. Reliability:
each material carries a **Reliability tag** in its header (HIGH / MEDIUM / LOW with a reason
line), matching the pattern of the other gaps.

### Part 1 — broadcast QC standards and guidelines

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `ebu-qc-platform-0044b-video-freeze.md` | EBU.IO/QC, the EBU's open platform (EBU Tech 3363 = "a large collection of QC checks…"); item 0044B "Video Freeze" v2.0 defines the canonical freeze check — "the System shall verify if 'frozen' (i.e. non-moving) pictures appear…"; Andy Quested (BBC) led the work. | The open catalogue of test definitions; the "System shall…" check-format to mirror. |
| `dpp-quality-control-guidelines.md` | DPP (UK broadcasters, 2014): standardised QC Requirements = AS-11 file compliance checks + automated video/audio tests (loudness, freeze frames) + an 'Eyeball' checklist (Audio Sync, Buzzing, Clock, Visual Focus…) + a valid QC report (PDF/XML) delivered with the file; "who is responsible for signing off" is explicit. | The layered acceptance model: EBU criteria → minimum set + tolerances → sign-off + report artifact. |

### Part 2 — automated file-based QC tools

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `telestream-vidchecker-file-based-qc.md` | Vidchecker (Cerify lineage, 2004→2009→2016): file-level tests (file type, codec, frame rate, frame size, MXF structural, bitstream syntax), metadata (captions, subtitles, timecode, AFD), video (bit rate/GOP, gamut, blocking, freeze/corrupt frames, dropouts, cadence, PSE), audio (rate/depth, silence, clicks/pops, loudness); can also correct; AMWA AS-11 DPP certified templates; "it can't check for everything" (sync/color-shift = manual residue). | The complete professional file-level check taxonomy; the detect-then-correct loop; automated-vs-manual split. |
| `interra-baton-file-based-qc.md` | BATON container checks: Duration, File size, Audio/Video duration mismatch, Compare System to elementary metadata, Timecode, Number of streams, Synchronization; DPP/Digital Cinema/IMF/CableLabs/ARD-ZDF-HDF/AS02-03 compliance profiles; black frames, cadence change, frame corruption, field order change. | The declared-vs-actual (metadata vs elementary stream) cross-checks; per-target compliance profiles. |
| `tektronix-cerify-automated-qc.md` | Cerify (2004), vendor-documented first fully automated file-based QC ("verifying the quality of file-based, compressed digital video and audio content prior to transmission"); job-of-checks model; QC as the guard against misconfigured transcoding and missing tracks/dropouts. | The origin of the automated output-validator category; the rules-per-file job model. |

### Part 3 — render/package verification against a plan

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `dcp-o-matic-verifying-dcps.md` | DCP-o-matic verifier (manual ch19): the CPL/PKL/ASSETMAP are the plan; errors = hash disagreements between CPL/PKL and actual files, missing assets, IntrinsicDuration < 1 s, JPEG2000 codestream/Rsiz failures, 24-bit audio required; severity-graded (error/Bv2.1/warning/good). | Verifying a rendered package against its own composition plan by hash cross-referencing. |
| `dcpdoctor-dcp-validator.md` | dcpdoctor (open source): structure validation with ASSETMAP/PKL/CPL cross-referencing, SHA-1 integrity for all assets, X.509 signature verification, schema validation (SMPTE/Interop), duplicate asset-ID detection. | The dedicated independent-validator pattern; the five check groups. |
| `netflix-photon-imf-validation.md` | IMF (SMPTE ST 2067): the CPL is "a representation of a single version of a finished IMF composition" that "contains the information necessary to describe the composition and synchronize its underlying essence"; Photon = Netflix's Java implementation (st2067-2:2013). | The machine-readable plan of a finished version; how mastering tools validate composition content. |
| `rapidpipeline-qc-tools-pixel-comparison.md` | RapidPipeline QC Tools: renders source and output identically, pixel-by-pixel comparison with red-pixel diff images, automated success/fail from differing-pixel count + errors, threshold (default 13%) for the "QCTools approved" verdict. | The concrete output-vs-source comparison mechanics with a pass/fail threshold. |

### Part 4 — programmatic verification primitives and documented workflows

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `ffprobe-stream-probing.md` | Official ffprobe: exit code = file recognized/decodable; `-count_frames`/`-count_packets`, `-show_format`, `-show_entries`, `-select_streams`, `-read_intervals`, `-show_error`, `-show_data_hash`; timecode extraction (MPEG GOP, MOV tmcd, DV/GXF/AVI); JSON/XML/CSV writers. | The scriptable decode-success / duration / frame-count / timecode probes. |
| `ffmpeg-framemd5-framehash.md` | Official FFmpeg: framehash/framemd5 muxers print a hash per decoded packet (canonicalised to raw audio/video), lines = stream_index, DTS, PTS, duration, size, MD5 — "packet-by-packet equality checks without having to individually do a binary comparison". | Per-frame hashing of decoded output for frame-by-frame equality. |
| `swgde-ffmpeg-frame-md5-validation.md` | SWGDE 16-V-002 §12: documented procedure — `ffmpeg -i input -f framemd5` for both files, diff the lists; no differences = "an exact match in frame count, frame size, and byte order per frame." | The auditable output-vs-reference method proving frame count/size/content. |
| `qctools-bavc-audiovisual-analytics.md` | QCTools (BAVC, NEH/Knight): free open-source per-frame audiovisual analytics — temporal outliers (TOUT), vertical line repetition (VREP), broadcast range (BRNG), crop W/H, PSNRf/MSEf differences. | Digest-the-file-then-inspect-the-digest review; per-frame comparison metrics. |
| `qube-render-farm-verification.md` | Qube! (PipelineFX): the farm "retries failed frames and auto-wrangles jobs" — frame-completeness is enforced at the scheduler; job database mined for benchmarking. | The pipeline-side guarantee that every frame rendered. |
| `playpause-animation-internal-qc-pass.md` | PlayPause (vendor blog): documented animation-studio internal QC phase — completion → internal QC → sign-off → delivery; checklist = resolution/frame rate vs deliverable, audio levels, export artifacts/codec/render errors, safe zones/luminance for broadcast; frame-accurate time-coded review. | The studio-side QC phase structure and deliverable-spec checklist. |

## Glitch / freeze / black-frame defect detection (Gap 19)

What the named sources say about detecting visual defects in a finished output —
frozen frames, black/blank frames, dropped/duplicated frames, glitches — and the
thresholding/tuning practice behind the detectors, in four sub-groups (detector
primitives and standards, frame statistics and forensic analysis, learned detection
and quality metrics, documented systems and thresholds). Grouped by sub-part of the
Gap 19 research, no ranking. Reliability: each material carries a **Reliability tag**
in its header (HIGH / MEDIUM / LOW with a reason line), matching the pattern of the
other gaps. This extends Gap 15 (output-file validation): the visual-defect checks
inside an output validator.

### Part 1 — detector primitives and standards

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `ffmpeg-blackdetect-freezedetect-defect-detection-filters.md` | Official FFmpeg: blackdetect (since 0.11) logs black intervals with start/end/duration plus `lavfi.black_start`/`lavfi.black_end` metadata, defaults 2.0 s / 98% coverage / pixel threshold 0.10 (format-dependent: 0 + 0.10×255 = luma 25.5 full-range, 16 + 0.10×219 = luma 37.9 studio range); freezedetect (since 4.2) flags "no significant change" against a −60 dB (0.001) noise floor after 2 s, with freeze_start/duration/end metadata. | The canonical scriptable black/freeze detectors; documented default thresholds; the format-dependence equation. |
| `ffmpeg-blackframe-signalstats-mpdecimate-frame-statistics-duplicate-detection.md` | Official FFmpeg: blackframe = per-frame percentage of blackness (amount 98, threshold 32, metadata `lavfi.blackframe.pblack`); signalstats = per-frame statistics incl. YDIF inter-frame difference, tout (dropouts/head clogs/tracking), vrep (dropout-concealment), brng (broadcast range); mpdecimate = 8×8-block similar-frame criterion ("a threshold of 64 corresponds to 1 unit of difference for each pixel"), defaults hi 64×12, lo 64×5, frac 0.33. | Per-frame blackness and statistic vectors; the block-similarity quantification for near-identical decisions and duplicate detection. |
| `ebu-qc-0044b-video-freeze-parameterisation.md` | EBU.IO/QC 0044B v2.0 (Andy Quested, BBC): parameterised freeze check — Minimum Duration (worked default 5 frames), Similarity Threshold (0.85), Maximum Duration, Ignore Black; outputs Check Result + per-segment locators + Average Similarity; near-identical decisions must tolerate encoding ("pixels are very often not exactly identical in freeze frames, e.g. due to encoding after freeze"). | The broadcast freeze-check parameter set and defaults; segment-based freeze reporting. |
| `ebu-qc-0016b-constant-colour-frames.md` | EBU.IO/QC 0016B v3.0 (Andrew Dunne, BBC): constant-colour/black check — Minimum Duration 3 frames, Minimum Area 90%, Colour To Check #000000, Colour Tolerance 10.5%; causes = "software errors in the production cycle (e.g. within GOP-based file structures, SDI failure, splicing errors, and unlinked content in NLEs)". | The four-way black/constant-colour definition (duration × area × colour × tolerance); the production-error causes. |
| `ebu-qc-0272b-black-frames-report.md` | EBU.IO/QC 0272B v1.0 (Frans DE JONG, EBU): Report item, no inputs, reports "Black Frames Segment" locators; aliases = splice points, commercial black, slate black, black leader, black tail, sponsor black; "Black frames are required for various broadcaster requirements"; unexpected black → see 0016B. | The intentional-vs-unexpected black taxonomy ("defect or planned break?"). |

### Part 2 — frame statistics and forensic analysis

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `ntia-dropped-frame-nr-rr-metric.md` | NTIA TM-09-456 (Stephen Wolf, Oct 2008): NR+RR dropped-frame metric from the TI² (motion-energy) waveform — drops vs one-frame dips, FDF = sum(drops OR dips)/(N−3); a decoder responds to packet loss by momentarily freezing "the video by repeating the last good video frame"; classification has "an element of subjective perception", resolved by frame-by-frame playback. | No-reference dropped/repeated-frame detection and a per-clip defect rate. |
| `wang-farid-double-compression-duplication.md` | Wang & Farid (ACM MM&Sec 2006 / 2007): first double-quantization (recompression-evidence) and frame-duplication detectors; the 2007 duplication method was "unable to detect the frame duplication forgeries in the static scenes and in case of postprocessing attacks such as adding noise on the duplicated frames". | The founding correlation/double-compression principles and their documented failure modes. |
| `swgde-best-practices-digital-video-authentication.md` | SWGDE 23-V-001: forensic video authentication framework — Double Compression Analysis, correlation/pixel analysis, frame-timing analysis (ref 19-V-005.1.1), anchored in the Wang & Farid science. | The forensic categories for proving a render un-tampered; frame-timing as its own analysis axis. |
| `multimedia-forensics-chapter-frame-deletion-duplication.md` | Multimedia Forensics (Springer 2022, Open Access), Ch. 13 (Long, Basharat, Hoogs, pp. 333-362): deep-learning frame deletion (16-frame clip '+'/'-' outputs, confidence via peak detection + scale term) and duplication (coarse-to-fine; I3D + optical flow variant). | The modern localise-then-score design for deletion/duplication detection. |

### Part 3 — learned detection and quality metrics

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `kitware-c3d-frame-drop-detection.md` | Long, Smith, Basharat, Hoogs (CVPR 2017 Workshops, Kitware): C3D adapted for frame-drop detection — "consecutive frames are deleted to omit content from the original video"; a refined video-level confidence score; single-shot scope "to avoid the confusion between frame drops and shot breaks". | No-reference learned frame-drop detection; the drop-vs-shot-break ambiguity. |
| `rapique-ugc-vqa.md` | RAPIQUE (arXiv 2101.10955, IEEE OJSP 2021; Tu, Yu, Wang, Birkbeck, Adsumilli, Bovik): no-reference UGC video quality combining scene-statistics features + deep convolutional features — "the first general and efficient spatial and temporal (space-time) bandpass statistics model"; SOTA-comparable at orders-of-magnitude faster runtime. | A fast learned overall-quality verdict for finished UGC output. |
| `brisque-nr-iqa.md` | BRISQUE (IEEE TIP 21(12):4695-4708, 2012): distortion-generic no-reference spatial-domain model — "does not compute distortion-specific features, such as ringing, blur, or blocking, but instead uses scene statistics of locally normalized luminance coefficients". | The NSS lineage behind RAPIQUE; generic per-frame degradation scoring. |

### Part 4 — documented systems and thresholds

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `comskip-black-frame-commercial-detection.md` | ComSkip (open source): commercial detection via black frames — "A frame is a candidate black frame when the average of the brightness of its pixels if below max_avg_brightness" (default 20), max_brightness 60, non_uniformity 1000, max_volume 1000; Black Frame List output; single-pixel vs multi-pixel exclusion so a logo pixel does not un-black a frame. | A deployed threshold set for commercial-black detection; logo/watermark exclusion practice. |
| `autoqc-brightness-black-freeze-thresholds.md` | Auto QC (autoqc.app, commercial, unversioned): up to seven individually-tunable checks — black = average brightness below 10/255 (range 2-30), frames "flagged as underexposed or blacked out"; white 245/255; minimum duration 0.5 s (1 frame-5 s); bad-edit gap 5 frames (1-15); EBU QC API: detection is set "by the Minimum Duration and Minimum Area input parameters". | A commercial tool's operating-point defaults; duration×area detection semantics. |

## Technical quality metrics (Gap 18)

What the named sources say about objective quality metrics for rendered video —
which established metrics exist (PSNR, SSIM, MS-SSIM, VIF, VMAF) with their
strengths, weaknesses and when to use each; full-reference vs no-reference
application in automated pipelines; named tools/libraries runnable as automated
checks; and research on quality drops from transcoding, resizing and
compositing in edited video. This extends Gap 15 (output-file validation) from
"structural validity" (decodes, frame counts, hashes) to "perceptual quality":
a numeric verdict on how good the render is. Four sub-groups match the four
research asks, no ranking. Reliability: each material carries a **Reliability
tag** in its header (HIGH / MEDIUM / LOW with a reason line), matching the
pattern of the other gaps.

### Part 1 — established metrics: strengths, weaknesses, when to use each

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `ssim-structural-similarity.md` | SSIM (Wang, Bovik, Sheikh & Simoncelli, IEEE TIP 13(4):600-612, Apr 2004): "The SSIM index can be viewed as a quality measure of one of the images being compared, provided the other image is regarded as of perfect quality"; luminance/contrast/structure; free reference implementation. | The canonical perceptual-but-full-reference baseline; the official definition. |
| `msssim-multiscale-structural-similarity.md` | MS-SSIM (Wang, Simoncelli & Bovik, Asilomar 2003): "supplies more flexibility than previous single-scale methods in incorporating the variations of viewing conditions"; multiscale weights [0.0448, 0.2856, 0.3001, 0.2363, 0.1333]; the metric MSU ranks second after VMAF. | The "use MS-SSIM over SSIM when you can" recommendation and scale-weight spec. |
| `vif-visual-information-fidelity.md` | VIF (Sheikh & Bovik, IEEE TIP 15(2):430-444, Feb 2006): full-reference information-theoretic quality; "core picture quality prediction engine used to quality-assess all encodes streamed globally by Netflix" (Classic Paper Award footnote). | The information-theoretic metric; VMAF's most important elementary feature. |
| `netflix-vmaf-techblog.md` | VMAF origin (Netflix TechBlog, Jun 6 2016): "Although researchers and engineers… are well-aware that PSNR does not consistently reflect human perception, it remains the de facto standard"; PSNR 35 dB ↔ DMOS 10-100; SVM fusion of VIF+DLM+motion; trained on the 34-clip NFLX dataset; VMAF "integrated into our encoding pipeline… automated QC". | Why the metric hierarchy exists; the concrete PSNR-failure numbers; the cross-title comparability caveat. |
| `msu-codec-metric-comparison.md` | MSU codec comparison (arXiv 2107.10220): "VMAF showed better correlation than PSNR, SSIM, MS-SSIM and VIF"; "metrics correlate much better in SD range rather than in HD range"; VMAF variations first, VMAF NEG and MS-SSIM next. | Independent confirmation that VMAF is the strongest compressor-quality predictor — with the SD/HD caveat. |

### Part 2 — full-reference vs no-reference application in automated pipelines

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `vqeg-frtv2.md` | VQEG FR-TV2 (ITU-T SG09 Contribution 60, 2003-09-18): "Final report… on the validation of objective models of video quality assessment, phase II (FR-TV2)" — the validation campaign behind ITU-R BT.1683 / ITU-T J.144. | The standards-validated precedent for trusting FR models at all. |
| `ntia-vqm.md` | NTIA IVQM/VQM (HB-06-434a/09-434b, Pinson & Wolf): FR/RR models; General Model standardized identically in ANSI T1.801.03-2003, ITU-R BT.1683, ITU-T J.144; VQM 0-1 scale; "although intended for in-service deployment, these metrics are being used as lab tools, out-of-service"; VQM-VFD = the state-of-the-art FR family VMAF is compared against. | The standards-embedded FR/RR practice; VQM as the pre-VMAF FR family. |
| `niqe.md` | NIQE (Mittal, Soundararajan & Bovik, IEEE SPL 20(3):209-212, 2013): "completely blind" no-reference — deviations from natural-image statistics, "without training on human-rated distorted images"; matches trained NR models without any reference. | The no-reference verdict for files with no trusted master (external deliveries). |

### Part 3 — tools/libraries runnable as automated checks

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `ffmpeg-quality-filters.md` | FFmpeg's own filters: psnr "Obtain the average, maximum and minimum PSNR… between two input videos"; ssim, vif, msad, libvmaf; `stats_file '-'` streams per-frame values to stdout. | Running metrics with no extra installs; per-frame series into a log pipeline. |
| `video-dev-vmaf-psnr-tutorial.md` | Fraunhofer Video-Dev (Silhavy, 2019): one FFmpeg command computes VMAF+PSNR with JSON; preconditions — "the source video and the encoded video need to have the same resolution", metrics "work on a frame basis", an encoder's extra leading black frame "can falsify the results"; same scaler flags for both inputs. | The copy-paste metric command and its preconditions as a test checklist. |
| `ffmpeg-quality-metrics-slhck.md` | slhck/ffmpeg-quality-metrics (MIT, v3.11.4): PSNR/SSIM/VIF/MSAD/VMAF via FFmpeg; auto-scales distorted to reference; "neither input is re-encoded"; per-frame + global min/max/avg/stddev in JSON/CSV; VMAF v1 model table by viewing scenario (1080p 3H, phone 5H, 4K 1.5H/3H, HFR); CAMBI and `--vmaf-10bit` for banding. | The ready-made wrapper for an automated quality battery; VMAF v1 selection. |
| `netflix-vmaf-github-libvmaf.md` | netflix/vmaf: "VMAF is an Emmy-winning perceptual video quality assessment algorithm developed by Netflix"; libvmaf also implements PSNR, PSNR-HVS, SSIM, MS-SSIM, CIEDE2000; FFmpeg doc — `PTS-STARTPTS` "is crucial if… you cut your video out of a long video stream" because filters "synchronize based on timestamps instead of frames". | The PTS-alignment bug source after cuts; one library for the whole metric family. |
| `piq-pytorch-image-quality.md` | piq (PyPI, PyTorch): "Measures and metrics for image2image tasks"; FR and NR metrics; functional and class interfaces, "any metric can be used as a loss function". | Metric battery inside a PyTorch pipeline; metrics as optimization targets. |
| `scikit-image-metrics.md` | scikit-image `skimage.metrics`: `peak_signal_noise_ratio` ("Compute the peak signal to noise ratio (PSNR) for an image") and `structural_similarity` ("Compute the mean structural similarity index between two images"); project guidance — "the mean squared error (MSE)–while simple to implement–is not highly indicative of perceived similarity". | Zero-footprint PSNR/SSIM on decoded frames for scripted checks; the MSE caveat quote. |

### Part 4 — quality drops from transcoding / resizing / compositing (edited-video research)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `hevc-transcoding-quality-loss.md` | Grajek et al. (arXiv 1702.07548): quantitative "video quality losses in the homogenous HEVC video transcoder" via CPDT — "quality degradation between transcoded video and the video that would be result of direct compression of the original video at the same bitrate"; loss depends on bitrate change. | The evidence that re-encoding from an encoded master costs quality vs encoding from the original. |
| `aim2024-sr-qa-challenge.md` | AIM 2024 SR challenge (arXiv 2410.04225): "the classical PSNR and SSIM methods, despite wide use in SR research papers, are unfit for accurately estimating SR quality." | Why pixel-matching metrics mislead on resolution-changing (upscale) operations. |
| `erqa-sr-quality.md` | ERQA (arXiv 2110.09992): video-SR dataset + edge-restoration metric; VMAF and MS-SSIM — near-best on compression per MSU — perform poorly on super-resolution content. | Operation-dependent metric choice (compression vs upscaling); edge restoration as a quality axis. |
| `vmafba-banding.md` | VMAFBA (arXiv 2202.11038): banding-aware metric combining VMAF with CAMBI — "makes the quality prediction more sensitive to banding artifacts"; CAMBI already runnable via libvmaf v1 models / FFmpeg `--vmaf-features cambi`. | Catching banding in gradients/dark scenes; artifact-class-aware metric extension. |

## Perceptual review / QC stage (Gap 21)

What the named sources say about the review/QC stage that sits between a
finished assembly and delivery — the "quality check before the edit ships"
step that production pipelines reserve (Tier 4 output review). Four sub-groups
match the four research asks, no ranking: (a) the professional review/QC
stage structure — where the stage sits, in what order checks run, how
pass/fail/needs-fix verdicts are made and how rejected work is routed back for
correction; (b) AI/ML end-to-end review that fuses multiple defect signals
(visual, audio, technical) into a single verdict and report; (c) named
systems and frameworks that orchestrate many individual quality checks into
one coherent review pipeline — in video and adjacent domains (e.g. software
QA); (d) sampling strategy — checking cut points, transitions and change
regions preferentially over exhaustive whole-file review. This extends Gap 15
(structural validity), Gap 17 (audio), Gap 18 (metrics), Gap 19 (visual
defects) from individual checks to a review *stage* with a verdict, and
prepares the direction Gap 22/23 (DIRECT content validator, vision-tool
wiring) will build on. Reliability: each material carries a **Reliability
tag** in its header (HIGH / MEDIUM / LOW with a reason line), matching the
pattern of the other gaps. New materials continue at M-206 (the self-labeled
orphan files M-199..M-205 — subjective-test/vision-tool candidates — are not
included here; they await the user's KB redo).

### Part 1 — the review/QC stage: position, order of checks, verdicts, routing

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `tektronix-scott-qc-workflows.md` | Tektronix engineer Andrew Scott (Broadcast Bridge, 2017) on QC in file-based workflows: QC is a distinct process step between finishing and delivery; "Typically, the earlier issues are found, the lower the cost to resolve them"; human operators "barely have time to spot check files, viewing only a few minutes at the start, middle, and end of a program" and thresholds vary "depending on the personal opinions of the individual operators"; automated QC "can decode and check each frame of video faster than normal playback speed" and run 24×7 with "consistent objective results"; the recommended blend = automation finds defects, humans fix them (operators "spend more time fixing problems than trying to find them"); the receiver-defined delivery specification is the acceptance contract. | Naming and positioning the review stage; why a blended automated+manual gate beats either alone. |
| `google-movies-tv-qc-standards.md` | Google Movies & TV partner QC (official support docs): "After a movie or TV episode has passed through the ingestion process, there's one last check before it can go live: quality control"; named statuses FAILED / REJECTED plus a non-critical rejection class; per-stream issue taxonomy (Artwork, Audio, Metadata, Timed text, Video) with named codes and descriptions, several mapping to framework detectors (DROPPED-FRAMES, MACROBLOCKING, HITS, COMMERCIAL-BLACKS, SYNC-OFFSET, JUDDER, "Unnatural or unintended cut or fade to black"); remediation is a loop — "work with them on re-delivering the corrected files"; appeal channel exists; "Don't convert SD content to HD" as a content-quality rule. | A real platform's gate vocabulary (statuses, issue codes) and its re-delivery loop. |

### Part 2 — AI/ML end-to-end review: many signals, one verdict

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `itu-t-p1203-integral-quality-modules.md` | ITU-T P.1203 (approved 2017-10-29, In force) — the standards-body precedent for fusing per-second audio and video quality signals plus event flags (stalling, initial loading delay) into one "estimate of integral quality"; modular structure (P.1203.1 video, P.1203.2 audio, P.1203.3 integration); reference implementation github.com/itu-p1203 emits per-second scores + an overall audiovisual integrated score. | The two-tier design: independent per-signal estimators first, integration stage second. |
| `cover-comprehensive-video-quality-evaluator.md` | COVER (CVPRW 2024): three parallel quality branches — Swin Transformer (technical artifacts), ConvNet (aesthetic), CLIP (semantic) — fused via cross-gating + weighted sum into one score, with "a diagnosable quality report" explaining the verdict from the three pillars; >96 fps at 1080p (3× realtime). | An ML review that is both fused (one verdict) and decomposable (why). |

### Part 3 — systems/frameworks orchestrating many checks into one pipeline

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `ebu-tech-3363-qc-test-definitions.md` | EBU Tech 3363 (Tech 3000 series, 11 Sep 2014) / QC.EBU.IO: "a large collection of QC checks that can be applied to file-based audiovisual content" (visual test patterns, loudness compliance, colour gamut verification, photosensitive-pattern detection); the collection is a catalogue of hundreds of named QC Test Items with parameters and examples, groupable into Templates; "A public API is available for automated access"; open data model — XML Schema + class model for QC Reports, QC Profiles, QC Item Definitions (github.com/ebu/qc). | The checklist-as-configuration pattern: named checks + templates + machine-readable report schema. |
| `twelvelabs-qc-node.md` | TwelveLabs (2026) on AI-video QC (vendor blog, MEDIUM): "QC decomposes into a small taxonomy of checks, each with a crisp, automatable answer" (five composable checks incl. Brief-match and AV-defect audit); the QC layer returns "a machine-readable verdict with timestamped defects" — "JSON in, JSON out" so the verdict drives automation (route, re-roll, trim, approve); warning: "A verdict that says 'FAIL' tells you to throw away the whole generation" when a clip is rarely uniformly bad. | The small-taxonomy + machine-readable verdict contract; punish the defect, not the clip. |
| `sonarqube-quality-gates.md` | SonarQube quality gates (adjacent domain — software QA): "a quality gate is a set of conditions, each condition being a metric, a comparison operator, and an error value"; answers "Is my project ready for release?" as a simple pass/fail; wired into the pipeline — "if the quality gate fails, the CI pipeline fails, and the release is blocked"; pull-request decoration can block merge; conditions evaluated on the new-code period with a 20-new-lines fudge factor. | The release-gate pattern: named conditions → one verdict → block delivery. |

### Part 4 — sampling strategy for review

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `fast-vqa-fragment-sampling.md` | FAST-VQA (ECCV 2022): naive downscale/crop for efficient review "obviously corrupt quality-related information (e.g., blocking and blurring)"; Grid Mini-patch Sampling keeps raw-resolution patches + uniform-grid mini-patches for global context, fragments related by multi-head attention; ≈10% accuracy gain, 99.5% FLOPs cut at 1080p. | Sample at native resolution over downscaling; grid coverage + where-it-matters attention. |
| `learning-where-to-cut-huang.md` | Huang et al. (ICCVW 2021): "strong agreement between human participants regarding both good and bad cut moments" (user study); a self-supervised contrastive 3D ResNet over edited videos learns to "predict good regions to cut"; a second user study shows model-chosen clips "preferred over a number of baselines". | Cut/transition moments as the high-signal frames; cut quality as a learnable, consensus-based judgment. |
| `pinson-sequence-selection-vpqm2013.md` | Pinson et al. (NTIA/ITS, VPQM 2013): "Scene selection has a strong impact on the outcome of video quality experiments"; choose a variety of scenes "carefully selected and balanced" with a mix of spatial detail and motion, spanning "a wide range of coding difficulty"; perform final scene selection "on the device under test". |

## MLLM content validator (Gap 22)

What the named sources say about building the "Quality Assessment Specialist" — the
DIRECT-style MLLM validator that reviews a proposed edit plan / rendered segment
against the user's intent and returns a structured verdict (defect + location) that
feeds back into the editing pipeline. Five sub-groups match the five research asks,
no ranking: (a) structured verdict prompting — how to prompt a judge LLM/LMM to
return parseable, level-based verdicts with rationale; (b) judge bias and
mitigations — documented biases (position / knowledge / format / style / verbosity)
and the debiasing strategies that fix them; (c) judge reliability surveys and
meta-evaluation; (d) open implementations, evaluator frameworks and critic loops —
runnable open-source judges and frameworks, incl. the DIRECT reference
implementation itself (direct-claw) and the CutClaw validate-before-render gate;
(e) failure modes — how video-LLM evaluators hallucinate, how agentic evaluation
metrics guard against that, and what dimensions long-form video evaluation needs.
This extends Gap 21 (perceptual review stage) from a fixed QC gate toward an
LLM-judged content review and is the research half of Gap 22 (the DIRECT content
validator direction; the DIRECT paper itself is stored as direct-paper.md — the
Gap 22 materials below are the supporting judge/verdict reliability sources).
Reliability: each material carries a **Reliability tag** in its header (HIGH /
MEDIUM / LOW with a reason line), matching the pattern of the other gaps (the
DirectORB-CI.md or related spec deltas record the gap reason). New materials
continue at M-216 (the self-labeled orphan files M-199..M-205 — subjective-test /
vision-tool candidates — are not included here; they await the user's KB redo).

### Part 1 — structured verdict prompting

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `q-align-discrete-text-levels.md` | Q-Align (arXiv 2312.17090): teach LMMs to score with discrete text-defined rating levels instead of scores; SOTA on image quality / image aesthetics / video quality; OneAlign unifies the three tasks; "the advantage of the discrete-level-based syllabus over direct-score-based variants". | The verdict output format: named levels, not 1-100 regression; a ready video-quality scorer. |
| `g-eval-cot-form-filling.md` | G-Eval (arXiv 2303.16634, EMNLP 2023): LLM writes chain-of-thought evaluation first then fills a form — Spearman 0.514 with humans on summarization, beating all prior methods; flags "the potential issue of LLM-based evaluators having a bias towards the LLM-generated texts". | The critique-then-verdict prompt shape; the self-enhancement bias warning. |
| `prometheus-rubric-evaluator.md` | Prometheus (arXiv 2310.08491, ICLR 2024): open 13B evaluator "on par with GPT-4's evaluation capabilities when the appropriate reference materials (reference answer, score rubric) are accompanied"; Feedback Collection = 1K rubrics / 20K instructions / 100K responses; Pearson 0.897 vs 0.882 (GPT-4), 0.392 (ChatGPT). | Rubric + reference conditioning for a verdict; the Feedback-then-score output pattern. |
| `videojudge-video-understanding-judge.md` | VideoJudge (arXiv 2509.21451): 3B/7B MLLM judges for video understanding trained by generator-evaluator bootstrapping; beats Qwen2.5-VL 32B/72B on 3 of 4 meta-eval benchmarks; "providing video inputs is crucial for evaluation" — LLM-only judges and long CoT do not compensate. | Why the validator must see actual video/frames; the self-filtering training recipe. |

### Part 2 — judge bias and mitigation strategies

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `judgelm-judge-bias-mitigation.md` | JudgeLM (arXiv 2310.17631, ICLR 2025): fine-tuned 7B/13B/33B judges; the key biases named = position, knowledge, format; mitigations = swap augmentation, reference support, reference drop; >90% agreement with teacher judge; 5K samples in 3 min on 8 A100s. | The bias vocabulary and its concrete fixes; cheap fine-tuned judging. |
| `judging-the-judges-debiasing.md` | Judging the Judges (arXiv 2604.23178, TMLR 2026): nine debiasing strategies × five judges; "style bias is the dominant bias (0.10-0.76… favoring markdown over plain prose)"; verbosity bias heterogeneous by model; headline = mid-tier Gemini 2.5 Flash + Combined Budget (71.0%, κ=0.549, ~$0.001/eval) beats frontier Claude Sonnet 4 (69.5%, ~$0.015), ~15× cheaper. | The empirical debiasing comparison; mid-tier + debiasing over frontier; presentation-format controls. |

### Part 3 — judge reliability surveys and meta-evaluation

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `llm-as-a-judge-survey.md` | Survey on LLM-as-a-Judge (arXiv 2411.15594): the reliability playbook — "improving consistency, mitigating biases, and adapting to diverse assessment scenarios" — plus methodologies and a benchmark for evaluating the judges themselves. | The umbrella design framework for a trustworthy validator; judging-the-judge methodology. |

### Part 4 — open implementations, evaluator frameworks and critic loops

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `evaluation-agent-open-evaluator.md` | Evaluation Agent (arXiv 2412.09645, ACL 2025): human-like dynamic multi-round few-sample evaluation; ~10% of normal time; explainable verdicts + performance trends; fully open-sourced. | A runnable open evaluator; the multi-round few-sample review pattern. |
| `tdve-assessor-video-editing-qa.md` | TDVE-Assessor (arXiv 2505.19535): the closest published assessor to the framework's own task — TDVE-DB (3,857 edited videos, 12 models, 8 categories, 173,565 human ratings) scored on three dimensions: edited video quality, editing alignment, structural consistency; unified LMM with spatial + temporal features. | The three-dimension editing rubric; a ready human-rated regression corpus for validator calibration. |
| `vqascore-alignment-metric.md` | VQAScore (arXiv 2404.01291, ECCV 2024): score alignment as the probability of "Yes" to "Does this figure show '{text}'?"; beats CLIPScore; works for text-to-video and 3D; GenAI-Bench (1,600 prompts, 15,000+ human ratings). | A cheap deterministic alignment probe inside the validator; pip-installable. |
| `tarsier2-video-description.md` | Tarsier2 (arXiv 2501.07888, ByteDance Seed): open 7B LVLM for detailed video description — three upgrades (40M pairs, temporal alignment, DPO); +8.6% human s2s over GPT-4o; surpasses GPT-4o and improves Gemini 1.5 Pro on DREAM-1K. | The "parser" front end that feeds a judge; description quality ceiling. |
| `audirector-critic-loop-audio.md` | AuDirector (arXiv 2605.11866): multi-agent self-reflective closed-loop audio storytelling — identity-aware pre-production → collaborative synthesis and correction → human-guided interactive refinement; critic-agent iterative auditing loop. | Cross-modal evidence for the produce→audit→feedback loop; per-segment (not end-only) auditing. |
| `dream-agentic-evaluation.md` | DREAM (ACL 2026 Long, 2026.acl-long.448): agentic metrics — evaluators must exercise the same capabilities as the system they judge (capability parity); temporally aware coverage, grounded verification, systematic reasoning probes; names the "Mirage of Synthesis" failure (rewarding fluent but ungrounded outputs). | Why the validator needs tools (frame probes), not just text; the synthesis-mirage guard. |
| `directorbench-multi-agent-eval.md` | DirectorBench (arXiv 2605.30090): personalized multi-agent diagnostic evaluation for long-form video — 80 metadata entries, 7 user profiles, 40 checkpoint criteria; five dimensions (script, visual, audio, cross-modal, stability); bottleneck localization; transition quality is the weak point (0.256 avg, 0.356 best). | Diagnostic per-dimension verdicts; user-profile-aware judging; expect transitions to fail. |
| `direct-claw-implementation.md` | DIRECT-Claw (github.com/AK-DREAM/DIRECT-Claw, MIT): the DIRECT reference implementation — Screenwriter / Director / Editor tiers; the validator "detects editing failures caused by rigid constraints and prompts query adjustment"; Qwen3-VL-8B backend; OpenCLIP/RAFT/U-2-Net/FFmpeg/PySceneDetect. | The runnable validator loop (paper = direct-paper.md); the concrete open stack to diff against. |
| `cutclaw-validate-before-render.md` | CutClaw (github.com/GVCLab/CutClaw, arXiv 2603.29664): multi-agent hours-long-footage editing — deconstruct → shot_plan → shot_point → validate final quality before rendering; Screenwriter + Editor + Reviewer loop; LiteLLM-plugin model choices; 2 fps analysis sampling. | Where the validator gate sits (before costly render); the 2 fps feeding precedent. |

### Part 5 — evaluator failure modes

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `video-llm-hallucination-survey.md` | Distorted or Fabricated? (arXiv 2604.12944, ACL 2026 Findings): video-LLM hallucination taxonomy — dynamic distortion vs content fabrication (with subtypes); root causes = limited temporal representation + insufficient visual grounding; mitigations = motion-aware encoders + counterfactual learning. | Audit vocabulary for the validator's own failures; why temporal signals must be supplied, not assumed. | The anti-bias rule for choosing what gets reviewed/measured at all. |

## Vision tool wiring (Gap 23)

What the named sources say about building the framework's *vision tool* — the
capability that lets any agent (validator, planner, probe, QC) actually *see*
video content: sampled frames and transcripts plus a question, and get back a
structured verdict with evidence. Four sub-groups match the four research asks,
no ranking: (a) **interface design** — how a video-understanding tool is
shaped: in = video path + time-range qualifiers, out = structured metadata and
evidence (typed JSON, base64 frames, verdicts); (b) **chunking/segmentation** —
how videos over ~10 minutes / ~100 MB are broken into processable windows
under real context ceilings, and the sampling rates that feed them; (c)
**sharing one tool across agents** — the infrastructure pattern (MCP host-
client-server, function/agent-tool wrapping, graph-node tool state) that makes
one vision tool reachable by every agent in the framework; (d) **VLM-as-tool
systems and evaluation** — published systems (VideoAgent lineage, MoReVQA,
Vript, LensWalk, GroundVQA) that orchestrate VLMs as tools to answer grounded
questions, plus the benchmarks that bound how much an agent can actually
"understand" video. This gives Gap 22's DIRECT validator (M-216+) and Gap 21's
review stage the seeing instrument they depend on, and supplies the concrete
"extract-then-analyze" interface for the vision tool direction. Reliability:
each material carries a **Reliability tag** in its header (HIGH / MEDIUM-HIGH /
MEDIUM with a reason line), matching the pattern of the other gaps; the
Gemini-video-understanding-agentic-2026 material updates the earlier Gap 16
material gemini-video-understanding-1fps.md (cross-referenced in its header).
New materials continue at M-233 (the self-labeled orphan files M-199..M-205 —
subjective-test/vision-tool candidates — are not included here; they await the
user's KB redo). The KB now holds M-1..M-254 (261 files) after this gap.

### Part 1 — interface design: in = path + time-range, out = metadata + evidence

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `vmram95-mcp-video.md` | MCP server (VMRam95): `get_video_info(path)` → duration/resolution/fps/codecs/has_audio JSON; `extract_frames(path, interval, max_frames, quality, width, start_time, end_time)` → metadata + base64 JPEG frames. MEDIUM-HIGH. | The canonical schema — "input video path + timestamp range + parameters → structured description + machine-readable frames". |
| `kitdevua-video-vision-mcp.md` | MCP server that turns any video into sampled frames + audio transcript, or native Gemini whole-video analysis when a key is configured; motivation: "Claude can't watch video natively". MEDIUM. | The two-tier tool: local pre-digest (frames+transcript) vs VLM-native analysis under one tool name. |
| `video-creator-ffmpeg-mcp.md` | Popular ffmpeg MCP server (146★): find_video_path, get_video_info, clip_video(start/end/duration), concat_videos, overlay_video(bg+overlay+dx/dy), scale_video, extract_frames(fps interval, format, total_frames). MEDIUM-HIGH. | A complete edit-capable tool surface; sampling-controlled frame extraction. |
| `noahworkman-mcp-ffmpeg.md` | MCP server (MIT) that returns typed JSON instead of raw CLI output — "metadata, validation results, and actionable diagnostics"; render-ready validation, keyframe search, reencode_h264+faststart, resample_audio 48kHz; never overwrites input; kill escalation. MEDIUM-HIGH. | The QC-grade tool return contract; validate-before-render inside the tools. |
| `gamhoi-mcp-ffmpeg-tools.md` | MCP server with execute_ffmpeg, execute_ffprobe, get_screenshot (capture a frame at a given time). MEDIUM. | The cheap "show me the frame at this timecode" primitive; the generic→typed→semantic tool gradation. |
| `mcp-ffmpeg-ecosystem.md` | Survey of the saturating ffmpeg-MCP field: video-dev/ffmpeg-mcp-comp (18 commands incl. progress check, bitrate info, speed/skip), misbahsy video-audio-mcp (audio/frame extraction as results), bitscorp mcp-ffmpeg (verify/inspect/modify), PyPI mcp-ffmpeg. MEDIUM. | The transport is a solved, repeatedly-built pattern — adopt a server, put the methodology on top. |

### Part 2 — chunking/segmentation under real context ceilings

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `gemini-video-understanding-agentic-2026.md` | Gemini API (2026): File API stores at 1 FPS, audio 1 Kbps mono; 1M context ≈ 1 h default / 3 h low-res media resolution; `media_resolution` granular control; File API 20 GB / 2 GB free, for 100 MB+ / 10 min+; agentic video understanding on Gemini 3.x Flash — "dynamically explores the video timeline … adaptively adjusting frame rates and resolution on the fly based on the prompt". HIGH. | The provider caps that define where segmentation must happen; the 2026 "let the model explore" option before building our own chunking. |
| `deep-video-discovery-clip-database.md` | Deep Video Discovery (NeurIPS 2025): segmented-clip database with metadata + GPT-4.1 captions; 3-tier tool ladder — Global Browse / Clip Search / Frame Inspect — driven by an o3 reasoner; LVBench 74.2% / 76.0% with transcripts. HIGH. | The tiered search ladder: browse → search → inspect a specific frame. |
| `agentic-video-intelligence-avi.md` | AVI (arXiv 2511.14446): 5-second clips at 2 fps 720p captioned by Qwen3-VL-8B; Qwen3-32B orchestrator; entity graphs; fallback-progressive answers (oracle→heuristic). MEDIUM-HIGH. | The open-stack chunking recipe (clip length, fps, captioning model) and progressive-answer fallback. |
| `avp-active-video-perception.md` | AVP (arXiv 2512.05774): evidence-seeking plan-observe-reflect; selects evidence-rich windows for long-video QA; +5.7% accuracy at 18.4% of inference time and 12.4% of tokens. HIGH. | Investigate-the-question-first windowing; time- and token-budget evidence. |
| `egagent-entity-scene-graph.md` | EGAgent: planning agent + retriever tools over three sources — visual search embeddings at 1 FPS, audio transcript search, entity scene graph (nodes = people/places/objects, edges = uses/talks-to/…) — plus an Analyzer and a VQA agent; Gemini 2.5 Pro second only to native 256-frame Gemini. MEDIUM. | Multi-source retrieval (video + audio + entity graph) for very long footage; the tool-based ceiling point. |
| `videodeepresearch-text-lrm-toolkit.md` | VideoDeepResearch (arXiv 2506.10821): text-only reasoning model + modular multimodal toolkit (retrievers + perceivers); tools are "readily available in practice"; +9.6% / +6.6% / +3.9% over prior SOTA on MLVU / LVBench / LongVideoBench. MEDIUM-HIGH. | Proof a text planner + vision tools beats MLLM baselines; retrievers vs perceivers split. |

### Part 3 — sharing one tool across agents (infrastructure)

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `mcp-tools-architecture.md` | MCP architecture: host creates one client per server; servers expose tools (AI actions), resources, prompts; JSON-RPC; discovery via `tools/list`, invocation via `tools/call`; tool responses = "an array of content objects" (rich, multi-format); local STDIO servers serve one client, remote Streamable HTTP servers serve many. HIGH. | The one-registration-many-agents transport; legal multi-format tool returns (text + base64 + JSON). |
| `openai-agents-sdk-tools.md` | OpenAI Agents SDK: FunctionTool wraps any Python function as a tool (auto schema + Pydantic validation); agents-as-tools ("a manager should stay in control and call specialists as bounded capabilities") vs handoffs; MCP integration; guardrails; deferred ToolSearchTool. MEDIUM-HIGH. | The manager-stays-in-control wiring for a vision specialist; zero-ceremony function tools. |
| `langgraph-toolnode-shared-tools.md` | LangGraph ToolNode: tools run as graph nodes reachable by any subgraph via tools_condition; InjectedState / InjectedStore share graph state and persistent store into tools without the model passing them; ValidationNode checks args against schemas; direct `[{name, args}]` calls allow programmatic invocation. MEDIUM-HIGH. | Framework-agnostic state sharing (project path from state, agent passes only range+question); deterministic tool calls. |
| `crewai-tools-docs.md` | CrewAI: a tool is "a skill or function that agents can utilize"; defined once (name + description + function), available to any agent that declares it. MEDIUM. | The minimal name+description+function tool anatomy that works regardless of runtime. |

### Part 4 — VLM-as-tool systems and evaluation

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `videoagent2-uncertainty-cot.md` | VideoAgent2 (arXiv 2504.04471): multi-round querying + uncertainty-aware chain-of-thought; treats tools as noisy; +13.1% over VideoAgent and gains on long-video tasks; extends VideoAgent (ECCV 2024, stored as videoagent-long-video-understanding.md). HIGH. | The uncertainty-gated query loop; the VideoAgent→2 lineage (the answer to "how do these systems reason"). |
| `morevqa-modular-reasoning.md` | MoReVQA (CVPR 2024): "modular reasoning networks" — PaLM-2 writes a program that calls 5B PALI-3 modules (event parsing, grounding, reasoning) for long-video QA. HIGH. | The program-calling-VLMs decomposition; interpretable call structure. |
| `vript-video-is-worth-thousands.md` | Vript (NeurIPS 2024 D&B): Vriptor captioning tool — 12K videos / 420K clips, ~145-word dense clip captions; Vript-HAL hallucination benchmark shows assembled (caption-based) video understanding trails native end-to-end understanding. MEDIUM-HIGH. | The captioning-tool pattern and its cost: caption-assembly hallucination. |
| `lenswalk-reason-scheduled-observation.md` | LensWalk (CVPR 2026): a reasoner gathers evidence by scheduling parameterized observations — deciding *where*, *when*, and *what* to look, in a potentially infinite video; better evidence selection and cross-domain grounding. MEDIUM. | Observation-as-a-tool (parameterized look calls) for instrumented/long footage. |
| `groundvqa-temporal-grounding.md` | GroundVQA (arXiv 2312.06505): temporal grounding + QA answered jointly on Ego4D-style long egocentric video; model finds the evidence segment and answers concurrently (OpenQA / CloseQA / VLG tasks). MEDIUM. | The "answer + where in the video" output contract the framework's validator needs. |
| `videowebarena-benchmark.md` | VideoWebArena (ICLR 2025): agents acting on video "understand very little video content" — best model retains 13.3% of facts vs human 73.9%; watching tutorials *hurts* task completion; skill retention −5% (WebArena) / −10.3% (VisualWebArena). HIGH. | The reality check from the only behavioral benchmark: bound expectations for any vision tool. |

## Knowledge lookup trigger criteria (Gap 27)

What the named sources say about deciding *when* the agent must open a
knowledge-base material — the "knowledge-lookup necessity" trigger (Tier 6
inventory item 26). Four sub-groups match the four research asks, no ranking:
(a) **retrieval-trigger decisions** — published mechanisms that decide when a
lookup fires at all: reflection tokens (Self-RAG), confidence thresholds
(FLARE, DRAGIN), internal-state uncertainty (SeaKR), post-retrieval correction
(CRAG), perplexity-reduction filters (Toolformer), meaning-level trust signals
(Semantic Entropy), self-evaluation (Kadavath P(True)); (b) **answerability
criteria** — the ontology-engineering competency-question line (Gruninger & Fox
and its survey and operational evaluation) plus the QA world's "know when no
answer is supported and abstain" benchmarks and systems (SQuAD 2.0, SelfAware,
MIGRES) — giving "can the current layer answer?" a formal, measurable
definition; (c) **adaptive/selective retrieval** — systems that retrieve only
some of the time: entity-frequency thresholds (Mallen), complexity routers
(Adaptive-RAG), self-knowledge gates (SKR), learned cost-aware policy selection
(MBA-RAG), and the survey map of the whole zoo; (d) **trigger-pattern validity
caveats** — the bounds on trusting any trigger: the meta-critique of
self-knowledge (M-274), the impossibility theorem that calibrated models must
hallucinate (M-278), the proxy-model gating pattern (SlimPLM), and the
ask-vs-lookup boundary (MT-InfoSeek). Together this gives the future framework's
lookup gate a menu of explicit, checkable trigger patterns rather than a
judgment call. Reliability: each material carries a **Reliability tag** in its
header (HIGH / MEDIUM-HIGH / MEDIUM with a reason line), matching the pattern of
the other gaps; the preprint survey/critique items (M-273..M-276) are tagged
MEDIUM and used as organizing maps and caveat sources, not primary evidence.
New materials continue at M-255 (the self-labeled orphan files M-199..M-205 —
subjective-test/vision-tool candidates — are not included here; they await the
user's KB redo). The KB now holds M-1..M-278 (285 files) after this gap.

### Part 1 — retrieval-trigger decisions

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `self-rag-reflection.md` | Self-RAG (arXiv 2310.11511, ICLR 2024): reflection tokens — `<Retrieve>`/ISREL/ISSUP/ISUSE — the "should I retrieve?" decision is a learned, inspectable output token; critiques relevance/support/use of every retrieved step. HIGH. | The on-demand `<Retrieve>` token as the framework's lookup trigger; the four reflection criteria to adapt. |
| `flare-active-retrieval.md` | FLARE (arXiv 2305.06983): active retrieval — sentences/tokens falling below a confidence threshold are regenerated with retrieved support; question formulation for the search. HIGH. | The pure confidence-threshold trigger: a number crosses a line and the lookup fires. |
| `dragin-trigger-retrieval.md` | DRAGIN (arXiv 2403.10081, ACL 2024): real-time when-to-retrieve via the token with maximum attention weight ("information need") plus topic relevance; a fragility metric gates retrieval. MEDIUM-HIGH. | Refines the confidence family with token-level information need; query formulation decides the content. |
| `seakr-self-aware-retrieval.md` | SeaKR (arXiv 2406.19215, ACL 2025): self-aware knowledge retrieval — reads uncertainty from the model's *internal states*, not output confidence; activates retrieval only when uncertainty is high; certainty threshold stops self-correction. MEDIUM-HIGH. | The internal-state trigger; the argument that output-level confidence (FLARE/DRAGIN) is biased. |
| `crag-corrective-retrieval.md` | CRAG (arXiv 2401.15884): a lightweight retrieval evaluator grades retrieved knowledge Correct / Incorrect / Ambiguous → answer, decompose-to-knowledge, or web fallback. MEDIUM-HIGH. | The post-retrieval "was it worth it / do we trust it" gate; the ambiguity branch (ask vs lookup). |
| `toolformer-tool-calls.md` | Toolformer (arXiv 2302.04761, NeurIPS 2023): the LM emits its own tool-API tokens (calculator, search); training keeps only calls that reduce perplexity — the concrete "does the lookup help" test. HIGH. | Learning "when a lookup helps" as perplexity reduction; a checkable training-filter criterion. |
| `semantic-entropy-uncertainty.md` | Semantic entropy (arXiv 2302.09664, ICLR 2023): entropy over meaning-equivalence clusters (bidirectional entailment) of sampled answers; framed as *should we trust this answer?* — unsupervised. HIGH. | The meaning-aware "don't trust → consult" gate; string-free comparison of candidate answers. |
| `kadavath-self-evaluation.md` | "LMs (Mostly) Know What They Know" (arXiv 2207.05221, Anthropic): P(True) — the model predicts whether its own sampled answer is true; abstention policy; calibrated on average, with the "(mostly)" caveat. HIGH. | The simplest "ask the model if it knows" trigger; includes the abstain-not-answer policy. |

### Part 2 — answerability criteria

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `gruninger-fox-competency-questions.md` | Competency questions / TOVE (Gruninger & Fox 1994): the ontology must contain a necessary and sufficient set of axioms to represent and solve its competency questions — answerability as a contract, not a judgment. HIGH. | The formal definition of "can the current layer answer" against declared questions. |
| `gruninger-fox-ontology-methodology.md` | "Methodology for the Design and Evaluation of Ontologies" (Gruninger & Fox, IJCAI-95): every ontology proposal must be accompanied by formal competency questions; adequacy = provable completeness. HIGH. | The informal→formal CQ pipeline; completeness-as-acceptance gate. |
| `competency-questions-survey.md` | CQs in ontology engineering: a survey (Monfardini et al., ER 2023) — CQs are the established practice for requirements + concept discovery, applied inconsistently. MEDIUM-HIGH. | The field-survey entry point; shared vocabulary + practice warnings. |
| `squad20-abstention.md` | SQuAD 2.0 (ACL 2018): 53,775 adversarially written unanswerable questions — systems must determine when no answer is supported and abstain; 86% F1 (1.1) → 66% F1 (2.0). HIGH. | Answerability as a measurable, hard, context-relative decision; *plausible-looking* unanswerables. |
| `migres-missing-information.md` | MIGRES (arXiv 2404.14043, COLING 2025): an answerability module returns either the final answer-with-explanation or the *specific missing information* steering the next lookup; 95.6% zero-shot missing-info identification. MEDIUM-HIGH. | The "answer or here's-what's-missing" contract — the lookup trigger carries its own content. |
| `yin-selfaware-unanswerable.md` | SelfAware (Findings of ACL 2023): unanswerable questions in five categories + answerable counterparts; 20 LLMs; intrinsic but bounded self-knowledge; Know-Unknow quadrant. MEDIUM-HIGH. | The unanswerability taxonomy; measuring "does the model know it can't answer". |
| `evaluating-ontologies-competency-questions.md` | CQ-based ontology coverage evaluation (WI-IAT 2013): competency questions run as SPARQL queries — coverage pass/fail exposes concrete gaps (Ontario Salamander case). MEDIUM-HIGH. | The runnable-CQ pattern: translate a CQ into a query, run it — a failure is exactly when the lookup is necessary. |

### Part 3 — adaptive/selective retrieval

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `adaptive-rag-complexity.md` | Adaptive-RAG (arXiv 2403.14403, NAACL 2024): a T5-large classifier routes each query to no-retrieval / single-step / multi-step (IRCoT) by predicted complexity. MEDIUM-HIGH. | Retrieval effort as an explicit three-level routing decision. |
| `mallen-parametric-nonparametric.md` | Mallen et al. (Findings of ACL 2023): PopQA long-tail probing — LMs are good at popular facts, weak on the tail; retrieve non-parametric memories only when entity frequency falls below a threshold. HIGH. | The concrete threshold rule "when necessary = low-frequency entity"; cost-reduction motive. |
| `skr-self-knowledge-retrieval.md` | SKR (Findings of EMNLP 2023): a self-knowledge "know / don't know" judgment on the original query gates retrieval; query rewriting when triggered. MEDIUM-HIGH. | The binary "I know → skip, I don't → consult" gate template. |
| `mba-rag-bandit.md` | MBA-RAG (arXiv 2412.01572, COLING 2025): a multi-armed bandit picks the retrieval strategy per query with reward = accuracy − λ·cost; DistilBERT router, ~10× smaller than Adaptive-RAG's. MEDIUM-HIGH. | "Necessary" defined as accuracy-minus-cost; the lookup policy can be learned, not hand-built. |
| `adaptive-retrieval-uncertainty-zoo.md` | Adaptive RAG survey (arXiv 2412.03335): the method zoo organized as one-shot / iterative / adaptive retrieval — the map over the trigger family. MEDIUM. | The taxonomy table for the trigger-family; use as a map, not primary evidence. |

### Part 4 — trigger-pattern validity caveats

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `llms-do-not-know-unknowns.md` | "LLMs Do NOT Really Know What They Don't Know" (arXiv 2510.09033): meta-evaluation — measured self-knowledge is inflated and task-dependent; introspection alone is not a reliable gate. MEDIUM. | The designated caveat over the whole self-knowledge trigger family (M-262, M-267, M-268, M-271). |
| `kalai-vempala-calibrated-hallucinate.md` | "Calibrated Language Models Must Hallucinate" (STOC 2024): no calibrated model can be truthful on all topics — some lookups are guaranteed necessary and self-knowledge can't fully find them. MEDIUM-HIGH. | The theory that justifies keeping a KB/verification layer at all; the bound on introspection gates. |
| `slimplm-proxy-retrieval.md` | SlimPLM (arXiv 2402.12052): a small proxy model marks the critical tokens where the big model must take over — the weak-model-gates-deep-work pattern. MEDIUM. | The proxy-gating architecture analogy; mid-generation gate placement. |
| `mt-infoseek-information-seeking.md` | MT-InfoSeek (arXiv 2608.14808): k-underspecified tasks — measuring whether LLMs *ask* for missing specifications; the ask vs lookup boundary. MEDIUM. | Splitting "open the KB" from "ask the user"; abstract-level only. |

---

## Case-based reasoning (CBR) methodology — storing and reusing solved problems (agent memory / error learning)

What the named sources say about the CBR method family an editing agent can use to
learn from its own errors: the classic 4-RE cycle, knowledge containers, case-base
maintenance, and LLM-era architectures for case storage, lookup, adaptation and
retention. Compiled 2026-09-23 for the framework's planned error case bank + CBR
sub-agent direction (CBR belongs to this framework, not to shorts-studio). See the
material file's Synthesis section for the design implications drawn from it.

| Material | What it teaches | Consult for |
| --- | --- | --- |
| `case-based-reasoning-methodology.md` | The CBR method family for an agent that learns from its own errors: the 4-RE cycle (Aamodt & Plaza 1994) and RRRR survey (de Mántaras et al. 2005); Richter's four knowledge containers and their tradeoffs (Ganesan & Chakraborti 2018); case-base maintenance incl. competence-preserving deletion (Smyth & Keane 1995); the LLM-era architectures — the CBR-for-LLM-agents review (arXiv 2504.06943, incl. DS-Agent 100%/99%, dynamic few-shot, CBR-GDA, trust via "nearest case + explicit difference"), CBR-KBQA (new cases usable without retraining), OM-RAG (symptom → root-cause → fix triple case bank, 0.931 accuracy), "Keep Adaptation Simple" (implicit > explicit adaptation, ICCBR 2026), and the retention warning "Useful Memories Become Faulty" (LLM-consolidated memory degrades below no-memory baseline; keep raw verified episodes). | Designing the framework's error case bank and CBR sub-agent: case schema (problem/solution/outcome/metadata), lookup (embedding similarity + threshold τ, hybrid retrieval), adaptation (implicit, select→transform→compose), retention (utility-gated, raw episodes first-class, no auto-consolidation), and reporting (matched case + explicit difference). |
