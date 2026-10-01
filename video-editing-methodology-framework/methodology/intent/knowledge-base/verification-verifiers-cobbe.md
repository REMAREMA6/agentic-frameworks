# Training Verifiers to Solve Math Word Problems — the separate-verifier pattern

- **Title:** Training Verifiers to Solve Math Word Problems
- **Author/Site:** Karl Cobbe, Vineet Kosaraju, Mohammad Bavarian, Mark Chen, Heewoo Jun, Lukasz Kaiser, Matthias Plappert, Jerry Tworek, Jacob Hilton, Reiichiro Nakano, Christopher Hesse, John Schulman (OpenAI). arXiv:2110.14168 [cs.LG], submitted 27 Oct 2021 (v2 18 Nov 2021).
- **Source URLs:** https://arxiv.org/abs/2110.14168
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: arXiv preprint by OpenAI authors (self-published, widely cited).

---

## 1. What it says (verbatim excerpts — Training Verifiers, arXiv 2110.14168)

Abstract:

> "State-of-the-art language models can match human performance on many tasks, but they still struggle to robustly perform multi-step mathematical reasoning. To diagnose the failures of current models and support research, we introduce GSM8K, a dataset of 8.5K high quality linguistically diverse grade school math word problems. We find that even the largest transformer models fail to achieve high test performance, despite the conceptual simplicity of this problem distribution. To increase performance, we propose training verifiers to judge the correctness of model completions. At test time, we generate many candidate solutions and select the one ranked highest by the verifier. We demonstrate that verification significantly improves performance on GSM8K, and we provide strong empirical evidence that verification scales more effectively with increased data than a finetuning baseline."

## 2. Facts

- GSM8K: 8.5K high-quality, linguistically diverse grade-school math word problems.
- Even the largest transformers fail on this distribution despite its conceptual simplicity.
- Proposed mechanism: train **verifiers to judge the correctness of model completions**; at test time generate many candidate solutions and select the one ranked highest by the verifier.
- Verification significantly improves GSM8K performance; verification scales more effectively with increased data than a finetuning baseline.

## 3. What it teaches

- Verification is a **separate function from generation**: a second model ("verifier") judges candidate outputs; the generator is not the judge of its own work.
- The "generate many, select by independent ranking" pattern: confidence comes from an external ranker, not from the producing model's self-report.
- Empirical claim to cite: verification outperforms and out-scales mere finetuning of the generator — the check is a distinct capability, not a prompt on the same model.

**Cross-check note:** origin of the verifier concept later refined by process supervision (M-88 Lightman) and by prover-verifier games (M-92 Anil, M-93 Kirchner); the "who checks what" structure is the basis for Gap 28's independent-consult proof.

---

**M-87** — Gap 28 (verifiable mental-model consultation), Thread A research — verification research thread.