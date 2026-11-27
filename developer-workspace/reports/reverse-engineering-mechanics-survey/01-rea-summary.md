# REA — repo-level summary


**What it is.** REA (`rea-agents`, v6.8.0, MIT) is a real reverse-engineering tool surface: an MCP server and CLI that expose provider-backed analyzers (native, JavaScript/Electron, managed, Android, Apple, firmware, WASM, packet/signal, API contracts, and more) under one evidence lifecycle. It is not a methodology document with scripts attached; the lifecycle — evidence, unknowns, bundles, retention, reset — is implemented code, and the analyzers sit behind it.

**What was read.** Seventeen files, chosen for mechanics rather than coverage: `package.json`, the model-facing skill and its three references, three behavior/design docs, and nine lifecycle code files. The full tree has 8,171 entries; the reading log names every file read. No analyzer implementation (Ghidra, JADX, ASAR, browser, etc.) was read, so this summary covers **the lifecycle, not the analyzers**.

**The architecture as the files show it.**
- **Domain** owns the definitions: Evidence with semantic identity (`evidence.ts`), residual unknowns with revision identity (`residualUnknown.ts`), analysis profiles, providers, errors.
- **Application** owns the ledger and the ports: `EvidenceLedger` (records, unknown revisions, atomic import/export, capacity accounting), `InvestigationRecords` (facade + admission boundaries), `InvestigationRetention` (the allowance and refusal semantics).
- **Server** owns registration and delivery: tool contracts, `withAdmittedAnalysis`, source-then-derived evidence ordering, bundle tools, unknown tools, reset, status.
- **Skill/docs** own the operating procedure: when to use REA, how to route a target, what evidence authority means, how to recover from blockers, and what each limit does and does not raise.

**The mechanics that are genuinely strong, and why.**
1. **Semantic evidence identity.** An Evidence ID is a canonical digest of the fact's semantic content; local paths, display names and caller path spellings are excluded. Same observation, different path → same fact. Different content, same claimed ID → rejected as tampered. This is the backbone; without it, dedupe, import and citation all become unreliable.
2. **Evidence and Unknown are separate state machines.** Evidence is immutable and idempotent. An Unknown is a stable question identity plus a revision chain; each revision carries its own mutation evidence; a conflicting history is refused, not merged; resolution has dispositions (`verified`, `withdrawn`, `out-of-scope`) and only `verified` counts as truth-verified.
3. **Atomic, staged mutation.** Import stages records and unknown revisions, validates the merged graph, and only then commits. Capacity is admitted before mutation; refusal never evicts and reports the refused record. Cancellation is checked at the last safe point before merge.
4. **Coverage is separate from page exhaustion.** Repeatedly, in the evidence guide, the API-contract doc and the analyzers: a selected page does not upgrade `source_coverage`; an empty partial page does not prove absence. This is the discipline that keeps a report honest.
5. **Limits are first-class.** A limit has a name, effective value, source, bounds and application point; a failure says what would raise it and what would not; invalid launch configuration is not silently replaced by a default. Recovery is classified per cause (retryable, not retryable, invalid configuration, fixed ceiling).
6. **Lifecycle ownership is explicit.** Source retention precedes derivation; derived evidence is recorded before delivery; reset owns both process and artifact cleanup; a failed cleanup is combined, not dropped; the session, not the tool, decides when reset is complete.
7. **Runtime discipline.** Passive observation is distinguished from action; every runtime action declares host effects and cleanup; a debugger close is not assumed to kill the target; a capture is not a sandbox.

**What REA does not do, by its own statements.** It does not install engines. It does not journal automatically — checkpointing is explicit, and uncheckpointed process loss was not qualified. It does not resolve OpenAPI references, contact API endpoints, execute WASM, verify signatures, or prove runtime behavior from declarations. It does not require permission grants; the client and host own access. It does not prove a negative from partial coverage.

**Evidence level.** The lifecycle files reach **E2** by code-read: the invariants are explicit and the code is coherent. The verification report is **E0 as a claim** — we did not reproduce its runs — though it is specific enough to be strong corroboration. The analyzers are unread, so no claim is made about them beyond what the skill routes to.

**What this means for our agent.** The reusable core is not any analyzer; it is the **evidence/unknown lifecycle plus the reporting discipline**. Our RE agent can adopt that shape and supply its own target routing, engagement modes and ownership gate. The missing piece in REA for our purposes is durable, file-first state: REA's ledger is in-memory with explicit export, and its own verification report does not qualify crash recovery. Our brief requires the files to be the record, so the lifecycle semantics should be kept and the persistence model changed.
