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