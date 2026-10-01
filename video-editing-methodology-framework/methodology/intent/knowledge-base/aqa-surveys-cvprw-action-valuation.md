# Action Valuation in Sports — Xarles et al. CVPRW 2025 survey

- **Title:** Action Valuation in Sports: A Survey
- **Author/Site:** Artur Xarles, Sergio Escalera, Thomas B. Moeslund, Albert Clapés — Universitat de Barcelona / Computer Vision Center / Aalborg University. CVPR 2025 Workshop (CVSPORTS), pages 6178-6188.
- **Source URLs:** Official open-access PDF https://openaccess.thecvf.com/content/CVPR2025W/CVSPORTS/papers/Xarles_Action_Valuation_in_Sports_A_Survey_CVPRW_2025_paper.pdf (the guessed non-workshop URL 404s — this is the corrected CVSPORTS path)
- **Date accessed:** 2026-09-10

**Capture note:** PDF downloaded and text-extracted to `/tmp/opencode/gap10/xarles-av-cvprw.txt` (675 lines). Peer-reviewed workshop survey paper. Legitimacy flag: peer-reviewed.

---

## 1. What it says (verbatim excerpts — Xarles et al., CVPRW 2025)

Definition:

> "Action Valuation (AV) has emerged as a key topic in Sports Analytics, offering valuable insights by assigning scores to individual actions based on their contribution to desired outcomes."

Scope & gaps:

> "Despite a few surveys addressing related concepts such as Player Valuation, there is no comprehensive review dedicated to an in-depth analysis of AV across different sports. … the field faces two key difficulties: the scarcity of extensive, publicly available datasets (see Section 3), and the lack of a standardized evaluation framework due to the absence of explicit ground-truth annotations (see Section 5)."

The taxonomy:

> "a taxonomy with nine dimensions related to the AV task, encompassing data, methodological approaches, evaluation techniques, and practical applications … nine primary dimensions: (T1) Data, (T2) Methodological Aspects, which includes: (T2.1) AV Framework, (T2.2) Architectural Modeling, (T2.3) Targeted Outcomes, (T2.4) Credit Assignment Horizon (CAH), (T2.5) Action Types, and (T2.6) Player-Aware Valuation, (T3) Evaluation, and (T4) Applications."

Applications:

> "player and team performance evaluation, injury prevention, game strategy optimization, and referee assistance."

## 2. Facts

- Action Valuation (AV) = assigning scores to individual actions by contribution to desired outcomes (e.g., a key pass increasing scoring chances; a last-man tackle preventing a goal).
- Nine-dimension taxonomy: (T1) Data; (T2) Methodological — Framework, Architectural Modeling, Targeted Outcomes, Credit Assignment Horizon, Action Types, Player-Aware Valuation; (T3) Evaluation; (T4) Applications.
- Two core difficulties: scarce public datasets; no standardized evaluation framework (no explicit ground-truth annotations).
- Applications: player/team performance evaluation, injury prevention, game strategy optimization, referee assistance.
- Authors from UB/CVC (Barcelona) and Aalborg University; workshop pages 6178-6188.

## 3. What it teaches

- A general valuation taxonomy (data / methodology / evaluation / applications) transferable to judging *actions within a performance* — the per-action contribution-to-outcome lens for evaluating takes.
- The "credit assignment" problem (per-action value when outcomes are delayed) is a recognized hard problem — same shape as judging which take of a dialogue "worked" relative to the final scene.

**Cross-check note:** sport-context variant of AQA (cf. M-81, M-82); distinct because it values individual actions toward game outcomes rather than overall performance quality.