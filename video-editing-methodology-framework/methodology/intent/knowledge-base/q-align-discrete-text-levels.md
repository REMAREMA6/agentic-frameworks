# q-align-discrete-text-levels — teaching LMMs to score with discrete text-defined levels instead of numbers (visual scoring / structured verdicts — Gap 22)

- **Source:** Wu, Zhang, Zhang, Chen, Liao, Li, Gao, Wang, Zhang, Sun, Yan, Min, Zhai, Lin — "Q-Align: Teaching LMMs for Visual Scoring via Discrete Text-Defined Levels", arXiv:2312.17090 (v1, 28 Dec 2023), Technical Report. https://arxiv.org/abs/2312.17090
- **Captured from:** Direct webfetch of the arXiv abs page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — peer-reviewed-adjacent technical report by the NUS/SJTU quality-assessment group; primary source captured.

**Capture note:** Abstract captured verbatim from the arXiv abs page. Venue listed as "Technical Report"; the earlier session record noted discussions placing it at ICML 2024 (PMLR v235) — not confirmed on this page, so the arXiv "Technical Report" label is authoritative for this capture.

---

## 1. What it says (verbatim excerpts)

> "Observing that human raters only learn and judge discrete text-defined levels in subjective studies, we propose to emulate this subjective process and teach LMMs with text-defined rating levels instead of scores."

> "The proposed Q-Align achieves state-of-the-art performance on image quality assessment (IQA), image aesthetic assessment (IAA), as well as video quality assessment (VQA) tasks under the original LMM structure."

> "With the syllabus, we further unify the three tasks into one model, termed the OneAlign."

> "In our experiments, we demonstrate the advantage of the discrete-level-based syllabus over direct-score-based variants for LMMs."

> "Our code and the pre-trained weights are released at this https URL."

## 2. Facts

- Q-Align teaches a large multimodal model (LMM) to score visual quality by **choosing among discrete text-defined levels** (e.g. bad/poor/fair/good/perfect) — the same judgment surface human raters use in subjective studies — rather than regressing an arbitrary 1-100 score.
- It reaches SOTA on three tasks: image quality assessment (IQA), image aesthetic assessment (IAA), and **video** quality assessment (VQA), without changing the LMM structure.
- OneAlign unifies the three scoring tasks into one model via a shared syllabus.
- The paper's own experiments show the discrete-level syllabus beats direct-score variants — the teaching format itself is the key design decision.
- Code and pre-trained weights are released.

## 3. What it teaches

- **The primary prompting/format decision for the MLLM content validator:** ask for a discrete named level with a defined scale, not a numeric score. Levels map cleanly onto PASS/FAIL thresholds and are more human-aligned than arbitrary numbers.
- A ready-made single model (OneAlign) that already scores video quality aesthetically/technically — usable as a deterministic second opinion inside the validator, complementary to a direct MLLM judge.
- The judged surface is the output of a **subjective-study-equivalent** process — relevant when the framework wants verdicts that a human reviewer can audit.

**Cross-check:** the discrete-level verdict = the same surface as Prometheus's 1-5 rubric levels (M-218) and the DIRECT validator's verdict string (direct-paper.md); OneAlign / Q-Align weights are one of the open implementations the Gap 22 search asked for (alongside Evaluation Agent M-223, VQAScore M-225, Tarsier2 M-226). VideoJudge (M-219) supplies the *video-input-specific* judge evidence; Q-Align supplies the *output-format* evidence.

**M-216** — Gap 22, Tier 4 material gathering — MLLM content validator (DIRECT): structured-verdict prompting via discrete text-defined levels; open video-quality scorer.