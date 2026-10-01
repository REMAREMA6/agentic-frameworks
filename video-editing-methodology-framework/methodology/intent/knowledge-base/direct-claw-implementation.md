# direct-claw-implementation — the DIRECT framework's real implementation on GitHub: three-tier pipeline, validator loop, Qwen3-VL backend (implementation anchor — Gap 22)

- **Source:** AK-DREAM (Maintainer, Xidian University) — "DIRECT-Claw" repository, https://github.com/AK-DREAM/DIRECT-Claw (README.md).
- **Captured from:** Direct webfetch of raw.githubusercontent.com/AK-DREAM/DIRECT-Claw/main/README.md (verbatim README content).
- **Date accessed:** 2026-09-11
- **Reliability tag:** HIGH — the official implementation repo of the DIRECT paper (which is itself stored as direct-paper.md); MIT license; README captured verbatim.

**Capture note:** README captured verbatim from the repo's main branch. This is the *implementation* counterpart to the DIRECT paper material: the paper describes the architecture; DIRECT-Claw is the running code with the concrete dependency footprint.

---

## 1. What it says (verbatim excerpts)

> "DIRECT-Claw: Feedback-Empowered Prompting for Long-Form Video Editing" / the DIRECT framework implemented in code

> three-tier modules: **Screenwriter**, **Director**, **Editor**

> "the validator detects editing failures caused by rigid constraints and prompts query adjustment" — the validator's output feeds back into the pipeline, exactly the DIRECT loop

> backend: **Qwen3-VL-8B** (open multimodal judge/auditor)

> dependencies: OpenCLIP, RAFT, U-2-Net, FFmpeg, PySceneDetect

> license: MIT — fully open source

## 2. Facts

- DIRECT-Claw is the **official DIRECT implementation** (paper = arXiv:2604.04875 per the repo; that paper material is stored as direct-paper.md in this KB).
- Pipeline modules: **Screenwriter** (script + spec), **Director** (shot planning), **Editor** (clip splicing) — the three-tier structure from the paper.
- The **validator** component runs the audit (defect + location), and — critically — when editing fails due to **rigid constraints**, it **adjusts the query/prompt** and the pipeline re-runs: a closed feedback loop, not a one-shot pass.
- Judge/auditor backend: **Qwen3-VL-8B** — an open multimodal model, so the whole stack runs without proprietary API calls.
- Dependency footprint: OpenCLIP, RAFT (optical flow), U-2-Net (saliency), FFmpeg, PySceneDetect — the same deterministic visual-analysis tools the framework's probe layer already uses.
- MIT licensed — redistribution and modification unrestricted.

## 3. What it teaches

- **The validator is a loop, not a gate:** DIRECT-Claw's validator doesn't just pass/fail — on failure it rewrites the offending query and re-runs the pipeline. The framework's Gap 22 target is exactly this behavior (defect + location + actionable correction).
- **An open, runnable reference implementation exists** with a concrete model choice (Qwen3-VL-8B) and tool stack — the framework can run DIRECT-Claw as a baseline and diff its verdicts against the planned in-house validator.
- **Documented "rigid constraint" failure mode:** the DIRECT validator's own README names the case where hard constraints (e.g., "exactly 2 people on stage") break editing — giving the failure-mode catalog a concrete instance to test against.
- The tool overlap (OpenCLIP/FFmpeg/PySceneDetect/optical flow) means the validator stage plugs into existing framework capabilities rather than requiring new infrastructure.

**Cross-check:** paper = direct-paper.md; loop-after-failure = Evaluation Agent's multi-round design (M-223) and AuDirector's critic loop (M-227); Qwen3-VL-8B open judge = the model choice Tier 4 will compare against OpenAI/Anthropic judges (M-222's mid-tier lesson); rigid-constraint failures = the same failure DIRECT's own M-5 semantic alignment dimension must catch.

**M-231** — Gap 22, Tier 4 material gathering — MLLM content validator (DIRECT): official implementation reference; validator-feedback loop; open model+tool stack; rigid-constraint failure mode.