# lenswalk-reason-scheduled-observation — agent controls HOW it sees: parameterized observation toolkit where each tool call is scheduled by ongoing reasoning (VLM-as-tool systems — Gap 23)

- **Source:** "LensWalk: Agentic Video Understanding by Planning How You See in Videos", CVPR 2026 paper (Li et al.). https://openaccess.thecvf.com/content/CVPR2026/papers/Li_LensWalk_Agentic_Video_Understanding_by_Planning_How_You_See_in_CVPR_2026_paper.pdf
- **Captured from:** Search crawl of the CVPR 2026 Open Access PDF (verbatim excerpts).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM — CVPR 2026 posting captured via search excerpts; full PDF not fetched (page details may be truncated; re-verify on first build use).

**Capture note:** Excerpts captured from the CVPR 2026 Open Access PDF pages 19522 area via search crawl.

---

## 1. What it says (verbatim excerpts)

> "prevailing methods for video understanding are limited by the inherent disconnect between reasoning and perception: they rely on static, pre-processed information and cannot actively seek raw evidence from video as their understanding evolves."

> "Using a suite of versatile, Vision-Language Model based tools parameterized by these specifications, the agent can perform broad scans for cues, focus on specific segments for fact extraction, and stitch evidence from multiple moments for holistic verification."

> "the agent can decide what to ask but has little control over how the video is observed; the temporal coverage, sampling density, and composition of segments are largely fixed by the preprocessing pipeline or a small set of coarse tool options."

> "To flexibly acquire evidence, the LensWalk agent schedules its visual observation by parameterizing each tool call based on its ongoing reasoning."

> "Recent work on multimodal tool-use agents largely follows this perspective, but instantiates it along several directions… tool-based methods usually interface with video through preprocessed surrogates: they convert videos into databases of dense captions or clip embeddings, design indexing schemes, and then let the agent query these static repositories with text-based tools."

## 2. What it teaches

- **The next level of tool design (ask 1):** not just "call the vision tool with a range" but *parameterize the observation itself* — temporal coverage, sampling density, segment composition are arguments the agent decides per call based on its reasoning. The tool interface should expose observation parameters, not just a fixed query.
- **Why that matters:** the criticism of caption-database approaches (DVD-style) is that the agent "has little control over how the video is observed" — preprocessing fixes the temporal coverage. Since AVP (M-235) and LensWalk both target this from different angles, controllable observation is the emerging standard for video-agent tools.
- **Roles in a tool call:** broad scans for cues → focus on specific segments for fact extraction → stitch evidence from multiple moments for holistic verification. That's a natural API surface: `scan`, `focus`, `stitch`.
- **Memory grounding across multi-turn tool use** is named as a mechanism ("the memory grounding mechanisms that ensure multi-turn coherence").

## 3. Facts

- LensWalk = "Agentic Video Understanding by Planning How You See in Videos" (CVPR 2026).
- Core idea: reason-scheduled video observation — parameterize each tool call (coverage, sampling density, segment composition) via ongoing reasoning.
- Toolkit: VLM-based tools for broad scans, focused fact extraction, evidence stitching; memory grounding for multi-turn coherence.
- Contrasts with VLM baselines (o3, GPT-4.1, Gemini-2.5 Pro, Qwen2.5-VL-72B) and agentic methods (VideoAgent, VCA, MR.Video, DVD).

**Cross-check:** the anti-static-preprocessing argument unites LensWalk with AVP (M-235) against DVD/AVI database-first designs (M-234, M-239); "scan/focus/stitch" ≈ our planned vision_analyze tool's range+question contract; multi-turn memory coherence = the memory connector in MoReVQA (M-237).

**M-240** — Gap 23, Tier 4 material gathering — vision tool wiring: observation-parameterized tool calls; scan→focus→stitch roles; the static-preprocessing critique.