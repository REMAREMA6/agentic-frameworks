# EBU QC item 0272B "Black Frames Report" v1.0 — the report item for black frames (commercial black, slate black, sponsor black…)

- **Title:** EBU.IO/QC — item 0272B "Black Frames Report" v1.0
- **Author/Site:** European Broadcasting Union (EBU), Strategic Programme for Quality Control — lead editor Frans DE JONG (EBU)
- **Source URLs:** https://qc.ebu.io/items/0272B (fetched directly); versioned URL https://qc.ebu.io/items/0272B/versions/1-0-0/
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official EBU QC platform; definitions published under CC-BY 4.0; page fetched directly and verbatim.

**Capture note:** Item page fetched directly on 2026-09-10; the definition line, alias list, worked example, and remarks captured verbatim. As with 0044B (M-169), the page displayed the platform banner ("QP API v1/v2 output frozen. — Publishing temporarily disabled. API v3 in test (currently ALSO shows Items in draft!).") — a platform-status note only. Legitimacy flag: official standards-body publication (CC-BY 4.0).

---

## 1. What it says (verbatim excerpts — EBU QC platform, item 0272B v1.0)

Definition:

> "Only used in Reports, where the system reports where the black segments appear (including their duration)."

Aliases: "black frames", "splice points", "commercial black", "slate black", "black leader", "black tail", "sponsor black".

Header keywords: "Required Black Frames / E.g. Commercial Black / Reports Black / Location, Duration". Category: objective. Status: published. Lead editor: Frans DE JONG (EBU). Type: Report (not Check).

Worked example:

> "Output: "Black Frames Segment" from 10:00:00:00 to 10:00:05:00 Output: "Black Frames Segment" from 10:04:01:00 to 10:04:01:06"

Remark: "Used as a Report. The system reports the video segments that are black frames."

Parameter model: **No inputs.** One output: "Black Frames Segment" (BlackFramesSegment, locator).

Remarks:

> "Black frames are required for various broadcaster requirements, including commercial breaks, sponsor messages, programme formatting (e.g. between end of slate and programme). Note: to check for unexpected black frames (or frames of any other colour), see: #0016B (Latest version)"

## 2. Facts

- 0272B "Black Frames Report" v1.0 (lead editor Frans DE JONG, EBU) is a **Report-type** item: it has no inputs and reports black-frame segments (start, end, duration) via "Black Frames Segment" locators.
- Its alias list names the *intentional* black-frame categories: splice points, commercial black, slate black, black leader, black tail, sponsor black.
- The remarks state flatly that black frames are required for broadcaster requirements — commercial breaks, sponsor messages, programme formatting.
- The same remarks route *unexpected* black frames (or any other constant colour) to item **0016B** (M-170).

## 3. What it teaches

- Broadcast QC separates **intentional black** (a required part of the deliverable: commercial breaks, slates, leaders/tails, sponsor messages) from **unexpected black** (a defect: 0016B). 0272B exists solely to report where the intentional black segments are.
- The consequence for an output validator: "black frames found" is not automatically a failure. The validator must classify black segments against the deliverable spec (which black is planned — leader, slate, tail) before flagging.
- The report item is trivially simple — no inputs, locator list output — which is the shape of a *black-frame report*: segment start/end/duration, nothing more.
- The EBU taxonomy gives the vocabulary an agent can use when deciding whether a black run is a defect: commercial black / splice point / slate black / black leader / black tail / sponsor black vs unexpected constant-colour.

**Cross-check note:** the "see 0016B" routing is explicit on the page and matches M-170 (unexpected constant-colour); "commercial black" also appears in ComSkip's commercial-black detection (M-172) and in blackdetect's stated use cases (M-167); the requirement that black be *planned* interacts with EBU 0044B's freeze "Ignore Black" input (M-169).

**M-171** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: the EBU black-frames report — intentional (commercial/slate/sponsor/leader/tail) vs unexpected black, and the taxonomy that decides "defect or planned break".