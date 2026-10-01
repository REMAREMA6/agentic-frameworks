# MLE-bench — evaluating agents by measurable outcome metrics on held-out data

- **Title:** MLE-bench: Evaluating Machine Learning Agents on Machine Learning Engineering
- **Author/Site:** Jun Shern Chan, Neil Chowdhury, Oliver Jaffe, James Aung, Dane Sherburn, Evan Mays, Giulio Starace, Kevin Liu, Leon Maksin, Tejal Patwardhan, Lilian Weng, Aleksander Mądry (OpenAI). arXiv:2410.07095 [cs.CL], submitted 9 Oct 2024 (v6 26 Feb 2025). ICLR version.
- **Source URLs:** https://arxiv.org/abs/2410.07095
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: peer-reviewed (ICLR); arXiv preprint; note author list includes Dane Sherburn (distinct from the M-109 Sherburn — unrelated author names).

---

## 1. What it says (verbatim excerpts — MLE-bench, arXiv 2410.07095)

Abstract:

> "We introduce MLE-bench, a benchmark for measuring how well AI agents perform at machine learning engineering. To this end, we curate 75 ML engineering-related competitions from Kaggle, creating a diverse set of challenging tasks that test real-world ML engineering skills such as training models, preparing datasets, and running experiments. We establish human baselines for each competition using Kaggle's publicly available leaderboards. We use open-source agent scaffolds to evaluate several frontier language models on our benchmark, finding that the best-performing setup--OpenAI's o1-preview with AIDE scaffolding--achieves at least the level of a Kaggle bronze medal in 16.9% of competitions. In addition to our main results, we investigate various forms of resource scaling for AI agents and the impact of contamination from pre-training. We open-source our benchmark code to facilitate future research in understanding the ML engineering capabilities of AI agents."

## 2. Facts

- MLE-bench: 75 ML-engineering competitions curated from Kaggle; tasks test training models, preparing datasets, running experiments.
- Human baselines established per competition using Kaggle's public leaderboards.
- Best setup (o1-preview + AIDE scaffolding) reaches at least Kaggle-bronze level in 16.9% of competitions.
- Also investigates resource scaling for agents and pre-training contamination.
- Code open-sourced (github.com/openai/mle-bench).

## 3. What it teaches

- **Metric-based outcome verification**: an agent's work is scored by the objective evaluation metric the competition defines — the artifact must achieve a measurable result on held-out data; the agent's own report of its work is irrelevant to the score.
- Benchmarking against **human leaderboard baselines**: the "did it actually work" bar is set by humans doing the same task — a calibration Gap 28 can reuse (what would a human consultant's record look like?).
- Agent evaluation at engineering scale requires outcome metrics, because process description is cheap to fake but metrics are not.

**Cross-check note:** the metric-outcome pattern joins state-checking (M-99) and test-checking (M-100) as the three proof-of-process mechanisms; the contamination investigation parallels the faithfulness/citation concerns in Thread C.

---

**M-101** — Gap 28, Thread B research — proof-of-process / proof-of-work thread.