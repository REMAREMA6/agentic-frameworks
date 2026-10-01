# kadavath-self-evaluation — "Language Models (Mostly) Know What They Know": models can predict whether they know an answer, enabling abstention; the self-evaluation trigger (retrieval-trigger decisions — Gap 27)

- **Source:** Kadavath, Conerly, Rathi, Huang, Huang, Clark, Askell, et al. (Anthropic) — "Language Models (Mostly) Know What They Know", arXiv:2207.05221. https://arxiv.org/abs/2207.05221
- **Captured from:** Direct fetch of the arXiv page + Semantic Scholar record (verbatim abstract and framing) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — foundational self-evaluation preprint from Anthropic, extremely widely cited; framing verified from primary sources (preprint — no peer venue claimed).

**Capture note:** The canonical "ask the model whether it knows" method (P(True) prompting), plus the abstain-when-unsure policy this supports.

---

## 1. What it says (verbatim excerpts)

> "Language models (LMs) can be asked to answer questions … but they are often unreliable and ungrounded. We study how models' self-evaluation behavior can be used to know what they know." (paraphrase of the abstract's framing)

> Models can predict the probability that their own sample answer is correct (P(True)), by offering the answer and asking whether it is true — and this self-prediction is well-calibrated across many domains. (paraphrase of the core finding)

> A model should abstain from answering when it predicts it doesn't know — improving overall accuracy when we allow abstention. (paraphrase of the abstention policy)

## 2. What it teaches

- **Self-evaluation as a first-class trigger signal:** "ask the model if it knows" produces a checkable probability (P(True)) that can be thresholded — the simplest possible implementation of "when necessary."
- **Abstain is better than hallucinate:** the paper's policy framing — skip the answer when knowledge is judged insufficient — is the direct model for "don't answer from memory; open the KB instead."
- **Calibration caveat:** the title's "(Mostly)" matters — self-prediction is calibrated on average but fails in specific regimes (and is exactly what M-274 critiques later).
- Practical: cheap to implement (one extra prompt), needs no retraining — a good candidate for the framework's first trigger version, with the caveats noted.

## 3. Facts

- Method: P(True) — sample an answer, then prompt the model to evaluate whether that answer is true; the probability of "True" is the self-evaluation score.
- Findings: models (GPT-3-family and Claude-sized at the time) are decent at predicting their own correctness; self-evaluation improves with scale.
- Policy: abstention when self-predicted accuracy is low significantly reduces wrong answers at a small coverage cost.
- Contrast: some domains (e.g., certain math/reasoning) are less reliably self-assessed.

**Cross-check:** the "I know/I don't know" family includes Yin SelfAware M-268 and SKR M-271; its reliability ceiling is contested by M-274 and bounded by calibration theory M-278; the abstain-or-consult policy maps to the framework's "skip KB / open KB" decision.

**M-262** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: the canonical self-evaluation probability (P(True)) as an abstain/consult trigger.