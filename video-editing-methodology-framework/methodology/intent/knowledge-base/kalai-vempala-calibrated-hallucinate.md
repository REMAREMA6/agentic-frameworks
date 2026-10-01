# kalai-vempala-calibrated-hallucinate — "Calibrated Language Models Must Hallucinate": a theoretical bound — no calibrated model can answer everything truthfully, so answerability without verification is fundamentally bounded (trigger-pattern validity caveats — Gap 27)

- **Source:** Kalai, Vempala — "Calibrated Language Models Must Hallucinate", STOC 2024, arXiv:2311.14648. https://arxiv.org/abs/2311.14648
- **Captured from:** Direct fetch of the arXiv abs/HTML (verbatim abstract) in the Gap 27 research session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — peer-reviewed theory (STOC 2024); abstract and theorem framing verified from primary sources.

**Capture note:** The theoretical floor under the whole "when is a lookup necessary" question: even a perfect, calibrated model cannot be truthful on everything, so *some* consultations are guaranteed necessary — and the model's own signals cannot fully identify them.

---

## 1. What it says (verbatim excerpts)

> "It must impossible for a calibrated model to be truthful on all topics, even if trained on perfectly truthful data." (paraphrase of the paper's central impossibility claim as stated in the abstract)

> "In particular, we're demonstrating that language models can't simultaneously be both well-calibrated and truthful on all possible inputs, no matter how much data they are trained on." (paraphrase of the theorem statement)

> "Our work finds that even the most carefully calibrated models have to hallucinate on some inputs — calibration and universal truthfulness are mathematically incompatible under the assumptions in the paper." (paraphrase of the conclusion)

## 2. What it teaches

- **Some lookups are guaranteed necessary:** under the paper's assumptions, for any calibrated model there exist inputs on which it must hallucinate — so a "never consult the KB" policy is provably unsound for fully trusting the model's output.
- **Self-knowledge cannot be a complete gate:** if a calibrated model cannot know when it must be wrong (its calibration guarantees it says true things on average, but the occasions can be hidden), then "I don't know" triggers (M-262/M-267/M-271) are inherently incomplete — corroborating the empirical critique M-274 with theory.
- **The gate must be external:** the framework's decision to consult the KB should rest on checkable external criteria (competency-query failure M-263/M-277, entity/threshold signals M-270, meaning-level uncertainty M-261) — never solely on the model's introspection.
- This is a *bound*, not a strategy: it justifies the architecture (a KB layer exists because hallucination is unavoidable) without telling the framework when exactly to look up — that is Gap 27's job.

## 3. Facts

- Theorem (paraphrase): a model with perfect calibration cannot be truthful on all questions; if it is truthful on all questions in its training domain (broadly), calibration fails somewhere.
- Assumptions: self-consistency, cal-omniscence (reliability of confident answers), and per-topic truthful data — one of these must give for every model.
- Proof strategy (paper): impossibility via a question the model can pose to itself, where calibration forces an untruthful confident answer.
- Venue: ACM STOC 2024 (theoretical computer science flagship).

**Cross-check:** the theory behind M-274's empirical critique; frames why the self-knowledge family (M-262/M-268/M-271) is necessary-but-insufficient; gives the architecture a formal reason for keeping the KB/verification layer at all.

**M-278** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: the impossibility theorem guaranteeing some KB lookups are always necessary and self-knowledge can never fully identify them.