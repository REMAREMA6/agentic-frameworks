# R-13 — `src/server/registerEvidenceTools.ts`

- **URL read:** `https://api.github.com/repos/morluto/rea/contents/src/server/registerEvidenceTools.ts` (6,557 bytes, 161 lines, read in full).
- **What it is:** the generic registration wrapper for every provider-backed analysis contract that returns one atomic Evidence observation. Individual analyzers do not each re-implement the evidence lifecycle; this file does it once.
- **The handler, in exact order:**
  1. `jsonObjectSchema.parse(input)` — the request must be a JSON object.
  2. If the contract has a retained-summary delivery, `delivery.preflight(parameters)` runs first; a preflight failure is returned as a tool result before any analysis.
  3. `withAdmittedAnalysis(contract.name, context.mcpReq.signal, ...)` admits the analysis; an admission failure is returned as a tool result.
  4. Inside admission, `analysisForAdmission?.(admittedAnalysis)` may wrap the provider port; a progress reporter is created and `reportOperationStart` fires.
  5. Parameters are split: if the contract retains a summary, provider parameters are `withoutDeliveryDetail(parameters)` — the presentation-only detail is removed before execution. `parametersForExecution` may then transform them further.
  6. `analysis.execute(name, executionParameters, {signal, progress})` runs inside `logToolExecution`.
  7. `reportOperationEnd` fires with the execution result.
  8. If execution failed, the typed result is returned as a tool result.
  9. `execution.value.sourceEvidence ?? []` is recorded **before** the derived evidence via `recordEvidenceSources(options.recordEvidence, sourceEvidence)`. A failure here returns a tool result and stops — the derived record is not created.
  10. The parameters committed to Evidence are chosen separately: if `contract.retainedSummary?.evidenceParameters === "omit-detail"`, the Evidence parameters are the **provider** parameters, not the original request. This is deliberate: changing how much detail the caller asked for must not change the semantic identity of the observation.
  11. Subject comes from the execution, or falls back to `options.activeTarget?.() ?? null`.
  12. Reuse check: if `evidenceById` is available, `sessionEvidenceForExecution(execution.value, name, evidenceParameters, evidenceById)` may return an existing Evidence record for the same execution. If it returns a record, no new one is created.
  13. If not reusable, `admitCompletedAnalysis(name, evidenceParameters, observation, admitRecovery)` admits the completed analysis against the retention budget **before** Evidence construction. A refusal is a tool result.
  14. Evidence is created with `createAnalysisExecutionEvidence(name, evidenceParameters, observation, "observed")` — confidence **`observed`** for a provider execution, not inferred.
  15. `delivery?.projectEvidence(parameters, evidence)` may project the complete record into the tool-facing representation (e.g. a summary with a retained parent). A projection failure is a tool result.
  16. `options.recordEvidence?.(projected.value)` records the projected evidence; the delivery gets the recorded result.
- **What this establishes as a general rule:** evidence is produced **after** the analysis succeeds, from the completed execution, with the parameters that identify the observation — not the presentation parameters. Source evidence is recorded first; derived evidence second; the tool result is built from the projected record.
- **Inputs / outputs:** inputs are the JSON request and the admitted analysis port; outputs are the evidence-bearing tool result, progress events, source records and the committed Evidence.
- **Assumptions and dependencies:** `AnalysisProvider`/`AnalysisOperationPort` actually execute the provider; `createAnalysisExecutionEvidence` owns the domain shape; `sessionEvidenceForExecution` knows how to match a prior record; `retainedSummaryDelivery` owns summary projection; `admitCompletedAnalysis` owns pre-construction retention admission.
- **Failure handling:** every stage has a typed tool-result path; a failure never silently proceeds to create derived evidence; reuse short-circuits both admission and construction when an identical record exists.
- **Real mechanism or prompt/doc:** real mechanism (generic evidence lifecycle), E2 for the wiring. The provider implementations and `createAnalysisExecutionEvidence` were not read here.
- **Relevance to our method:** very high. It is the template for "run an observation, then record it": source records first, identity from observation parameters, confidence observed, reuse before duplicating, admission before construction.
- **Fit and conflict:** high fit. Conflict: reuse is matched by execution parameters and existing records; our agent would need a stable target identity in the key, or a changed target could reuse the wrong observation. The subject fallback to `activeTarget()` makes that risk explicit.
