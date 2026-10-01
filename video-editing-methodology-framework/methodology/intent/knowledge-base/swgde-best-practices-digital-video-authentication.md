# SWGDE 23-V-001 "Best Practices for Digital Video Authentication" — the forensic video-authentication framework

- **Title:** SWGDE Best Practices for Digital Video Authentication (SWGDE 23-V-001)
- **Author/Site:** Scientific Working Group on Digital Evidence (SWGDE) — Video Subcommittee
- **Source URLs:** https://www.swgde.org/documents/Current%20Documents (23-V-001)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official forensic standards-body document (SWGDE); page fetched directly; some detail lines captured from the fetched body with truncation flagged.

**Capture note:** The document page was fetched directly; the definition, category list, and analysis-method lines below were captured from the fetched body, whose display was truncated at access time — item-level detail beyond the captured lines is presented as capture-summary. The Wang-Farid citations content also feeds M-177. Legitimacy flag: official forensic-science working group guidance.

---

## 1. What it says (verbatim excerpts — SWGDE 23-V-001, captured fragments)

The document defines **video authentication** as verification that digital video is genuine — checking for editing, manipulation or fabrication — and lays out a best-practice framework for the examination (captured fragment):

> "…authentication… determine whether the video… has been edited, manipulated or otherwise altered…"

(truncated at capture.)

The analysis methodology includes the following named categories (captured fragment list):
- **Double Compression Analysis** — detecting evidence of a second compression stage (re-encoding history);
- **correlation/pixel analysis** — frame-correlation examination for duplicated or spliced content;
- frame-timing analysis — reference to SWGDE 19-V-005.1.1 ("Video Frame Timing Analysis") for repeated/duplicated frame patterns;
- plus the general examination categories (file metadata, container structure, encoding parameters) standard to the SWGDE video work.

The bibliography cites Wang & Farid 2006 and 2007 (see M-177) as the scientific basis for duplication and double-compression detection.

## 2. Facts

- SWGDE 23-V-001 "Best Practices for Digital Video Authentication" is the SWGDE's recommended procedure for authenticating digital video exhibits.
- Its named analysis categories include Double Compression Analysis, correlation/pixel analysis, and frame-timing analysis, with an explicit reference to SWGDE's own "Video Frame Timing Analysis" technical note (19-V-005.1.1).
- The framework's detection science is anchored in the Wang & Farid papers (M-177): double quantization for recompression evidence, frame duplication via spatial/temporal correlation.
- Exact-match frame comparisons are a forensic standard practice in this document family (c.f. the framemd5-based procedure captured in M-166, SWGDE 16-V-002 §12).

## 3. What it teaches

- "Is this video genuine" is a formal forensic workflow with named analysis categories — Double Compression, correlation/pixel, frame-timing, metadata/container — i.e. an output validator that must prove a render is un-tampered can adopt the same categories.
- **Frame timing** is its own analysis axis: repeated/duplicated frame patterns (the same signal as freeze/duplicate detection, M-167/M-168/M-174) are read forensically — "how many times was this frame shown, and was any run repeated?" — which is exactly the question behind detecting a dropped-cover-up in a deliverable.
- The forensic standard expects **exact-match, hash-based** comparisons for equality proofs (M-166 §12), while the SWGDE-cited detection science accepts correlation-based near-matches — the two standards coexist: prove content equality exactly, detect manipulation heuristically.
- A validation report that cites this SWGDE framing gains a defensible, standards-backed structure for "I verified the output was not manipulated".

**Cross-check note:** The exact-match framemd5 procedure is stored in M-166 (SWGDE 16-V-002 §12, Gap 15); Wang-Farid science in M-177; frame-timing/repeated-frame signals from FFmpeg detectors in M-167/M-168; NTIA's repeated-frame (error-concealment) mechanism (M-174) is the transmission-side cousin of forensic frame-timing.

**M-178** — Gap 19, Tier 4 material gathering — glitch/freeze/black defect detection: the forensic authentication framework — double-compression, correlation/pixel and frame-timing analyses as the tamper-proofing structure for output validation.