# Prover-Verifier Games improve legibility of LLM outputs — training outputs to be checkable

- **Title:** Prover-Verifier Games improve legibility of LLM outputs
- **Author/Site:** Jan Hendrik Kirchner, Yining Chen, Harri Edwards, Jan Leike, Nat McAleese, Yuri Burda (OpenAI). arXiv:2407.13692 [cs.CL], submitted 18 Jul 2024 (v2 1 Aug 2024).
- **Source URLs:** https://arxiv.org/abs/2407.13692
- **Date accessed:** 2026-09-10

**Capture note:** captured via direct webfetch of the arXiv abstract page — abstract verbatim; paper body not captured. Legitimacy flag: arXiv preprint by OpenAI (widely cited; presented at a NeurIPS 2024 workshop per citation practice — venue not stated on the abs page).

---

## 1. What it says (verbatim excerpts — Prover-Verifier Games, arXiv 2407.13692)

Abstract:

> "One way to increase confidence in the outputs of Large Language Models (LLMs) is to support them with reasoning that is clear and easy to check -- a property we call legibility. We study legibility in the context of solving grade-school math problems and show that optimizing chain-of-thought solutions only for answer correctness can make them less legible. To mitigate the loss in legibility, we propose a training algorithm inspired by Prover-Verifier Game from Anil et al. (2021). Our algorithm iteratively trains small verifiers to predict solution correctness, 'helpful' provers to produce correct solutions that the verifier accepts, and 'sneaky' provers to produce incorrect solutions that fool the verifier. We find that the helpful prover's accuracy and the verifier's robustness to adversarial attacks increase over the course of training. Furthermore, we show that legibility training transfers to time-constrained humans tasked with verifying solution correctness. Over course of LLM training human accuracy increases when checking the helpful prover's solutions, and decreases when checking the sneaky prover's solutions. Hence, training for checkability by small verifiers is a plausible technique for increasing output legibility. Our results suggest legibility training against small verifiers as a practical avenue for increasing legibility of large LLMs to humans, and thus could help with alignment of superhuman models."

## 2. Facts

- **Legibility**: reasoning that is clear and easy to check; optimizing chain-of-thought solutions only for answer correctness can make them *less* legible.
- Training algorithm (from the PVG of Anil et al. 2021): iteratively train **small verifiers** to predict solution correctness, **"helpful" provers** to produce correct solutions the verifier accepts, and **"sneaky" provers** to produce incorrect solutions that fool the verifier.
- Results: helpful prover's accuracy and verifier's robustness to adversarial attacks increase over training.
- Transfer to humans: under time constraints, human accuracy increases when checking helpful prover solutions and decreases when checking sneaky prover solutions.
- Conclusion: training for checkability by small verifiers is a plausible technique for increasing output legibility of large LLMs to humans.

## 3. What it teaches

- "Checkable on purpose" is a trainable property of outputs: the same content can be made more or less legible, and correctness-only optimization can actively reduce legibility.
- Implementation pattern for Gap 28's gate: a small, cheap verifier CAN be the checkpoint for a much larger model's output — small verifiers gate the outputs of larger models reliably.
- The helpful/sneaky prover framing gives the test design for a consultation gate: does the check accept correct consultations and reject plausible-but-wrong ones (robustness to adversarial/optimized presentation)?

**Cross-check note:** 2024 update of the PVG (M-92); small-verifier-gates-large-model is the direct practical pattern for a mental-model consultation checker; "optimizing for correctness reduces legibility" complements Thread C's faithfulness findings (M-105, M-106).

---

**M-93** — Gap 28, Thread A research — verification research thread.