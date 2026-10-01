# videojudge-video-understanding-judge — MLLM-as-a-judge for video understanding: video input beats long CoT (validator input format — Gap 22)

- **Source:** Waheed, Wu, Alharthi, Kim, Raj — "VideoJudge: Bootstrapping Enables Scalable Supervision of MLLM-as-a-Judge for Video Understanding", arXiv:2509.21451 (v1, 25 Sep 2025), Work in progress. https://arxiv.org/abs/2509.21451
- **Captured from:** Direct webfetch of the arXiv abs page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH-MEDIUM — peer-review-pending preprint (comments: "Work in progress"), but the finding is directly testable; primary source captured.

**Capture note:** Abstract captured verbatim. Authors include Seungone Kim (Prometheus lineage). The "instance-specific rubrics" detail was noted in the session search results of the paper's HTML but is not in the abs-page abstract — treat as paper-body detail, not this capture.

---

## 1. What it says (verbatim excerpts)

> "we introduce VideoJudge, a 3B and 7B-sized MLLM judge specialized to evaluate outputs from video understanding models (i.e., text responses conditioned on videos)."

> "To train VideoJudge, our recipe builds on the interplay between a generator and an evaluator: the generator is prompted to produce responses conditioned on a target rating, and responses not matching the evaluator's rating are discarded."

> "Across three out of four meta-evaluation benchmarks, VideoJudge-7B outperforms larger MLLM judge baselines such as Qwen2.5-VL (32B and 72B)."

> "Notably, we find that LLM judges (Qwen3) models perform worse than MLLM judges (Qwen2.5-VL) and long chain-of-thought reasoning does not improve performance, indicating that providing video inputs is crucial for evaluation of video understanding tasks."

## 2. Facts

- VideoJudge is a 3B/7B **MLLM judge specialized for video understanding** — an evaluator that consumes video-conditioned responses.
- Training recipe: **generator-evaluator bootstrapping** — a generator produces responses conditioned on a target rating; responses that don't match the evaluator's own rating are discarded (self-filtering training signal, scalable without human annotation).
- VideoJudge-7B outperforms Qwen2.5-VL 32B and 72B judges on 3 of 4 meta-evaluation benchmarks — a small tuned judge beats much larger frontier judges.
- Key evidence for input format: **LLM-only judges (Qwen3) are worse than MLLM judges (Qwen2.5-VL), and long CoT does not improve performance — video input is what matters.**

## 3. What it teaches

- **Input-format evidence for the content validator:** give it actual video (frames/clips), not text-only captions; do not rely on long chain-of-thought to compensate for missing visual input.
- **Bootstrap training recipe** for a future in-house judge: generator/evaluator disagreement filtering creates clean judge training data without human labels — the scalable path if the framework ever wants its own specialist judge instead of a leased API model.
- **Sizing evidence:** a small (7B) tuned MLLM judge can beat frontier judges on consistency — "mid-tier + tuning beats frontier" echoes the TMLR 2026 finding (M-222) and JudgeLM (M-220).

**Cross-check:** video-input-over-CoT = the framing that makes Gap 16 (frame extraction) the validator's front end; tuned-small-judge = JudgeLM (M-220) and Judging-the-Judges (M-222); the generator/evaluator loop parallels Evaluation Agent's few-sample dynamic rounds (M-223).

**M-219** — Gap 22, Tier 4 material gathering — MLLM content validator (DIRECT): video-input-is-crucial evidence; small tuned video judges via bootstrap supervision.