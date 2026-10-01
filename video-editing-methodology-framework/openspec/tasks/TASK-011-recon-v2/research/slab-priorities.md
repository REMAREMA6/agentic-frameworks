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