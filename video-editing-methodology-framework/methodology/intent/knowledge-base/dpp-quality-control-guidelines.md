# DPP Quality Control Guidelines — standardised UK broadcast QC requirements (with the EBU)

- **Title:** "DPP Launches Quality Control Guidelines" (news article, 13 March 2014)
- **Author/Site:** Digital Production Partnership (DPP) — the media tech intelligence network of the UK broadcasters
- **Source URLs:** https://thedpp.com/news/dpp-launches-quality-control-guidelines (article captured verbatim via direct webfetch)
- **Date accessed:** 2026-09-10
- **Reliability tag:** HIGH — official DPP announcement page, captured in full.

**Capture note:** full article body captured via direct webfetch; all quotes below are letter-verbatim from that capture. Legitimacy flag: official industry-body publication (the DPP is the UK broadcasters' collaboration; the guidelines are the forerunner of today's UK AS-11 DPP delivery specs).

---

## 1. What it says (verbatim excerpts — DPP, 2014)

> "The DPP has released a set of standardised UK Quality Control Requirements to help producers carry out the necessary QC checks to ensure they deliver broadcast quality files, which meet the necessary standards."

> "The guidelines, which are published six months out from the 1st October, when UK broadcasters will make the move to full digital delivery, have been produced in collaboration with the EBU."

> "The EBU's Strategic Programme for Quality Control is currently defining all possible QC criteria as well as guidance on their implementation. The DPP has taken the EBU definitions and created a minimum set of tests and tolerance levels required for UK broadcasters."

> "Included in the new guidelines are AS-11 file compliance checks, and Automated Quality Control tests for Video and Audio. Examples are loudness levels, and freeze frames."

> "The guidelines also includes a list of 'Eyeball' tests that a producer needs to undertake before delivering the programme. Included on the checklist are such things as Audio Sync, Buzzing, Unclear Sound, Clock, and Visual Focus etc."

Andy Quested, Principal Technologist BBC, instrumental in devising the guidelines and leading the EBU's work:

> "Post houses and broadcasters are seeing a significant increase in the volume of file-based programmes they need to handle. It is really important that the QC tests give accurate and consistent results. The new guidelines don't just explain the process and the test to be carried out, they also make it clear who is responsible for signing off the QC process."

Kevin Burrows, DPP Technical Standards Lead and CTO Broadcast & Distribution, Channel 4:

> "The DPP's QC guidelines offer a standardised set of checks expected prior to the digital delivery of broadcast programmes to the UK Broadcasters. They are designed to streamline the QC process and help minimise the issues that can arise in programme delivery."

On the accompanying report artifact:

> "Production companies will be required to deliver their compliant files along with a valid QC report, as has previously been the case with the PSE report. The QC report can be delivered using a separate PDF or XML file output from the QC tool. DPP broadcasters will accept PDF QC reports initially, but will encourage XML reports over time once they are standardised by the EBU group and the DPP."

## 2. Facts

- The DPP (UK broadcasters) published standardised Quality Control Requirements in March 2014, six months before the 1 October 2014 move to full digital file delivery in the UK.
- The guidelines were produced in collaboration with the EBU; the DPP took the EBU's complete QC-criteria programme and reduced it to a minimum test set with tolerance levels for UK broadcasters.
- The minimum set includes **AS-11 file compliance checks** and **Automated QC (AQC) tests for video and audio** — examples named: loudness levels, freeze frames.
- There is also a human 'Eyeball' checklist: Audio Sync, Buzzing, Unclear Sound, Clock, Visual Focus, etc.
- Delivery is paired with a **QC report** — a separate PDF or XML output from the QC tool (PDF accepted initially, XML encouraged once standardised).

## 3. What it teaches

- Output-file validation at broadcast level = (a) automated file/compliance checks (format-level, e.g. AS-11), (b) automated video/audio measurements (loudness, freeze frames), (c) a short human eyeball pass, and (d) a **valid QC report artifact** delivered with the file — i.e. verification is not complete until the evidence is attached.
- The layered structure (EBU defines all criteria → industry body picks minimum set + tolerances) is how a verification standard gets built and adopted; an editing agent can mirror it: full check vocabulary (M-152) vs minimum acceptance set.
- "Who is responsible for signing off the QC process" is an explicit design element of the guidelines — the verification step has a named owner, not an anonymous pass.

**Cross-check note:** the EBU criteria base is M-152; the AS-11 file-compliance context is also exercised in M-154 (Vidchecker templates are "AMWA AS-11 DPP certified"); loudness and freeze-frame specifics are in the Gap 17 materials (M-134..M-137) and 0044B (M-152).

**M-153** — Gap 15, Tier 4 material gathering — output-file validation: the standardised UK broadcast QC requirement set (AS-11 compliance + AQC video/audio + Eyeball list + QC report artifact).