# DOVER — disentangled aesthetic/technical VQA on UGC (ICCV 2023)

- **Title:** Exploring Video Quality Assessment on User Generated Contents from Aesthetic and Technical Perspectives
- **Author/Site:** Haoning Wu, Erli Zhang, Liang Liao, Chaofeng Chen, Jingwen Hou, Annan Wang, Wenxiu Sun, Qiong Yan, Weisi Lin — S-Lab, Nanyang Technological University; SenseTime Research and Tetras AI. ICCV 2023 (open-access version).
- **Source URLs:** open-access ICCV paper (PDF captured; the DOI links to IEEE Xplore) — CVF open access
- **Date accessed:** 2026-09-10

**Capture note:** PDF downloaded and text-extracted to `/tmp/opencode/gap10/dover-iccv2023.txt` (835 lines). Peer-reviewed conference paper (ICCV 2023). Legitimacy flag: peer-reviewed.

---

## 1. What it says (verbatim excerpts — DOVER, ICCV 2023)

Abstract:

> "The rapid increase in user-generated content (UGC) videos calls for the development of effective video quality assessment (VQA) algorithms. However, the objective of the UGC-VQA problem is still ambiguous and can be viewed from two perspectives: the technical perspective, measuring the perception of distortions; and the aesthetic perspective, which relates to preference and recommendation on contents. To understand how these two perspectives affect overall subjective opinions in UGC-VQA, we conduct a large-scale subjective study to collect human quality opinions on the overall quality of videos as well as perceptions from aesthetic and technical perspectives. The collected Disentangled Video Quality Database (DIVIDE-3k) confirms that human quality opinions on UGC videos are universally and inevitably affected by both aesthetic and technical perspectives. In light of this, we propose the Disentangled Objective Video Quality Evaluator (DOVER) to learn the quality of UGC videos based on the two perspectives."

The motivating example (figure caption):

> "Which video has better quality: a clear video with meaningless contents (a) or a blurry video with meaningful contents (b)? Viewing from different perspectives (aesthetic/technical) may produce different judgments, motivating us to collect DIVIDE-3k, which is the first UGC-VQA dataset with opinions from multiple perspectives."

The convention:

> "Conventionally, VQA studies are concerned with the technical perspective, aiming at measuring distortions in videos (e.g., blurs, artifacts) and their impact on quality."

## 2. Facts

- UGC-VQA has two perspectives: **technical** (distortion perception: blurs, artifacts) and **aesthetic** (content preference/recommendation).
- DIVIDE-3k: first UGC-VQA dataset with opinions from multiple perspectives; confirms overall human quality opinions are affected by both perspectives.
- DOVER: Disentangled Objective Video Quality Evaluator — learns UGC video quality from the two perspectives; SOTA on UGC-VQA benchmarks per the paper.
- Authors from S-Lab NTU (Weisi Lin's group) + SenseTime Research / Tetras AI.
- ICCV 2023 open-access version captured.

## 3. What it teaches

- Quality ≠ single number: separating the technical axis (is it distorted/sharp/artifact-free) from the aesthetic axis (is the content good/preferable) — the same split as "camera/technical N.G." vs "performance N.G." in take flags (M-68), and same split used in UGC-QA tasks.
- Using per-perspective subjective labels (disentangled data) to train separate predictors lets a pipeline report *why* a clip is bad (blurry vs boring), not just a score.
- The "clear-but-meaningless" vs "blurry-but-meaningful" example is a ready-made test for take-evaluation design.

**Cross-check note:** video-level counterpart to NIMA (M-84, image), JNB (M-74, sharpness); aligns with M-68's category split (technical vs performance failure).