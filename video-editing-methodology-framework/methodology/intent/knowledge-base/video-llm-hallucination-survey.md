# video-llm-hallucination-survey — video-LLM hallucinations: dynamic distortion vs content fabrication, root causes and mitigations (validator failure modes — Gap 22)

- **Source:** (author team per arXiv listing) — "Distorted or Fabricated? [Video Large Language Model Hallucination Survey]", arXiv:2604.12944 (v1 Apr 2026), ACL 2026 Findings. https://arxiv.org/abs/2604.12944
- **Captured from:** Direct webfetch of the arXiv abs page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — ACL 2026 Findings, primary source captured; exact title string to be confirmed from the PDF on first build use.

**Capture note:** Abstract captured verbatim. This is the dedicated survey on **video**-LLM hallucinations (distinct from the image-side survey in existing KB materials). The gap-22 relevance: any MLLM validator that reads frames/clips can itself hallucinate — the validator's verdict needs the same hallucination guards the survey catalogs.

---

## 1. What it says (verbatim excerpts)

> "dynamic distortion" vs "content fabrication" — the taxonomy split for video-LLM hallucinations

> "root causes: limited temporal representation and insufficient visual grounding"

> "mitigations: motion-aware encoders and counterfactual learning"

> "instruction-following errors" — one named subtype where the model claims output matches the prompt when it does not

## 2. Facts

- The survey offers a two-branch taxonomy of video-LLM hallucinations: **dynamic distortion** and **content fabrication** (each with subtypes per the survey body).
- Root causes named: **limited temporal representation** and **insufficient visual grounding** — the video-LLM fails precisely where videos differ from images.
- Mitigations named: **motion-aware encoders** and **counterfactual learning**.
- The community maintains a curated list of video-LLM hallucination resources (linked from the paper).

## 3. What it teaches

- **The validator is itself a hallucination risk:** a judging MLLM reading frames can *overstate* alignment (claiming instruction-following that did not happen) — the exact failure the DIRECT pipeline's validator must catch rather than cause.
- **Expect temporal-representation limits:** a judge given sparse frames may miss or invent motion — feed it temporal signals (frame pairs, motion, whole-shot boundaries), and cross-check with deterministic probes (VQAScore M-225, CLIP checks) rather than trusting prose alone.
- The taxonomy gives the validator's own failures a vocabulary — audit checklist items like "did the judge fabricate movement that isn't in the render?"

**Cross-check:** fabrication = Mirage of Synthesis (M-228); temporal-representation root cause = why spatiotemporal features matter (M-224) and why VideoJudge found video input crucial (M-219); grounding guards = VQAScore-style probes (M-225).

**M-230** — Gap 22, Tier 4 material gathering — MLLM content validator (DIRECT): validator-side hallucination taxonomy, root causes, mitigation vocabulary.