# OmniShotCut — Holistic Relational Shot Boundary Detection with Shot-Query Transformer

- **Title:** OmniShotCut: Holistic Relational Shot Boundary Detection with Shot-Query
  Transformer (arXiv 2604.24762)
- **Authors:** Boyang Wang, Guangyi Xu, Jiahui Zhang, Zhipeng Tang, Zezhou Cheng
- **Source URL:** https://arxiv.org/abs/2604.24762
- **Date accessed:** 2026-09-08

Captured from the arXiv abstract page (v2). OmniShotCut formulates shot boundary detection
as structured relational prediction — the shot list carries relational structure (intra-
and inter-shot relations), not just boundary times — and introduces a 2026 benchmark
(OmniShotCutBench) plus a fully synthetic transition-synthesis pipeline.

---

## 1. Abstract (verbatim)

> "Shot Boundary Detection (SBD) aims to automatically identify shot changes and divide a
> video into coherent shots. While SBD was widely studied in the literature, existing
> methods often produce non-interpretable boundaries on transitions, miss subtle yet
> harmful discontinuities, and rely on noisy, low-diversity annotations and outdated
> benchmarks. To alleviate these limitations, we propose OmniShotCut to formulate SBD as
> structured relational prediction, jointly estimating shot ranges with intra-shot
> relations and inter-shot relations, by a shot query-based dense video Transformer. To
> avoid imprecise manual labeling, we adopt a fully synthetic transition synthesis
> pipeline that automatically reproduces major transition families with precise
> boundaries and parameterized variants. We also introduce OmniShotCutBench, a modern
> wide-domain benchmark enabling holistic and diagnostic evaluation. Experiments on the
> benchmarks demonstrate the effectiveness and generality of our method."

## 2. Facts (context, not restriction)

- arXiv 2604.24762 [cs.CV]; submitted 27 Apr 2026 (v1), last revised 21 May 2026 (v2);
  DOI 10.48550/arXiv.2604.24762; license CC BY-NC-ND 4.0.
- Relation to the knowledge base: the abstract's own framing — SBD's goal is to
  "identify shot changes and divide a video into coherent shots" — makes the divide-to-
  shots step explicit, and the method's output is relational shot structure (shot ranges
  + intra/inter-shot relations), i.e., a structured timeline rather than flat boundary
  points.
- Correction on record (2026-09-08): the user's Gemini block claimed OmniShotCut was
  "detailed in AutoShot" (citing a ResearchGate link). It is **not** from AutoShot (M-19):
  it is a separate 2026 paper that benchmarks against it. A web search of the project
  page (Omni-Shot-Cut.github.io, 2026-09-08) reported the comparison F1 0.754
  PySceneDetect / 0.814 TransNet V2 / 0.814 AutoShot / 0.883 OmniShotCut — recorded as
  "as reported on the project page"; exact numbers to be re-verified against the paper
  PDF when it is fully stored.
- Also relevant: the synthetic transition-synthesis pipeline automatically "reproduces
  major transition families with precise boundaries and parameterized variants" — a
  method-level answer to the noisy-annotation problem noted in M-16 (Lienhart's dissolve
  false-hit problem) and M-21 (annotation noise in the windowed dataset).

## 3. What it teaches

- Formulating SBD as structured relational prediction: shot query-based dense video
  Transformer "jointly estimating shot ranges with intra-shot relations and inter-shot
  relations."
- Fully synthetic transition synthesis for precise boundary labels across transition
  families (dissolve, fade, etc.).
- A modern wide-domain benchmark (OmniShotCutBench) for holistic and diagnostic
  evaluation — the 2026 follow-on to the benchmarks in M-17/M-19/M-21.