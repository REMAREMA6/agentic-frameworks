# P2 Judge Execution Incident — Empty Traceability Completion

- **Date:** 2026-12-07
- **Affected gate:** P2 — Extract
- **Affected run:** [47854161503](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47854161503)
- **Source commit:** `6246f6818e999aa989a752b51f0335c89fa9f840`
- **Status:** RESOLVED — CORRECTED RETRY PASSED; P2 GATE UNANIMOUS PASS

## What happened

The three independent judge jobs received their isolated input packages. Cognitive Content returned a valid PASS and Domain Relevance returned a valid PASS. Traceability reached the Kilo API, received HTTP 200, but did not receive usable model content:

- `contentLength: 0`
- `completion_tokens: 0`
- `finish_reason: length`

The runner treated the empty completion as a fatal execution error. It did not create a Traceability verdict artifact. The consolidator correctly recorded `BLOCKED` with Traceability `NO_VALID_RESULT`; it did not convert the execution failure into a judge FAIL or infer a verdict.

## Root cause and limits of the diagnosis

The runner had a fixed `max_tokens: 4096` output budget. The Traceability request contained the full P2 basis (about 66,741 characters; the isolated request package was about 71.8 KB and the request was estimated at about 19,762 input tokens), plus the judge contract, precedence skill and execution adapter.

The API's `finish_reason: length` shows that generation stopped at a length limit. The low output budget is the leading actionable cause. The API does not expose its internal reasoning-token allocation, so we cannot prove exactly how the model consumed its generation budget. This incident is therefore recorded as a model-output truncation / empty-completion execution failure, not as a failure of the P2 evidence or the Traceability criteria.

## Correction implemented

1. Raise the normal judge response budget from 4,096 to 8,192 tokens.
2. If the API explicitly reports `finish_reason: length`, retry that same judge once with a 12,288-token budget.
3. Keep the complete basis and source material; do not truncate or summarize the evidence to force a response.
4. Keep fail-closed behavior. If the bounded retry still returns no usable content, the job remains an execution failure and no verdict is fabricated.
5. Rebuild the retry inputs from the three original isolated input artifacts uploaded by run `47854161503`. The preparation step verifies that the shared declaration, work report, brain context, basis and source material agree before creating the three new judge-specific packages.
6. Re-run all three judges independently against that same original P2 evidence package. Do not reuse the two earlier PASS verdicts as substitutes for fresh results.

## What was deliberately not changed

- No judge question, contract, scoring criterion, precedence skill or prompt was relaxed.
- No source evidence, extraction record, page citation or P2 basis was rewritten to obtain a PASS.
- No judge sees another judge's verdict.
- No majority voting is used.
- The earlier Cognitive Content PASS and Domain Relevance PASS remain part of run `47854161503` only; the new gate report must be based on the retry's three results.

## Verification required

The retry is complete only when the Actions run has:
- three successful judge execution jobs;
- three valid, separately uploaded verdict artifacts;
- a consolidated report with no missing judges; and
- an outcome of unanimous PASS, a recorded disagreement requiring user decision, or a fail-closed BLOCKED result.

At the time this incident note was first written, P2 validation remained blocked and P3 had not started. The final successful retry is recorded below.

## Retry wiring check — run 47868448786

The first retry workflow successfully downloaded all three original input artifacts and rebuilt the isolated packages. However, the judge-job environment still defaulted `CHECK_ID` to `p1-source-map` on push events while the prepared packages correctly used `p2-extraction`. All three judge jobs rejected the mismatch before calling the model. No judge verdicts were produced in this attempt, and it did not evaluate the P2 evidence.

The workflow mapping has now been corrected so the judge jobs receive `p2-extraction` on the retry push event. This was a separate workflow-wiring defect, not a model or evidence issue. The next retry will again rebuild from the original P2 input artifacts and execute all three judges.

## Consolidation wiring check — run 47868734712

After correcting the judge-job check ID, all three independent judge jobs completed successfully and produced verdict artifacts. However, the consolidation job still defaulted its `CHECK_ID` to `p1-source-map`. It therefore searched the wrong result directory and emitted a misleading P1-labelled BLOCKED report with all judges marked missing. The judge artifacts themselves were successfully produced; the consolidation report was invalid for this P2 run.

The consolidator's check-ID mapping has now been corrected as well. A further fresh P2 run is required so the final report is generated from the three new P2 verdict artifacts. Until that report is inspected, no gate outcome is claimed.

## Final retry result — run 47869065249

The corrected full P2 run completed successfully:

- Traceability: **PASS**
- Cognitive Content: **PASS**
- Domain Relevance: **PASS**
- Missing judges: none
- Consolidated gate status: **PASS**
- Consolidation job: success
- [GitHub Actions run 47869065249](https://github.com/REMAREMA6/agentic-frameworks/actions/runs/47869065249)

The Traceability judge completed within the 8,192-token first response budget; the larger retry was not needed. All three verdicts were generated independently from the original P2 evidence, and the consolidator used the correct `p2-extraction` identifier. P2 validation is now passed. This does not mean all five PDFs were read cover to cover; the accepted evidence remains 40 page-traceable records from selected pages of five partially inspected sources.
