# judgelm-judge-bias-mitigation — fine-tuned judges: position/knowledge/format biases and their mitigations (validator failure modes — Gap 22)

- **Source:** Zhu, Wang, Wang — "JudgeLM: Fine-tuned Large Language Models are Scalable Judges", arXiv:2310.17631 (v1 26 Oct 2023, v2 1 Mar 2025), ICLR 2025. https://arxiv.org/abs/2310.17631
- **Captured from:** Direct webfetch of the arXiv abs page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — ICLR 2025, primary source captured.

**Capture note:** Abstract captured verbatim. Comments field confirms "JudgeLM is accepted by ICLR2025".

---

## 1. What it says (verbatim excerpts)

> "We train JudgeLM at different scales from 7B, 13B, to 33B parameters, and conduct a systematic analysis of its capabilities and behaviors."

> "We then analyze the key biases in fine-tuning LLM as a judge and consider them as position bias, knowledge bias, and format bias."

> "To address these issues, JudgeLM introduces a bag of techniques including swap augmentation, reference support, and reference drop, which clearly enhance the judge's performance."

> "Our JudgeLM is efficient and the JudgeLM-7B only needs 3 minutes to judge 5K samples with 8 A100 GPUs."

> "JudgeLM obtains high agreement with the teacher judge, achieving an agreement exceeding 90% that even surpasses human-to-human agreement."

## 2. Facts

- JudgeLM = fine-tuned LLM judges at 7B/13B/33B, trained on GPT-4-generated judgments over LLM-Generated answers, plus a new judge-evaluation benchmark.
- The named bias taxonomy: **position bias** (order of candidates), **knowledge bias** (judge's own knowledge overriding evidence), **format bias** (presentation/format of answers).
- The named mitigation bag: **swap augmentation** (swap candidate order in training), **reference support** (provide reference answers), **reference drop** (drop references when they hurt) — clearly improve judge performance.
- Efficiency: JudgeLM-7B judges 5K samples in 3 minutes on 8 A100s.
- >90% agreement with the teacher judge — exceeding human-to-human agreement; also extends to single-answer judging, multimodal judging, multiple answers, multi-turn chat.

## 3. What it teaches

- **The validator's failure-mode catalog, named:** position, knowledge, format biases — each with a concrete mitigation to implement (swap orders for pair comparisons, feed reference material, control how candidates are presented).
- Small fine-tuned judges are deployable and fast — a feasible in-framework validator path if API costs matter.
- Pairwise judging is the well-studied surface: for "which candidate shot sequence is better", judge pairs in both orders (swap augmentation) rather than absolute-scoring candidates.

**Cross-check:** bias names align with MT-Bench/Zheng (llm-as-a-judge-zheng.md) and the survey (M-221); mitigations align with Prometheus reference answers (M-218); "mid-tier tuned > frontier" aligns with VideoJudge (M-219) and TMLR 2026 (M-222).

**M-220** — Gap 22, Tier 4 material gathering — MLLM content validator (DIRECT): judge bias taxonomy + swap-augmentation/reference mitigations; scalable fine-tuned judging.