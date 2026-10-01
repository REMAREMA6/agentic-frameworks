# Reliability Tag Audit — TASK-011-RECON-V2

Every pattern with a Reliability VALUE is listed below with its material, header state, and value shown. Completed as the completeness base for the tester (RC2). The 21 known violations were demoted to "no tag" by user decision; the audit found 0 additional violations. Header state = did the material header contain a **Reliability tag:** field matching the value.

## Priorities (50 shipped; 29 valued / 21 no tag)

Completeness audit (TASK-011-RECON-V2, tag-audit slab). For each pattern whose `**Reliability**` field shows a value, the first ~15 lines of its material in `intent/knowledge-base/` were read and the header checked for a `**Reliability tag:**` field whose value matches. The 21 violations (P001–P021) were already demoted to no tag; this audit covers only the valued patterns.

| ID | Material | Header state | Value shown |
|----|----------|--------------|-------------|
| P025 | lm-ske-keyframe-extraction-taxonomy.md | tag present → KEPT | MEDIUM |
| P026 | ffmpeg-frame-extraction-filters.md | tag present → KEPT | HIGH |
| P027 | f16-16fps-high-frame-rate-video-llm.md | tag present → KEPT | HIGH |
| P028 | temporal-cot-frame-curation.md | tag present → KEPT | MEDIUM |
| P029 | ebu-r128-loudness-normalisation.md | tag present → KEPT | HIGH |
| P030 | dnsmos-non-intrusive-speech-quality-metric.md | tag present → KEPT | HIGH |
| P031 | auphonic-automated-audio-post-production-service.md | tag present → KEPT | MEDIUM |
| P032 | dpp-quality-control-guidelines.md | tag present → KEPT | HIGH |
| P033 | netflix-photon-imf-validation.md | tag present → KEPT | HIGH |
| P034 | ffprobe-stream-probing.md | tag present → KEPT | HIGH |
| P035 | ntia-dropped-frame-nr-rr-metric.md | tag present → KEPT | HIGH |
| P036 | swgde-best-practices-digital-video-authentication.md | tag present → KEPT | HIGH |
| P037 | ssim-structural-similarity.md | tag present → KEPT | HIGH |
| P038 | netflix-vmaf-techblog.md | tag present → KEPT | HIGH |
| P039 | ntia-vqm.md | tag present → KEPT | HIGH for the models themselves (federal standards-embedded measurement paradigm, ANSI/ITU-recognized), MEDIUM for the manual text quoted here (captured via indexed excerpts of the PDFs, which could not be downloaded cleanly at access time; the web-page quotes are verbatim) |
| P040 | ffmpeg-quality-metrics-slhck.md | tag present → KEPT | HIGH for the tool's own README (captured verbatim at access time); tool-level reliability is MEDIUM-HIGH |
| P041 | hevc-transcoding-quality-loss.md | tag present → KEPT | HIGH |
| P042 | google-movies-tv-qc-standards.md | tag present → KEPT | HIGH |
| P043 | ebu-tech-3363-qc-test-definitions.md | tag present → KEPT | HIGH |
| P045 | learning-where-to-cut-huang.md | tag present → KEPT | HIGH |
| P046 | prometheus-rubric-evaluator.md | tag present → KEPT | HIGH |
| P047 | tdve-assessor-video-editing-qa.md | tag present → KEPT | HIGH |
| P048 | tarsier2-video-description.md | tag present → KEPT | HIGH |
| P049 | directorbench-multi-agent-eval.md | tag present → KEPT | HIGH-MEDIUM |
| P050 | direct-claw-implementation.md | tag present → KEPT | HIGH |
| P053 | groundvqa-temporal-grounding.md | tag present → KEPT | MEDIUM |
| P059 | google-video-intelligence-vision-api.md | tag present → KEPT | HIGH |
| P060 | itu-t-p910-subjective-assessment-multimedia.md | tag present → KEPT | HIGH |
| P061 | test-screening-practice.md | tag present → KEPT | MEDIUM |

**Summary:** valued count = 29, no-tag count = 21 (50 shipped). New violations found: none — all 29 valued patterns have a header `**Reliability tag:**` matching the pattern's `**Reliability**` value verbatim (29 KEPT, 0 DEMOTED).

