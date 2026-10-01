# Tasks — footage-perception-materials

## 1. Capture the four Gap-1 materials into the knowledge base

- [x] 1.1 Fetch the Vidi paper (https://huggingface.co/papers/2504.15681 / arXiv
      2504.15681) and capture it as `methodology/intent/knowledge-base/vidi-multimodal.md`
      following the existing material format
- [x] 1.2 Fetch the Lemarchand aesthetic-prediction paper
      (https://avant.edu.pl/wp-content/uploads/F-Lemarchand-From-Computational-Aesthetic.pdf)
      and capture it as `methodology/intent/knowledge-base/lemarchand-aesthetic-prediction.md`
- [x] 1.3 Fetch the AURORA paper (NeurIPS 2024 Proceedings URL) and capture it as
      `methodology/intent/knowledge-base/aurora-action-reasoning-editing.md`
- [x] 1.4 Fetch the Roughcut paper
      (https://graphics.stanford.edu/papers/roughcut/files/roughcut-small.pdf) and capture
      it as `methodology/intent/knowledge-base/roughcut-dialogue-editing.md`

## 2. Capture the six Gap-2 materials into the knowledge base

- [x] 2.1 Capture the Whisper paper (arXiv 2212.04356) as
      `methodology/intent/knowledge-base/whisper-speech-recognition.md`
- [x] 2.2 Capture the HIVE paper (arXiv 2507.02790) as
      `methodology/intent/knowledge-base/hive-dialogue-understanding.md`
- [x] 2.3 Capture the AI Video Editor project paper (local PDF supplied) as
      `methodology/intent/knowledge-base/ai-video-editor-integration.md`
- [x] 2.4 Capture FunClip (https://github.com/modelscope/FunClip) as
      `methodology/intent/knowledge-base/funclip-speech-to-clip.md`
- [x] 2.5 Capture Vosk (https://github.com/alphacep/vosk-api) as
      `methodology/intent/knowledge-base/vosk-speech-recognition.md`
- [x] 2.6 Capture InstaCut (https://github.com/snickerdudle/instacut-ai-video-editor) as
      `methodology/intent/knowledge-base/instacut-ai-video-editor.md`

## 3. Capture the three Gap-3 materials into the knowledge base

- [x] 3.1 Capture the breath-removal tool + Respiro-en paper (arXiv 2402.00288) as
      `methodology/intent/knowledge-base/breath-detection-respiro.md`
- [x] 3.2 Capture the Speech Emotion Recognition (SER) material (Issa, Demirci & Yazici
      2020, "Speech emotion recognition with deep convolutional neural networks",
      Biomedical Signal Processing and Control 59:101894, DOI 10.1016/j.bspc.2020.101894)
      as `methodology/intent/knowledge-base/speech-emotion-recognition.md`
- [x] 3.3 Capture the prosodic-analysis toolkit + Praat (https://github.com/pilarOG/prosodic-analysis)
      as `methodology/intent/knowledge-base/prosodic-analysis-praat.md`

## 4. Capture the eight Gap-7 materials into the knowledge base

- [x] 4.1 Capture PySceneDetect (https://www.scenedetect.com/docs/0.6.1/api/detectors.html
      / https://www.scenedetect.com/) as
      `methodology/intent/knowledge-base/pyscenedetect-shot-detection.md`
- [x] 4.2 Capture TransNet V2 (https://arxiv.org/abs/2008.04838 /
      https://github.com/soCzech/TransNetV2) as
      `methodology/intent/knowledge-base/transnetv2-shot-detection.md` (includes the
      original TransNet 2019 predecessor note)
- [x] 4.3 Capture the Lienhart comparative survey ("Comparison of automatic shot boundary
      detection algorithms", Proc. SPIE 3656, 1999, DOI 10.1117/12.333848) as
      `methodology/intent/knowledge-base/shot-boundary-detection-lienhart.md` — note it
      covers hard cuts, fades, and dissolves; the algorithm/feature matrix; how
      camera/object motion and lighting cause false hits and are countered; and measured
      hit/miss/false-hit rates
- [x] 4.4 Capture the Abdulhussain review ("Methods and Challenges in Shot Boundary
      Detection: A Review", Entropy 20(4):214, 2018, https://www.mdpi.com/1099-4300/20/4/214)
      as `methodology/intent/knowledge-base/shot-boundary-detection-survey.md` — note it
      gives the ROVI→CDSS→CLDS framework, the algorithm families (pixel/histogram/edge/
      transform/motion/statistical), evaluation metrics, and open challenges including
      object/camera motion and illumi/lighting
- [x] 4.5 In the Gap-7 captures, include the canonical structured scene-list
      representation of detected boundaries (frame indices + timestamps) as a bridge from
      raw video to discrete shots
- [x] 4.6 Capture the Gushchin method paper (arXiv 2109.01057, color-histogram +
      object-boundary mixed features, F-score 0.9794 on BBC/RAI) as
      `methodology/intent/knowledge-base/shot-boundary-detection-gushchin-mixed-features.md`
- [x] 4.7 Capture the AutoShot paper (CVPR 2023, arXiv 2304.06116; SHOT dataset + NAS over
      3D ConvNets/Transformers, +4.2% F1 over TransNet V2 on SHOT) as
      `methodology/intent/knowledge-base/autoshot-shot-boundary-detection.md`
- [x] 4.8 Capture the ACM TOMM CCSR article (DOI 10.1145/3595923; color clustering changes
      in small regions + attention sliding window; full text captured via method-4 CDP
      after 403) as `methodology/intent/knowledge-base/shot-boundary-detection-color-clustering-attention.md`
- [x] 4.9 Capture the Hugging Face windowed C/T/E dataset
      (https://huggingface.co/datasets/it-just-works/shot-boundary-detection, 3.4M+
      61-frame clips) as
      `methodology/intent/knowledge-base/shot-boundary-detection-windowed-cte-dataset.md`

## 5. Index the materials without bias

- [x] 5.1 Add all Gap-1, Gap-2, Gap-3, and Gap-7 materials to
      `methodology/intent/knowledge-base/index.md`, each recorded by **what it teaches**
      with no strength/quality ranking
      (2026-09-08: all Gap-1/2/3/7 materials stored and indexed — visual content
      perception, audio/speech perception, audio timing/energy/prosody perception, and
      scene/cut-boundary detection sections; no ranking anywhere)
- [x] 5.2 Where relevant, record tool-dependency facts (e.g., which ASR/prosody/shot-
      detection engine a material uses) as context, not as restrictions or rankings
- [x] 5.3 Do NOT store or index the excluded Gap 3 candidates (SpeechPalette,
      tomaszsankowski/Breathing-Classification) — see design.md for the reasons
      (also applied to the excluded Gap 7 candidates)

## 6. Verification

- [ ] 6.1 Each captured material file exists and accurately reflects the source (title,
      source URL, what it teaches)
- [ ] 6.2 The index lists all materials by what each teaches, with no ranking or
      strength/quality judgment between them
- [ ] 6.3 Nothing was changed except the new knowledge-base files and the index

## 7. Gap-7 methodology review (post-capture sanity check)

- [x] 7.1 Confirm the Gap-7 captures together cover: (a) hard cuts + gradual transitions
      (fades, dissolves), (b) distinguishing genuine boundaries from camera motion /
      lighting / whip pan, (c) handling raw continuous footage to produce discrete shots,
      and (d) representing boundaries as a structured shot list with start/end
      timestamps — flagging any of the four that no material addresses
      (2026-09-08 check: (a) M-16 covers all three edit types; (b) M-16 false-hit analysis
      + ECR Hausdorff compensation, M-17 section 7.4 OCM problem, M-20 lightning/dim/
      motion failure modes; (c) M-18 on raw BBC/RAI + M-14/M-15 as tools + M-21 dataset;
      (d) the canonical shot-list JSON in design.md + M-14 scene lists + M-21 boundary
      frame labels — all four covered)
- [x] 7.2 Confirm every factual claim in each Gap-7 capture (esp. accuracy figures and
      "X handles Y" statements) is traceable to the cited primary source, with no
      invented mechanics or unsupported adjectives
      (2026-09-08 check: every accuracy figure — Lienhart 95%/5% and 50%–400%, TransNet V2
      77.9/96.2/93.9, Gushchin 0.9794/0.9526, AutoShot +4.2%/1.1%/0.9%/1.2%, CCSR
      +10.35%/8.85%/+2.64%/10% — is quoted from the captured primary source; no
      unsupported claims stored)

## 8. Capture the Gap-6 materials (representation, cataloging, and non-destructive timeline output)

- [x] 8.1 Capture OpenTimelineIO (https://opentimelineio.readthedocs.io/en/latest/,
      ASWF) as M-22 `methodology/intent/knowledge-base/opentimelineio-editorial-interchange.md`
- [x] 8.2 Capture the EDL/CMX3600 material (Wikipedia overview
      https://en.wikipedia.org/wiki/Edit_decision_list + the CMX 3600 spec PDF
      http://xmil.biz/EDL-X/CMX3600.pdf — downloaded 2026-09-08 to
      /tmp/opencode/CMX3600.pdf, image-only; OCR COMPLETED 2026-09-10 via the NVIDIA
      hosted vision model meta/llama-3.2-11b-vision-instruct — 57/57 pages transcribed →
      /tmp/opencode/cmx3600-nvidia/cmx3600-p-01.txt..p-57.txt; mechanism documented in
      openspec/working-procedures/nvidia-vision-ocr.md; page 21's bottom half
      hand-transcribed by the user) as M-23
      `methodology/intent/knowledge-base/edit-decision-list-cmx3600.md`
- [x] 8.3 Capture Azure AI Video Indexer scene/shot/keyframe detection docs
      (https://learn.microsoft.com/en-us/azure/azure-video-indexer/scene-shot-keyframe-detection-insight)
      as M-24 `methodology/intent/knowledge-base/azure-video-indexer-shot-detection.md`
- [x] 8.4 Capture Google Cloud Video Intelligence shot change detection
      (https://docs.cloud.google.com/video-intelligence/docs/feature-shot-change) as M-25
      `methodology/intent/knowledge-base/google-video-intelligence-shot-change.md`
- [x] 8.5 Capture Hecate (https://github.com/yahoo/hecate) as M-26
      `methodology/intent/knowledge-base/hecate-thumbnails-gifs-summaries.md` (records the
      wrong-DOI correction: 10.1145/3524273.3528182 is NOT the Hecate paper; the README
      cites the CIKM 2016 paper)
- [x] 8.6 Capture OmniShotCut (https://arxiv.org/abs/2604.24762) as M-27
      `methodology/intent/knowledge-base/omnishotcut-relational-shot-boundary.md` (records
      that it is NOT "detailed in AutoShot" — a separate 2026 paper)
- [x] 8.7 Capture the MPEG-7 MDS ISO page (ISO/IEC 15938-5:2003, 730 pp) as M-28
      `methodology/intent/knowledge-base/mpeg7-multimedia-description-schemes.md`
- [x] 8.8 Capture the PBCore homepage (https://pbcore.org/) as M-29
      `methodology/intent/knowledge-base/pbcore-cataloging-standard.md`
- [x] 8.9 Capture EBU Core Metadata Tech 3293 as M-30
      `methodology/intent/knowledge-base/ebu-core-tech3293.md` — landing page 403 to
      webfetch; captured 2026-09-08 via the method-4 CDP procedure (real title, no
      captcha) + direct download of the spec PDF (tech3293.pdf, 1.8 MB, real text layer
      → /tmp/opencode/tech3293.txt). Stored verbatim.
- [x] 8.10 Record the Gap-6 exclusions/corrections in design.md: LIME excluded (ITU-T
      H.762 collision — no such video-segmentation system), OmniShotCut ≠ AutoShot, Hecate
      DOI corrected, matsuoka blog = essay not a format spec
- [x] 8.11 Resolve the PBCore element vocabulary: /elements 404s even in a real browser
      (method-4 confirmed 2026-09-08) — the site nav hardcodes a broken path; the
      authoritative element definitions were read from the Jekyll source repo
      (github.com/PBCore-AV-Metadata/pbcore-av-metadata.github.io, `_elements/`, 75
      element files) and folded into M-29 (startTime/endTime = attributes on
      pbcoreTitle/pbcorePart; instantiationTimeStart = real element; partTitle and
      thumbnailRef don't exist as element names)

## 9. Capture the Gap-8 materials (shot/take data model & editorial semantics)

- [x] 9.1 Capture the Shotcut forum thread "AI assisted video editing"
      (https://forum.shotcut.org/t/ai-assisted-video-editing/51556, May 31 – Aug 21
      2026; official MCP-server roadmap + "AI can already directly generate MLT XML." +
      community shotcut-mcp) as M-31
      `methodology/intent/knowledge-base/shotcut-forum-ai-assisted-editing.md`
- [x] 9.2 Capture the Shotstack Learn article "How to build an AI Video Agent"
      (https://shotstack.io/learn/how-to-build-an-ai-video-agent/, Joyce Echessa,
      Apr 15 2026; Claude intent/structure vs Shotstack deterministic rendering;
      system prompt with PROMO/GENERAL merge fields) as M-32
      `methodology/intent/knowledge-base/shotstack-ai-video-agent.md`
- [x] 9.3 Capture the Medium post "Building an AI video editing application"
      (Kalyanjit Hatibaruah, Aug 10 2023) as M-33
      `methodology/intent/knowledge-base/medium-building-ai-video-editing-application.md`
      — direct webfetch blocked by Medium; captured 2026-09-08 via the method-4 CDP
      procedure (https://medium.com/... post; full HTML saved
      /tmp/opencode/medium-kalyanjit.html; article element extracted to
      /tmp/opencode/medium-kalyanjit.txt, full text stored verbatim)
- [x] 9.4 Capture invideo's "AI shot generation" (https://invideo.io/blog/ai-shot-generation/,
      updated July 15, 2026; 9-element prompt structure, 15 s chunks, ~3 generations/
      usable shot at 25%, Frankenstein shots, phone-mock reference, Kling/Veo/Seedance
      routing) as M-34
      `methodology/intent/knowledge-base/invideo-ai-shot-generation.md`
- [x] 9.5 Capture the Envato Elements passage "Edit Stock Videos with AI"
      (https://elements.envato.com/learn/whats-new-at-envato, page dated 1 Sep 2026;
      reference-segment workflow: trim to a 2–10 s segment → "Edit with AI") as M-35
      `methodology/intent/knowledge-base/envato-edit-videos-with-ai.md`
- [x] 9.6 Capture Onward Search's "AI Video Production: 5 Steps"
      (https://onwardsearch.com/blog/2026/02/ai-video-production-steps/, Feb 2026;
      ~5 s shots / ~10 s generation cap; human judgment for timing/rhythm/storytelling)
      as M-36 `methodology/intent/knowledge-base/onwardsearch-ai-video-production-steps.md`
- [x] 9.7 Capture Armox's "AI VFX: How AI is Changing Video Effects"
      (https://armox.ai/blog/ai-vfx, May 12 2026; tedious/repeatable/easy-to-review
      rule; Input/Prep/Isolation/Generation/Finish node pipeline) as M-37
      `methodology/intent/knowledge-base/armox-ai-video-effects.md` — with the
      legitimacy flag recorded in the material (Armox Labs OÜ real, but marketing/SEO
      blog with secondary stats — technique vocabulary only)
- [x] 9.8 Capture the AAF Edit Protocol §6 Mob-type passages (SourceMob physical vs
      MasterMob editorial; Usage_Template/Usage_TopLevel; zero-value SourceClip end of
      derivation chain) from the downloaded text (/tmp/opencode/aafeditprotocol.txt) as
      M-38 `methodology/intent/knowledge-base/aaf-advanced-authoring-format.md`
- [x] 9.9 Capture the Final Cut Pro 7 XML Elements Catalog (FCP XML)
      (https://developer.apple.com/library/archive/documentation/AppleApplications/Reference/FinalCutPro_XML/Elements/Elements.html
      — correct archive URL re-located 2026-09-08 after the prior URL 404'd; clip vs
      clipitem; logginginfo scene/shottake/lognote/good; filmdata filmslate/cameraroll/
      labroll/keycode) as M-39
      `methodology/intent/knowledge-base/fcpxml-editorial-metadata.md`
- [x] 9.10 Capture the W3C Media Fragments URI 1.0 (basic) Recommendation
      (https://www.w3.org/TR/media-frags/, Rec 25 Sep 2012; `t=in,out` half-open
      intervals, npt default + SMPTE/clock advanced, xywh spatial, reasonable clipping)
      as M-40 `methodology/intent/knowledge-base/w3c-media-fragments-uri.md`
- [x] 9.11 Record the Gap-8 findings in design.md: the AAF SourceMob/MasterMob
      raw-vs-editorial answer, the FCP XML `good` selection Boolean, the
      generation-unit vs shot-unit distinction (invideo/onwardsearch/shotstack
      constraints), and the Armox legitimacy flag