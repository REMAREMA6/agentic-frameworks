# R-14 — `src/server/registerSessionRecordTools.ts`

- **URL read:** `https://api.github.com/repos/morluto/rea/contents/src/server/registerSessionRecordTools.ts` (9,097 bytes, 295 lines, read in full).
- **What it is:** the registration for the bundle tools (`export_evidence_bundle`, `get_evidence_bundle`, `import_evidence_bundle`) and the unknown tools (`list_unknowns`, `record_unknown`, `update_unknown`, `verify_unknown_resolution`). Every one runs under `withAdmittedAnalysis` + `runAdmittedToolOperation` with the request signal.
- **Bundle export.** Borrows `session.immutableEvidenceBundle()`, writes it with `writeEvidenceBundle(bundle, path, overwrite, resources, signal)`, and returns `evidenceBundleExportReceipt(bundle, written.value)` on success or the typed write error on failure. The receipt is derived from the bundle and the written file, not from the request.
- **Bundle snapshot (`get_evidence_bundle`).** `inspectEvidenceBundle(session.immutableEvidenceBundle(), input)` — a paged inspection of the live bundle without writing anything. No filesystem resource scope is involved.
- **Bundle import.** Reads with `readImmutableEvidenceBundle(path, signal, resources, contract.name)`; a read failure is a tool result. Then it checks `signal.aborted` **after the read and before the merge** and returns an `AnalysisCancelledError` if aborted. Only then does `session.importEvidenceBundle(loaded.value)` run, atomically. Success returns `{imported: recordsAdded, unknowns_added: unknownsAdded, total: totalRecords}`; failure returns the ledger's typed error. So cancellation cannot produce a partial merge: either the bundle is read and merged, or it is not merged.
- **Unknown receipts.** `record_unknown` and `update_unknown` both return a `committedUnknownReceipt`:
  - `committed_unknown: {unknown_id, revision, mutation_evidence_ids}` — the identity and every proof of mutation.
  - `evidence_reference: {kind: "retained-evidence", evidence_id: mutation_evidence_ids[0]}` — a pointer the caller can pass back without copying the evidence payload.
  The receipt is only attached when the operation succeeded; a failure returns the typed error with no receipt.
- **Unknown list.** `list_unknowns` forwards `status`, `severity`, `domain`, `offset` and an optional `limit` to `listUnknownsPage`; it does not invent filters. Defaults are the domain layer's.
- **Resolution verification.** `verify_unknown_resolution` forwards the ID to `session.verifyUnknownResolution` and returns the `{valid, truthVerified, unknown}` result unchanged.
- **The mechanics worth naming:**
  - **Receipts are pointers, not payloads.** The mutation evidence is already retained; the tool hands back the reference.
  - **Import is read-then-cancel-check-then-merge.** The cancel check sits at the last safe point before the atomic operation.
  - **Export and import are admitted like any other operation.** They are not privileged side channels around the session.
  - **The snapshot tool is read-only.** It cannot mutate the ledger.
- **Inputs / outputs:** inputs are paths, overwrite flags, snapshot queries, unknown filters and unknown mutations; outputs are receipts, import counts, pages, resolution results and typed errors.
- **Assumptions and dependencies:** `EvidenceBundleFiles` owns the file format and atomic write; `inspectEvidenceBundle` owns paging; `session` owns the ledger; `ArtifactResourceScope` owns path authorization for file operations.
- **Failure handling:** read failures, write failures, cancellation, import conflicts and revision conflicts all return typed results; no tool catches and continues as if successful.
- **Real mechanism or prompt/doc:** real mechanism, E2 for the registration and the call ordering. The bundle file format and session facade were not read here.
- **Relevance to our method:** very high. This is the exact shape of the "save the investigation" and "open an unknown" mechanics our RE agent needs, including the receipt pattern and the last-safe-point cancellation check.
- **Fit and conflict:** high fit. Conflict: `export` writes a bundle file only when the caller asks; our brief says state must be left in files as the primary record, so we would commit a bundle (or an equivalent record) at defined checkpoints, not only on request.
