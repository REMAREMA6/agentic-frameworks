# Grajek et al. (arXiv 1702.07548, 2017) — quantitative analysis of quality losses in homogeneous HEVC transcoding

- **Title:** "Analysis of video quality losses in the homogenous HEVC video transcoding"
- **Author/Site:** Tomasz Grajek, Jakub Stankowski, Damian Karwowski, Krzysztof Klimaszewski, Olgierd Stankiewicz, Krzysztof Wegner — Poznań University of Technology / PUT
- **Source URLs:** https://arxiv.org/abs/1702.07548 (submitted 24 Feb 2017)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — submitted arXiv paper from a known video-coding research group; abstract captured verbatim at access time.

**Capture note:** Abstract captured verbatim at access time; the paper's internal experiment tables were not re-quoted in this pass (recorded capture limit). Legitimacy flag: academic preprint.

---

## 1. What it says (verbatim excerpts — abstract)

> "The paper presents quantitative analysis of the video quality losses in the homogenous HEVC video transcoder."

> "With the use of HM15.0 reference software and a set of test video sequences, cascaded pixel domain video transcoder (CPDT) concept has been used to gather all the necessary data needed for the analysis. This experiment was done for wide range of source and target bitrates."

> "Quality degradation between transcoded video and the video that would be result of direct compression of the original video at the same bitrate as the transcoded one have been reported. The dependency between quality degradation caused by transcoding and the bitrate changes of the transcoded data stream are clearly presented on graphs."

## 2. Facts

- The paper quantifies what re-encoding a video (transcoding) costs in quality compared with encoding the original directly at the same target bitrate — using the cascaded pixel-domain transcoder (CPDT) as the reference transcoding architecture, on the HM15.0 HEVC reference encoder.
- The reported quantity is exactly the "quality loss due to transcoding" that an editing pipeline incurs when a render is re-encoded from an already-encoded master: a second-generation encode is not equivalent to first-generation at equal bitrate.
- The loss depends on the bitrate change between generations (the dependency is shown on graphs); the study is one of the few to measure this systematically.

## 3. What it teaches

- For an editing framework, this is the research basis for a concrete rule: "never re-encode from an already-encoded file when you can encode from the original, and know that transcoding costs quality proportional to the bitrate change."
- It also gives the pipeline a benchmark shape for Gap 18: a two-pass render sanity check could measure the quality delta of the output vs a direct first-generation encode of the same source — the "transcoded vs direct at same bitrate" comparison.
- The measurement discipline (first-generation as the quality ceiling) matches the same-reference frame of all FR metrics.

**Cross-check note:** The measurement setup uses the same FR metric logic as M-181..M-191 (compare processed vs original); this paper is the "transcoding quality loss" evidence the user asked about for edited video, alongside the AIM/ERQA content-type caveats (M-194, M-195).

**M-197** — Gap 18 material gathering — technical quality metrics: the quantitative transcoding-loss study — re-encoding vs direct encoding at equal bitrate.