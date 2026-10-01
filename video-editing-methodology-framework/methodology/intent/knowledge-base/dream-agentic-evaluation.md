# dream-agentic-evaluation — agentic metrics for agentic outputs: capability parity, temporally aware coverage, grounded verification (validator design — Gap 22)

- **Source:** Ben Avraham, Perl, Katz, Goldman, Cohen-Or, Szpektor (Google Research) — "DREAM: Deep Research Evaluation with Agentic Metrics", ACL 2026 Long, aclanthology.org/2026.acl-long.448/. https://aclanthology.org/2026.acl-long.448/
- **Captured from:** Direct webfetch of the ACL Anthology page (verbatim abstract).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — ACL 2026 Long paper, primary source captured.

**Capture note:** Abstract captured verbatim.

---

## 1. What it says (verbatim excerpts)

> "agentic metrics: evaluators that exercise the same capabilities as the systems they judge" — the evaluator must **use tools**, not just read text, to check claims

> "capability parity" — if the judge cannot do what the system under evaluation does, its verdicts misjudge the system

> "temporally aware coverage" — coverage must account for time ordering and accumulation across the output

> "grounded verification" and "systematic reasoning probes" — claims are verified against sources, and reasoning is probed systematically rather than surface-read

> "Mirage of Synthesis" — a named failure where an evaluator rewards fluent-looking synthesis that is actually ungrounded

## 2. Facts

- DREAM targets evaluating **deep-research agent outputs** (which, like edited films, are long, multi-part, tool/environment-produced artifacts rather than short texts).
- Core proposal: **Agentic Metrics** — evaluator agents that mirror the judged system's own capabilities (including tool-use) before scoring.
- The paper explicitly names failures of non-agentic evaluation: **Mirage of Synthesis** (fluent but fabricated synthesis rewarded), insufficient temporal/accumulation awareness, ungrounded verification.
- Metrics include: query-agnostic adaptive metrics and evaluator-tool-use for temporal validity and factual correctness.

## 3. What it teaches

- **Give the validator tools, not just text:** the "Quality Assessment Specialist" will misjudge a rendered film if it cannot actually inspect the render (frames, timestamps, scene boundaries) — evidence that the validator role needs the framework's probe/vision tools, not a bare LLM.
- **Name and guard against the Mirage-of-Synthesis failure:** a judge that rewards fluent packaging over grounded output is exactly what a production renderer must not reward — the validator's verdict contract must require evidence citations (which check, which frame range).
- Temporally aware evaluation validates the DIRECT prompts' temporal/structure dimensions (M-1..M-4) — long-format outputs need time-conscious scoring, not point-in-time scoring.

**Cross-check:** tool-using evaluator = why VQAScore (M-225) and frame probes are validator components; long-format = the same reason DirectorBench (M-229) uses checkpoint-level diagnostics; evidence-citing verdicts = Prometheus feedback format (M-218).

**M-228** — Gap 22, Tier 4 material gathering — MLLM content validator (DIRECT): agentic-metrics design principle; capability-parity requirement; Mirage-of-Synthesis failure guard.