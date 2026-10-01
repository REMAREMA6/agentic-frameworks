# EBU QC item 0016B "Constant Colour Frames" v3.0 — the black/constant-colour frame check (duration, area, colour, tolerance)

- **Title:** EBU.IO/QC — item 0016B "Constant Colour Frames" v3.0
- **Author/Site:** European Broadcasting Union (EBU), Strategic Programme for Quality Control — lead editor Andrew Dunne (BBC)
- **Source URLs:** https://qc.ebu.io/items/0016B
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official EBU QC platform; definitions published under CC-BY 4.0; page fetched directly.

**Capture note:** Item page fetched directly; the check name, parameter rows and the causes sentence captured verbatim from the page. Legitimacy flag: official standards-body publication (CC-BY 4.0).

---

## 1. What it says (verbatim excerpts — EBU QC platform, item 0016B v3.0)

The check is titled "Constant Colour Frames" (v3.0, published; lead editor Andrew Dunne, BBC).

Parameter rows (as displayed on the item page): Minimum Duration — **3 frames**; Minimum Area — **90%**; Colour To Check — **#000000**; Colour Tolerance — **10.5%**.

On the causes of constant-colour frames:

> "Coloured frames can be caused by software errors in the production cycle (e.g. within GOP-based file structures, SDI failure, splicing errors, and unlinked content in NLEs)"

## 2. Facts

- 0016B "Constant Colour Frames" v3.0 is the EBU's check for frames of a constant colour (with the default target colour pure black, #000000).
- It is parameterised by four quantities: Minimum Duration (3 frames), Minimum Area (90% of the picture), Colour To Check (default #000000), Colour Tolerance (10.5%).
- The EBU's stated causes: "software errors in the production cycle" — GOP-based file structures, SDI failure, splicing errors, and unlinked content in NLEs.

## 3. What it teaches

- A black/constant-colour check is a **four-way conjunction**: duration AND spatial coverage AND target colour AND tolerance. A frame only counts when the affected area passes the coverage bar — the area parameter is what stops a letterbox bar, logo or vignette from flagging everything.
- The broadcast default for "black" is remarkably tight: target exactly #000000, tolerance 10.5%. "Black" is a narrow colour window, not "very dark".
- The cause list tells an editor which production defects manifest as constant-colour frames: SDI failures, splicing errors, unlinked NLE content, GOP-structure errors — i.e. when validating output, a black/constant-colour run is evidence of a render/pipeline failure, not just a stylistic choice.
- Duration is in frames (3) at this check's scale — again far shorter than the 2 s defaults of FFmpeg's blackdetect (M-167).

**Cross-check note:** 0272B (M-171) refers to 0016B for *unexpected* black; blackframe (M-168) measures per-frame blackness without this area/count semantics; Auto QC's black test (average brightness < 10/255, M-173) is a softer, brightness-based alternative to 0016B's colour-window definition; blackdetect's 98% ratio (M-167) sits close to 0016B's 90% area bar.

**M-170** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: the EBU's constant-colour/black-frame check — duration + area + colour + tolerance, and the production-error causes.