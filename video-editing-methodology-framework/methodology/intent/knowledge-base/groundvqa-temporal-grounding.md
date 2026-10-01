# groundvqa-temporal-grounding — temporal grounding + QA answered jointly in long egocentric videos; segment-localize-then-answer evidence (VLM-as-tool systems — Gap 23)

- **Source:** "GroundVQA: Grounding Video Question Answering for Long Egocentric Videos", arXiv:2312.06505 (v1 11 Dec 2023, later revisions), Ego4D challenge (CVPR 2024 / Ego4D workshop). https://arxiv.org/abs/2312.06505
- **Captured from:** Search crawl excerpts (arXiv HTML/abs) from a prior research session; not directly fetched this session.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM — search-crawl excerpts only, captured earlier (re-verify page-level details from the PDF on first build use).

**Capture note:** Findings carried over from an earlier session's search crawl; title/ID verified against arXiv.

---

## 1. What it says (verbatim excerpts)

> (paraphrase from search capture) Motivates that long egocentric video QA needs the model to *find* the relevant segment before (or while) answering — temporally localize the evidence segment and answer the question concurrently.

> (paraphrase) Introduces a method that jointly performs temporal grounding (where in the video) and QA (what the answer is), with strong results on Ego4D-style long video.

> (paraphrase) Addresses the three Ego4D tasks: OpenQA (open-ended), CloseQA (multiple choice), and Video & Language Grounding (VLG — find the segment).

## 2. What it teaches

- **"Where + what" is a single tool-call contract:** the strongest video-understanding systems return *both* the answer and the temporal span it came from. That is precisely the vision tool output our framework's validator needs (defect + location, DIRECT-style).
- **Location-before-answer for long video:** hallucination risk drops when the model grounds the answer in a located segment first — the same "grounded verification" requirement as Gap 22.
- **Ego4D OpenQA/CloseQA/VLG as the task taxonomy** for "did the edit match what was asked, and where in the footage is that evidenced" — a ready-made evaluation split for our vision tool's QA behavior.

## 3. Facts

- GroundVQA: grounded videoQA for long egocentric video; temporal grounding + QA performed jointly.
- Evaluated on Ego4D tasks: OpenQA, CloseQA, VLG (temporal grounding).
- arXiv:2312.06505 (Dec 2023) — one of the earlier "localize then answer" long-video systems.

**Cross-check:** location+answer output = the DIRECT validator's defect+location verdict (Gap 22); evidential grounding pairs with AVP's time-stamped evidence (M-235) and VideoAgent2's uncertainty gating (M-233); egocentric content = dailies/coverage-checking materials in the KB.

**M-243** — Gap 23, Tier 4 material gathering — vision tool wiring: joint temporal grounding + QA; the locate-then-answer contract for tool outputs; Ego4D task taxonomy as an eval split.