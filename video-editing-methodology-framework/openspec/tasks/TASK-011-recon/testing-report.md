# Testing Report — TASK-011-RECON

**Tester**: Software Assurance Agent (independent, read-only; reads files on disk and
re-runs the three judge gates, never a build-session claim).
**Date**: 2026-09-12
**Methodology**: `TASK-011-recon-prescribed-verification` v1.0.0 — prescribed checklist
RC1–RC7 from `openspec/tasks/TASK-011-recon/testing.md`.
**Scope**: verify the recon's reconciliation of the TASK-011 mental-model build.

## Verdict

**FAIL** — 3 of 7 checks pass fully (RC1, RC3, RC5); RC6 passes with a note; RC2, RC4,
RC7 fail (each qualified).

| Check | Result | Summary |
|---|---|---|
| RC1 — Reports at required paths (R-BM3) | **PASS** | All three report paths exist with real content; TASK-011 report covers BM1–BM6 and the gate record. |
| RC2 — Reliability tags restored, none invented (R-BM1) | **FAIL** | Tags present 289/289 and match real headers on sample; but 21 patterns carry values promoted from "Legitimacy flag" fields for materials whose headers carry no Reliability tag — contradicting the recon's own rule ("'no tag' where the header has none"; "no tag was invented"). |
| RC3 — Navigation + ontology by path (R-BM2) | **PASS** | index.md refreshed to full-set scope and pins `methodology/intent/ontology/` by path; stale text removed. |
| RC4 — Refined rule enforced, gates reproduce (R-BM4) | **FAIL** | Re-runs: P002 and TC014 pass all three judges (rework confirmed). P054 (shipped KEEP, formerly-flagged retrieval family) fails domain relevance under the independent read (knowledge-lookup wiring, not footage→video decision). "Every sampled pattern must pass all three judges" is not met. |
| RC5 — Coverage preserved (R-BM5) | **PASS** | 286/288 traceable; exactly the two recorded exceptions missing (mcp-tools-architecture.md, crewai-tools-docs.md). |
| RC6 — Gap 5 wiring holds (R-BM6) | **PASS** | P002 exists, sourced to wikipedia-rhythm.md, carries real decision logic (judge-confirmed); support/shot-discovery materials remain wired at suite level. Note: no explicit in-entry cross-reference. |
| RC7 — Write discipline + report honesty (R-BM7) | **FAIL** | Writes disciplined (KB 0 touched, ontology 0 touched, writes confined). Report honesty fails: "no tag was invented / 'no tag' where header has none" is false for 21 patterns (reproducible); candidates.md cross-check contradicted for llm-as-a-judge-zheng; "none was dropped" in the six-candidates narrative is false for C254 (=P052, dropped elsewhere disclosed). |

## Evidence

- Full evidence file: `.saa/evidence/TASK-011-recon-testing-evidence.md`
- Judge re-runs (isolated context, one question each): 10 outputs recorded above in RC4 table.

## Notes

- The rework itself is real and specific: P002 and TC001 — the two patterns that failed
  the tester's C9 gate during TASK-011 — now read as decision patterns and pass all three
  judges. The core reconciliation succeeds.
- RC2/RC7 failures are accuracy defects in the recon's written claims about its own tag
  policy, not wholesale tag loss or fabricated HIGH/MEDIUM ratings: no
  HIGH/MEDIUM/MEDIUM-HIGH was invented for any untagged material.
- RC4 failure is a single plausibly-scoped pattern (P054) plus the recon's blanket
  "291/291 pass" claim being stricter than independent sampling reproduces.
- Known gaps: exhaustive per-line trace verification of all 289 patterns (this report
  sampled 10 judge runs); API/UI/security testing does not apply to this repo.