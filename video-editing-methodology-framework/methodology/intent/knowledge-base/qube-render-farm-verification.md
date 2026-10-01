# Qube! (PipelineFX) — render-farm frame verification: retry failed frames (VFX render pipelines)

- **Title:** Qube! — The Leading Render Farm Manager (PipelineFX)
- **Author/Site:** PipelineFX — pipelinefx.com
- **Source URLs:** https://www.pipelinefx.com/ (site pages captured via websearch excerpt at access time); Image Engine case study (pipelinefx.com/portfolio-view/image-engine)
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — vendor marketing documentation; the failed-frame retry behaviour is a concrete, checkable product claim, but statements about scale and reliability are self-published.

**Capture note:** product capability wording captured via websearch excerpt at access time; the Image Engine case-study passage captured from the vendor case-study page. Legitimacy flag: vendor documentation (marketing vocabulary; no independent verification).

---

## 1. What it says (verbatim excerpts — PipelineFX Qube!, as captured)

> "At PipelineFX we partner with you to improve your render pipeline…"

> "FAST — Push more renders through in less time. Qube! retries failed frames and auto-wrangles jobs to improve render success."

> "For more than 18 years Qube! has been managing the render pipelines of organizations small and large as they manage the complex process of computer graphics rendering. Built on the pipeline that rendered Square's "Final Fantasy" The Spirits Within, Qube! has evolved into an easy to use, super stable render management platform…"

The Image Engine ("Chappie") case-study passage (as captured):

> "Nicknamed RIOT, it acts as another layer on Qube!'s own routing system… while their tools might look familiar – Maya, Nuke, Houdini, Shotgun and RV – their backend was not…" and "Qube! can deliver a lot of hard data about your farm and we mine it all… Information like it taking us 498 days to complete "Chappie" or that we were running an average of 1,479 render jobs a day lets us benchmark how we are doing now…"

## 2. Facts

- Qube! is a render-farm manager used in VFX/animation (and broadcast graphics/education) pipelines; vendor claim: 100s of companies, up to 2,000+ render nodes, 18+ years.
- A named core behaviour relevant to verification: **"retries failed frames and auto-wrangles jobs to improve render success"** — i.e. the farm itself detects frames that failed to render and re-schedules them.
- The Image Engine case study describes a large production (Chappie): ~500 render machines, 36,107 tasks/day average, top task counts mined from the job database.
- Integration culture: Maya, Nuke, Houdini, Shotgun, RV as the familiar studio toolset around the farm.

## 3. What it teaches

- In real VFX pipelines, "did the render complete" is verified at **frame granularity by the scheduler**: a frame that fails to render is detected and retried (with configurable retry policies). Complete-frame tracking is a farm-level production behaviour, not an afterthought.
- The render-farm job database is the audit log: studios mine it (job counts, durations per shot/task) to benchmark pipeline health — frame-level execution data is kept and queried.
- This is the production-side complement to output-file QC: the farm guarantees a complete frame set before the editorial/QC layer validates the assembled content.

**Cross-check note:** frame-completeness tracking complements the frame-count verification of M-160/M-162 and the package-level verification of M-157; the studio toolset context (Shotgun/RV review) connects to review-based QC documented in M-166.

**M-165** — Gap 15, Tier 4 material gathering — output-file validation: the render-farm-side guarantee of complete frames — failed-frame detection and retry inside the render pipeline.