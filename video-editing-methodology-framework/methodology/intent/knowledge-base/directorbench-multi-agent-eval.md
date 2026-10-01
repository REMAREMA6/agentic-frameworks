# directorbench-multi-agent-eval — personalized multi-agent diagnostic benchmark for long-form video; 5 dimensions + checkpoint-level bottleneck localization (validator design — Gap 22)

- **Source:** (author team per arXiv listing) — "DirectorBench: Toward Personalized Multi-Agent Diagnostic Evaluation of Long-Form Video Generation", arXiv:2605.30090 (v1). https://arxiv.org/abs/2605.30090
- **Captured from:** Direct webfetch of the arXiv abs page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH-MEDIUM — recent peer-tracked benchmark paper, primary source captured; author list to be confirmed from the PDF on first build use.

**Capture note:** Abstract captured verbatim.

---

## 1. What it says (verbatim excerpts)

> "personalized multi-agent diagnostic evaluation" — evaluation is personalized to user profiles and runs as multiple specialist agents

> "80 metadata entries, 7 user profiles, 40 checkpoint criteria" — the evaluation surface is structured, not a single score

> "five dimensions: script, visual, audio, cross-modal, stability" — the rubric axes for long-form video quality

> "bottleneck localization" — the benchmark pinpoints which stage/checkpoint fails, not just overall quality

> "transition quality" reported at 0.256 (best 0.356) — the strongest shared failure point across models

## 2. Facts

- DirectorBench evaluates **long-form video generation** with a structured surface: 80 metadata entries, **7 user profiles**, **40 checkpoint criteria**, and human validation by 14 annotators.
- The rubric spans **five dimensions: script, visual, audio, cross-modal, stability**.
- Its output style is **diagnostic**: it localizes *where* the output fails (which user profile, which checkpoint/dimension) rather than emitting one global score.
- The headline finding: **transition quality is the system-wide bottleneck** (0.256 average; best model 0.356) — temporal transitions between shots/segments are the weakest link in long-form video.

## 3. What it teaches

- **Structured diagnostic verdicts beat single scores:** the validator should report per-dimension, per-checkpoint outcomes (mirroring DIRECT's M-1..M-5 per-dimension verdicts) so remediation knows where to act.
- **Personalization matters for judging:** the same film can be good for one user profile and bad for another — the validator's rubric needs user/target-awareness (the DIRECT prompt already carries the user's intent/spec).
- **Expect transitions to be the weak spot.** Published evidence across models puts transition quality far below other dimensions — the framework's structural/temporal checks (M-4) are the highest-value validator probes.

**Cross-check:** five dimensions = the DIRECT M-1..M-5 rubric mapped to field-standard axes (direct-paper.md, M-224's three dims); diagnostic output = DREAM's capability-parity principle (M-228) and Evaluation Agent's trends (M-223); transition bottleneck = why frame-boundary/whole-shot integrity checks matter (CutClaw M-232).

**M-229** — Gap 22, Tier 4 material gathering — MLLM content validator (DIRECT): diagnostic multi-dimension verdicts; user-profile awareness; transition-quality bottleneck evidence.