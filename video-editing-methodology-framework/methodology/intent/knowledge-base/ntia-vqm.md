# NTIA IVQM (Pinson & Wolf, 2005-2009) — In-Service Video Quality Metric, the ANSI/ITU-standardized reduced-reference VQM paradigm

- **Title:** "In-Service Video Quality Metric (IVQM) User's Manual" — NTIA Handbooks HB-06-434a (July 2006), HB-06-434 (Dec 2005), HB-09-434b (Jan 2009)
- **Author/Site:** Margaret H. Pinson, Stephen Wolf — U.S. Dept. of Commerce, NTIA Institute for Telecommunication Sciences (ITS); supporting pages: VQM FAQ, Description of VQM Software, CVQM Overview, Historical U.S. Standards
- **Source URLs:** https://its.ntia.gov/publications/download/HB-06-434a.pdf (direct download returned a corrupt capture at access time; text below is from indexed excerpts of HB-06-434a/HB-09-434b and from the ITS web pages https://its.ntia.gov/research/qoe/video-quality-research/white-papers-obsolete/software/vqm-faq and https://its.ntia.gov/research/qoe/video-quality-research/reduced-reference-metrics/description-of-vqm-tools)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH for the models themselves (federal standards-embedded measurement paradigm, ANSI/ITU-recognized), MEDIUM for the manual text quoted here (captured via indexed excerpts of the PDFs, which could not be downloaded cleanly at access time; the web-page quotes are verbatim).

**Capture note:** The PDF direct download was corrupt at access time (recorded capture limit); the verbatim text below comes from the indexed excerpts of both handbooks and the ITS web pages, which were captured at access time. Legitimacy flag: U.S. government technical handbook + official agency web documentation.

---

## 1. What it says (verbatim excerpts)

From HB-06-434a / HB-09-434b (identical opening):

> "The purpose of this handbook is to provide a user's manual for the in-service video quality metric (IVQM) tool. IVQM performs automated processing of live video signals."

> "The NTIA General Model has been standardized by ANSI (ANSI T1.801.03-2003 [6]) and included in two ITU Recommendations (ITU-R BT.1683 [7] and ITU-T J.144 [8])."

From the VQM FAQ (verbatim):

> "This measurement paradigm has received three U.S. patents, was adopted as an ANSI standard in 1996 (ANSI T1.801.03-1996) and revised in 2003 (ANSI T1.801.03-2003), was included in two International Telecommunication Union (ITU) Recommendations in 2004 (ITU-T Recommendation J.144 and ITU-R Recommendation BT.1683), and is being used by organizations worldwide."

> "Nicknamed 'VQM,' this metric is freely available. VQM has adequate performance for high definition television (HDTV). However, it cannot assess the quality impact of modern network systems where the overall delay can change (e.g., due to rebuffering). In 2011, ITS released a newer metric with variable frame delay (VFD) to address this need."

> "Although intended for in-service deployment, these metrics are being used as lab tools, out-of-service."

> "Preferably, refer to the National or International Standards associated with the video quality model. This gives legitimacy and credence to your results."

From "Description of VQM Software" (verbatim):

> "These VQM algorithms compare the processed video (output) with the original video (input). These models are suitable when the original video is good quality or better. Quality problems from the camera and original production are not considered."

## 2. Facts

- VQM is an objective video-quality model family from NTIA/ITS: Full-Reference (FR), Reduced-Reference (RR) for in-service use, and no-reference variants; scores run 0 (no perceived impairment) to 1 (maximum impairment).
- The NTIA General Model is standardized identically in ANSI T1.801.03-2003, ITU-R BT.1683 and ITU-T J.144; the Developer's Model is a faster variant (TR-02-392).
- The IVQM tool performs in-service RR monitoring of live video; the same algorithms are available out-of-service in BVQM, CVQM and VQM_pc/VQM_lx (which also includes PSNR per ITU-T J.340 and PSNR-VFD).
- VQM-VFD (TM-11-482, 2011) extends the family for variable frame delay — this is the specific model Netflix's VMAF blog compares against as "state of the art in the field" (M-184).

## 3. What it teaches

- The NTIA family is the longest-standing standards-embedded way to measure video quality objectively: three identical standards, free software, and a documented FR-to-RR design — proof that "compare processed against original" is a legitimized QC pattern.
- The FAQ's honest caveats ("cannot assess the quality impact of modern network systems where the overall delay can change", "being used as lab tools, out-of-service") mirror the general FR-metric limits the whole family shares: they need a good reference and assume comparable framing/delay.
- The advice "preferably refer to the National or International Standards… This gives legitimacy and credence to your results" is directly actionable for an editing framework that wants its QC step to be defensible: name a standard-backed model rather than an ad-hoc one.

**Cross-check note:** Netflix's TechBlog (M-184) treats VQM-VFD as the strongest alternative to VMAF ("performs close to VMAF on the NFLX-TEST dataset"), which ties the NTIA family into the modern VMAF story. VQEG FR-TV2 (M-187) is the validation campaign that led to the ITU recommendations.

**M-185** — Gap 18 material gathering — technical quality metrics: the NTIA VQM family — ANSI/ITU-standardized full-/reduced-reference quality models, score scale, FR/RR/in-service practice, and free tooling.