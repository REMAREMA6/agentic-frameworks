# tektronix-scott-qc-workflows — the QC stage as a distinct process step in file-based workflows (review-stage orchestration — Gap 21)

- **Source:** Andrew Scott (Tektronix), "Understanding Quality Control for File-Based Video Workflows", The Broadcast Bridge, 8 March 2017.
- **Captured from:** https://www.thebroadcastbridge.com/content/entry/8002/understanding-quality-control-for-file-based-video-workflows — full article body via the documented method-4 CDP attach (direct webfetch returned only a partial body).
- **Date accessed:** 2026-09-11
- **Reliability tag:** MEDIUM-HIGH — industry article by a Tektronix application engineer describing broadcast practice; not a peer-reviewed paper, but a named expert source describing established workflows, captured fully and verbatim.

**Capture note:** Full body captured via CDP attach (dedicated window, novel reader untouched). Legitimacy flag: industry-press article by a named vendor application engineer (secondary, but factual workflow description).

---

## 1. What it says (verbatim excerpts)

> "Quality control (QC) is an important process consideration at many points in file-based workflows, and one that can have a tangible impact on the business if neglected or improperly implemented. Defects that can be seen or heard by the end viewer such as missed or faulty commercial spots can result in lost advertising revenue, and poor or spotty picture quality can affect the brand and ultimately lead to subscriber loss. Quality or delivery compliance issues that occur prior to broadcast can add costs if the program material must be rejected and sent back to the content provider for costly rework."

> "Typically, the earlier issues are found, the lower the cost to resolve them. Therefore, the goal for any broadcaster is to make quality control in file-based workflows as streamlined and efficient as possible while also identifying problems as early as possible."

> "Human QC operators – the traditional method for video quality control – are skilled at finding many kinds of visible and audible defects from inspection during playback. However, this approach does not scale well in comparison to the large number of files and formats typically found in a modern workflow, especially when adaptive streaming video packages are considered. Operators barely have time to spot check files, viewing only a few minutes at the start, middle, and end of a program. Human inspection is also inherently subjective. The thresholds for rejecting bad content typically vary depending on the personal opinions of the individual operators."

> "A blend of automated QC software and manual review mitigates many of these problems. QC software can decode and check each frame of video faster than normal playback speed, and automated QC can run continuously 24 hours a day, allowing larger volumes of content to be checked. Consistent objective results are produced from a software solution. Many types of non-visible errors, such as metadata errors, are easily detected by QC software. The result of such an approach is that QC operators will be able to spend more time fixing problems than trying to find them."

> "A delivery specification is a set of requirements for the transfer of media content from a production company to the broadcast network or streaming media provider. It includes a strict list of acceptable formats and technical attributes such as frame rate or picture size for the content, and often a description of minimum acceptable quality criteria. Delivery specifications are usually defined by the receiver, and it is the responsibility of the provider to meet acceptance criteria. It is important for the provider to check for compliance before delivery to avoid rejected material."

## 2. Facts

- The article treats QC as a **process stage** with an explicit business rationale (rejection → rework cost; missed defects → revenue/brand loss) and a cost-timing principle ("the earlier issues are found, the lower the cost to resolve them").
- It names the two mechanisms used today: **human operator** playback inspection (limited: "barely have time to spot check files, viewing only a few minutes at the start, middle, and end of a program", subjective thresholds) and **automated QC software** (per-frame decode faster than realtime, 24×7, "consistent objective results", catches non-visible errors like metadata).
- It recommends the **blend** (automation finds, humans fix) — the operator role shifts from finding to fixing.
- It defines the **delivery specification** as the receiver-defined acceptance criteria (formats, frame rate, picture size, minimum quality), provider responsibility to pre-check compliance.

## 3. What it teaches

- A professional review/QC stage is a **gate between finishing and delivery/exhibition**, with a pass/fail/reject decision and a **routing-back path** ("rejected and sent back to the content provider for costly rework").
- Named principle an agent can adopt: **automate the exhaustive pass, keep human judgment for the verdict on flagged content** — the framework's detection capabilities (Gap 19 visual defects, audio QC, metrics) are exactly the "automated QC software" side of this blend.
- The delivery-spec concept is the contract an automated reviewer should check *against*: format/technical attributes + minimum quality criteria.

**Cross-check:** the same "QC as gate + rejection/routing" structure appears in Google Movies & TV QC Standards (M-207) with named FAILED/REJECTED statuses and re-delivery workflow; the same human-vs-automated tradeoff motivates the EBU's automated QC-test catalogue (M-208).

**M-206** — Gap 21, Tier 4 material gathering — review/QC stage: the QC gate as a distinct post-assembly process step with pass/fail verdict, rejection, and rework routing.