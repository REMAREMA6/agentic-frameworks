# slimplm-proxy-retrieval — SlimPLM: a small "proxy" model predicts per-token usefulness of a larger model's generation, letting retrieval happen mid-generation only where the weak model hesitates (trigger-pattern validity caveats — Gap 27)

- **Source:** Mi, Zhou, Wu, Zhou, Xu et al. — "SlimPLM: Accelerating LLM Inference by Identifying and Keeping the Flow of Critical Tokens", arXiv:2402.12052. https://arxiv.org/abs/2402.12052
- **Captured from:** Direct fetch of the arXiv abs/HTML in the Gap 27 research session (verbatim abstract segments).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM — preprint (Feb 2024, peer venue not verified); mechanism verified from the abstract; retrieved as a proxy-trigger design example.

**Capture note:** Not a retrieval paper per se — it shows a *weak model used as an on-the-fly gate* for lookups, which is the same gating pattern as KB-lookup decisions, from the accelerator side.

---

## 1. What it says (verbatim excerpts)

> "To be convenient, we call generation from the small model the generation path and generation from the LLM the assembly path. Specifically, we first leverage a small and weak model to generate the draft by predicting either real or special tokens."

> "each special token identifies whether the current position is the key point for LLM assembly" (paraphrase of the special-token mechanism)

> Inference acceleration is achieved by drafting with the small model and letting the big model assemble only at the critical positions. (paraphrase of the pipeline)

## 2. What it teaches

- **A weak, cheap model can decide where to look:** SlimPLM's small model marks positions where the big model must take over — conceptually the same delegation the framework wants: a cheap determinable signal (low confidence / key point) decides where deeper processing (KB lookup) is invoked.
- **The gate fires mid-flow, not only at the start:** the trigger can be applied per-position/per-step, matching DRAGIN M-257 and FLARE M-256's mid-generation lookup patterns.
- **Cost architecture precedent:** big-model steps at critical points + weak-model steps elsewhere = where the framework's "only look up when necessary" economy comes from (cf. MBA-RAG M-272's accuracy−cost reward).
- MEDIUM caveat: this is an inference-acceleration paper — the idea transfers, but the mechanism (token usefulness) does not directly evaluate answerability.

## 3. Facts

- Pipeline: small model drafts (generation path) with special tokens marking critical positions; large model assembles at those positions (assembly path).
- Purpose: accelerate LLM inference by reducing big-model steps to the critical tokens.
- Status: preprint, arXiv 2402.12052 (Feb 2024); peer venue not verified.

**Cross-check:** proxy-model pattern = the "small model routes the big model" family (Adaptive-RAG M-269's T5-large, MBA-RAG M-272's DistilBERT); its mid-generation gate matches FLARE M-256/DRAGIN M-257; keep as a design-idea only, given its acceleration framing.

**M-275** — Gap 27, Tier 6 material gathering — knowledge-lookup necessity: the weak-proxy-marks-critical-points pattern as a mid-stream lookup-gate analogy.