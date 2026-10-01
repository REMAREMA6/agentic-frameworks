# EditIQ — automated cinematic editing via dialogue interpretation + saliency (IUI '25)

- **Title:** EditIQ: Automated Cinematic Editing of Static Wide-Angle Videos via Dialogue Interpretation and Saliency Cues
- **Author/Site:** Rohit Girmaji, Bhav Beri, Ramanathan Subramanian, Vineet Gandhi (CVIT, IIIT Hyderabad; University of Canberra) — 30th International Conference on Intelligent User Interfaces (IUI '25), March 24-27 2025, Cagliari, Italy
- **Source URLs:** ACM DL page (403 via webfetch; citation verified) https://doi.org/10.1145/3708359.3712113 ; author PDF https://cvit.iiit.ac.in/images/ConferencePapers/2025/EditIQ.pdf
- **Date accessed:** 2026-09-10

**Capture note:** PDF downloaded and text-extracted to `/tmp/opencode/gap10/editiq-cvit.txt` (920 lines). ACM dl.acm.org webfetch returns 403; the open author PDF (CVIT IIIT Hyderabad) captured instead. Peer-reviewed conference paper (IUI '25, pages 609-623, published 24 March 2025). Legitimacy flag: peer-reviewed.

---

## 1. What it says (verbatim excerpts — EditIQ, IUI '25)

Abstract:

> "We present EditIQ, a completely automated framework for cinematically editing scenes captured via a stationary, large field-of-view and high-resolution camera. From the static camera feed, EditIQ initially generates multiple virtual feeds, emulating a team of cameramen. … we employ a two-pronged approach: (1) a large language model (LLM)-based dialogue understanding module to analyze conversational flow, coupled with (2) visual saliency prediction to identify meaningful scene elements and camera shots therefrom. We then formulate cinematic video editing as an energy minimization problem over shot selection, where cinematic constraints determine shot choices, transitions, and continuity."

Rushes concept:

> "These virtual camera shots termed rushes are subsequently assembled using an automated editing algorithm, whose objective is to present the viewer with the most vivid scene content."

Evaluation:

> "Efficacy of EditIQ against competing baselines is demonstrated via a psychophysical study involving twenty participants on the BBC Old School dataset plus eleven theatre performance videos."

Motivation (reaction shots):

> "Reaction shots, in particular, are vital in editing as they convey the emotional tone of the scene, enhancing the viewer's engagement with the scene and their perceptual understanding."

## 2. Facts

- EditIQ: fully automated cinematic editing from a single static wide-angle camera; generates multiple virtual feeds (simulated cameramen) then selects shots.
- Two understanding modules: LLM dialogue interpretation (analyze conversational flow) + visual saliency (identify meaningful scene content).
- Editing formulated as energy minimization over shot selection with cinematic constraints (transitions, continuity).
- Evaluated with 20 participants on the BBC Old School dataset + 11 theatre performance videos (psychophysical study).
- Published IUI '25, pages 609-623; DOI 10.1145/3708359.3712113; samples at editiq-ave.github.io.
- Authors from CVIT IIIT Hyderabad (Gandhi) + University of Canberra (Subramanian).

## 3. What it teaches

- The "virtual multiple cameras from one static wide shot + LLM dialogue interpretation + saliency" pipeline: an end-to-end automated rushes-generation → shot-selection assembly, with the reaction-shot rationale.
- Keywords: Automated Editing, Dialogue Interpretation, LLMs, Visual Saliency, Cinematic Video Editing, Shot Selection, Dynamic Programming.
- A concrete psychophysical evaluation design (20 participants, two datasets) for judging automated editing output.

**Cross-check note:** complements AURORA/HIVE-style perception works (M-38/46) and the shot-selection material in M-80's field; distinct from flag-taxonomy sources (M-67/68).