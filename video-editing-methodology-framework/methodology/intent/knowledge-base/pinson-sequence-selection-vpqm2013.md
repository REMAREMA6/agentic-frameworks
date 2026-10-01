# pinson-sequence-selection-vpqm2013 — scientific guidance for choosing which material to review: balanced scene pools, wide coding-difficulty span, final selection on the target device (sampling strategy for review — Gap 21)

- **Source:** Margaret H. Pinson, et al., "How To Choose Video Sequences For Video Quality Assessment", Video Quality Experts Group / NTIA ITS, presented at VPQM 2013.
- **Captured from:** https://its.ntia.gov/publications/ (NTIA ITS publication page, "How To Choose Video Sequences For Video Quality Assessment", Pinson-VPQM-2013.pdf) — abstract and key wording via search-indexed capture at access time; PDF available for full text.
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — peer-reviewed conference presentation (VPQM) by a recognized VQA expert at NTIA/ITS (U.S. national lab); abstract captured via official NTIA publication page excerpts.

**Capture note:** NTIA's site serves the full PDF; the abstract/key passages captured via the indexed official page at access time. Legitimacy flag: official government-laboratory publication (primary).

---

## 1. What it says (verbatim excerpts)

> "We offer recommendations on how to choose video sequences for subjective video quality experiments, both single-stimulus (ACR) and paired comparison (PC) tests."

> "Tests should include a variety of scenes, carefully selected and balanced, with a mix of spatial detail and motion. Scenes should evenly span a wide range of coding difficulty."

> "We present techniques and example content for creating a set of video clips for video quality assessment. These techniques ensure that the set covers the range of quality levels, content, and applications of interest."

> "Scene selection has a strong impact on the outcome of video quality experiments … e.g., a scene that is easy to encode will show less distortion than a scene that is difficult to encode, so an experiment built on easy scenes will report better quality than one built on difficult scenes."

> (Associated guidance from the NTIA/VQEG practice documented in the same body of work) "Return to the source material and choose scenes that represent the range of coding difficulty … always perform final scene selection on the device under test."

## 2. Facts

- Selecting *which* material to show/measure is decisive for the outcome: easy-to-encode scenes flatter quality, hard scenes deflate it — the sample set shapes the reported verdict.
- Recommended selection criteria: **variety, balance (spatial detail + motion), and even span across coding difficulty**, plus coverage of the quality levels/applications of interest.
- Practical rule: choose from source material and do final selection **on the device under test** — selection must be validated on the actual rendering target, not abstractly. (The NTIA/VQEG example content is hosted on CDVL, www.cdvl.org.)

## 3. What it teaches

- For the framework's review stage, *which clips/segments get sampled for quality measurement* should be a deliberate, balanced selection — not convenience sampling: **span a wide range of difficulty** (easy and hard content, high- and low-motion), so the review verdict isn't biased by what was picked.
- The "device under test" rule maps directly to the framework: final review/verification must run against the *actual* rendered/exported artifact (the framework's render-validation and no-gap pixel-check gates), not an abstract preview.
- This is the scientific justification behind the brief's sub-area (d): if you cannot check everything, at least balance what you check across difficulty and motion rather than checking an easy subset.

**Cross-check:** the balanced-selection principle underlies Google's "don't upconvert SD to HD" note (M-207); "evaluate on the changed/selected set" mirrors SonarQube's new-code period (M-213); cut-focused sampling (M-214) and fragment sampling (M-210) are the *where-in-time/frame* refinements of this *which-content* guidance.

**M-215** — Gap 21, Tier 4 material gathering — sampling strategy: choose review/assessment material deliberately — balanced, spanning coding difficulty, validated on the actual output device.