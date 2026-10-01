# Wang & Farid (2006/2007) — detecting double compression and duplication in digital video

- **Title:** Weihong Wang & Hany Farid — "Exposing digital forgeries in video by detecting double quantization" (ACM MM&Sec 2006) and "Exposing digital forgeries in video by detecting duplication" (ACM MM&Sec 2007)
- **Author/Site:** Weihong Wang, Hany Farid — Dartmouth College (Department of Computer Science)
- **Source URLs:** 2006: https://doi.org/10.1145/1161366.1161375 ; 2007: https://doi.org/10.1145/1288869.1288876 (ACM DL); DBLP: conf/mmsec/WangF07; SWGDE 23-V-001 bibliography (M-178) ; Semantic Scholar API paperId 05c692545700c4d1a875ea186054ebfbeedce97b
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — peer-reviewed ACM workshop papers, cited by SWGDE and by later literature; abstract text partially publisher-elided (capture limit recorded).

**Capture note:** The ACM abstracts are publisher-elided: Semantic Scholar's API returned `"abstract": null` for the 2007 paper and the ACM DL abstract text was truncated in capture. The verbatim lines below come from (a) the ACM DL excerpt for the 2006 paper, (b) the full SWGDE citation block for both papers (M-178 source), and (c) a peer-reviewed secondary description (Wiley journal) that states the 2007 method's substance and limitation. Legitimacy flag: peer-reviewed publications + standards-body citations.

---

## 1. What it says (verbatim excerpts)

2006 — double compression (ACM DL abstract excerpt):

> "…detecting double quantization in digital video that results from double MPEG compression or from combining two videos of different…"

(truncated at capture; title per ACM DL: "Exposing digital forgeries in video by detecting double quantization".)

2007 — duplication (SWGDE bibliography citation, verbatim):

> "Wang, Weihong, and Hany Farid. 'Exposing digital forgeries in video by detecting duplication.' Proceedings of the 9th ACM Multimedia and Security Workshop, Association for Computing Machinery, 2007, pp. 35-42. https://doi.org/10.1145/1288869.1288876."

Secondary description of the 2007 method and its limitation (Wiley peer-reviewed article, as captured):

> "Wang and Farid [12] proposed the first frame duplication forgery detection algorithm by using the spatial and temporal correlations between video frames. However, their method was unable to detect the frame duplication forgeries in the static scenes and in case of postprocessing attacks such as adding noise on the duplicated frames."

## 2. Facts

- Wang & Farid are the canonical early authors of *video* forgery detection (double compression and duplication), later cited by SWGDE for video authentication practice (M-178).
- **2006** (DOI 10.1145/1161366.1161375): detecting double quantization — evidence of double MPEG compression or of splicing two videos of different compression history. Abstract elided beyond the captured fragment.
- **2007** (DOI 10.1145/1288869.1288876, ACM MM&Sec 2007, pp. 35-42): "Exposing digital forgeries in video by detecting duplication" — first frame-duplication forgery detector, using spatial and temporal correlations between frames.
- The 2007 method's known limitations (per the Wiley secondary source): fails on **static scenes** and under **postprocessing attacks** (e.g. adding noise to the duplicated frames).
- A related Wang & Farid 2007 journal paper covers interlaced and deinterlaced video ("…detecting double MPEG compression…", IEEE TIFS 2(3):438-449, per the SWGDE bibliography).

## 3. What it teaches

- Frame duplication is an identifiable manipulation class: the correlation structure between frames exposes copies even when the copy is content-plausible — the forensic ancestor of the same repeated-frame signals mpdecimate (M-168) and freezedetect (M-167) surface mechanically.
- The documented failure modes are the canonical caveats for any duplication detector: **static scenes** (identical frames are normal there) and **post-processing** (noise/transcoding breaks correlation) — i.e. a duplication detector must discount content that is legitimately static and must survive re-encoding, echoing EBU's "pixels are very often not exactly identical… due to encoding after freeze" (M-169).
- Double-compression analysis (2006) is a *bitstream-level* signal: evidence of recompression history from quantization — used by SWGDE as a forensic check (M-178) and useful when validating whether a supposedly-master export was re-encoded.

**Cross-check note:** SWGDE 23-V-001 (M-178) cites both papers as best-practice references; Multimedia Forensics ch. 13 (M-176) is the modern deep-learning continuation of the same problem; the "static scenes" limitation mirrors the reason EBU 0044B has an Ignore Black/duration design (M-169) and why mpdecimate qualifies its similar-frame criterion by blocks (M-168).

**M-177** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: the founding duplication/double-compression detectors — correlation-based principles, static-scene and post-processing failure modes.