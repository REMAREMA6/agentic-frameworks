# Venera — automated broadcast QC products (Pulsar / Quasar) incl. audio checks

- **Title:** Venera — automated quality control products for broadcast and streaming
- **Author/Site:** Venera Technologies — https://veneratech.com
- **Source URLs:** https://veneratech.com (product pages Pulsar / Quasar; captured via websearch excerpt at access time; excerpts partially truncated)
- **Date accessed:** 2026-09-10
- **Reliability tag:** MEDIUM — vendor product documentation; captured via websearch excerpt (some excerpts truncated).

**Capture note:** product capability lists captured via websearch at access time; quoted names and the enumerated audio checks were visible in the capture, but surrounding product-page text was truncated — re-verify on veneratech.com before quoting in any built artifact. Legitimacy flag: vendor docs (secondary capture).

---

## 1. What it says (verbatim excerpts — Venera product pages, as captured)

> Product names: "Venera Pulsar" (QC software) and "Venera Quasar" (managed cloud QC service)

> Audio checks enumerated on the QC feature lists (as captured): "audio mute", "audio silence", "audio loudness", "audio peak violations", "test tone levels", "audio clipping", "audio dropouts"

> Positioning (as captured): automated end-to-end QC for broadcast and OTT/streaming delivery, combining video (black/freeze/VBI/closed captions) and audio checks

## 2. Facts

- Venera is a commercial automated-QC vendor; its product families (Pulsar software / Quasar managed service) encode the same core audio-defect list an editing agent cares about: **mute, silence, loudness, peak violations, test-tone levels, clipping, dropouts**.
- The audio checks are part of a combined media QC suite (video defects + captions + audio) run automatically per delivery spec — the industry norm of "run the whole checklist, not just one metric".
- Being a vendor product list, it shows what professional QC software considers worth checking, i.e. the practice side of the same defects the standards (M-134..M-137) and learned metrics (M-141..M-144) quantify.

## 3. What it teaches

- A defensible Gap-17 audio checklist for an agent: mute / silence / loudness / peak / test tone / clipping / dropout — each check has an FFmpeg implementation (M-139) or a spec target (M-134/M-136/M-137).
- Commercial QC treats these as *binary checks with thresholds* (pass/fail), not as "quality scores" — the same split (deterministic checks vs learned scoring) the Gap-17 material set argues for.
- The dropout/glitch check (signal continuity) is the one item the EBU docs don't standardise — it is covered by silencedetect's timing, astats' Zero_crossings statistics, and discontinuity-aware models (M-141).

**Cross-check note:** the enumerated checks map onto FFmpeg filters (M-139), the EBU/BS.1770 thresholds (M-134..M-136), the Clearcast spec (M-137), and learned scoring (M-141..M-144). Similar manual/cloud QC list in M-147.

**M-148** — Gap 17, Tier 4 material gathering — audio output QC: the professional QC product's audio defect checklist.