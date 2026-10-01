# PESQ (P.862) & POLQA (P.863) — ITU-T speech quality assessment recommendations

- **Title:** ITU-T P.862 (PESQ) — "Perceptual evaluation of speech quality (PESQ): An objective method for end-to-end speech quality assessment of narrow-band telephone networks and speech codecs"; ITU-T P.863 (POLQA) — "Perceptual objective listening quality prediction"
- **Author/Site:** International Telecommunication Union — Telecommunication Standardization Sector (ITU-T), P-Series recommendations
- **Source URLs:** https://www.itu.int/rec/T-REC-P.862/en ; https://www.itu.int/rec/T-REC-P.863/en
- **Date accessed:** 2026-09-10

**Capture note:** P.862 page captured via direct fetch to `/tmp/opencode/gap10/itu-p862.html.txt`. P.863 page: direct fetch returned "Request Rejected" (WAF block); captured via method-4 CDP attach on the shared Chrome window (profile google-chrome-automation, CDP :9222, page loaded with real content; page.content() 94 KB saved to `/tmp/opencode/gap10/itu-p863-cdp.html`, extract 3.4 KB at `itu-p863-cdp.html.txt`). The POLQA vendor PDF (ITU-D Moscow 2011) is server-rejected ("Request Rejected" HTML, 245 bytes) — the P.863 pages are the authoritative source.

---

## 1. What it says (verbatim excerpts — itu.int)

P.862 page title and status:

> "P.862: Perceptual evaluation of speech quality (PESQ): An objective method for end-to-end speech quality assessment of narrow-band telephone networks and speech codecs"

> "P.862, P.862.1, P.862.2 and P.862.3 are out of date and were deleted on 5 January 2024. Please refer to P.863, P.863.1 and P.863.2."

> "This Recommendation included an electronic attachment containing the reference implementation of PESQ and corresponding conformance data. This electronic attachment was superseded on 29.11.2005 by the electronic attachment of P.862 (2001) Amd.2."

P.863 page (captured in Chrome):

> "P.863 : Perceptual objective listening quality prediction. Recommendation P.863. … In force components: P.863 (03/18) Perceptual objective listening quality prediction — In force. … P.863 (2018) Amendment 1 (04/20) Revised Appendix III - Prediction of acoustically recorded narrowband speech — In force. … P.Imp863 (05/18) Implementers' Guide for Recommendation ITU-T P.863 — In force. P.Imp863 (12/19) Implementer's Guide 2 for Recommendation ITU-T P.863 — In force."

> "Superseded and Withdrawn components: P.863 (01/11) Perceptual objective listening quality assessment — Superseded; P.863 (2011) Amendment 1 (11/11) … ; P.863 (09/14) … — Superseded; P.Imp863 (06/22) Implementer's guide 3 … — Superseded; …"

## 2. Facts

- PESQ = P.862: ITU-T's full-reference perceptual speech quality measure (MOS prediction for narrowband telephony), with reference implementation + conformance data attached.
- P.862, P.862.1, P.862.2, P.862.3 were deleted on 5 January 2024 (out of date) — superseded by the P.863 family.
- POLQA = P.863: "Perceptual objective listening quality prediction." Current in-force: P.863 (03/18) plus Amendment 1 (04/20); Implementers' Guides P.Imp863 (05/18) and (12/19). Earlier versions (01/11, 09/14) superseded.
- P.863 history includes notes about replaced electronic attachments (2021-10-12 due to truncated lines in Annex B).
- The ITU pages are the authoritative status reference; the vendor POLQA PDF is not fetchable from itu.int (rejected).

## 3. What it teaches

- The standard objective speech-quality predictors for the audio side of takes (PESQ/POLQA) and their current status — relevant wherever audio quality (distortion, codec artifacts, clipping — see M-75) is judged automatically.
- If a dailies/take pipeline reports a "quality score" for audio, naming it PESQ/P.862 means the obsolete narrowband measure; current is POLQA/P.863.
- MOS scale: PESQ output is a Mean Opinion Score-like prediction (per M-75's usage: −0.5 to 4.5, 4.5 best).

**Cross-check note:** PESQ is cited inside M-75 (Hansen & Stauffer clipping study). No separate dailies overlap.