## Tradeoffs (42 shipped; 24 valued / 18 no tag)

Valued patterns verified against the `**Reliability tag:**` header field of each pattern's source material in `methodology/intent/knowledge-base/`. Header state: tag present with matching value → KEPT; tag absent → DEMOTED to no tag.

| ID | Material (Source trace) | Header state | Value shown |
|----|-------------------------|--------------|-------------|
| T025 | truong-venkatesh-2007-video-abstraction.md | tag present → KEPT | LOW (thin capture) — peer-reviewed venue, but the publisher elides the abstract; the file holds verified metadata + one search excerpt only. Treat as a vocabulary anchor, not as verbatim evidence. |
| T026 | gemini-video-understanding-1fps.md | tag present → KEPT | HIGH — official vendor documentation (primary); page body captured directly. (Markdown source fetch timed out; token numbers also from official-source search excerpts). |
| T027 | llava-video-1fps-annotation.md | tag present → KEPT | HIGH — peer-reviewed (TMLR per OpenReview listing); full-text PDF captured, quotes verbatim. |
| T028 | clearcast-broadcast-audio-qc-spec.md | tag present → KEPT | HIGH — the adopting broadcaster body's own spec document, fetched verbatim (full page body captured). |
| T029 | zaviska-audio-declipping-survey.md | tag present → KEPT | HIGH — peer-reviewed IEEE journal survey; title/venue/DOI/abstract captured verbatim. |
| T030 | mediqctool-automated-broadcast-qc.md | tag present → KEPT | MEDIUM — open-source third-party tool; README captured via search excerpt (some excerpts truncated). |
| T031 | video-review-os-audio-silence-render-pipeline.md | tag present → KEPT | MEDIUM — open-source third-party pipeline; README captured via search excerpt (some excerpts truncated). |
| T032 | tektronix-cerify-automated-qc.md | tag present → KEPT | HIGH for the quoted wording — official Tektronix documents (brochure, white paper, user-manual preface) captured via websearch excerpts at access time; the "world's first" claim is the vendor's own, independently echoed by M-154's Cerify lineage note. |
| T033 | qube-render-farm-verification.md | tag present → KEPT | MEDIUM — vendor marketing documentation; the failed-frame retry behaviour is a concrete, checkable product claim, but statements about scale and reliability are self-published. |
| T034 | ebu-qc-0044b-video-freeze-parameterisation.md | tag present → KEPT | HIGH — official EBU QC platform; definitions published under CC-BY 4.0; page fetched directly and verbatim. |
| T035 | comskip-black-frame-commercial-detection.md | tag present → KEPT | MEDIUM — open-source tool documentation, self-published and unversioned; a real deployed implementation with named thresholds, but no formal specification or peer review. |
| T036 | autoqc-brightness-black-freeze-thresholds.md | tag present → KEPT | MEDIUM — commercial product documentation (unversioned), captured via search excerpts of the official page at access time; named, tunable thresholds but no specification version or peer review. |
| T037 | rapique-ugc-vqa.md | tag present → KEPT | HIGH — peer-reviewed publication (IEEE OJSP 2021); abstract captured verbatim from the arXiv abs page. |
| T038 | aim2024-sr-qa-challenge.md | tag present → KEPT | HIGH — peer-reviewed-conference (ECCV workshop) challenge report; key statement captured verbatim at access time. |
| T039 | tektronix-scott-qc-workflows.md | tag present → KEPT | MEDIUM-HIGH — industry article by a Tektronix application engineer describing broadcast practice; not a peer-reviewed paper, but a named expert source describing established workflows, captured fully and verbatim. |
| T040 | videojudge-video-understanding-judge.md | tag present → KEPT | HIGH-MEDIUM — peer-review-pending preprint (comments: "Work in progress"), but the finding is directly testable; primary source captured. |
| T041 | vqascore-alignment-metric.md | tag present → KEPT | HIGH — ECCV 2024, primary source captured. |
| T042 | kitdevua-video-vision-mcp.md | tag present → KEPT | MEDIUM — public community GitHub implementation captured via search crawl; small/unverified project footprint (check maintenance and license on adoption). |
| T043 | mcp-ffmpeg-ecosystem.md | tag present → KEPT | MEDIUM — search-crawl excerpts; ecosystem entries verified to exist but not fully re-fetched this session (re-verify on adoption). |
| T044 | gemini-video-understanding-agentic-2026.md | tag present → KEPT | HIGH — first-party official documentation, live-crawl captured full page. |
| T045 | avp-active-video-perception.md | tag present → KEPT | HIGH — primary source captured verbatim; preprint (re-verify venue from PDF on first build use). |
| T046 | videodeepresearch-text-lrm-toolkit.md | tag present → KEPT | MEDIUM-HIGH — arXiv abs captured via search crawl (full-page webfetch not performed this session); preprint (re-verify on first build use). |
| T052 | clip-openai-zero-shot-vision.md | tag present → KEPT | HIGH — official project repository + official lab research page; model is open-source (MIT) and runnable; citation of the peer-reviewed paper (ICML 2021) confirmed. |
| T053 | ntia-subjective-testing-standards.md | tag present → KEPT | HIGH — US government lab (NTIA/ITS, the nation's telecommunications lab) primary pages; page (a) fetched verbatim in full; paper (b) captured via search excerpts of the official PDF. |

Summary: 24 valued, 18 no tag (T001–T018). All 24 valued patterns matched a present `**Reliability tag:**` header field in their source material with an identical value — 0 demotions, 0 new violations.

## Technique-choice (81 shipped; 40 valued / 41 no tag)

Per-pattern audit for F1 (RC2), slab = `methodology/intent/mental-model/technique-choice.md` (81 entries: TC001–TC040, TC042, TC047–TC085, TC090). Every pattern whose `**Reliability**` field carries a value (not "no tag") was cross-checked against the first ~15 lines of its material in `methodology/intent/knowledge-base/`. Header state: **tag present → KEPT** (value matches the material's `**Reliability tag:**` header field); tag absent → DEMOTED to "no tag" (flagged). Matches the clarified rule: keep a value only when the material's header actually contains a Reliability tag field that matches; compound header tags (e.g. `openai-gpt4o-video-frames-guidance`) kept verbatim.

| ID | Material (Source trace) | Header state | Value shown |
|---|---|---|---|
| TC047 | qwen2-vl-two-fps-sampling.md | tag present → **KEPT** | MEDIUM — arXiv preprint (peer-reviewed venue unconfirmed in capture); abstract + sampling quote verbatim from arXiv. |
| TC048 | openai-gpt4o-video-frames-guidance.md | tag present → **KEPT** (verbatim header tag) | HIGH (cookbook — official primary, full pipeline verbatim) / MEDIUM (2–4 fps guidance — vendor community announcement, not peer-reviewed). |
| TC049 | q-frame-query-aware-frame-selection.md | tag present → **KEPT** | HIGH — peer-reviewed (ICCV 2025 per arXiv listing); abstract verbatim. |
| TC050 | videoagent-memory-augmented-agent.md | tag present → **KEPT** | HIGH — peer-reviewed (ECCV 2024); abstract verbatim; id verified (2403.11481). |
| TC051 | godsill-rayner-digital-audio-restoration-click-detection.md | tag present → **KEPT** | HIGH — published Springer book (primary source); verbatim captured from the book PDF front matter/TOC. |
| TC052 | pyloudnorm-bs1770-loudness-library.md | tag present → **KEPT** | MEDIUM — third-party open-source library; quotes captured via search excerpts (the pypi.org page itself was JavaScript-blocked at access time; the README at github.com/csteinmetz1/pyloudnorm corroborates the API). |
| TC053 | nisqa-deep-cnn-self-attention-speech-quality.md | tag present → **KEPT** | HIGH — peer-reviewed conference paper; abstract captured verbatim from arXiv. |
| TC054 | torchaudio-squim-reference-less-quality.md | tag present → **KEPT** | HIGH — peer-reviewed conference paper + official library release; abstract captured verbatim. |
| TC055 | mumtaz-ucg-nonintrusive-audio-quality-gru.md | tag present → **KEPT** | HIGH — peer-reviewed IEEE journal paper; metadata + facts captured from the official PDF header and IEEE abstract capture. |
| TC056 | remotion-skills-silence-detection.md | tag present → **KEPT** | MEDIUM — community-provided skill documentation (open source); captured via search excerpt (partially truncated). |
| TC057 | telestream-vidchecker-file-based-qc.md | tag present → **KEPT** | MEDIUM — vendor documentation; the check lists are specific and checkable, and the Cerify lineage is independently corroborated (M-156), but numbers/claims are self-published. |
| TC058 | dcpdoctor-dcp-validator.md | tag present → **KEPT** | MEDIUM — open-source README feature list, captured via search excerpt; the listed capabilities are concrete and checkable in the repo, but no third-party verification. |
| TC059 | ffmpeg-framemd5-framehash.md | tag present → **KEPT** | HIGH — official FFmpeg documentation; section captured via direct webfetch of the formats page plus the muxers.texi source excerpt. |
| TC060 | qctools-bavc-audiovisual-analytics.md | tag present → **KEPT** | HIGH for the quoted README wording — official repository of a well-known open-source tool; captured via search excerpt of the primary source. |
| TC061 | ffmpeg-blackdetect-freezedetect-defect-detection-filters.md | tag present → **KEPT** | HIGH — official FFmpeg filter documentation; both pages fetched directly and the body (past the sidebar) verified verbatim from the saved output. |
| TC062 | ffmpeg-blackframe-signalstats-mpdecimate-frame-statistics-duplicate-detection.md | tag present → **KEPT** | HIGH — official FFmpeg filter documentation; bodies verified verbatim from the saved fetch output. |
| TC063 | ebu-qc-0016b-constant-colour-frames.md | tag present → **KEPT** | HIGH — official EBU QC platform; definitions published under CC-BY 4.0; page fetched directly. |
| TC064 | multimedia-forensics-chapter-frame-deletion-duplication.md | tag present → **KEPT** | HIGH — peer-reviewed, editor-aggregated, Open Access book chapter (Springer, Advances in Computer Vision and Pattern Recognition series); captured via official-page search excerpts (direct fetch blocked by the site's JS client challenge). |
| TC065 | kitware-c3d-frame-drop-detection.md | tag present → **KEPT** | HIGH — peer-reviewed CVPR workshop paper (CVPR 2017 Workshops of the IEEE/CVF); abstract captured verbatim. |
| TC066 | brisque-nr-iqa.md | tag present → **KEPT** | HIGH — peer-reviewed IEEE journal paper; abstract fragment captured verbatim; the abstract's remaining sentences not re-verified in this pass (capture limit recorded). |
| TC067 | niqe.md | tag present → **KEPT** | HIGH — peer-reviewed IEEE journal paper; abstract captured verbatim at access time from the author-hosted PDF record and the publisher record. |
| TC068 | ffmpeg-quality-filters.md | tag present → **KEPT** | HIGH — official FFmpeg documentation; filter descriptions captured verbatim; the pages were partially truncated in capture (sidebar-only for some sections), recorded as a capture limit. |
| TC069 | piq-pytorch-image-quality.md | tag present → **KEPT** | MEDIUM — captured verbatim from the PyPI metadata/README; library reliability depends on its own testing and maintenance, and the current version's coverage was not exhaustively re-verified in this pass (recorded capture limit). |
| TC070 | vmafba-banding.md | tag present → **KEPT** | HIGH — arXiv preprint; abstract captured verbatim at access time. |
| TC071 | itu-t-p1203-integral-quality-modules.md | tag present → **KEPT** | HIGH — international standard (ITU-T Recommendation, openly published; modules verified as In force with displayed dates 01/19 for P.1203.1 and superseded versions 12/16, 10/17). |
| TC072 | twelvelabs-qc-node.md | tag present → **KEPT** | MEDIUM — vendor engineering blog (marketing-adjacent), but the *pattern* it describes (composable checks + machine-readable verdict) is corroborated by M-207, M-208, M-209, M-211; captured as a named-system example, not as authority. |
| TC073 | fast-vqa-fragment-sampling.md | tag present → **KEPT** | HIGH — peer-reviewed conference paper (ECCV 2022); official arXiv abstract captured verbatim. |
| TC074 | q-align-discrete-text-levels.md | tag present → **KEPT** | HIGH — peer-reviewed-adjacent technical report by the NUS/SJTU quality-assessment group; primary source captured. |
| TC075 | g-eval-cot-form-filling.md | tag present → **KEPT** | HIGH — peer-reviewed (EMNLP 2023), primary source captured. |
| TC076 | cutclaw-validate-before-render.md | tag present → **KEPT** | HIGH — official project repo of an arXiv-published multi-agent editing framework; README captured verbatim. |
| TC077 | vmram95-mcp-video.md | tag present → **KEPT** | MEDIUM-HIGH — README captured verbatim with tool schemas; small community project (Phase 1 MVP only — transcribe/analyze tools are "Coming Soon"). |
| TC078 | video-creator-ffmpeg-mcp.md | tag present → **KEPT** | MEDIUM-HIGH — verbatim README captured; public repo with 146 stars (community adoption signal); verify maintenance/license details on adoption. |
| TC079 | gamhoi-mcp-ffmpeg-tools.md | tag present → **KEPT** | MEDIUM — public community implementation captured via search crawl; small project footprint (check maintenance/license on adoption). |
| TC080 | deep-video-discovery-clip-database.md | tag present → **KEPT** | HIGH — peer-reviewed NeurIPS 2025; verbatim abstracts captured from arXiv and the official NeurIPS page. |
| TC081 | agentic-video-intelligence-avi.md | tag present → **KEPT** | MEDIUM-HIGH — arXiv HTML excerpts captured verbatim; preprint without confirmed venue (re-verify on first build use). |
| TC082 | egagent-entity-scene-graph.md | tag present → **KEPT** | MEDIUM — arXiv HTML excerpts captured via search crawl; preprint without confirmed venue (re-verify on first build use). |
| TC083 | morevqa-modular-reasoning.md | tag present → **KEPT** | HIGH — peer-reviewed CVPR 2024; verbatim abstract captured; official CVPR Open Access entry confirms venue and pages. |
| TC084 | vript-video-is-worth-thousands.md | tag present → **KEPT** | MEDIUM-HIGH — peer-reviewed NeurIPS 2024 D&B; verbatim excerpts from proceedings + arXiv HTML; full-page webfetch not performed this session (re-verify page-level details on first build use). |
| TC085 | lenswalk-reason-scheduled-observation.md | tag present → **KEPT** | MEDIUM — CVPR 2026 posting captured via search excerpts; full PDF not fetched (page details may be truncated; re-verify on first build use). |
| TC090 | video-llava-unified-vision-language.md | tag present → **KEPT** | HIGH — peer-reviewed (EMNLP 2024 main conference); arXiv abstract captured verbatim; official GitHub repository; code released (MIT-licensed implementation, open models). |

**Summary:** valued = **40** (all KEPT, 0 demoted); no-tag = **41**; new violations found = **0**. Every valued pattern's `**Reliability**` value matches a `**Reliability tag:**` field actually present in its material's header; no value was invented or promoted from a Legitimacy flag / capture note. Compound header tags verified verbatim (TC048 openai-gpt4o-video-frames-guidance; openai-gpt4o-video-frames-guidance keeps its `HIGH (cookbook …) / MEDIUM (…guidance…)` compound verbatim).

## Validation-thinking (86 shipped; 46 valued / 40 no tag)

| ID | Material (source trace) | Header state | Value shown |
|---|---|---|---|
| V041 | hanjalic-zhang-1999-keyframe-cluster-validity.md | tag present | LOW (thin capture) |
| V042 | itu-bs1770-loudness-true-peak-algorithm.md | tag present | HIGH |
| V043 | ebu-tech-3341-3342-3343-loudness-metering-lra-production.md | tag present | HIGH |
| V044 | ffmpeg-audio-analysis-filters.md | tag present | HIGH |
| V045 | wolff-ismir-audio-defect-detection-deep-networks.md | tag present | HIGH |
| V046 | venera-pulsar-quasar-automated-qc.md | tag present | MEDIUM |
| V047 | ebu-qc-platform-0044b-video-freeze.md | tag present | HIGH |
| V048 | interra-baton-file-based-qc.md | tag present | MEDIUM |
| V049 | dcp-o-matic-verifying-dcps.md | tag present | HIGH |
| V050 | rapidpipeline-qc-tools-pixel-comparison.md | tag present | MEDIUM |
| V051 | swgde-ffmpeg-frame-md5-validation.md | tag present | HIGH |
| V052 | playpause-animation-internal-qc-pass.md | tag present | LOW-MEDIUM |
| V053 | ebu-qc-0272b-black-frames-report.md | tag present | HIGH |
| V054 | wang-farid-double-compression-duplication.md | tag present | HIGH |
| V055 | msssim-multiscale-structural-similarity.md | tag present | HIGH |
| V056 | vif-visual-information-fidelity.md | tag present | HIGH |
| V057 | msu-codec-metric-comparison.md | tag present | HIGH |
| V058 | vqeg-frtv2.md | tag present | HIGH for the document record itself (ITU official meeting-document listing captured verbatim); the report body was not re-quoted in this pass (recorded capture limit), so claims beyond the record are limited to what the record states. |
| V059 | video-dev-vmaf-psnr-tutorial.md | tag present | HIGH |
| V060 | netflix-vmaf-github-libvmaf.md | tag present | HIGH |
| V061 | scikit-image-metrics.md | tag present | HIGH |
| V062 | erqa-sr-quality.md | tag present | HIGH |
| V063 | cover-comprehensive-video-quality-evaluator.md | tag present | HIGH |
| V064 | pinson-sequence-selection-vpqm2013.md | tag present | MEDIUM-HIGH |
| V065 | judgelm-judge-bias-mitigation.md | tag present | HIGH |
| V066 | judging-the-judges-debiasing.md | tag present | HIGH |
| V067 | llm-as-a-judge-survey.md | tag present | HIGH |
| V068 | evaluation-agent-open-evaluator.md | tag present | HIGH |
| V069 | audirector-critic-loop-audio.md | tag present | MEDIUM-HIGH |
| V071 | video-llm-hallucination-survey.md | tag present | HIGH |
| V072 | noahworkman-mcp-ffmpeg.md | tag present | MEDIUM-HIGH |
| V073 | langgraph-toolnode-shared-tools.md | tag present | MEDIUM-HIGH |
| V074 | videoagent2-uncertainty-cot.md | tag present | HIGH |
| V075 | videowebarena-benchmark.md | tag present | HIGH |
| V076 | self-rag-reflection.md | tag present | HIGH |
| V077 | crag-corrective-retrieval.md | tag present | MEDIUM-HIGH |
| V078 | kadavath-self-evaluation.md | tag present | HIGH |
| V079 | gruninger-fox-ontology-methodology.md | tag present | HIGH |
| V080 | competency-questions-survey.md | tag present | MEDIUM-HIGH |
| V081 | squad20-abstention.md | tag present | HIGH |
| V082 | yin-selfaware-unanswerable.md | tag present | MEDIUM-HIGH |
| V083 | evaluating-ontologies-competency-questions.md | tag present | MEDIUM-HIGH |
| V084 | mba-rag-bandit.md | tag present | MEDIUM-HIGH |
| V085 | llms-do-not-know-unknowns.md | tag present | MEDIUM |
| V086 | kalai-vempala-calibrated-hallucinate.md | tag present | MEDIUM-HIGH |
| V087 | itu-r-bt500-subjective-assessment.md | tag present | HIGH |

Summary: 46 valued / 40 no-tag. Header state: all 46 valued patterns have a `**Reliability tag:**` field present in their material, value grade matches the mental model — 0 DEMOTED (tag-absent) cases, 0 new violations. Note: 45 of 46 valued mental-model entries show an abbreviated form of the fuller material tag (grade retained); only V058 is an exact full-string match. V070 is absent from the shipped file entirely (V069 → V071), consistent with the 86-count.

## Final summary

- **Shipped:** 259 (50 Priorities / 42 Tradeoffs / 81 Technique-choice / 86 Validation-thinking)
- **Reliability values:** 139 valued / 120 no tag (29/21 Priorities, 24/18 Tradeoffs, 40/41 Technique-choice, 46/40 Validation-thinking)
- **New violations:** 0 beyond the 21 demoted by user decision (10 tradeoffs, 11 validation-thinking)