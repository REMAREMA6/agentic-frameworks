# Reverse-Engineering Repo Mechanics Survey

Date: 2026-11-08
Owner: Victor
Author: Architect
Companion plan: `developer-workspace/plans/reverse-engineering-mechanics-survey-plan.md`

## 0. How this survey was performed

This is a **read-only** survey of two repos, Reversa and REA. No repo code was run, installed, cloned into this project, or copied into the agent. Nothing was executed.

Findings are written **file by file, as each file is read**, in the reading logs (section 3 for REA, section 6 for Reversa). There is deliberately no compression pass at the end: the reading logs are the record, and the mechanic registers are assembled from them. If a file was read and its finding is not in the log, it was not read.

Evidence levels, from the plan:

- **E0 — Claim only.** The README or docs say it exists; the code has not been traced.
- **E1 — Code-read.** The code was traced and it appears to do what is claimed.
- **E2 — Coherent.** Code-read plus clear inputs, outputs, and assumptions; no obvious break in the logic.
- **E3 — Proven in our work.** Only from later, when the engineering agent uses the mechanic on a real target.

This survey stops at **E2**. Every entry states its level and its unknowns.

## 1. Sources actually read

Everything below records the exact URL and the exact state of the repo at read time.

| Repo | URL | Branch | Commit / date read | Notes |
|---|---|---|---|---|
| Reversa | `https://github.com/sandeco/reversa` | `main` | commit `0d4e01d9f28926ae1379cfc68f4588ce8e1026b0`, 2026-10-21; package version `1.3.6`; tree has 819 entries | Site `https://sandeco.github.io/reversa/`. MIT. Node `>=18.20.2`. |
| REA | `https://github.com/morluto/rea` | `main` | tree read 2026-11-08; package version `6.8.0`; tree has 8,171 entries | Site `https://rea.tools/`. MIT. Node `^22.23.4 \|\| ^24.22.1 \|\| >=26.12.1`. GitHub HTML page intermittently returns 504; raw files and the git/trees API answered normally. |

Reading method: raw.githubusercontent.com files and the GitHub `git/trees` API, plus the GitHub contents API (base64) for one file whose raw response triggered a browser download. One browser attach was used (CDP `127.0.0.1:9223`, automation profile `google-chrome-automation-2`); it failed for the target file and was detached with the process count unchanged at 1. No screenshots were taken and the owner's tabs were not touched.

## 2. REA — repo-level summary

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

## 3. REA — reading log (per file, in read order)

### R-01 — `package.json` (repo root)

- **URL read:** `https://raw.githubusercontent.com/morluto/rea/main/package.json`
- **What it is:** the published package manifest of REA itself, not documentation about it.
- **What the code actually says:**
  - Package name `rea-agents`, MCP name `io.github.morluto/rea`, version `6.8.0`, MIT, homepage the GitHub repo.
  - Entry points: `bin` has two names, `rea` and `rea-agents`, both → `scripts/rea.mjs`. That single script is the CLI **and** the MCP server entry (`npm start` is `node scripts/rea.mjs mcp`).
  - Node engine requirement: `^22.23.4 || ^24.22.1 || >=26.12.1`. Some analysis reads explicitly need Node 24.15+ or 26+ (native SQLite limits are called out in the skill).
  - `type: module`, npm packageManager `npm@11.16.0`.
  - Bundled into the npm tarball (`files`): `dist`, `install.sh`, `scripts/rea.mjs`, the **bridge directory for every native engine** (`bridge/hopper_bridge.py`, `bridge/cutter/rea_bridge.py`, `bridge/android/ReaJadxBridge.java`, `bridge/ghidra/*.java`, `bridge/mitmproxy/capture.py`, `bridge/agentenv/capture.py`, `bridge/agentenv/computer.py`, `bridge/pwndbg/*`, `bridge/pwntools/*`, the Swift files under `bridge/native` and `bridge/process`), a prebuilt Windows native artifact (`native/windows/build/rea-windows-x64.node`), `.claude-plugin/plugin.json`, `.codex-plugin/plugin.json` + `mcp.json`, and `skills`.
  - Runtime dependencies worth noting as the shape of the system: `@modelcontextprotocol/client` + `@modelcontextprotocol/server` (MCP SDK), `zod` + `ajv` (schema validation), `playwright-core` (browser/Electron driving), `frida` as an **optional** dependency with an explicit `allowScripts` entry (install-time script execution is opt-in), `@lydell/node-pty` (PTY for process capture), `msgpack` + `cborg` + `stream-json` (streaming large payloads), `lossless-json` + `jsonc-parser` + `canonicalize` (exact JSON round-tripping and canonical digests), `isomorphic-git` + `openpgp` (git reading, signature material), `write-file-atomic`, `diff`, `semver`, `yaml`, `parse5`, `saxes`, `plist`, `evmole`.
  - `scripts` shows the verification and artifact-generation machinery as first-class commands: `verify:*` for Ghidra, IDA, Hopper, Cutter, JEB, Kuna, Frida, GDB, browser, Electron, APK signature, WASM, firmware, Android, Apple, Node SEA, Bun, Go, IL2CPP, SQLite, packet capture, plus `verify-real-*` scripts that run against real tools; `artifacts:mcp-catalog`, `generate-mcp-tool-catalog.mjs`, `generate-skill-metadata.mjs`, `generate-error-schema.mjs`, `generate-completion-ledger.mjs`; `verify:module-boundaries.mjs`, `verify:architecture-guards.mjs`, `verify:test-discovery.mjs`, `knip` and `knip:production` for dead-code and production reachability; `stryker` mutation testing pinned to reverse tools.
  - `test` projects named in the scripts: `boundary`, `mcp-boundary`, `cli-boundary`, `process-boundary`, `process-global`, `acceptance`, `conformance`, `evaluation`, `composition`, `domain`, `services`, `adapters`.
- **Inputs / outputs:** none. It is a manifest.
- **Assumptions and dependencies:** the whole system assumes an existing local installation of external analysis engines (Ghidra, IDA, Hopper, Cutter, JADX, Kuna, Frida, gdb/rizin, tshark, sigrok-cli, WABT, Binwalk/Unblob, JEB) and drives them; it never installs them. The one scripting exception is `frida`, opted in via `allowScripts`.
- **Failure handling:** `prepublishOnly` runs `verify:windows-native:artifact`, so a package cannot be published without the prebuilt artifact check passing.
- **Real mechanism or prompt/doc:** it is neither a mechanism nor a prompt. It is packaging metadata, but it is strong evidence of the system's shape: one binary, engine bridges shipped as files, MCP-first with a CLI on the same entry point, and a verification culture that is part of the repo rather than an afterthought.
- **Confidence:** E1 (the actual manifest was read, not a description of it).
- **Relevance to our method:** high for the packaging and engine-bridge pattern; low as a "mechanic" to copy.
- **Unknowns:** the version `6.8.0` and the 441k-stars figure have not been cross-checked against npm or the release list; a star count that large is unusual and would be worth confirming from the official release channel if we ever depend on this repo. (Recorded as an unknown, not a claim.)

### R-02 — `.agents/skills/reverse-engineer-anything/SKILL.md`

- **URL read:** `https://raw.githubusercontent.com/morluto/rea/main/.agents/skills/reverse-engineer-anything/SKILL.md` (38,949 bytes; front matter `metadata.version: "60"`).
- **What the repo says it does:** the front-matter description is the scope claim — reverse engineer native, managed, Electron/JavaScript, packaged, firmware and browser targets with REA, and build agent environments (AgentEnv bundles) of web applications from a live instance or a capture. It also states the negative boundary: skip REA for ordinary source-repository architecture analysis.
- **What the text actually does, section by section as written:**
  - **When to use it.** The gate is explicit: use REA when a claim depends on a shipped binary or package, on decompilation, on requested runtime evidence, or on comparison with behavior not established by available source. For a complete source repository it says use normal repository tools instead. That is a use-gate, not a feature list.
  - **Connect only when needed.** Installing the skill supplies instructions only; it does not register the MCP server, install analysis engines, or add tools to an already-running agent. The one exception is a Claude Code or Codex plugin install, which bundles this skill and registers its own `rea` server outside the state that `rea setup` and `rea doctor` manage. It tells the agent not to run diagnostics or setup before every investigation, to use the connected server's actual tool list and input schemas rather than this text, and warns that a skill installed from repository main may describe capabilities absent from an older npm release.
  - **Recovery discipline — the most reusable part of the document.** It distinguishes blockers by cause: client approval, shell PATH, registration and engine availability have different remedies, and repeating setup for all of them is called out as waste. It separates deadline failures from work having stopped: if the host times out without a REA result, do not repeat the unchanged call and do not assume work stopped. For a dropped MCP connection it permits exactly one retry, and only when it is safe to repeat or known not to have started; if the call may already have changed the target, or it fails again, it tells the user and asks them to restart the client. Startup failures get one retry, then the same instruction. `cleanup_incomplete` is declared not retryable; the named cleanup owner must retry and confirm release before new work is admitted on those resources. It also insists on choosing the installation owner before repairing registration: plugin installs use plugin recovery, only setup-owned registrations use the registration repair plan, and a plugin-only doctor result of `missing` does not call for `rea setup`.
  - **Setup never installs engines.** Stated as a list: Node.js, npm, Homebrew, Java, Ghidra, IDA, JADX, Kuna, Binwalk, Unblob. Use existing prerequisites; do not install unrelated software to repair MCP registration.
  - **CLI fallback.** One concrete no-MCP, no-engine fallback for an operator-supplied JavaScript tree or ASAR: `npx -y rea-agents@latest analyze-javascript-application /absolute/path/to/app --json`. Prefer an existing `rea` CLI; when none is installed and package acquisition is within authorized scope, run it from a trusted directory outside the target project with absolute target paths. The fallback does not establish that MCP is configured.
  - **Route the target first.** The mechanical heart: a long ordered routing table mapping target shape to the first tool. As written — ASAR or extracted JavaScript/Electron tree goes to `analyze_javascript_application`; archive or package member inventory (ZIP, APK, IPA, MSIX, AppX, DMG, PyInstaller) goes to `open_binary` then `inspect_artifact`; Apple plist, Interface Builder, asset catalog or keyed archive resources go to `open_bundle_resources`; Android APK code goes to `inspect_android_package`; managed PE/CLI goes to `inspect_managed_artifact`; firmware goes to `inspect_firmware_regions`; native program behavior goes to the native runtime workflow; a user-owned browser page goes to `list_browser_targets`; a SPA traffic capture goes to the passive route with an `allowed_origins` rule and a `completeness.excluded` check before reporting that an API is absent. Nearly every route carries its own limit sentence: this does not perform live capture; no implicit fetch or target execution, and WAT is not original source; this is identity and integrity, not a trust or authenticity verdict; bytecode is not executed; signatures are not verified; no chain lookup or target execution; absent metadata does not prove a binary is not Go; guard-flag mitigation claims are inferred linker declarations, not proof of enforcement.
  - **Work summary-first.** Default results are summaries and the complete record stays retained under `parent_evidence_id`; follow-ups page with `inspect_analysis_view`. The rule against repeating work is stated plainly: do not repeat an identical analysis or rejected call without a changed input or a resolved blocker. It also names the client-truncation case: a client can truncate a successful tool result without a transport error, and that preview must be treated as incomplete, not parsed as canonical JSON.
  - **Evidence discipline on conclusions.** Every conclusion must distinguish observations, inferences and unknowns; cite Evidence IDs; preserve limitations and incomplete coverage; and never imply that static analysis observed execution. Runtime requests execute the declared target and lifecycle, and the agent must not broaden target or action beyond those fields.
  - **No permission theater.** REA does not require permission grants or per-call approval flags; the agent client can independently require approval. The boundary is the declared request scope plus the host's actual access requirements.
  - **Plan broader investigations.** Seven steps: turn the request into a checklist of questions and the evidence each answer needs, resolving target identity and constraints from the conversation and workspace before asking again; inspect the current session, artifact identity, saved analysis database, bookmarks and prior evidence, and reuse matching state rather than opening duplicate sessions or repeating identical analysis; start with the smallest useful overview or inventory and follow each question from its entry point through data and state changes to its result; inspect packaged resources and configuration alongside code when they affect the question, using format-aware parsers and not inferring behavior from filenames, strings or layout alone; corroborate each conclusion with the evidence type it requires, using runtime observation only when static evidence cannot answer and the required host runtime and OS access exist; decompose work into independent questions and, when parallel workers exist, assign distinct scopes and ask them to return sources, conclusions and unresolved gaps; keep a concise finding ledger linking each conclusion to Evidence IDs, confidence and evidence type, search boundary and remaining unknowns. Before finishing, revisit the checklist and mark each question answered, partially answered or unresolved; keep bounded negative searches bounded.
  - **Finish the task.** Explain findings in plain language and tie them to returned evidence; separate observed behavior from design choices when building. Close an opened native session with `close_binary`; end the investigation with `reset_investigation`, supplying `save_path` to checkpoint the complete bundle before clearing; importing a saved bundle restores original references and Unknown history in a new process. Retention is bounded and is not automatic persistence.
- **Inputs / outputs:** none directly; it is instructions to a coding agent. Its inputs are the connected server's advertised tools and the user's target.
- **Assumptions and dependencies:** that the MCP server or CLI is actually available and that its advertised tool list is authoritative over this text; that engines already exist for engine routes; that per-domain references can be read lazily instead of inlined.
- **Failure handling:** an entire recovery ladder with distinct remedies per blocker class (detailed in the connection-and-recovery reference).
- **Real mechanism or prompt/doc:** this is a prompt, and it is emphatically the operating instruction rather than a description of one — it is the thing that makes the agent behave. Classified prompt/doc, but the highest-value read in the survey so far because it is a complete, field-tested operating procedure for precisely the agent we intend to build.
- **Confidence that REA behaves as this text says:** E1. The text is the shipped skill; the code backing the tools it names (`record_unknown`, `export_evidence_bundle`, `reset_investigation`, `inspect_analysis_view`) was read separately and matches, see R-08 onward.
- **Relevance to our method:** maps almost one-to-one onto the engagement discipline in our brief — target routing per engagement mode, scope fixed at start, evidence type named per conclusion, unknowns tracked by identity, isolation respected, ownership decisions separated from access.
- **Fit and conflict:** high fit. One tension: it is written for a coding agent operating a very large tool surface, while our agent may have no tool surface at all on a static-only engagement. The routing table and evidence discipline would have to degrade into recording that the source is unavailable, not dropping out.
### R-03 — `.agents/skills/reverse-engineer-anything/references/evidence-workflows.md`

- **URL read:** `https://raw.githubusercontent.com/morluto/rea/main/.agents/skills/reverse-engineer-anything/references/evidence-workflows.md`
- **What the repo says it does:** the per-domain guide for evidence paging, comparisons, residual unknowns and verification. The skill loads it only when the task needs it.
- **What the text actually does, in order:**
  - **Evidence is the result.** Evidence-producing tools return the complete Evidence record directly in MCP `structuredContent` and CLI JSON. The agent reads `normalized_result` for operation data and cites `evidence_id` as a stable reference. Authority, limitations, coverage and residual unknowns must be preserved.
  - **Retained references.** For any logical Evidence source that advertises retained references, the agent passes `{kind: "retained-evidence", evidence_id}` instead of copying the complete record. The contract covers individual, optional, array and nested sources across native, process, JavaScript, managed, mobile and WASM workflows. Sources can mix inline records and exact references. Resolution preserves identity, provenance, coverage, partial facts and unknowns; it neither reruns analysis nor makes incomplete facts complete. Domain role and identity requirements remain: a native dossier cannot substitute for a managed member observation.
  - **Parent IDs.** When starting from a summary or inspection page, the parent ID is `normalized_result.parent_evidence_id`; the view's own `evidence_id` names only the view. `compare_artifacts` explicitly supports artifact summary inputs and resolves their parents; not every consumer does.
  - **Ledger scope.** MCP references belong to the current connection's ledger. If the ID is known, pass it directly; no discovery call or provider setup is needed. If it is missing, import the exported bundle or supply complete inline Evidence. Do not retry an unchanged reference or rerun a producer merely to move an existing record. Export before closing the session when the source must survive it.
  - **CLI bundle reuse.** For CLI JSON workflows that advertise `--evidence-bundle`, the same reference JSON resolves against one explicitly selected authenticated bundle, e.g. `rea trace-application-feature request.json --evidence-bundle /absolute/path/evidence.json --json`. An input bundle grants no implicit file lookup: `evidence-file` and historical graph file selectors are accepted only by contracts that advertise them.
  - **Inventory views.** Completed `inspect_artifact` inventory supports a summary plus `view: {kind: "inventory", collection: "occurrences", logical_paths: [...]}`. Other collections are `nodes`, `edges`, `integrity_contradictions`. `source_complete` is separate from page exhaustion; a missing match in partial source Evidence does not establish absence.
  - **Native inventory views.** For procedure/name/string inventories, `detail: "summary"` retains complete source and returns counts/selected rows. The parent Evidence ID plus `view: {kind: "native-inventory", offset, limit, fields}` pages it. `record.address` and `source_index` remain on selected rows. Exhausting retained rows does not establish complete program discovery.
  - **Batch decompile.** `batch_decompile` returns every body unless `detail: "summary"` is selected. The parent ID plus `view: {kind: "batch-decompile", collection: "items"}` gives body-free rows and exact `where.indices`/`addresses`/`procedure_addresses`/`statuses`. `include_pseudocode: true` adds selected bodies; `collection: "pseudocode"` pages one large body. Batch limitations aggregate every item, so they must not be attributed to one successful row.
  - **Unknown tracking.** `record_unknown` tracks unresolved questions and names the authority or environment still required; it accepts supporting and contradicting evidence IDs and updates the session registry directly. `update_unknown` requires the current revision; on a stale revision the agent rereads rather than retrying blindly. Only qualifying observed evidence can verify a resolution.
  - **Comparisons.** Use complete, compatible page sets when claiming equivalence or absence. `compare_artifacts` compares inventory pages by occurrence path, content, metadata and graph relations, naming each side as a retained-evidence reference or an evidence-file. `compare_functions` compares explicit function Evidence, rejects an `analyze_function` summary reply, and requires the parent ID or complete dossier. `compare_bundles` compares canonical bundle membership and unknown history. `find_changed_behavior` combines existing comparisons; static differences remain candidates, not causal proof. `build_call_path` needs explicit function dossiers from one artifact/provider; an incomplete frontier makes absence unknown. `correlate_static_and_runtime` uses explicit mappings; matching patterns are hypotheses, not causality. `verify_reconstruction` evaluates a finite typed specification; a pass covers only declared comparable claims, not global equivalence.
  - **Process captures.** Process captures are opt-in behavioral evidence, not a security sandbox. V3 captures cannot be upgraded to V4; rerun the original scenario. Root exit and descendant settlement are distinct, and freshness is required when the task needs it. A timed-out target that must write a final report needs `finalization_ms`: REA sends SIGTERM to the captured root, keeps observing, and sends SIGKILL once only if the target has not exited by the end of the interval. `exit.finalization.signals` lists each attempt with its delivery result; the observed exit signal stays in `exit.signal`, `exit.code` is null for every deadline exit, and a finalizer that exited on its own has its code in `exit.finalization.exit_code`.
  - **HAR/API surface.** `inspect_analysis_view` with `view: {kind: "api-surface"}` groups observed request lines by method, origin and path template on retained HAR Evidence. Format matches are inferences, not handler identity or schemas. Group pages cite parent record ordinals; record coverage and exclusions must be consulted before claiming completeness. No requests are replayed. An optional `include_query_parameter_names` returns distinct observed names with original record ordinals; values are omitted and the names establish neither required parameters nor a complete server schema.
  - **Environment manifest/state.** `view: {kind: "environment-manifest"}` projects the primary origin's request lines into named tools with path templates, parameters, value-free body shapes and record pointers. `template_rules` is opt-in; every template, parameter and merged sibling is an inference, no header/cookie/body value is copied, and the stated unknowns stay unresolved. `view: {kind: "environment-state"}` extracts entity types, identity fields, entities with recorded values, documents and per-tool render plans from reads before the first related write; types, identity and list membership are inferences. Write plans are served only when a later recorded read confirms the effect and none contradicts it. `rea environment-serve` answers read tools from that state, serves the write tools whose plan is served, applies each effect to the state, and serves `data/reset`, `data/add`, `data/get` on `/agentenv`; other write tools are not served and each plan states why.
  - **Native exports.** `inspect_native_exports` accepts `detail: "summary"` and retains the complete table. `view: {kind: "native-exports", collection: "exports", names, fields, offset, limit}` queries it; same-name versions and aliases survive; `source_index` with the parent ID is stable identity; `collection: "issues"` pages interpretation failures. Page coverage describes selected retained rows; `summary.coverage`/`exports.coverage` still describes the source table, so an empty partial page does not prove absence.
- **Inputs / outputs:** inputs are Evidence IDs, summaries, view descriptors and page cursors; outputs are selected rows plus explicit coverage/limitation/unknown metadata. It is a prompt/doc, not an executable.
- **Assumptions and dependencies:** the ledger retains the source; the client has not truncated the result; the agent knows the parent ID or has the exported bundle.
- **Failure handling:** distinguishes missing references, truncated previews, partial source coverage, page exhaustion and unavailable views; says not to retry unchanged and not to rerun the producer.
- **Real mechanism or prompt/doc:** prompt/doc — but it describes real mechanisms whose code was read (ledger, retention, analysis view, bundle import/export) and is the exact contract an agent must follow to use them.
- **Confidence:** E1 for the text; the underlying ledger and bundle code is E2 (R-08 onwards).
- **Relevance to our method:** very high. This is the missing discipline between "I read some code" and "I can defend a conclusion": evidence identity, parent/view separation, coverage vs page exhaustion, unknown revisions, and comparison limits.
- **Fit and conflict:** fit is high. The one thing our method already has and this text does not is the engagement-mode/ownership gate; this guide assumes the target has already been authorized.

### R-04 — `.agents/skills/reverse-engineer-anything/references/runtime-observation.md`

- **URL read:** `https://raw.githubusercontent.com/morluto/rea/main/.agents/skills/reverse-engineer-anything/references/runtime-observation.md`
- **What the repo says it does:** the per-domain runtime guide — native instrumentation, debugger/process capture, browser/Electron observation, and static/runtime comparison.
- **What the text actually does, in order:**
  - **Native runtime questions first.** The guide opens with a mandatory pre-run declaration: state the selected target, input, expected result, failure signal and stopping condition before a run. Reuse static Evidence to choose a function or hypothesis; `trace_native_values` follows recovered static value dependencies and does **not** measure runtime values. Prefer static inspection or existing capture comparison when it already answers the question.
  - **A question-to-workflow table with host effects.** Each row names the question, the workflow and the host/effects in detail:
    - Which selected native entry is reached, with which integer argument registers: `observe_native_calls` on the active Mach-O with exact function/Objective-C breakpoints and a duration/event bound. macOS + LLDB + debugger access; launches a new owned process, stops at entries, records and continues; target execution may write files, show UI or use the network. It never attaches to an existing process. Termination and partial coverage must be inspected after the run.
    - What caller-authored instrumentation observes: `list_frida_devices`/`list_frida_processes`, then `start_frida_session`, `load_frida_script`, status/unload/close. Requires compatible installed Frida bindings and selected device access; the real REA verifier covers Linux. Attach selects an existing PID; spawn starts a program paused until `resume_frida_session`. Scripts execute in the target and can change memory, files, network activity and behavior — this is not passive inspection.
    - Which debugger state or controlled execution explains the behavior: `start_gdb_session` + `gdb_console`, or `start_rizin_debug_session` + `rizin_debug_command`. Persistent debugger workflows are Linux-only. GDB starts a debugger; console commands choose/load/attach/run targets. Rizin debug start launches the target and requires a durable `inferior_tty`. Both consoles are unrestricted and can change memory/registers, run shell commands, write files and use the network.
    - How terminal output, process lifetime and selected files differ between runs: `capture_process_scenario`, then `compare_process_captures` with compatible recorded inputs. New captures need Linux or macOS and a working native PTY backend; macOS also needs `xcrun`/Swift for ownership inspection. Capture launches an owned command with ordinary user permissions. Observation paths select snapshots, not a filesystem sandbox. Comparing retained captures does not execute targets and is available on Windows.
    - What an existing desktop window shows, or what changes after a declared UI action: `observe_native_ui`; `capture_native_ui_scenario` only for requested actions. macOS 14+ with Screen Recording/Accessibility access. Observation does not launch or own the app; scenario actions can change data or trigger network activity and leave its state as-is.
  - **Cleanup rules.** Close each persistent session with its matching tool. `close_frida_session` unloads scripts and detaches; it does not kill the target. A still-paused spawn is resumed only after instrumentation cleanup is confirmed. GDB and Rizin close can detach a live inferior and let it continue only after verifying its durable output terminal. When disposition or cleanup is unresolved, preserve the owned session and reported recovery; do not assume closing the debugger terminated the target. Process capture and LLDB call observation own their launched processes and report termination/cleanup. Cancellation is not proof that cleanup completed.
  - **Session-retirement rule.** Unrestricted GDB/Rizin commands and relevant start/close operations retire an active binary-analysis session in the same MCP server. Close an active Ghidra session explicitly first; after target effects settle, reopen the artifact before new static analysis. A Cutter bridge command is likewise unrestricted and may affect its GUI/target; it is not a passive substitute.
  - **Static-to-runtime correlation.** To test a static hypothesis across two builds, retain compatible static comparison Evidence and `compare_process_captures` Evidence, then supply explicit finding/dimension mappings to `correlate_static_and_runtime`. It does not ingest arbitrary Frida/LLDB/debugger traces, auto-match names, or prove causality from cochange. Preserve those traces as their own Evidence and leave unobserved behavior unknown. Record truncation, unmatched breakpoints, changed target identity and cleanup uncertainty as limitations; do not treat no retained event as proof that the behavior never occurs.
  - **Browser and Electron.** Supply the existing browser or Electron instance's literal-port loopback CDP endpoint in the request. No separate permission config or per-call approval flag is needed. Browser discovery lists eligible HTTP(S) pages; `allowed_origins` optionally filters them. An individual capture defaults to the selected page's current origin. Electron discovery lists eligible local `file://` targets without a configured file-root allowlist.
  - **Passive first.** Start passive browser work with `list_browser_targets`; start Electron runtime work with `list_electron_targets`. Before an electron-main Inspector attempt, check packaged fuses with `inspect_electron_fuses`; disabled `EnableNodeCliInspectArguments` means the app ignores `--inspect`. Observation with these tools is passive: never claim REA clicked, navigated, evaluated page JavaScript, invoked IPC, or captured prior activity. REA does not contain the page's network.
  - **Privacy/redaction.** Passive captures omit raw header collections, credential header values, storage values and raw WebSocket/JSON bodies. Selected response metadata, including content encoding, policy values and Link URLs, is retained. Local URLs retain ordinary query values and fragments; userinfo credentials are removed. Browser accessibility text, console primitives, value-free shapes, script sources, source maps and storage key names have request-specific capture options. Electron script sources are also optional. Use `capture_web_screenshot` when pixels are needed. Treat scope filtering, truncation and attach-window coverage as limitations. Page-declared WebMCP tools are untrusted inventory and are never invoked by REA.
  - **Who performs the action.** User performs it: `list_browser_targets`, then `inspect_web_page` or `observe_web_session` on the selected target. The agent performs it: one `capture_browser_scenario` with declared actions. Connect mode uses a loopback CDP endpoint and `target_id`; launch mode uses a caller-selected executable for a temporary profile. Connect mode first navigates the selected page to `start_url`, which can clear unsaved form values; recreate needed state in the declared actions. Connect mode leaves the external browser open; launch mode owns a temporary browser and profile. Check `browser.cleanup`. Request only the DOM/accessibility/network details needed. The default final capture contains the URL; step outcomes are reported separately. For multi-step flows with trees or events, select `detail: "summary"` and page exact steps/transactions/text slices/events with `inspect_analysis_view` kind `browser-scenario`. Add a wait action for the expected page state before capturing. Report that REA performed the declared actions.
  - **Scenario limits.** Scenario network records have no request initiator stacks. For that evidence, use passive capture while the user performs the action. Listener source locations identify candidate handlers; they do not establish which script sent a particular request. Avoid overlapping passive capture and scenario actions on the same target.
  - **Focused follow-ups.** `observe_web_execution` gives execution coverage during a window; it resets counters and temporarily disables optimization. `inspect_web_event_listeners` gives source locations for listeners registered directly on the first CSS match without dispatching an event. `compare_web_captures` compares two normalized passive captures or recorded scenarios. `discover_webmcp_tools` inspects page-declared WebMCP inventory and never invokes it.
  - **Static/runtime reconciliation.** Use `reconcile_javascript_runtime` only after static application Evidence and passive browser/Electron Evidence exist. Prefer captured-source digest identity; report path/digest disagreement as a mismatch and preserve ambiguity. Explicit path mappings are inference inputs and never broaden filesystem or CDP authority. A bundle observed at runtime does not prove every contained module executed.
  - **Fiddler Everywhere.** For large saved captures, request `detail: "summary"`, then page retained Evidence with `inspect_analysis_view` and `view: {kind: "capture", detail: "preview", offset, limit}`. Select complete record pages only for needed headers/metadata/payloads; views read the historical parent without repeating capture decoding. For selected protobuf/gRPC bodies, keep raw bytes as the source and use `view: {kind: "protobuf", collection: "bodies" | "frames" | "fields"}`; batch exact record ordinals and field numbers/IDs, select `schema_value` or `text` only when needed, supply a local descriptor set and message type for schema interpretation; compressed payloads remain unknown. Inspect native `.saz` snapshots with `inspect_web_network_capture` and `format: "saz"`; encrypted archives are unsupported. For live traffic analysis, connect Everywhere's separate MCP server and use its advertised session tools with an explicit `sessionsSource` (`LiveTraffic` or `AgentCalls`). Preserve existing sessions and filters.
- **Inputs / outputs:** inputs are target identity, CDP endpoint, declared actions, captured source records and view descriptors. Outputs are evidence records with explicit host/effect statements, cleanup outcome, coverage, and limitations.
- **Assumptions and dependencies:** native workflows need macOS/Linux and the specific debugger/instrumentation; browser workflows need an existing CDP endpoint or a caller-selected executable; capture workflows need the PTY backend; all runtime work assumes the target is authorized and the declared scope is respected.
- **Failure handling:** explicit cleanup rules per session type; no automatic assumption that close kills the target; unresolved cleanup preserves the session; cancellation is not cleanup; deadline/finalization behavior names SIGTERM/SIGKILL semantics.
- **Real mechanism or prompt/doc:** prompt/doc, but it is the operating contract for real runtime tools; the distinction it draws — passive observation vs action, static fact vs runtime value, process capture vs sandbox — is the mechanic our method needs.
- **Confidence:** E1 for the text; the underlying runtime code was not all read, so no E2 for specific tools here.
- **Relevance to our method:** very high. It is the missing policy for the malware/CTF modes and for the static-only rule: every runtime action declares its effects and cleanup, and passive observation is distinguished from action.
- **Fit and conflict:** high fit. Conflict: REA's runtime tools assume the agent can launch/attach on the host, whereas our brief says reuse an existing VM/container/sandbox and otherwise static-only. The discipline transfers; the capability does not.
### R-05 — `docs/verification/investigation-lifecycle.md`

- **URL read:** `https://raw.githubusercontent.com/morluto/rea/main/docs/verification/investigation-lifecycle.md`
- **What it is:** a verification report, not a design doc. It records actual runs of the investigation record lifetime on Linux, with Node v24.22.1 and a local Codex CLI, and pins the production revision.
- **What the report actually claims, with its own numbers and boundaries:**
  - **Three separate lifetimes.** It states that the MCP contract separates **engine cleanup**, **investigation reset** and **explicit checkpointing**. Automatic journaling is explicitly still tracked in issue #4809, i.e. not implemented. This is an important negative fact: the durable state is checkpoint-on-request, not a write-ahead journal.
  - **Publication ordering.** The request-publication correction is pinned to `40ec9fe79b221b7550bf6a652f55389ea0b7e54f`. An MCP request retains its originating session admission through handler cleanup and physical send settlement; nested operations borrow that admission, avoiding reentry behind a queued reset; cancellation before a suppressed send and during an already-started send have separate completion rules.
  - **Nine genuine saved-source workflows** covered eight target families (native jq, JavaScript agent-browser 0.27.0, managed NuGet CLI SDK 8.0.427, Android NewPipe 0.29.1, Harmony Shark 1.0.8 APP and inner HAP, Apple Rectangle 2.0.4, WASM tree-sitter-css, process-controlled jq captures). 313 MCP calls and 19 CLI checks; complete original results, source links, coverage and Evidence IDs matched through close, checkpoint-collision refusal, reset, same-process import and fresh-process recovery; all Unknown histories preserved; no producer replay.
  - **Fresh-process recovery.** An independent fresh stdio process authenticated a 21-record, three-revision checkpoint of 16,138,657 B, SHA-256 `a4395246473397cdc9040cb643e3175fd6f8b24db40597f8b680f0e065643df5`; nine calls reproduced all four complete original results and source records and reexported byte-identical bundle bytes.
  - **Real Ghidra control.** A healthy Ghidra engine survived reset with the same verifier-owned JVM PID/start identity/process group; two explicit `address_name` queries returned identical Evidence; no dossier, inventory or decompile producer was replayed. This is described as retained-engine behavior, not a speedup.
  - **Resource boundary.** Genuine multi-domain/model workflows used `--max-old-space-size=512` for MCP/CLI Node children; retention had no quota override. An earlier default-policy control admitted all nine genuine bundles: 34 records, 87,532,230 estimated representation bytes against a 150,244,580-byte allowance. Exact duplicates did not grow committed state. Injected-policy regressions establish atomic refusal, metadata replacement accounting and budget release on reset.
  - **What was not qualified.** Explicit acknowledged checkpoints qualify cross-process recovery; **uncheckpointed process loss, automatic journaling, parent-directory power-loss recovery, Windows, IDA/Hopper and a second actual deep engine were not qualified here.** This is the report's own limitation list, and it matters for us: the durability story is proven for the happy path, not for crash safety.
  - **Tests cited.** 43 focused source/public-boundary files, 533 distinct tests, 93 Python tests; the main integration reran eight lifecycle/recovery files with 61 passing tests; typecheck, lint, formatting, module/architecture guards, documentation and production reachability passed.
- **Inputs / outputs:** none; it is a report.
- **Assumptions and dependencies:** Linux, Node 24.22.1, local Codex CLI 0.165.0, real providers for the Ghidra control; the saved-source workflows use real artifacts from the named applications.
- **Failure handling:** records checkpoint collision refusal, missing references, cleanup failure/recovery, healthy-client preservation, cancellation/late-work/cleanup orderings. It is a failure-behavior qualification, not just a success story.
- **Real mechanism or prompt/doc:** doc — but it is evidence that the mechanisms in R-08 to R-16 have been exercised end-to-end on real artifacts.
- **Confidence:** E0 as a claim (we did not reproduce the runs); it is unusually specific and names commits/hashes, so it is high-quality corroboration. The underlying ledger code is read separately and reaches E2.
- **Relevance to our method:** high. The separation of **cleanup / reset / checkpoint** is exactly what our RE agent needs for a long engagement: closing an engine is not the same as ending the investigation, and ending the investigation is not the same as saving it. The explicit "automatic journaling is not implemented" is a warning not to assume crash-safe state.
- **Fit and conflict:** fit is high. Conflict: our brief says "always leave state in the files"; REA's state is in memory plus an explicit exported bundle, and its own report says uncheckpointed process loss is not qualified. For our agent, file state must be the primary record, not an optional export.
### R-06 — `docs/design/limits-and-recovery.md`

- **URL read:** `https://raw.githubusercontent.com/morluto/rea/main/docs/design/limits-and-recovery.md`
- **What it is:** the maintainer-facing design for runtime analysis settings, limits and recovery. It is a design doc, but it describes concrete code owners and application points.
- **What the doc actually says, in order:**
  - **Problem boundary.** A valid workload can exceed a conservative default; an oversized ASAR header can prevent archive analysis, a slow Ghidra function can exceed its decompile deadline. Requiring a new process to change either budget would discard reusable provider state. REA therefore exposes a curated set of analysis defaults through MCP so callers can adjust a reported limit and retry the same workload in the running runtime.
  - **Ownership table.** Domain definitions and types own exact setting IDs, value types, bounds/defaults, units, provider/operation associations, application points and structured limit metadata. A launch parser parses selected launch values once and preserves an invalid value as a typed configuration failure rather than substituting a default. `AnalysisSettings` owns one runtime's launch baseline, immutable override revisions, atomic updates, inspection and accepted-operation snapshots; it does not own provider lifecycle or cleanup. Composition and typed configuration views inject the same settings reader into providers and workflows. The provider or resource owner resolves the effective budget, enforces it at the boundary, and attaches the actual value and source to failures. The MCP registration boundary enters the operation's settings scope before invoking its handler. Contracts and tool registration validate requests and deliver inspection/update results without an open target or healthy provider.
  - **Accepted-operation snapshots.** `AnalysisSettings.run()` installs the current immutable snapshot in `AsyncLocalStorage`; reads inside the operation return that snapshot, reads outside return the latest revision. A settings update publishes revision 1 for future handlers, but operation A keeps revision 0 when it resumes. `next_worker` and `next_startup` describe where an accepted value applies; they do not make older work adopt a newer revision. Inspection deliberately reads the current defaults, not the calling operation's snapshot, and reports `active_values.status: "not_observed"` — an inspection cannot establish the budget or remaining time of an already-running worker.
  - **Named defaults, then settings.** Put the number in a named constant with a unit; do not leave a magic number at the call site. When a workload may need more room, add a setting whose unset value is that constant. Pure numeric contracts live in `src/domain/analysisResourceLimits.ts` or the existing domain owner; `analysisSettingDefinitions.ts` binds the runtime IDs to the same bounds/defaults/application points; environment parsers and recovery text stay under `src/config/`. Unset keeps today's behavior. An invalid launch value remains a configuration failure, never a silent fallback. An invalid runtime write is `invalid_request` and changes nothing.
  - **Examples of named limits.** `regex.matching_deadline_ms` and `REA_REGEX_MATCHING_DEADLINE_MS` share a 5000 ms default, 1 ms floor, 2147483647 ms maximum. `REA_MCP_MAX_RESPONSE_BYTES` is a decimal safe integer with a 10 MiB floor and no silent fallback; a change needs a REA restart and a matching client receive buffer, and does not raise REA's reserved string limit or Node's string ceiling. Windows ChangeTime admission has three launch settings with defaults/floors/maxima and no runtime override. JavaScript `max_heap_mb` is a per-call budget (128–16384 MiB, default 1024) that applies on the next analysis, starts a new worker, and does not restart REA; it does not raise the parent result budget, transfer ceilings or fixed parser limits. Host memory and `NODE_OPTIONS` do not raise an admission unless that admission's recovery says so.
  - **Precedence and lifetime.** Explicit per-call argument > accepted operation's runtime override > valid launch configuration > built-in default. An invalid launch value does not fall through to the built-in default. Omitted caller arguments are preserved in Evidence; resolving an internal default must not rewrite the request as though the caller supplied it. `null` is the explicit unbounded value for `ghidra.decompile_timeout_seconds` only. Overrides belong to one runtime, survive target close/open, and disappear when REA exits; connections sharing a runtime share them; no files/environment/registrations/upstream software are edited.
  - **Failure and retry.** An ASAR admission error supplies `details.limit` with the exact setting, effective value, units, bounds, scope, application point, restart requirement and, when known, required bytes and value source. The agent can set the runtime value and retry once work and cleanup have settled; the setter does not retry automatically. If an explicit per-call value caused the failure, correct that argument; raising a runtime default cannot override it. Metadata includes `agent_editable: true`, `scope: "rea-runtime"`, `rea_restart_required: false`; optional `required_value`, `source` and `parameter` only where known. A one-shot CLI invocation projects `scope: "rea-invocation"`, `applies_at: "next_invocation"` and the launch environment seed. `continuingCallerGuidance` is added only for a continuing caller. `childFailureDiagnostics` snapshots embedded child failures at composition for both lifetimes.
  - **Cache policy.** Successful reusable analysis can survive a budget update; transient Ghidra decompile failures remain uncached so a raised deadline can recover on the same Program. Admission checks still apply to reused data: lowering an ASAR limit must reject a cached oversized header. Neither raising a limit nor clearing a transient failure authorizes skipping cleanup or changing provider session identity.
  - **Invalid launch configuration.** Global configuration parsing can prevent REA from starting; an MCP setter cannot repair a server that is not running. Provider-local validation can leave MCP available: e.g. an invalid `REA_JADX_OPERATION_TIMEOUT_MS` is inspectable with `source: "invalid"`, a `configuration_error`, and omitted `value`/`launch_value`; a valid runtime override repairs the effective timeout without editing the launch seed; reset exposes the invalid launch state again, it does not repair or replace it with the built-in default.
  - **Fixed ceilings.** Inspection's separate constraints describe operator-owned, external and fixed controls. REA can report its configured response budget and parent heap limit; client deadlines and receive buffers remain explicitly unknown. Raising a worker heap request cannot raise the parent heap, and raising a provider deadline cannot make the client wait longer. If a ceiling must stay fixed, the failure says so, names the limit and effective value, says this release has no runtime override, and names what does not raise it. `MAX_JSON_DEPTH` is 1000 with no runtime override.
  - **Recovery text.** The string the caller sees includes the limit/setting name, effective value and unit, source when known (`default`, `setting`, `runtime`, `request`), default/maximum/floor, next action including where to set it, restart requirement, and what the change does not raise. It distinguishes invalid configuration from a valid budget exhausted by work.
  - **What agents do.** Use `details.limit` for a direct runtime update when it names an editable setting with `scope: "rea-runtime"`. For `scope: "rea-invocation"`, set its `environment` or `parameter` for a new invocation. Follow `remediation.action` for per-call, fixed and external controls. Inspect settings only when bounds or application details are missing. Restart only when it says the value is read at startup. Dropped MCP connection: retry once only when safe or known not to have started; if it fails again, restart the client, do not start with `rea doctor`. REA could not start: retry once, then restart client, then `rea doctor`. Unexpected process-command failure: do not repeat, check input files, run `rea doctor`. `cleanup_incomplete`: not retryable; retry the named cleanup owner and wait for release. `resource_constraint` retryable: wait for active admission, retry within limits, do not restart to free the slot. `configuration_invalid`: inspect/set a valid runtime override if MCP is available and the failure is provider-local; otherwise correct the named setting in the environment that starts REA, start again, run `rea doctor`, and rerun `rea setup` for that client when the setting is on the registration allowlist. `invalid_request`: follow the specific recovery, inspect the schema or CLI help; do not repeat an unchanged call that cannot succeed.
  - **Adding a setting.** Six steps: identify the enforcing owner and real resource constraint; define value type and named numeric bounds; add the launch seed and validation; thread the shared reader through every composition path; enforce at the resource boundary and preserve structured limit facts through error projection and copies; update public contracts/guides and regenerate catalogs/skill metadata. Tests must cover unset default, accepted overrides, rejected floor/maximum, invalid syntax, error codes/limits/provenance/application points, adapter guidance, atomic validation, stale writes, reset, runtime isolation, accepted-operation snapshots, explicit argument precedence, real Ghidra recovery after a live update, invalid provider-local launch config, and default/custom composition paths.
- **Inputs / outputs:** the doc itself has none; the mechanism's inputs are setting IDs/changes, the outputs are inspection results and typed limit errors with recovery metadata.
- **Assumptions and dependencies:** a running MCP server, a curated registry that matches actual enforcement, a client that can read structured error details, and real provider boundaries that enforce the values.
- **Failure handling:** this is a failure-handling design; it is unusually explicit about distinguishing retryable, not-retryable, invalid-configuration and fixed-ceiling cases.
- **Real mechanism or prompt/doc:** doc, but it describes real code owners and the recovery contract the code emits. The code itself was not all read, so this is E0/E1 for the doc, not E2 for every setting.
- **Relevance to our method:** very high. Our RE agent will hit limits — memory, timeouts, missing engines, large artifacts. The pattern of **named limit + effective value + source + what does not raise it + next action** is directly reusable, and the "do not retry unchanged" discipline matches the evidence guide.
- **Fit and conflict:** high fit. Conflict: REA's settings are runtime-wide and ephemeral; our agent's limits should be written into the engagement record, not only held in memory, because the user must be able to see why a run stopped.

### R-07 — `docs/api-contracts.md`

- **URL read:** `https://raw.githubusercontent.com/morluto/rea/main/docs/api-contracts.md` (9,840 bytes, read in full via the GitHub contents API after the raw endpoint timed out).
- **What it is:** the contract for the offline API-contract inventory tools — `inspect_api_contract` / `rea inspect-api-contract` — for OpenAPI JSON and GraphQL SDL. It is a design/behavior doc, not a tutorial.
- **What the doc actually says, in order:**
  - **The boundary is stated first and without hedging.** The default OpenAPI profile reads one local OpenAPI 3.0, 3.1 or 3.2 JSON document. Neither profile contacts endpoints. The facts describe **declarations**, not implemented, reachable or authorized runtime behavior. YAML, AsyncAPI, callbacks/webhooks, schema graphs, contract diffs and traffic correlation are outside this version.
  - **No reference resolution, no sibling documents, no examples, no servers.** The OpenAPI importer never resolves `$ref`, opens a sibling document, evaluates examples or contacts declared servers. OpenAPI 3.2 `query` and `additionalOperations` follow the Path Item contract, including case-sensitive additional method spelling.
  - **Selected views.** MCP defaults to a summary retaining the complete inventory; an optional `view` returns selected facts immediately and takes precedence over `detail`. The view shape is `{kind: "api-contract", collection: "operations", methods: ["GET"], limit: 20}`. `operations` supports exact `operation_ids`, `operation_keys`, `methods`, `paths`, `declared_ids` and `states` filters; filters intersect and empty arrays select nothing. `fields` chooses columns; identity, source pointer, state and unknown reason always remain. Other collections are `path-item-references` (optional `reference_ids`) and `diagnostics` (optional `codes`). Default page is 64 rows.
  - **Retained paging.** Query a retained result with `inspect_analysis_view` using the same view and `source: {kind: "retained-evidence", evidence_id}`. Copy the complete parent ID from `normalized_result.parent_evidence_id`, not the summary's own ID. Pages use immutable retained facts without rereading the specification. Complete Evidence remains available through `get_evidence_bundle`. CLI defaults to complete Evidence; to get a selected answer, save complete Evidence in an absent bundle path, and later read it through an exact `evidence-file` source selection even after the original spec is unavailable. Publication never overwrites an existing file. CLI preserves its original path spelling in `caller_input_path`; analysis locations and MCP inputs use absolute paths.
  - **Identity and provenance.** Each operation has an artifact-scoped `operation_id`, an exact method/path `operation_key`, an optional `declared_id` from `operationId`, and its original JSON Pointer. Keys can correlate exact declarations in a caller-selected pair of revisions; they do not establish equivalence across unrelated APIs, renamed path templates or runtime handlers. Declared IDs are not assumed unique. The artifact includes verified byte length, SHA-256 and selected path.
  - **Malformed siblings are kept, not discarded.** A Path Item `$ref`, including a local fragment, remains unresolved; adjacent inline slots are unknown because referenced fields may overlap. Missing or malformed paths are explicit, and missing required OpenAPI 3.0 paths does not become a complete empty inventory. `source_coverage` is limited to inline paths and records that reference resolution and full schema validation were not performed. **Page exhaustion describes the selected rows and never upgrades source coverage.** This is the same coverage-vs-page rule as the evidence guide, applied to a specific analyzer.
  - **Credential handling.** Structured transport userinfo credentials are excluded from reference URIs; `credential_redacted` reports the change; an ambiguous credential span leaves the displayed reference unknown. Ordinary reference query/fragment text and names are retained. Original bytes remain in the caller's artifact; complete inventory Evidence does not embed the entire source JSON. Duplicate JSON members use the shared parser's last-value-wins behavior, recorded in source coverage.
  - **Failure retention.** If decoding or later validation fails after a verified read, the typed error retains a compact `file-snapshot-hash` observation with exact path, digest and byte length. Syntax diagnostics do not quote source JSON. Cancellation does not replace a parser failure that has already completed.
  - **Resource bounds.** File-byte and conservative expanded-facts allowances are each 32 MiB **resource policies, not OpenAPI format limits**. `max_file_bytes` can lower the input allowance. Native JSON parsing checks available heap against the shared representation-expansion estimate before decoding. Shared JSON nesting limit is 1,000, including uninterpreted schema regions. Capacity refusals are typed; reply paging does not increase parser allowances.
  - **What verification does and does not establish.** The committed Petstore fixture is an original document replayed offline through public CLI/MCP tests. They check advertised schemas, complete/selected parity, retained paging, partial references, zero requests to a loopback reference server and unchanged source bytes. They do **not** establish runtime endpoint behavior or full OpenAPI conformance. The negative claim — zero requests — is itself tested.
  - **GraphQL SDL.** `format: "graphql-sdl"`; optional `operations_path` to one local document containing operations and fragments. MCP paths are absolute; CLI accepts relative. Collections are `types`, `fields`, `definitions`, `references`, `fragment-spreads` and `diagnostics`, each with `fields`, `offset`, `limit` (default 64). Exact batch filters include type/field/definition/reference IDs, type names, `field_keys` such as `Query.viewer`, owning type names, binding/spread states and diagnostic codes; filters intersect; empty array selects nothing. Identity, source and applicable uncertainty fields always remain. Retained pages and bundle queries use the same `graphql-contract` views without rereading SDL or rebuilding the schema model.
  - **GraphQL modeling details.** Types and fields retain individual declaration occurrences, including extensions, list/non-null wrappers, implemented interfaces and union member names. Operation and fragment definitions own field references with aliases and parent-reference IDs. Each reference links to a supplied SDL field occurrence, remains `model-only` for a library-provided field such as `__typename`, or records an exact unknown reason. Rejected schema construction keeps declarations but cannot supply trusted bindings. Missing or duplicate fragment names remain explicit. Fragments are visited once in their declared type scope and linked by spread edges; cycles are never recursively expanded.
  - **Profile limits.** `graphql-sdl-field-bindings-v1` records the GraphQL library version. It performs syntax parsing and schema construction for field resolution; it does **not** establish whole-schema/operation validity, spread applicability, reachability, authorization or endpoint behavior. Arguments, defaults, descriptions, directive behavior, enum value inventory, introspection JSON, federation composition and version comparison remain outside the profile.
  - **Offsets.** Every fact has a document role, SHA-256, UTF-16 start/end offsets and parser token line/column. Offsets address decoded UTF-8 text, including an optional BOM, not byte positions. The two files are independently verified snapshots, not an atomic pair. Fact IDs identify source occurrences; `field_key` supports exact name-based joins and does not assert equivalence across revisions. CLI retains the auxiliary path spelling in `caller_input_paths.operations_path`, outside semantic identity.
  - **GraphQL failure behavior.** Malformed operation text retains the SDL inventory with partial coverage and a source-located diagnostic. A primary parser refusal or later resource/cancellation failure retains known source identities and available interpreted Evidence; syntax diagnostics do not quote source text. Complete Evidence contains facts, not original document bytes. An exhausted page never upgrades source coverage.
  - **GraphQL resource bounds.** Each file has the same configurable 32 MiB maximum; conservatively charged facts share a 32 MiB allowance; text/AST allocation is admitted against available heap. The parser admits at most 262,144 lexical tokens and 65,536 comments per document; iterative AST admission limits traversal depth to 128. These are REA resource policies, not GraphQL language limits. Very deep input can be refused before AST admission. Selected replies reduce transport and retained queries reuse immutable facts; they do not avoid the initial parse.
  - **Large inventories.** Complete inventories can exceed the default MCP response budget even when selected pages fit. Use `export_evidence_bundle` with a caller-selected path, or CLI complete JSON/bundle publication. A transport refusal does not erase a completed retained analysis; narrow pages and source coverage remain available on the same connection.
- **Inputs / outputs:** inputs are one local OpenAPI JSON or GraphQL SDL file, an optional operations document, and a view descriptor; outputs are a complete inventory Evidence record plus selected views, typed diagnostics and explicit coverage.
- **Assumptions and dependencies:** a local file; a shared JSON/GraphQL parser; the retention ledger for paging; the bundle export path for complete inventories too large for one reply.
- **Failure handling:** typed capacity refusals, malformed-sibling retention, unresolved `$ref` as unknown rather than guessed, parser-failure retention with a file-snapshot hash, and the "page exhaustion is not source completeness" rule.
- **Real mechanism or prompt/doc:** doc — but it describes a real analyzer with explicit source-span identity, and the same design pattern appears in several other REA analyzers. No implementation file for `inspect_api_contract` was read, so this is E0 for the tool's code, E1 for the contract.
- **Relevance to our method:** high, and not only for API targets. It is a worked example of how to inventory a **declaration** without claiming runtime behavior — exactly the distinction our RE agent must preserve when it reads routes, schemas or interface definitions in a web target and must not say "the API does X" when all it has is a declaration.
- **Fit and conflict:** high fit. Conflict: our method's UI/Data/Business-logic/Functionality layers are behavioral layers; this doc is deliberately static-declaration-only. It is a useful boundary case: the RE agent can say "this contract declares these operations" and must separately establish which are reachable and authorized.

### R-08 — `src/application/investigation/EvidenceLedger.ts`

- **URL read:** `https://api.github.com/repos/morluto/rea/contents/src/application/investigation/EvidenceLedger.ts` (24,995 bytes, 730 lines, read in full).
- **What it is:** the real in-memory ledger — immutable Evidence records, revisioned residual unknowns, atomic bundle import, deterministic export and bounded retention. It is not a prompt; it is the state owner behind the evidence tools.
- **State it owns:** three maps — `#records: Map<evidence_id, Evidence>`, `#unknownRevisions: Map<"unknown_id:revision", ResidualUnknown>`, `#unknownHeads: Map<unknown_id, ResidualUnknown>` — plus `#retainedBytes` and `#recordBytes` for accounting, and one immutable `#maximumBytes` computed at construction from the retention policy. The revision map is full history; the head map is the current state.
- **`record(input)`** — idempotent evidence insert:
  - Authenticates and seals the input through `safeParseImmutableEvidence`; a failed parse is an `EvidenceIntegrityError`.
  - If the semantic `evidence_id` already exists, returns `ok("duplicate")` **without** comparing payloads or charging bytes. The code comments why: both records were authenticated and sealed at ingestion, and the semantic ID is the identity; re-serializing both complete payloads adds no integrity proof. This means local display metadata can differ for a duplicate ID and it is still a duplicate — by design.
  - Otherwise runs capacity admission **before** mutating, then inserts and commits accounting.
  - On capacity refusal it calls `#exposeRefusedEvidence`: the typed error is extended with a frozen partial observation — `{kind: "retained-evidence", evidence_id}` if the record is already present, or `{kind: "unretained-evidence", evidence}` with the complete evidence if it is not. So even a refused record is not silently lost from the report.
- **`import(input)`** — atomic bundle merge, the most consequential method:
  - If the input is not already an immutable bundle, an authentication-headroom check runs **before parsing**, so a bundle too large to authenticate is refused before the parser touches it.
  - `safeParseImmutableEvidenceBundle` validates the whole bundle; a single-record failure is an `AnalysisInputError`, a bundle failure an `EvidenceIntegrityError`.
  - Records are staged by `evidence_id`. New IDs count as additions. An existing ID with different display metadata is staged as a **metadata replacement** (`EvidenceMetadataReplacement {kind: "metadata", previous, current}`); an existing ID whose display metadata agrees is ignored. This is how a re-import can update local paths/request metadata without creating a second fact.
  - If the bundle has no unknowns, the already-valid unknown graph cannot change, so the method skips graph validation, admits the record changes, commits them, and returns `changed` based on whether anything was staged.
  - If it has unknowns, each incoming revision is keyed by `unknown_id:revision`. An existing key with a different `revision_digest` is a hard `EvidenceIntegrityError` — the user message explicitly says the histories conflict and importing the unchanged bundle cannot reconcile them; inspect each history in a separate session. This is the opposite of last-write-wins.
  - If nothing changes, returns `changed: false` with zero counts — no accounting movement.
  - Otherwise: capacity admission for all record and unknown changes; build **candidate maps** (pending records, pending unknown revisions) without touching live state; validate the merged graph by constructing an immutable bundle from the candidates (`#validateCandidate`); only then `#commit` replaces the live maps and `#commitAccounting` updates bytes. A validation failure leaves the ledger exactly as it was.
- **`export()`** returns `structuredClone(createEvidenceBundle(records, unknownRevisions))` — a detached, deterministic bundle; the bundle factory owns ordering and sealing. `immutableBundle()` borrows an immutable bundle without copying records, for internal consumers. `recordsForAnalysis()` and `forAnalysis(id)` borrow immutable records without cloning; `get(id)` and `listUnknownsPage` clone on the way out so callers cannot mutate ledger state.
- **`recordUnknown(input, mutationEvidence)`:** authentication headroom first; the mutation Evidence is authenticated; `createResidualUnknown(input, mutation.evidence_id, subject?.digest.sha256 ?? null)` builds the unknown with its creation provenance and subject digest. A duplicate current head returns `already-exists`. The unknown and its mutation evidence are appended atomically.
- **`recordWithUnknown(evidenceInput, input, mutationInput)`:** one atomic operation for "record this derived fact *and* open this unknown." If the same unknown creation already exists with the same revision digest, only the evidence is appended and it returns `null` (idempotent retry); if the digest differs, `already-exists`. Otherwise both evidence records and the unknown are appended together.
- **`updateUnknown(input, mutationEvidence)`:** looks up the **current head**, requires `input.expected_revision === current.revision`, authenticates the mutation, calls `updateResidualUnknown`, and appends. Stale revision is a `revision-conflict`, not a retry. The head check happens before authentication, so a stale update fails fast.
- **`listUnknownsPage(query)`:** filters only current heads by `status`, `severity`, `domain`; sorts by **Unicode code point order** of `unknown_id` (not locale); applies `offset`/`limit`; returns `total`, `offset`, `next_offset` and cloned items. `listUnknowns()` is the unpaged convenience wrapper.
- **`verifyUnknownResolution(id)`:** returns `{valid, truthVerified, unknown}` where `valid` is only `status === "resolved"` and `truthVerified` is only `resolution.disposition === "verified"`. The separation matters: a resolved-but-withdrawn or out-of-scope unknown is not truth-verified.
- **`clear()`:** explicit reset of records, revisions, heads and accounting; the ceiling stays stable. There is no automatic eviction anywhere — retention refusal never evicts existing records.
- **Append path (`#appendIncremental`):** dedupes against both the staged additions and the live records; rejects a duplicate unknown revision key as `integrity`; validates the unknown against the candidate records and current heads (`validateResidualUnknownAddition`); admits capacity for the union; then commits records, the revision and the head together. A graph failure is mapped to the specific `UnknownRegistryError` constraint.
- **Capacity accounting (`#admitChanges`):** charges **replacements before additions**, so an atomic shrinking replacement can free room regardless of incoming bundle order. Each record costs `LEDGER_ENTRY_BYTES` (256) plus `investigationValueBytes(record, remaining - 256)`. Each unknown revision costs `256 + 64 + key.length * 2` (the key UTF-16 length) plus a head charge only when the head is new, plus its value bytes. The delta is checked with `admitInvestigationRetention` after **each** record and each unknown, so the first item that does not fit is the one named in the refusal.
- **Constants and keys:** `LEDGER_ENTRY_BYTES = 256` for map entry plus key/value references; `unknownRevisionKey = unknown_id:revision`; `mutationOperation` names revision 1 as `record_unknown` and later revisions as `update_unknown`, so the retention error names the operation that actually caused the charge.
- **Inputs / outputs:** inputs are Evidence records, bundles, unknown inputs and mutation evidence; outputs are added/duplicate status, import deltas with replacements, detached exports, paged heads, resolution validity, and typed errors with partial observation.
- **Assumptions and dependencies:** `safeParseImmutableEvidence` / `safeParseImmutableEvidenceBundle` (evidence validation), `createEvidenceBundle` / `createImmutableEvidenceBundle` / `validateResidualUnknownAddition` (`evidenceBundle.ts`), `investigationValueBytes` / `admitInvestigationRetention` / `investigationMaximumRepresentationBytes` (`InvestigationRetention.ts`), and the domain constructors in `residualUnknown.ts`. The ledger itself does not parse raw tool JSON; the tool registration layer does.
- **Failure handling:** typed errors for integrity, input, revision conflict, already-exists, not-found, graph constraints and capacity. Every mutation is staged and validated before commit. A cap refusal exposes the refused evidence. A conflicting unknown history refuses the whole import rather than merging.
- **Real mechanism or prompt/doc:** **real mechanism**, and a clean one. This is the strongest single file in the survey for the "evidence record" half of our agent.
- **Confidence:** **E2** for the ledger's own logic — the code is coherent and the invariants are explicit in the code and comments. The bundle and retention modules it calls are separate files; until those are read, the whole path is E2 by composition, not by a run. No test was executed by us.
- **Relevance to our method:** extremely high. It supplies four mechanics our RE agent needs: (1) semantic IDs make re-recording idempotent; (2) metadata replacement is distinct from a new fact; (3) unknown history is revisioned and a conflict is refused, not reconciled; (4) capacity refusal is explicit and never evicts.
- **Fit and conflict:** high fit. Conflict: the ledger is memory-only and explicitly cleared; our brief requires file state as the primary record. We would keep the same semantics but persist each commit (or checkpoint) to the engagement folder. Also, `record()` treats same-ID as duplicate without comparing payloads — safe for a semantic hash, but our generator must actually compute the ID from semantics, or a bug becomes silent.

### R-09 — `src/server/registerInvestigationTools.ts`

- **URL read:** `https://api.github.com/repos/morluto/rea/contents/src/server/registerInvestigationTools.ts` (7,001 bytes, 206 lines, read in full).
- **What it is:** the registration layer for the cross-cutting investigation workflows — `find_changed_behavior`, `build_call_path`, `correlate_static_and_runtime` — and `verify_reconstruction`. It is wiring, but the wiring encodes the evidence lifecycle.
- **The common workflow wrapper, in execution order:**
  1. Every call runs through `withAdmittedAnalysis({kind: "session", session})` and `runAdmittedToolOperation(...)` with `context.mcpReq.signal`. Admission and cancellation are owned above the handler, not re-implemented per tool.
  2. `runDerivedOperation(context, name, () => execute(input, session, signal))` runs the actual workflow and converts a failed `Result` into a thrown error for the wrapper; the returned value is the workflow execution.
  3. `retainAnalysisResultSources(name, session.recordEvidence, computed)` records the **source** evidence first. If that retention fails, the tool returns `toPartialErrorToolResult(completed.error, contract.returnsTargetContent, recordEvidence)` — a partial-error result that still carries the target content policy. So a workflow can fail to retain its sources and still report a typed partial failure rather than a bare success.
  4. `recordEvidenceSources(recordEvidence, sources, {evidence, evidenceForAnalysis})` records the derived evidence and its links. If that fails, `toCallToolResult(retained, contract)`.
  5. On success, `toEvidenceToolResult(evidence, contract, recordDerivedEvidence(session, evidence, unknown))` returns the tool result and hands the delivery layer a callback that records the derived evidence and optional unknown.
- **`verify_reconstruction`, specifically:**
  - Borrows `session.immutableEvidenceBundle()` — the operation works against the existing ledger, not a copy.
  - Calls `verifyReconstruction(input.specification, owned)` inside `runDerivedOperation`.
  - Resolves the result's `evidence_links` through `resolveInvestigationEvidenceClosure(session, ...)`; a closure failure is returned as a tool result, not swallowed.
  - Creates the Evidence record itself with `RECONSTRUCTION_PROVIDER`, `predicateType: "rea.reconstruction-verification"`, `analysisProfile` `workflow_revision: 2`, parameters `specification_sha256` and the declared `claim_ids`, confidence **`derived`**, authority **`analyst-inference`**, the result's limitations and the resolved links. That classification is deliberate: verifying a reconstruction against a finite typed specification is an inference over records, not an observation of the target.
  - If `result.status === "unknown"`, it opens a residual unknown with the question "Does the reconstruction satisfy every declared claim?", domain `reconstruction-verification`, `requiredConfidence: "derived"`, and the recommended probes. A verification that cannot decide leaves an explicit unknown rather than a soft pass.
- **Inputs / outputs:** inputs are the workflow request and the session; outputs are Evidence records, source links, partial-error results and optional unknowns. The tools' JSON schemas come from `toolContract(...)`, not from this file.
- **Assumptions and dependencies:** `BinarySessionPort` supplies `recordEvidence`, `evidenceForAnalysis`, `immutableEvidenceBundle`; `runDerivedOperation` owns the operation context; `ToolResultDelivery` owns the actual MCP response shape; the workflow implementations live in `InvestigationWorkflows.ts` and `investigation/InvestigationEvidence.ts`.
- **Failure handling:** source-retention failure yields a partial error with target content; evidence-link closure failure yields a tool result; a failed workflow throws into the admitted operation wrapper; an undecided verification opens an unknown.
- **Real mechanism or prompt/doc:** real mechanism (registration and lifecycle), E2 for the wiring. The workflow algorithms themselves were not read here.
- **Relevance to our method:** high. It shows the exact order our RE agent should use: **retain sources, then derive, then link, then report**, with a partial-error path when source retention fails. It also shows the correct authority label for a verification-over-records operation.
- **Fit and conflict:** high fit. Conflict: the third argument to `toEvidenceToolResult` makes recording part of delivery; in a file-first system we would want the record committed before the response is considered successful, not as a delivery callback. That is a design choice to make explicit for our agent.

### R-10 — `src/application/investigation/InvestigationRecords.ts`

- **URL read:** `https://api.github.com/repos/morluto/rea/contents/src/application/investigation/InvestigationRecords.ts` (6,007 bytes, 196 lines, read in full).
- **What it is:** the application-facing facade over `EvidenceLedger`. It implements four ports — `EvidenceReader`, `EvidenceWriter`, `EvidenceUnknownWriter`, `UnknownRegistryPort` — and deliberately keeps "the investigation's validated record owner" independent of binary execution.
- **What it actually does, method by method:**
  - **Construction.** Takes an `InvestigationRetentionPolicy` and constructs the ledger with it; the comment says the policy snapshots a **heap-derived representation allowance for this investigation**. The allowance is fixed per investigation, not recomputed per call.
  - **`statistics()`** is O(1) over committed state — no bundle construction, cloning or hashing just to report counts.
  - **`admitRecoveryObservation(input, operation, {valueBytes, serializedUtf16Bytes})`** checks live headroom **before constructing a recovery representation**. This is the guard for the case where the error/recovery payload itself would be large; the caller declares both the value size and the serialized UTF-16 size. It is a separate admission from recording the fact.
  - **Read/write delegation.** `recordEvidence`, `hasEvidence`, `evidenceById` (detached clone), `evidenceForAnalysis` (borrowed immutable record), `exportEvidenceBundle` (detached deterministic bundle), `immutableEvidenceBundle` (borrowed snapshot), `mergeEvidenceBundle`, `clear`, `listUnknowns`, `listUnknownsPage`, `verifyUnknownResolution` all delegate to the ledger. The facade does not add policy of its own except the admission checks below.
  - **Unknown mutation is evidence.** `recordUnknown(input, target?)` first admits authentication headroom, then builds the mutation Evidence with `unknownMutationEvidence(target, {operation: "record_unknown", input})` and hands it to the ledger. The mutation record is **generated by the application layer**, not supplied by the caller; it captures the operation name and the input, and optionally the binary target as subject. `updateUnknown` does the same with `operation: "update_unknown"`.
  - **Atomic derived-plus-unknown.** `recordEvidenceWithUnknown(evidence, input)` admits, then builds mutation evidence with `undefined` target — explicitly no implicit subject — and calls `ledger.recordWithUnknown`. So the new unknown is committed with the derived evidence in one step and cannot point at a subject it did not observe.
  - **Double admission.** The facade admits authentication headroom before delegating, and the ledger admits again on entry. That is redundant on the happy path but means a direct ledger caller cannot bypass the guard.
- **Inputs / outputs:** inputs are Evidence, unknown inputs, bundle inputs, IDs and filters; outputs are the ledger's results, detached copies or borrowed immutable records, plus admission results for recovery payloads.
- **Assumptions and dependencies:** `EvidenceLedger` owns the semantics; `unknownMutationEvidence` owns the shape of mutation evidence; the ports are consumed by the server/tool layer and by binary session code.
- **Failure handling:** admission failures short-circuit before any ledger call; ledger errors pass through unchanged; export/import/clear are explicit operations.
- **Real mechanism or prompt/doc:** real mechanism (facade and admission boundary), E2 for this file. The important design fact is that **every unknown mutation produces its own Evidence**, so a later reader can see not just the unknown's current state but that the transition was recorded.
- **Relevance to our method:** high. Two mechanics transfer directly: (1) every change to an unknown is itself evidence, with the operation and input captured; (2) a large recovery/error payload is admitted against the budget *before* it is constructed, not after it blows up.
- **Fit and conflict:** high fit. Conflict: the target is optional, so an unknown can be recorded without a subject. Our brief requires every unknown to name the target element it concerns; we would make the subject mandatory except for engagement-level unknowns, and record which case applies.

### R-11 — `src/domain/evidence.ts`

- **URL read:** `https://api.github.com/repos/morluto/rea/contents/src/domain/evidence.ts` (21,088 bytes, 567 lines, read in full).
- **What it is:** the Evidence domain type — the schema, the semantic identity function, the display-metadata exclusion rules, and the constructors that seal a record. This is the definition the whole ledger depends on.
- **The record schema, exactly as encoded:**
  - `evidence_id` — `ev_` + a digest (prefixed digest schema).
  - `subject` — nullable; base fields `name`, `digest.sha256`, `local_path`, extended by `withEvidenceSubjectDeclaration` with `format` and `architecture`.
  - `provider` — strict `{id, name, version}` with version nullable.
  - `analysis_profile` — nullable; if present, a refinement requires the profile's provider id/name/version to match the Evidence provider exactly.
  - `predicate_type`, `operation` — non-empty strings.
  - `parameters` — JSON object.
  - `caller_input_path` — optional string, explicitly documented as **"Verbatim direct-request path; not part of semantic identity."**
  - `caller_input_paths` — optional record of argument name to string or ordered string array, documented as **"Caller assertions are outside semantic identity."**
  - `raw_result` — nullable JSON value; `normalized_result` — JSON value.
  - `confidence` — `observed` | `derived` | `inferred`.
  - `authority` — `shipped-artifact` | `controlled-replay` | `historical-reference` | `external-service` | `analyst-inference`.
  - `environment` — nullable `{id, platform, architecture, isolation}` where isolation is `none` | `process` | `container` | `virtual-machine`.
  - `limitations` — string array.
  - `relationship_coverage` — nullable.
  - `locations` — array of `address`, `address-range`, `artifact-path`, `file-offset`, `file-offset-range`.
  - `evidence_links` — array of Evidence IDs.
  - The object is `.strict()`; unknown keys are rejected.
- **Semantic identity — the exact committed content.** `evidenceSemanticContent` includes: subject identity (digest, format, architecture only — **not** name and **not** local_path), provider, analysis_profile, predicate_type, operation, parameters, raw_result, normalized_result, confidence, authority, environment, limitations, relationship_coverage, locations, evidence_links. `evidence_id = "ev_" + digestCanonicalValue(content, "Evidence")`. So local paths, display names and caller path spellings are deliberately outside identity; two records of the same observation with different paths are the same fact.
- **Tamper rejection.** The authenticated schema recomputes the ID and rejects a mismatch. It also diagnoses the pre-6.6 identity: if `relationship_coverage` is null and the ID matches a legacy projection that omitted the null field, the error explains that the record uses an earlier identity commitment and must be **recreated with the current release**; re-exporting the old bundle cannot update its identity. It does not rewrite or admit the old record.
- **Sealing.** `parseEvidence` reuses a WeakMap of already-sealed objects, otherwise parses and seals. `immutableEvidence` copies mutable inputs and remembers the sealed snapshot. `createEvidence` builds the envelope, computes the ID once, and seals in place when the result is already an immutable snapshot or `immutable: true`; it avoids reparsing a large payload just to change the derived ID. `createImmutableEvidenceSteps` exposes validation and digest as generator steps for cooperative large-result construction, and requires the result to already be immutable.
- **Display metadata and replacement.** `evidenceDisplayMetadataAgree(left, right)` compares only `subject.name`, `subject.local_path`, `caller_input_path` and `caller_input_paths` (deep equality). This is the exact predicate `EvidenceLedger.import` uses to decide whether an incoming same-ID record is a metadata replacement. Semantic content is already equal by ID; display metadata is the only thing that can differ.
- **Path rebinding without identity change.** `rebindEvidenceToTargetPath` changes `subject.name`/`local_path` only when sha256, format and architecture match; otherwise returns the original. `withEvidenceCallerInputPath` binds the verbatim request path and auxiliary paths, returning the original when nothing differs. Both preserve the authenticated payloads and register the source members as immutable roots before sealing the changed envelope, so a rebind does not walk a document-sized result.
- **Defaults and missing subject.** `predicate_type` defaults to `rea.analysis`; `confidence` to `observed`; `authority` to `shipped-artifact`; `environment` to null; `limitations` to `[]`. If no target is supplied, the constructor inserts `MISSING_EVIDENCE_SUBJECT_LIMITATION` — "Artifact identity is unavailable for this observation." — or the caller's `subjectUnavailableReason`, and `subject` is null. So the absence of artifact identity is itself recorded as a limitation, not left implicit.
- **Pre-admission envelope.** `evidenceEnvelopeForAdmission` builds the complete envelope with a placeholder ID of `ev_` + 64 zeros so the retention layer can estimate and admit bytes **before** the canonical digest is computed. The real ID is derived afterward. This is how "admit before you build" is implemented at the domain level.
- **Inputs / outputs:** inputs are a target identity, provider, observation fields and optionally an immutable result; outputs are a sealed Evidence record with a computed semantic ID.
- **Assumptions and dependencies:** canonical JSON digesting, immutable JSON snapshots, zod schemas for the subject and profile, and the relationship-coverage schema.
- **Failure handling:** strict schema rejection; semantic-ID mismatch rejection with the legacy-identity diagnostic; cooperative construction throws if the result is not already immutable; rebinds return the original when identity does not match.
- **Real mechanism or prompt/doc:** **real mechanism**, E2. This is the highest-leverage file in the survey after the ledger: it is the definition of "a fact" for the whole agent.
- **Relevance to our method:** extremely high. The three-part split — **semantic content / display metadata / unknown state** — is exactly what our RE reports need. It also answers a question our brief leaves open: what makes two observations "the same"? The answer here is the semantic content, not the path or the local name.
- **Fit and conflict:** high fit. One conflict: the default authority `shipped-artifact` assumes the observation came from the target artifact; our agent's observations may come from a running system or a user demonstration, so the default must be chosen per evidence source, not inherited. A second: `subject` is nullable; our brief requires a named target element, so we would treat a null subject as an engagement-level limitation requiring explicit approval, not as a normal record.

### R-12 — `src/domain/residualUnknown.ts`

- **URL read:** `https://api.github.com/repos/morluto/rea/contents/src/domain/residualUnknown.ts` (13,063 bytes, 404 lines, read in full).
- **What it is:** the residual-unknown domain type — stable identity, revision chain, status vocabulary, resolution rules and the invariants that make the history trustworthy.
- **Stable identity.** `unknown_id = "unk_" + digestCanonicalValue({domain: domain.trim(), question: question.replace(/\s+/gu, " ").trim(), scope_digest, optional comparison_conclusion_scope}, "Unknown identity")`. The identity commits only the **question, domain, scope digest and comparison scope** — not status, severity or evidence. So re-asking the same question in the same scope is the same unknown; changing the question or domain creates a different one.
- **The record schema:**
  - `unknown_id` (`unk_` prefixed), `revision >= 1`, `previous_revision_digest` (nullable 64-hex), `revision_digest` (64-hex), `scope_digest` (nullable 64-hex).
  - `question`, `domain` — non-empty trimmed text.
  - `status` — `open` | `investigating` | `blocked` | `contradicted` | `resolved`.
  - `severity` — `low` | `medium` | `high` | `critical`.
  - `comparison_conclusion_scope` — optional `{comparison_evidence_id, dimensions[]}`; dimensions are `overall` or a function-comparison dimension name, sorted and unique.
  - `supporting_evidence_ids`, `contradicting_evidence_ids` — Evidence IDs.
  - `required_authority` — the same five-value authority vocabulary, nullable.
  - `required_confidence` — `observed` | `derived` | `inferred`.
  - `required_environment` — nullable `{id, platform, architecture, isolation}` where each is nullable.
  - `recommended_probes` — `[{operation, rationale}]`.
  - `relationships` — `[{type: depends-on | related-to | contradicts, unknown_id}]`.
  - `resolution` — nullable; `verified` requires `rationale` and **at least one** `evidence_ids`; `withdrawn` and `out-of-scope` require a rationale and accept zero evidence.
  - `mutation_evidence_ids` — non-empty Evidence IDs, the proof that each revision was actually recorded.
- **Invariants enforced by refinement — the part worth copying:**
  - The ID matches its stable identity.
  - Revision 1 has no predecessor, and only revision 1 has none (`(revision === 1) === (previous_revision_digest === null)`).
  - `status === "resolved"` iff `resolution !== null` — no resolved unknown without a resolution, no unresolved one with one.
  - `status === "contradicted"` requires at least one contradicting evidence ID.
  - An unknown cannot relate to itself.
  - Evidence IDs are unique within each of the supporting, contradicting and mutation lists.
  - A comparison-conclusion scope's comparison evidence must appear in supporting or contradicting evidence, and the scope is only allowed in the `function-comparison` domain.
  - The same Evidence ID cannot appear in both supporting and contradicting lists.
  - Relationships are unique by `type:unknown_id`.
  - `revision_digest` matches the canonical digest of the revision's semantic content.
- **Creation (`createResidualUnknown(input, mutationEvidenceId, scopeDigest)`):**
  - Normalizes the question's whitespace and trims the domain.
  - Builds revision 1 with `previous_revision_digest: null`, the supplied scope digest, and status **`contradicted` if any contradicting evidence is already present, otherwise `open`**. So an unknown can be born contradicted, which is honest: the contradiction existed at creation.
  - `projectRevisionDetails` sorts supporting/contradicting evidence IDs with `uniqueSorted` and sorts relationships by `(type, unknown_id)` Unicode code-point order, so the same set always commits the same digest.
  - `createRevision` validates the generated revision and computes `revision_digest` from the canonical digest of the whole revision except the digest field.
- **Update (`updateResidualUnknown(current, input, mutationEvidenceId)`):**
  - Revision becomes `current.revision + 1`; `previous_revision_digest` is the current digest.
  - Identity fields — `unknown_id`, `scope_digest`, `question`, `domain`, comparison scope — are **preserved from the current record, not taken from the update input**. An update cannot silently change what the unknown is about.
  - Status, severity, evidence lists, required authority/confidence/environment, probes, relationships and resolution come from the input as a **complete replacement**, not a patch. A caller cannot accidentally drop a field by omitting it; the schema requires it.
  - Mutation evidence accumulates: `uniqueSorted([...current.mutation_evidence_ids, mutationEvidenceId])`. Every revision keeps the full chain of proofs.
  - Optimistic concurrency is enforced by the ledger's `expected_revision` check, not by this function; this function assumes it was called on the correct current head.
- **Input schemas.** `RecordUnknownInput` omits ID, revision, previous digest, revision digest, scope digest, status, supporting/contradicting evidence, resolution and mutation evidence; supporting/contradicting default to `[]`. `UpdateUnknownInput` is a strict object with `unknown_id`, `expected_revision`, and the complete new state. Status is derived at creation, not accepted from the caller.
- **Inputs / outputs:** inputs are the creation fields or a complete update state plus mutation evidence; outputs are a validated, digest-sealed revision.
- **Assumptions and dependencies:** canonical digest and ordering utilities; the ledger supplies the current head and enforces the revision check; `functionComparisonDimensionNameSchema` defines the allowed comparison dimensions.
- **Failure handling:** zod refinements reject every listed invariant violation; the generated revision is validated before the digest is computed; the digest itself is checked on parse.
- **Real mechanism or prompt/doc:** **real mechanism**, E2. This is the cleanest formalization of "an open question with a history" in the survey.
- **Relevance to our method:** extremely high. Our RE agent must report what it does **not** know. This file supplies the exact shape: stable question identity, severity, required evidence type, recommended probes, resolution dispositions, and a proof chain for every change. It also supplies the crucial rule that an update cannot change the question — if the question changes, it is a new unknown.
- **Fit and conflict:** high fit. Conflict: `required_authority` and `required_environment` are about what evidence *would* settle the unknown; our brief also needs a plain-language "why this is still unknown" field for the owner. We would add that as a required text field, not replace these.

### R-13 — `src/server/registerEvidenceTools.ts`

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

### R-14 — `src/server/registerSessionRecordTools.ts`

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

### R-15 — `src/application/investigation/InvestigationRetention.ts`

- **URL read:** `https://api.github.com/repos/morluto/rea/contents/src/application/investigation/InvestigationRetention.ts` (3,850 bytes, 111 lines, read in full).
- **What it is:** the retention policy — how the representation allowance is derived, how authentication headroom is admitted, how a value is measured, and what a refusal says.
- **The policy type.** `InvestigationRetentionPolicy` has two optional fields: `maximumRepresentationBytes` (an explicit cap) and `availableAuthenticationBytes()` (a callback for the live authentication allowance). The comment is explicit that the **live authentication allowance is never retained state** — it is asked for at admission time, not snapshotted.
- **The allowance.** `investigationMaximumRepresentationBytes(policy)` uses the explicit cap if given; otherwise `Math.floor(getHeapStatistics().total_available_size / 4)`. The comment explains the divisor: reserve one retained representation, **two** authentication/canonical working copies, and one detached export/control representation from current V8 room. It calls this "conservative representation accounting, not a process RSS guarantee" — an honest limit statement. A non-safe-integer or negative cap throws a `RangeError`; the policy cannot silently become zero or NaN.
- **Authentication admission.** `admitInvestigationAuthentication(input, operation, policy, additional?)`:
  1. `jsonValueValidationIssue(input)` rejects anything that is not ordinary JSON, with an `EvidenceIntegrityError` whose user message is the specific issue. This runs **before** the estimator touches the value, so a cyclic or exotic object cannot hang the accounting.
  2. `requireAuthenticationHeadroom(input, {operation, path: "investigation", description: "Insufficient live heap headroom to authenticate investigation records", additional, availableBytes})`. The `additional` parameter is where a caller declares the size of a recovery representation it is about to build; `availableBytes` comes from the policy callback when present.
- **Value measurement.** `investigationValueBytes(input, remainingBytes)` calls `estimateJsonStorage` with `maximumValueBytes: Math.max(0, remainingBytes)` and `includeSerialized: false`. The comment is important: the result is **exact for admitted data; above the budget it establishes only a lower bound**. In other words, the estimator never claims a precise size for something it refused to fully walk.
- **Retention admission.** `admitInvestigationRetention(operation, retainedBytes, deltaBytes, maximumBytes)` is a single comparison: `retainedBytes + deltaBytes <= maximumBytes`. On success `ok(undefined)`. On failure an `AnalysisResourceConstraintError` with `resource: "capacity"`, message **"The investigation's retained representation allowance is exhausted."**, and details `retained_representation_bytes`, `requested_delta_bytes`, `maximum_representation_bytes`. The remediation string is the policy in one sentence: **"Export the retained investigation and start a new investigation, or increase the parent Node process heap before starting it. Retention never evicts existing Evidence or Unknown history."**
- **The mechanics worth naming:**
  - The budget is derived from live heap at construction and then **fixed** for the investigation; it is not recomputed per record.
  - Authentication is admitted separately from retention, because authenticating a large record needs working memory beyond the stored bytes.
  - A capacity refusal never evicts. It carries all three numbers the caller needs to decide whether to export or raise the heap.
  - "Conservative representation accounting" is stated as a limit, not disguised as a memory guarantee.
- **Inputs / outputs:** inputs are the policy, the value to measure/admit, the operation name and the current accounting; outputs are the allowance, a value-byte estimate, an admission result or a typed capacity error.
- **Assumptions and dependencies:** V8 `getHeapStatistics`, the shared JSON storage estimator and authentication-headroom module, and the analysis error types.
- **Failure handling:** invalid policy throws; non-JSON input is an integrity error; exhausted capacity is a typed resource error with remediation. There is no fallback that silently shrinks the record.
- **Real mechanism or prompt/doc:** real mechanism, E2 for this file. The estimator and `requireAuthenticationHeadroom` were not read, so their internal accuracy is E1.
- **Relevance to our method:** high. Our RE agent may hold large evidence (decompiled output, page dumps, network captures). The pattern — fixed per-engagement allowance derived from live heap, separate authentication admission, exact refusal numbers, never evict — is directly reusable. The "estimate is a lower bound above budget" honesty is worth copying.
- **Fit and conflict:** high fit. Conflict: the allowance is memory-based and ephemeral; our agent's durable store is the filesystem, so the binding limit is disk and the budget should be stated in bytes on disk, with the memory allowance only for the working set.

### R-16 — `src/server/registerResetInvestigationTool.ts`

- **URL read:** `https://api.github.com/repos/morluto/rea/contents/src/server/registerResetInvestigationTool.ts` (2,683 bytes, 68 lines, read in full).
- **What it is:** the `reset_investigation` tool. It is short, but it defines who owns cleanup and what happens when two cleanup owners disagree.
- **The delegation.** The handler calls `session.resetInvestigation({savePath?, overwrite, signal, retryCleanup})`. The comment states the ownership: **the shared session owns admission, checkpoint publication and reset completion.** The tool does not clear the ledger itself, does not write the checkpoint itself, and does not decide when reset is complete.
- **`retryCleanup` — the part worth reading twice.** It is a callback the session can invoke while the reset is draining, and it runs both cleanup owners concurrently:
  - `closeProcessResources()` for process resources.
  - `artifactResources.retryCleanup()` for artifact resources. A rejection is converted into an `ArtifactReaderFailure.cleanupObservation(cause, "MCP artifact resources")`, then a `ProviderCleanupError("rea", observation.resources, {reason: observation.reason}, {cause, operation: "reset_investigation"})`, and the original cause is bound with `bindArtifactFileCleanup(cause, error)`. So an artifact cleanup failure is not a bare exception; it names the resources and the reason.
  - If **both** fail, the result is `analysisErrorWithCleanupFailure(process.error, artifacts.error, contract.name).bindCleanupDependencies([process.error, artifacts.error])` — one error that carries both failures and records them as cleanup dependencies. Neither failure is dropped.
  - If one succeeds, the other result is returned, so a partial success is reported as the remaining failure, not as success.
- **The reset drain comment.** "Both adapter owners settle under the session's reset drain. Retry keeps the shared artifact scope open for the next investigation." This means reset does not close the artifact scope permanently on a failed attempt; the scope can be retried, and the next investigation is not admitted while cleanup is unresolved.
- **What reset owns:** process cleanup, artifact-resource cleanup, optional checkpoint publication (`save_path`), and completion. `overwrite` controls the checkpoint write. The signal can cancel the operation.
- **Inputs / outputs:** inputs are optional `save_path`, `overwrite` and the request signal; outputs are a tool result from the session, with combined cleanup failures when applicable.
- **Assumptions and dependencies:** `session.resetInvestigation` implements the drain and the completion rule; `closeProcessResources` and `artifactResources.retryCleanup` are the two owner callbacks; the error types carry structured cleanup details.
- **Failure handling:** both-fail combination with bound dependencies; one-fail passthrough; success only when both owners succeed. The tool never reports reset complete while a cleanup owner is unresolved.
- **Real mechanism or prompt/doc:** real mechanism (lifecycle wiring), E2 for this file. The session's drain implementation was not read.
- **Relevance to our method:** high. Our RE agent will have at least two cleanup owners too: the analysis process and the sandbox/artifacts. The pattern — one reset entry point, a drain, both owners settled, combined failure, no false completion — is exactly what a long engagement needs. It also matches the brief's rule that the engagement is not over until the environment is left clean.
- **Fit and conflict:** high fit. Conflict: REA's reset clears the investigation and optionally saves a checkpoint; our brief treats the written record as primary, so "reset" should never be the only moment state is saved. The checkpoint-before-clear rule is the right default, but it must be a required step, not an optional `save_path`.

### R-17 — `src/server/registerSessionStatusTool.ts`

- **URL read:** `https://api.github.com/repos/morluto/rea/contents/src/server/registerSessionStatusTool.ts` (8,503 bytes, 214 lines, read in full).
- **What it is:** the `binary_session` status tool — read-only provider and target status. It is the tool an agent calls to learn what is actually available before deciding what to do.
- **Probe only what is advertised.** `probeSessionAvailability` takes an `advertisesFamily` predicate and wraps each probe as `probe(family, run)`: if the family is not advertised, it returns `undefined` **without launching the probe**. The comment states why: a scoped-out provider keeps the established not-configured shape instead of launching probes whose tools cannot appear in the response. Probes run in parallel for `android`, `adb`, `apktool`, `jeb` and `evmLimiter`.
- **Concurrent cleanup failure handling.** If any probe rejects, it settles all probes with `Promise.allSettled`, then folds every rejected `AnalysisError` carrying `cleanupIncomplete` into one error with `analysisErrorWithCleanupFailure(primary, result.reason, "binary_session").bindCleanupDependencies([primary, result.reason])`. The primary failure is preserved; the cleanup failures are not lost when several probes fail at once.
- **Status and availability are separate steps.** `session.status({signal, detail, refreshCandidates})` returns the target/provider status. Availability is then built with `buildCapabilityInventory(status, {...availabilityPolicy(), ...probeResults})` and filtered by `server.advertisesTool(name)`. The comment is the rule: **availability must be derived from the complete provider facts** — an advertised composed tool still depends on direct operations the registration hides — and the public report is narrowed only after derivation. Deriving from the narrowed list would lie about a composed tool whose dependency is hidden.
- **Advertised-family restriction.** If `server.advertisedToolFamilies !== undefined`, the status object is passed through `restrictAdvertisedCapabilities(statusObject, operation => server.advertisesTool(operation))`; otherwise it is reported as-is.
- **Server identity.** `createServerIdentity({startedAt, commandPath: CURRENT_ENTRYPOINT_PATH, catalog: server.catalogIdentity, expected: {package_version?, catalog_digest?, server_path?}, client?, protocolVersion?})`. The caller can supply expected values, and the identity result can therefore report a mismatch between the client's expectation and the running server — a stale-install check, not just a version string.
- **Projection.** `projectSessionStatus` spreads the status object, sets `detail`, and when `detail === "summary"` adds `omitted_fields` from `BINARY_SESSION_SUMMARY_OMITTED_FIELDS`. It adds `tool_availability` (compacted for the chosen detail), `client_features` and `server_identity`. So a summary explicitly names what it omitted; it does not silently trim.
- **Read-only.** The tool probes and reads status; it does not open, execute or mutate a target. `refresh_candidates` governs candidate discovery, not target behavior.
- **Inputs / outputs:** inputs are `detail`, `refresh_candidates` and optional expected identity values; outputs are the status value with availability, client features, server identity and explicit omitted fields, or a typed error.
- **Assumptions and dependencies:** `CapabilityAvailabilityProbes` supply per-family availability; `BinarySessionPort.status` supplies target/provider facts; `CapabilityInventory` and `restrictAdvertisedCapabilities` own the derivation; the MCP server knows what it advertises.
- **Failure handling:** a non-`AnalysisError` rethrows; an `AnalysisError` becomes a tool result; concurrent cleanup failures are combined; unavailable families are reported as not configured rather than probed.
- **Real mechanism or prompt/doc:** real mechanism, E2 for this file. The capability inventory and status implementations were not read.
- **Relevance to our method:** high. "Probe only what you advertise" and "derive availability from complete facts, then narrow" are directly reusable for our RE agent's capability report — especially the rule that a composed capability cannot be reported available when its hidden dependency is not.
- **Fit and conflict:** high fit. Conflict: REA's status is provider-centric; our brief needs a status that also names the engagement mode, ownership case, scope and isolation decision, because those gate which capabilities are legitimate, not merely available.

## 4. REA — mechanic register


_Empty until a mechanic is identified from the log._

## 5. Reversa — repo-level summary

_To be filled from the reading log, after the Reversa files are read. No summary is written before its files are._

## 6. Reversa — reading log (per file, in read order)

### V-01 — `bin/reversa.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/bin/reversa.js` (65 lines, read in full).
- **What it is:** the CLI entry point. It parses `argv`, prints help or version, and lazily imports exactly one command module.
- **What it actually does:**
  - Reads `package.json` at startup and uses its version in help/`--version`.
  - Command table: `install`, `update`, `status`, `uninstall`, `add-engine`, `export-diagrams`, each a dynamic `import()` — so a command's dependencies are not loaded until it is chosen.
  - No command, `--help`, `-h` → clears the terminal, prints the logo, version, usage, the six commands and the five main chat flows (`/reversa`, `/reversa-new`, `/reversa-forward`, `/reversa-migrate`, `/reversa-docs`), then exits 0.
  - `--version`, `-v` → prints the package version, exits 0.
  - Unknown command → two-line error in Portuguese and exit 1.
  - Otherwise calls `mod.default(args)` with the remaining arguments; the command module owns all further parsing.
- **Inputs / outputs:** argv in; help text, version or dispatch out.
- **Assumptions and dependencies:** the command modules exist at the listed paths and export a default function; `chalk` and the banner utility exist.
- **Failure handling:** unknown command is the only handled error; a command module's own failures propagate.
- **Real mechanism or prompt/doc:** real mechanism (dispatcher), E2. It is deliberately thin: none of Reversa's behavior is in the CLI.
- **Relevance to our method:** low as a mechanic, but it confirms the boundary: Reversa's "agent" behavior is not in the CLI. The CLI installs skills and reports status; the skills are the agents.
- **Fit and conflict:** neutral. Our RE agent may not need a CLI at all.

### V-02 — `lib/commands/install.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/commands/install.js` (256 lines, read in full).
- **What it is:** the installer orchestration. It checks for an existing installation, detects engines, collects the user's choices, installs skills and entry files, creates `.reversa/`, updates the state, writes `.gitignore` and builds the manifest.
- **The flow, in order:**
  1. `checkExistingInstallation(projectRoot)`; if installed, prints the version and asks whether to reinstall/update the configuration. No answer means cancel.
  2. `detectEngines(projectRoot)` and prints the detected engine names.
  3. `runInstallPrompts(detectedEngines)` collects the answers. A TTY error or a message containing "cancel" is treated as cancellation, not a crash.
  4. `selectedEngines = ENGINES.filter(e => answers.engines.includes(e.id))`.
  5. For each selected agent × selected engine, `writer.installSkill(agent, engine.skillsDir)`, and again for `engine.universalSkillsDir` when it differs from `skillsDir`. So one agent may be written to two skill roots for the same engine.
  6. For each unique `engine.entryFile`, `writer.installEntryFile(engine, {outputFolder, forwardFolder})`; the `seenEntryFiles` set prevents writing a shared entry file twice.
  7. `writer.createReversaDir(answers, version)` creates the `.reversa/` skeleton.
  8. On reinstall, the existing `.reversa/state.json` is updated in place: `engines`, `agents`, `answer_mode`, `output_folder`. Other fields are preserved because the object is read and only those keys are changed.
  9. If `answers.git_strategy === 'gitignore'`, `writer.updateGitignore(answers.output_folder)`.
  10. `writer.saveCreatedFiles()`.
  11. Manifest: load the existing manifest on reinstall, build a new one from `writer.manifestPaths` (`buildManifest` records relative paths, files only), and save `{...existingManifest, ...newManifest}` — old entries are kept, current entries overwrite.
  12. Summary counts agents by team using ID lists: migration, translator, forward, pricing, docs, ideation, new project, bugs, refactor, frontend; everything else is counted as discovery. It then prints start commands per installed team.
- **What it establishes:** installation is **per agent × per engine**, with a separate entry-file write and a manifest that records only files, not directories. Reinstall is additive and preserves state fields it does not own.
- **Inputs / outputs:** inputs are the current project directory and interactive answers; outputs are skill folders, entry files, `.reversa/` state/config/plan, `.gitignore` changes and a manifest.
- **Assumptions and dependencies:** `detector`, `prompts`, `Writer`, `manifest`, `json-safe`, `banner`, `bundled` (Impeccable notice). The actual file-writing semantics live in `writer.js`, read next.
- **Failure handling:** cancellation is a clean return; any other error fails the spinner and rethrows. There is no rollback of already-written files on a mid-install failure — an important limitation.
- **Real mechanism or prompt/doc:** real mechanism (installer orchestration), E2 for the flow. The writer's exact overwrite policy is the next file.
- **Relevance to our method:** medium. The useful part is the install-time selection model: one agent can be installed into several engines, entry files are deduped, and reinstall merges rather than replaces. Our RE agent distribution may need the same, but the agent's behavior is not here.
- **Fit and conflict:** fit is low-to-medium. Conflict: no rollback on partial install; our agent's setup should be resumable or atomic, because a half-installed agent is worse than none.

### V-03 — `lib/installer/detector.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/installer/detector.js` (167 lines, read in full).
- **What it is:** the engine catalog and detection table. It defines where each AI coding engine expects skills and its entry file, and detects which engines are present in a project.
- **The engine table — 14 entries.** Each has `id`, `name`, `star`, `entryFile`, `entryTemplate`, `skillsDir`, `universalSkillsDir`:
  - `claude-code`: `CLAUDE.md`, skills `.claude/skills`, universal `.agents/skills`.
  - `codex`: `AGENTS.md`, skills `.agents/skills`.
  - `cursor`: `.cursorrules`, skills `.agents/skills`.
  - `gemini-cli`: `GEMINI.md`.
  - `windsurf`: `.windsurfrules`.
  - `antigravity`: `AGENTS.md`.
  - `kiro`: **no entry file**, skills `.kiro/skills`, universal `.agents/skills`.
  - `opencode`: `AGENTS.md`.
  - `hermes`: `AGENTS.md`.
  - `cline`: `.clinerules`.
  - `roo-code`: `.roorules`.
  - `github-copilot`: `.github/copilot-instructions.md`.
  - `aider`: `CONVENTIONS.md`.
  - `amazon-q`: `.amazonq/rules/reversa.md`.
  Six engines share `AGENTS.md`; one shares `CLAUDE.md` only with Claude Code; the installer's entry-file dedupe exists because of this.
- **Detection.** `detectEngines(projectRoot)` maps each engine through a detector that checks a filesystem marker or a command:
  - claude-code: `.claude/` or `claude` command.
  - codex: `AGENTS.md` or `codex`.
  - cursor: `.cursor/` or `.cursorrules`.
  - gemini-cli: `GEMINI.md` or `gemini`.
  - windsurf: `.windsurf/` or `.windsurfrules`.
  - antigravity: `.antigravity/` or `agy`.
  - kiro: `.kiro/` or `kiro`.
  - opencode: `.opencode/` or `opencode`.
  - hermes: `.hermes/` or `hermes`.
  - cline: `.clinerules` or `.cline/`.
  - roo-code: `.roorules` or `.roo/`.
  - github-copilot: `.github/copilot-instructions.md`.
  - aider: `.aider.conf.yml` or `aider`.
  - amazon-q: `.amazonq/` or `q`.
- **The command check.** `commandExists(cmd)` first rejects any command not matching `/^[a-zA-Z0-9_-]+$/`, then runs `which` on POSIX or `where` on Windows with `execFileSync(..., {stdio: 'pipe'})`. This is a real injection guard and a good pattern: the command name is validated before it reaches an executable finder.
- **What detection means.** Detection is advisory only — it marks `detected: true` on the catalog entries, and the prompt layer uses it to preselect engines. The install command still filters by `answers.engines`, so a user can install for an undetected engine.
- **Inputs / outputs:** project root in; the engine list with a `detected` boolean out.
- **Assumptions and dependencies:** `existsSync`, `which`/`where`, `execFileSync`. Paths are joined to the project root, so detection is project-local.
- **Failure handling:** any command lookup failure is `false`; an unknown engine id is `false` via `?? false`. No exception escapes.
- **Real mechanism or prompt/doc:** real mechanism (catalog + detection), E2. It is a useful reference for where each engine looks, not a reverse-engineering mechanic.
- **Relevance to our method:** medium. If our RE agent is distributed as a skill across engines, this table is the practical mapping. The injection guard is worth copying.
- **Fit and conflict:** neutral. Conflict: the catalog is hard-coded; a new engine requires a code change. Our distribution should read the target engine's own skill root rather than maintain a parallel table where possible.

### V-04 — `lib/installer/writer.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/installer/writer.js` (374 lines, read in full).
- **What it is:** the only component that writes installation files. Its overwrite policy is the real installation contract.
- **Two tracking lists, two purposes.** `createdFiles` holds directories and files for uninstall; `manifestPaths` holds **files only** for the SHA-256 manifest. `_register` adds to both when the path is a regular file; `_registerFilesInDir` recurses and records individual files, not the directory.
- **`_writeNew(filePath, content)` is the central rule: it writes only if the path does not exist.** It returns `false` on an existing file and does not touch it. Every installation-owned file — `state.json`, `config.toml`, `config.user.toml`, `plan.md`, `version`, `_config/manifest.yaml`, `reversa-config.json`, hooks — goes through this or an equivalent exists-check. **Reinstall does not overwrite them.**
- **`installSkill(agentId, skillsDir)`:** source `agents/<agentId>`, destination `<projectRoot>/<skillsDir>/<agentId>`. If the destination exists, it returns immediately — an installed skill is never replaced by `install`. Otherwise it copies recursively, restores executable bits on non-Windows, and registers the directory plus every file. The executable restore exists because npm packages published from Windows lose the bit; extensionless files under `scripts/` get `0o755`.
- **`installEntryFile(engine, {force, outputFolder, forwardFolder})`:** renders `templates/engines/<entryTemplate>` with `{{REVERSA_POLICY}}` replaced by `renderPolicyBlock({outputFolder, forwardFolder})`. If the destination is absent, writes it. If `force` (used by update on intact files only), overwrites. If it exists and is not forced, it asks `askMergeStrategy` — only `merge` or `skip`; `merge` appends `\n\n---\n\n` plus the rendered content; `skip` does nothing. A pre-existing entry file is **not** registered as created, because Reversa did not create it.
- **`createReversaDir(answers, version)`:** creates `.reversa/`, `.reversa/_config/`, `.reversa/context/`; installs the forward assets; ensures `reversa-config.json`; installs policy hooks; writes `state.json` from `templates/state.json` with version, project, user, chat/doc language, answer mode, output folder, engines, agents; renders `config.toml` with the same selections; copies `config.user.toml`; writes `plan.md` with project and date; writes `version`; writes `_config/manifest.yaml` with installation version, install/update timestamps, engines and agents. All through `_writeNew`, so a reinstall preserves the original state and plan.
- **`_installForwardAssets`:** copies `templates/forward/body/*` to `.reversa/templates/`, `scripts/sh` and `scripts/ps` to `.reversa/scripts/{sh,ps}/`, `hooks.yml`, and `setup.json` (with version, install time, project name). Every file is written only if absent. This is the "preserve user edits on refresh" behavior.
- **`ensureReversaConfig`:** copies `templates/reversa-config.json` to `.reversa/reversa-config.json` only if absent. The comment is explicit: the content belongs to the user and is **never overwritten** (RF-12).
- **`installPolicyHooks`:** copies every file in `templates/hooks` into `.reversa/hooks/` only if absent. The comment states that hard enforcement is optional: wiring the hook into `.claude/settings.json` is a manual step documented in the README. So installing the hook file is not the same as enforcing it.
- **`refreshForwardAssets(modifiedSet)` — the update path:** overwrites body templates, scripts and `hooks.yml` from the package **unless their relative path is in `modifiedSet`**. `setup.json` is deliberately never refreshed because it carries project-specific data. This is a different policy from install: update refreshes unmodified files and preserves modified ones.
- **`updateGitignore(outputFolder)`:** appends a `# Reversa` block containing `.reversa/config.user.toml` and `${outputFolder}/` if the marker is absent; creates `.gitignore` if missing. It does not remove existing entries.
- **`saveCreatedFiles()`:** merges `createdFiles` into `state.created_files` with dedupe, so uninstall has a record of what to remove.
- **What this establishes:** **installation is additive and non-destructive; update is the only path that overwrites, and only files that are not user-modified.** The user's policy config has an absolute no-overwrite rule.
- **Inputs / outputs:** inputs are answers, version, engine definitions and (for refresh) a modified set; outputs are files and tracking lists.
- **Assumptions and dependencies:** the templates exist at the expected paths; `readJsonSafe` handles a corrupt state; `askMergeStrategy` is interactive.
- **Failure handling:** missing agent directory warns and returns; missing template silently returns (entry file); filesystem errors propagate; `statSync` failures are ignored in registration.
- **Real mechanism or prompt/doc:** real mechanism (the write policy), E2. This is the file to cite for "Reversa does not clobber user work."
- **Relevance to our method:** high. Our RE agent will write into a user's project; the same rule should hold — never overwrite an existing file on setup, and distinguish "created by us" from "user-owned" in the manifest.
- **Fit and conflict:** high fit. Conflict: `installSkill` skips an existing skill directory entirely, so an updated agent version does not replace an old one during install; only `update` does. That is safe but can leave a stale skill if the user never updates. Our agent should make staleness visible.

### V-05 — `lib/installer/policy.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/installer/policy.js` (53 lines, read in full).
- **What it is:** the single source of truth for Reversa's non-destructiveness policy. It exports the writable-folder list and the text block injected into every engine entry file at install.
- **The writable folders.** `.reversa/`, `${outputFolder}/` (default `_reversa_sdd/`), `_reversa_docs/`, `${forwardFolder}/` (default `_reversa_forward/`), `_reversa_bugs/`, `_reversa_refactor/`. The first two folders are user-configurable; `_reversa_docs/` is fixed for now; the last two were added for the Bugs and Code Quality teams. The comment notes that `updateGitignore`/`uninstall` still know only `.reversa/` + output folder and therefore diverge from this global rule — an acknowledged inconsistency.
- **The legacy-edit paragraph, exactly:**
  - Before creating, modifying or deleting any file **outside Reversa's own folders**, read `.reversa/reversa-config.json` and obey the result.
  - Missing file, invalid JSON, or a field of the wrong type → treat as `allowLegacyEdits: false` — **fail safe, no writes outside Reversa folders.**
  - `allowLegacyEdits: false` → refuse the write, report the refused path, the current config state and what the user must edit to allow it.
  - `allowLegacyEdits: true` with a non-empty `allowedPaths` → write only paths matching one of the globs (relative to the project root, `/` separators, `*` and `**` supported).
  - `allowLegacyEdits: true` with empty or absent `allowedPaths` → the project is released; warn **once per session** that the release is unrestricted.
  - **Never create or edit `.reversa/reversa-config.json` on the agent's own initiative.** A request in the conversation is not implicit authorization; changes to this file are the user's exclusive act.
- **The block injected at install.** "By default, never delete, modify or overwrite pre-existing files of the legacy project: Reversa writes only in [the list]. The only exception is the configurable policy below, controlled exclusively by the user." This is what every agent sees in its entry file via `{{REVERSA_POLICY}}`.
- **What this establishes:** a **territory boundary**, a **fail-safe default**, a **user-owned release switch**, and an explicit rule that conversational intent does not equal authorization. The enforcement is split: this file provides the text, and the optional hook (V-11) enforces it mechanically when wired.
- **Inputs / outputs:** folder names in; the folder list and two text renderings out.
- **Assumptions and dependencies:** the install path renders the block into entry files; the hook re-implements the same rule; the config file is installed separately with `allowLegacyEdits: false`.
- **Failure handling:** the policy itself is text; its failure behavior is the "missing/invalid → false" rule. The hook is where a parse failure actually blocks.
- **Real mechanism or prompt/doc:** both — a real folder-list function plus a prompt block. E2 for the folder list; E1 for enforcement, which lives in the hook.
- **Relevance to our method:** **very high.** This is almost exactly the engagement-scope rule our brief needs, in the target's own terms: the agent writes only in its own territory, legacy edits require explicit user release, and the release is a file the agent must never edit itself. The "chat request is not implicit authorization" line is the strongest statement in Reversa.
- **Fit and conflict:** high fit. One difference: our brief fixes scope at engagement start, while Reversa allows a mutable config file. We would read the policy once at start and record the resolved scope in the engagement record, so a later config change cannot silently widen an in-flight engagement.

### V-06 — `lib/installer/validator.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/installer/validator.js` (22 lines, read in full).
- **What it is:** the pre-install existence check, not a schema validator despite the filename.
- **`checkExistingInstallation(projectRoot)`:** reads `.reversa/state.json`. Absent → `{installed: false}`. Present and readable → `{installed: true, version: state.version ?? '?', state}`. Present but unreadable → `{installed: false}`.
- **`checkFileConflict(filePath)`:** `existsSync(filePath)`.
- **What this establishes:** installation is considered present if and only if the state file parses. A corrupt state file is treated as "not installed," which lets the installer proceed — but `Writer._writeNew` will not overwrite the corrupt file either, so the result is an install over an unparseable state. This is a real inconsistency worth naming.
- **Inputs / outputs:** project root or path in; a boolean/status object out.
- **Assumptions and dependencies:** `readJsonSafe` throws on invalid JSON (it is caught here).
- **Failure handling:** a read/parse failure is swallowed as "not installed"; no diagnostic is printed about the corrupt file.
- **Real mechanism or prompt/doc:** real mechanism, E2 by size and behavior. It is trivial and should not be overread.
- **Relevance to our method:** low. One useful lesson: "installed" should mean "state parses," and a corrupt state should be reported, not silently treated as absent.
- **Fit and conflict:** conflict with our brief's file-first record: silently ignoring a corrupt state is exactly what we must not do. Our agent should stop and name the corrupt file.

### V-07 — `lib/installer/manifest.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/installer/manifest.js` (53 lines, read in full).
- **What it is:** the SHA-256 file manifest used by update to tell an untouched file from a user-modified one.
- **`hashFile(filePath)`:** `null` if the path is absent or a directory; otherwise SHA-256 of the file bytes as lowercase hex.
- **`buildManifest(projectRoot, relPaths)`:** for each relative path, hashes the file and records `relPath → hash`; missing files are skipped, not recorded as null. The comment insists on relative paths — the manifest keys are relative to the project root.
- **`saveManifest(projectRoot, manifest)`:** writes `.reversa/_config/files-manifest.json` as pretty JSON, creating the directory.
- **`loadManifest(projectRoot)`:** returns `{}` if the file is absent or unparseable. A corrupt manifest is therefore treated as "no known hashes," which would make update see every file as modified or missing, depending on the caller — a conservative outcome, but silent.
- **`fileStatus(projectRoot, relPath, originalHash)`:** `missing` if there is no current hash (absent or directory), `intact` if the current hash equals the original, `modified` otherwise.
- **`hasFileBeenModified(filePath, originalHash)`:** `false` if the file is absent, otherwise `current !== originalHash`. The name is misleading: an absent file is not "modified."
- **What this establishes:** integrity is **content-hash based**, not timestamp based. Update can therefore preserve a modified file, restore a deleted one, and overwrite an intact one without asking.
- **Inputs / outputs:** paths and hashes in; a manifest object or a three-state classification out.
- **Assumptions and dependencies:** Node `crypto`, `readFileSync`; relative paths are the caller's responsibility.
- **Failure handling:** unreadable manifest → empty; missing file → `missing`/`false`; no exception escapes except a filesystem read error on an existing file.
- **Real mechanism or prompt/doc:** real mechanism, E2. This is a clean, small mechanic.
- **Relevance to our method:** high. Our RE agent will write artifacts and may need to know whether a file is ours, untouched, or user-modified. Content hashing is the honest way; timestamps are not.
- **Fit and conflict:** high fit. Conflict: `loadManifest` silently treating a corrupt manifest as empty could cause update to overwrite files it should preserve. Our agent should fail loudly on a corrupt manifest, or keep a backup.

### V-08 — `lib/commands/status.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/commands/status.js` (34 lines, read in full).
- **What it is:** a thin CLI status readout. It is not the agent's phase status and does not inspect the analysis artifacts.
- **What it actually does:** reads `.reversa/state.json` from the current directory. If absent, prints "Reversa is not installed" and the install command. Otherwise prints project, user, version, current phase, chat language (default `pt-br`), docs language (default `pt-br`), and, if non-empty, the `completed` and `pending` arrays with check/circle marks.
- **What it does not do:** it does not verify the manifest, does not compare installed files, does not report confidence, checkpoints, engines, selected agents, or whether the phase's artifacts exist. It reports what the state file says, nothing more.
- **Inputs / outputs:** current directory in; a human-readable status out.
- **Assumptions and dependencies:** `readJsonSafe` throws on corrupt state; there is no try/catch here, so a corrupt state file crashes the status command rather than reporting the corruption. This differs from `checkExistingInstallation`, which swallows it.
- **Failure handling:** only the "not installed" case is handled.
- **Real mechanism or prompt/doc:** real mechanism, E2, but minimal.
- **Relevance to our method:** low as a model. The useful observation is the gap: Reversa's status is only as good as the state file, and the state file is not checkpoint-verified. Our RE agent should report what is **on disk**, not only what the last state write claimed.
- **Fit and conflict:** conflict with our brief's "state in the files" requirement: a status that trusts a single mutable state file can claim a phase is complete when its artifacts are missing. Our status should verify the referenced files.

### V-09 — `lib/commands/update.js`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/lib/commands/update.js` (244 lines, read in full).
- **What it is:** the update path. It is the only Reversa command that deliberately replaces installed files, and its policy is hash-based preservation.
- **The flow, in order:**
  1. Checks installation; validates the installed version with `semver.valid`; invalid → tell the user to reinstall.
  2. Fetches `https://registry.npmjs.org/reversa/latest`. If the network fails, it continues offline with a gray notice. If the installed version is not older than latest, it returns "already on the latest version."
  3. Loads the manifest and state. **Update installs every agent in the package** (`listAllAgents()`), including new ones; engines are the ones recorded in state.
  4. Classifies every manifest entry with `fileStatus`: `modified`, `missing`, `intact`. Prints modified files as kept, missing as restored, and the count to update.
  5. Confirms with the user (default true).
  6. For every agent × installed engine: computes the agent's skill directory; if **any** manifest path under that directory is modified, the whole agent is skipped for that engine. Otherwise it `rmSync`s the destination and reinstalls. The same check runs for `universalSkillsDir`. So one modified file protects the entire skill directory — a coarse but safe boundary.
  7. `refreshForwardAssets(modifiedSet)` refreshes body/scripts/hooks.yml, skipping modified paths; `setup.json` is preserved.
  8. Entry files: only those with a manifest hash (i.e. installed by Reversa). If `intact` or `missing`, `installEntryFile(force: true)` overwrites/restores. A modified entry file is **not** overwritten.
  9. `ensureReversaConfig()` and `installPolicyHooks()`.
  10. For every installed engine's entry file that exists and does **not** already contain `reversa-config.json`, append the legacy-edit policy paragraph under a heading. This includes modified entry files; it preserves their content and adds the policy.
  11. State: `s.agents = allAgents`; if a valid latest version was fetched, write the `version` file and `s.version`; write state.
  12. Manifest: `writer.saveCreatedFiles()`; build the new manifest from `writer.manifestPaths`; save `{...intactEntries, ...newManifest}` — intact entries are preserved, newly written files are added.
- **The subtle manifest behavior.** Modified files are neither in `intactEntries` nor in `writer.manifestPaths` (the writer did not write them), so their manifest entries are **dropped**. On the next update they are simply absent from the manifest and therefore untouched — protection by absence rather than by classification. The file is safe, but Reversa loses the knowledge that it was user-modified.
- **Version behavior.** Offline update can rewrite skills and assets while leaving the recorded version unchanged, because the version file and `state.version` are only written when a valid latest version was fetched. The state and the installed files can therefore disagree about the version.
- **What this establishes:** update is conservative but coarse: **modified directories are skipped wholesale; modified entry files are never overwritten; all other installed files are replaced.** The policy paragraph is appended, not substituted.
- **Inputs / outputs:** inputs are the project, state, manifest and npm registry; outputs are replaced skills/assets, entry files, policy config/hooks, updated state and manifest.
- **Assumptions and dependencies:** `listAllAgents`, `ENGINES`, the writer, the manifest and the policy renderer; `fetch` and `semver`; interactive confirmation.
- **Failure handling:** no network → offline continue; invalid version → stop; a mid-update error fails the spinner and rethrows with no rollback. Files already removed are not restored.
- **Real mechanism or prompt/doc:** real mechanism (update policy), E2. This file is the evidence for "Reversa preserves modified work."
- **Relevance to our method:** high. The hash-classification and "modified means skip" rule are directly reusable for our agent's own installed assets. The coarse directory skip is a trade-off worth naming.
- **Fit and conflict:** conflict with our file-first requirement in two places: no rollback on partial update, and the manifest silently loses modified entries. Our agent should keep the classification and either preserve it explicitly or record the modification in the engagement record.

### V-10 — `templates/state.json`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/templates/state.json` (18 lines, read in full).
- **The exact fields:**
  - `version` — template placeholder `{{VERSION}}`, filled at install.
  - `project`, `user_name` — empty until the prompts fill them.
  - `chat_language` default `pt-br`; `doc_language` default `Português`; `answer_mode` default `chat`; `doc_level` default `completo`.
  - `output_folder` default `_reversa_sdd`; `forward_folder` default `_reversa_forward`.
  - `phase` — null; current phase.
  - `completed` — empty array; `pending` — the five phase names `reconhecimento`, `escavacao`, `interpretacao`, `geracao`, `revisao` (reconnaissance, excavation, interpretation, generation, review).
  - `checkpoints` — empty object; the template does not define its shape.
  - `engines`, `agents`, `created_files` — empty arrays.
- **What it establishes:** a **progress tracker**, not an evidence store. It records which phase is current and which are done/pending, plus installation choices and the files Reversa created. It does not record the target, the engagement mode, the ownership case, the scope, a confidence level, or any finding.
- **Notable absences for our purposes:** no engagement identity, no target digest, no scope boundary, no evidence ledger, no unknown list, no isolation decision. The `checkpoints` object is untyped in the template; the `state-schema.md` reference (V-14) defines its expected use.
- **Inputs / outputs:** template in; a state file out after placeholder substitution and prompt answers.
- **Assumptions and dependencies:** the writer fills project/user/languages/answer mode/folders/engines/agents; the skill owns updates to phase/completed/pending/checkpoints.
- **Failure handling:** none at the template level; `readJsonSafe` and the status/update commands handle reads.
- **Real mechanism or prompt/doc:** real mechanism (state shape), E2. It is also a prompt contract: the skills are told to update these fields.
- **Relevance to our method:** medium as a shape, low as a model. It confirms Reversa is phase-oriented; our RE agent needs an engagement record and an evidence ledger, not a phase checklist alone.
- **Fit and conflict:** conflict with our brief: a single mutable `state.json` is the only progress record, and it has no integrity check. Our agent should keep phase state too, but alongside the evidence record, and the phase must not be able to claim completion without the artifacts.

### V-11 — `templates/plan.md`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/templates/plan.md` (65 lines, read in full).
- **What it is:** the human-facing exploration plan, written into `.reversa/plan.md` at install. It is explicitly **editable by the user**: add, remove or reorder tasks before starting.
- **The five phases and their tasks:**
  - **Phase 1 — Reconnaissance (Scout):** folder structure and technologies; dependencies and package managers; entry points, CI/CD and configuration.
  - **Specs organization decision (between Scout and Archaeologist):** Reversa asks how to organize specs — by module, use case, endpoint, hybrid, feature, or custom. The choice is persisted in `.reversa/config.toml` under `[specs]` and is **not asked again**; removing the section re-presents the menu.
  - **Phase 2 — Excavation (Archaeologist):** analyze the modules the Scout identified. The section is filled with the real module list after reconnaissance.
  - **Phase 3 — Interpretation:** Detective — git archaeology and retroactive ADRs, implicit business rules and state machines, RBAC/ACL permission matrix. Architect — C4 diagrams (context, containers, components), full ERD and external integrations, Spec Impact Matrix.
  - **Phase 4 — Generation (Writer):** SDD specs per component, OpenAPI if applicable, user stories if applicable, Code/Spec Matrix.
  - **Phase 5 — Review (Reviewer):** cross-review of specs, gap resolution with the user, final confidence report.
- **Independent agents:** Visor (UI analysis via screenshots), Data Master (complete database analysis), Design System (design-token extraction), **Tracer (dynamic analysis — requires an accessible system)**. These can run in any phase when resources are available.
- **Next steps:** `/reversa-migrate` runs the migration team (Paradigm Advisor → Curator → Strategist → Designer → Screen Translator → Inspector), writing to `_reversa_sdd/migration/` and `_reversa_sdd/screens/`; `/reversa-reconstructor` produces a bottom-up reimplementation plan, one task per session.
- **What this establishes:** the work is organized **by role and phase**, with a persisted specs-organization choice and a user-editable checklist. The only nod to execution safety is the Tracer note: dynamic analysis requires an accessible system.
- **Inputs / outputs:** project name and date are substituted; the user edits the checklist; the skills mark tasks complete.
- **Assumptions and dependencies:** the phase names match `state.json`; the role skills exist and follow the plan.
- **Failure handling:** none; it is a checklist.
- **Real mechanism or prompt/doc:** prompt/doc (the plan template), E2 as a document. Its importance is that it defines the **division of labor** the role skills assume.
- **Relevance to our method:** medium-high. It is a clean statement of the discovery pipeline our brief describes: UI, data, business logic, functionality, system. It also shows how to persist a user choice (spec organization) so it is not re-asked. The Tracer note is the seed of the isolation rule, but it is not a gate.
- **Fit and conflict:** conflict with our method's build order: Reversa's discovery order is UI/data/business/functionality, which matches the survey/brief study order, but its plan does not separate "what exists" from "what to build next" the way our Blueprint build order does. The plan is a discovery plan, not a reconstruction plan.

### V-12 — `templates/hooks/README.md`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/templates/hooks/README.md` (41 lines, read in full).
- **What it is:** the install/removal instructions for the optional hard-enforcement hook. It also states the exact difference between the instruction-level policy and the mechanical one.
- **The key distinction, stated plainly:** without the hook, the legacy-edit policy is a **guardrail by instruction** — the common denominator across engines (Cursor, Codex, Gemini CLI, etc.). With the hook, **Claude Code blocks `Write`/`Edit` outside the permitted paths before the tool executes, including in permissive execution modes.** This is the clearest statement in Reversa that a prompt-level policy is not enforcement.
- **What the hook blocks:**
  - Any write outside Reversa's own folders when `allowLegacyEdits` is `false`, or when the config is absent or invalid (fail safe).
  - A path that matches no `allowedPaths` glob when `allowLegacyEdits` is `true`.
  - **Any agent write to `.reversa/reversa-config.json`** — the config changes only by the user's hand.
- **Always writable:** Reversa's own folders, regardless of policy.
- **Installation is a manual step:** add a `PreToolUse` block to `.claude/settings.json` with matcher `Write|Edit|MultiEdit|NotebookEdit` and command `node .reversa/hooks/check-legacy-policy.mjs`. If the file does not exist, create it; otherwise merge. Node 18+ must be on PATH.
- **Removal:** delete the block from settings; the hook file may remain because it only acts when referenced.
- **What this establishes:** the enforcement is **opt-in, engine-specific and manual**, but when present it is a true pre-execution gate. The policy config remains user-owned in every case.
- **Inputs / outputs:** settings JSON in; hook execution before write tools out.
- **Assumptions and dependencies:** Claude Code's hook mechanism; Node on PATH; the hook file at `.reversa/hooks/check-legacy-policy.mjs`.
- **Failure handling:** the README describes the fail-safe behavior; the actual parsing is in the hook (V-13).
- **Real mechanism or prompt/doc:** doc + real hook. E2 for the instructions; E2 for the hook itself next.
- **Relevance to our method:** **very high.** This is the two-tier model our RE agent should use: a declared scope that every engine can honor, plus a mechanical gate where the host supports one. It also names the honest limitation: instruction-only enforcement is advisory.
- **Fit and conflict:** high fit. Conflict: the gate is Claude Code-specific and manual; our agent cannot assume it exists. The engagement record must therefore state which enforcement tier is actually active, not which one is recommended.

### V-13 — `templates/hooks/check-legacy-policy.mjs`

- **URL read:** `https://api.github.com/repos/sandeco/reversa/contents/templates/hooks/check-legacy-policy.mjs` (5,449 bytes, 128 lines, read in full via base64; the raw endpoint returned a binary response for this file).
- **What it is:** the real PreToolUse hook — the mechanical enforcement behind the policy text. It reads a JSON payload on stdin and answers with a JSON permission decision.
- **The decision path, in order:**
  1. Parse stdin as JSON. If unreadable, `exit 0` — the hook does not judge a payload it cannot parse. (This is not the same as failing closed; it declines jurisdiction.)
  2. Only `Write`, `Edit`, `MultiEdit`, `NotebookEdit` are judged; any other tool exits 0.
  3. Target is `tool_input.file_path` or `tool_input.notebook_path`; absent or non-string exits 0.
  4. `projectRoot = resolve(payload.cwd ?? process.cwd())`; the target is resolved (absolute or relative to root); if the relative path starts with `..` or is absolute, it is **outside the project root — outside this policy's jurisdiction — exit 0.**
  5. A write to `.reversa/reversa-config.json` is **always denied**, with a message that changes to it are the user's exclusive act.
  6. Reversa's own folders are always allowed: `.reversa`, the `output_folder` from `state.json` (default `_reversa_sdd`), `_reversa_docs`, the `forward_folder` (default `_reversa_forward`), `_reversa_bugs`, `_reversa_refactor`. A path equal to the folder or starting with `folder/` exits 0.
  7. If the config is **absent**, deny with "equivale a allowLegacyEdits=false" and the exact JSON needed to free it.
  8. If the config is **unreadable/invalid JSON**, deny with the parse error — fail safe.
  9. If `allowLegacyEdits !== true`, deny; a non-boolean value is shown as "tipo inválido, tratado como false."
  10. `allowedPaths` is taken only if it is an array; every entry is filtered by `isValidPattern`: non-empty string, not absolute, not Windows-drive-absolute, no `..` segment. **Patterns that escape the root are ignored.**
  11. If the raw list is empty, **exit 0 — unrestricted release.** Note: an `allowedPaths` of the wrong type becomes an empty list and therefore also releases the project, which contradicts the policy paragraph's "wrong type → false." This is a real inconsistency between the text and the hook.
  12. If the list is non-empty but every pattern is invalid, deny — fail safe.
  13. Otherwise, a match against any valid glob allows; no match denies with the current patterns and the glob to add.
- **The glob semantics.** `globToRegex` escapes regex metacharacters, turns `**` into a placeholder then `.*`, `*` into `[^/]*`, `?` into `[^/]`. It is a simple, relative-to-root glob. A literal space in a pattern would interact with the placeholder; that is a minor implementation caveat, not a security hole.
- **How it denies.** It writes `{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: reason}}` and exits 0. The decision is in the JSON, not the exit code.
- **What this establishes:** a genuine pre-execution gate with a fail-safe default, a user-only config, a clear jurisdiction boundary (the project root), and an explicit list of always-writable folders. It is the strongest enforcement Reversa has.
- **Inputs / outputs:** hook payload (tool name, input path, cwd) in; allow (silent exit 0) or deny JSON out.
- **Assumptions and dependencies:** Claude Code's hook protocol; Node 18+; `.reversa/state.json` for folder names; the config file.
- **Failure handling:** missing/invalid config → deny; all patterns invalid → deny; unparseable payload → decline; outside project → decline. The `allowedPaths` wrong-type release is the one unsafe fallback.
- **Real mechanism or prompt/doc:** **real mechanism**, E2. This is executable policy, not a prompt.
- **Relevance to our method:** **very high.** This is the closest thing in either repo to the mechanical scope gate our RE agent needs: always-writable territory, explicit release, fail-closed config, user-only scope file. The jurisdiction rule (outside the project, no judgment) is also important: our agent's scope is the engagement target, and the gate should not pretend to govern the host.
- **Fit and conflict:** high fit. Two fixes for our use: (1) wrong-typed `allowedPaths` must deny, not release; (2) the config should be read once at engagement start and the resolved scope recorded, so a mid-engagement edit cannot silently widen the gate.

### V-14 — `scripts/verify-invocation.py`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/scripts/verify-invocation.py` (101 lines, read in full).
- **What it is:** a CI gate for the skill invocation axis. It is a consistency checker, not a reverse-engineering mechanic.
- **The rule it enforces.** Every skill is **user-invoked or model-invoked, with no third state.** The two harness marks must agree inside each skill:
  - Claude Code: `disable-model-invocation: true` in `SKILL.md` frontmatter.
  - Codex: `policy.allow_implicit_invocation: false` in `agents/openai.yaml`.
  A skill is user-invoked in both harnesses or in neither. A mismatch is a violation.
- **Why tree parity is not checked.** The `agents/` tree is the single source; the installer replicates each skill by recursive copy, so parity between `.claude/skills` and `.agents/skills` on the user's machine is structural. The guard is for the invocation axis, not tree equality.
- **Other checks.** Missing `SKILL.md` frontmatter; missing `agents/openai.yaml`; missing `display_name`; missing `short_description`. For a user-invoked skill, the description must **not** contain model-trigger signatures: `digitar "`, `Use com "`, `Ative com `, `pedir "`. The rationale in the comment: those are enumerations of typed commands/phrases, not usage hints in prose.
- **Output.** Per-directory counts of total/user-invoked/model-invoked, up to 60 violations, and a pass/fail result; exit 1 on any violation so CI can gate on it.
- **Inputs / outputs:** a skills directory (default `agents`) in; a report and exit code out.
- **Assumptions and dependencies:** the regexes match the exact YAML/frontmatter spellings; `agents/openai.yaml` exists for every skill; the description is a human summary for user-invoked skills.
- **Failure handling:** no skills found is an error; any violation exits 1; the report is truncated, not silent.
- **Real mechanism or prompt/doc:** real mechanism (consistency gate), E2. It enforces a distribution rule, not target analysis.
- **Relevance to our method:** medium. If our RE agent is packaged as a skill, the invocation mode must be deliberate and consistent across engines, and the description must match the mode. This is a useful packaging guard.
- **Fit and conflict:** neutral. It says nothing about the RE method; it only keeps the skill's invocation behavior honest.

### V-15 — `agents/reversa/SKILL.md` (orchestrator)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa/SKILL.md` (135 lines, read in full).
- **What it is:** the front door and orchestrator. This is the skill that actually behaves like the agent; everything else is a role it calls.
- **Frontmatter:** `name: reversa`; description with typed triggers; MIT; compatibility across Claude Code, Codex, Cursor, Gemini CLI and other Agent Skills hosts; metadata version 1.0.0, framework `reversa`, role `orchestrator`.
- **Activation logic:** read `.reversa/state.json`. Missing or `phase: null` → read and follow `references/step-01-first-run.md`. A defined phase → `references/step-02-resume.md`. The orchestrator does not guess where to start.
- **Convergence deviation before re-extraction.** If extraction already exists in `_reversa_sdd/` and `_reversa_forward/` has a feature with `legacy-impact.md` but no matching addendum in `_reversa_sdd/addenda/`, it must present a three-option menu: converge only that delivery with `/reversa-sync`; full re-extraction (existing addenda marked superseded); or other. It may not decide alone. This is a real "do not silently redo work" rule.
- **Plan execution:** sequentially, one task at a time. For each: announce the agent and what it will do; read the sibling `reversa-<agent>/SKILL.md` **in full** and execute it in the current context; after completion save a checkpoint in `.reversa/state.json` per `checkpoint-guide.md` and mark the task ✅ in `.reversa/plan.md`; present a brief summary.
- **Special step after Scout:** read `.reversa/context/surface.json`, replace the generic Phase 2 item with one task per identified module. Then a **blocking checkpoint**: present the module count, main language, external integrations and DB presence, and ask for documentation level — **Essencial (default)**, **Completo**, **Detalhado**. An empty answer means Essencial; full names are accepted; save to `state.json.doc_level`. Then the specs-organization step (six options: module, use case, endpoint, hybrid, features, custom), persisted in `.reversa/config.toml [specs]`, skipped if already decided. Only after that may the Archaeologist start.
- **Parallelism rule:** sequential plan execution is normal orchestration and needs no authorization. Simultaneous agents, background subagents, or deviation from the approved sequence require an explicit user request.
- **Version check:** compares `.reversa/version` with `https://registry.npmjs.org/reversa/latest` and mentions an update discreetly.
- **Context exhaustion:** save the checkpoint immediately and tell the user to resume with `/reversa` in a new session. **Preventive checkpoints** are offered after each completed agent in the current session and before a heavy agent when the session is already long; never immediately after a resume, because the resumed session is already clean. The trigger is heuristic (files read, artifacts present, message count), explicitly not a token estimate. Before offering a pause, the checkpoint must be confirmed saved. The user decides; no forced pause.
- **Confidence scale (the reporting vocabulary):** 🟢 **CONFIRMADO** — extracted directly from code; 🟡 **INFERIDO** — based on patterns, may be wrong; 🔴 **LACUNA** — requires human validation.
- **Semantic regression check after the last plan agent:** read `step-04-regression-check.md`. The trigger is **position** (last item in the plan), not agent name, because the Reviewer is optional. It does real work only when `_reversa_forward/` has at least one `regression-watch.md`; it compares each watch item against the newly generated `_reversa_sdd/` artifacts, assigns 🟢/🟡/🔴, and updates the history inside `regression-watch.md`. A red result gets a highlighted alert in the final report.
- **Absolute rule:** never delete, modify or overwrite pre-existing project files. Reversa writes only in `.reversa/`, `_reversa_sdd/`, and the **history section** of `_reversa_forward/<feature>/regression-watch.md` — never its main table.
- **What it establishes:** the operating model is **state-driven orchestration, sequential role execution, checkpoint after each role, blocking user decisions at the phase boundaries, a three-level confidence vocabulary, and a non-destructive write territory.** This is the most complete agent procedure in Reversa.
- **Inputs / outputs:** state, plan, surface, config and user answers in; checkpoints, plan marks, generated artifacts and reports out.
- **Assumptions and dependencies:** the role skills exist as sibling folders; `references/step-01..04` exist; `checkpoint-guide.md` defines checkpoint updates; the user answers the blocking menus.
- **Failure handling:** context exhaustion → checkpoint + pause; missing convergence → menu; heavy sessions → preventive pause; regression red → alert. There is no handling for a missing role skill or a corrupt state file here.
- **Real mechanism or prompt/doc:** **prompt/doc — the operating procedure itself.** E1: the behavior is instruction, enforced only by the optional hook and by the agent following it.
- **Relevance to our method:** **very high.** This is the closest existing procedure to the RE agent our brief describes: front door → state → sequential roles → checkpoint → confidence scale → non-destructive rule. The gaps are exactly our additions: no engagement mode, no ownership case, no scope lock, no isolation decision, and no evidence ledger (only confidence marks).
- **Fit and conflict:** high fit for orchestration. Conflict: Reversa assumes the user owns the legacy system; it has no malware/CTF/third-party mode. Its confidence scale is a three-color mark, not an evidence record with authority and limitations. Our agent must keep the orchestration and replace the confidence marks with evidence-backed levels.

### V-16 — `agents/reversa-autonomous/SKILL.md`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa-autonomous/SKILL.md` (139 lines, read in full).
- **What it is:** the autonomous override of the orchestrator. It is the same plan and sequence, with all routine decisions collected into **one initial interview** and a **closed list of legitimate stops**.
- **Inheritance rule:** read the `reversa` skill and all its references; follow everything there (checkpoints, confidence scale, post-Scout plan expansion, regression check, non-destructive rule). Apply this document's overrides on top; **in a conflict, this document wins.**
- **The execution-mode warning:** designed for auto-approval/YOLO sessions, so there is no human approving each action. Therefore:
  - The non-destructive rule applies with full force: write only in `.reversa/`, `<output_folder>/`, and the history section of `_reversa_forward/<feature>/regression-watch.md`; never modify, move or delete any other project file.
  - Never run destructive or external-effect commands on its own: delete files, `git push`, publish, install dependencies.
  - When in doubt outside Reversa folders, **do not act**; record the doubt in the final report.
- **The single interview, only for unanswered questions:**
  - **0. Migration in progress** (conditional): same four options as the normal resume flow; choosing resume ends the session and points to `/reversa-migrate`.
  - **1. Installation data** (conditional): user name, chat language, spec language, project name in one block.
  - **2. Documentation level**: Essencial (default) / Completo / Detalhado / Other; empty answer means Essencial; skipped if `doc_level` is set.
  - **3. Specs organization**: Automatic (accept the Scout's later suggestion), by module, use case, endpoint, hybrid, feature, custom (collect folder names now), Other; empty means Automatic. Stored first in `state.json` as `specs_choice` + `custom_folders`; definitive `config.toml` persistence happens after Scout.
  - **4. Gaps during analysis**: do not stop (write each doubt to `<output_folder>/questions.md`, mark 🔴 LACUNA in the spec, continue) / stop and ask / Other. Stored as `answer_mode` `file` or `chat`.
  - **5. Plan and one confirmation**: ensure `plan.md` exists, summarize the agents, ask for **INICIAR**. After that, save state, set `phase` to `reconhecimento`, begin.
- **Autonomous execution overrides:**
  1. No intermediate confirmations, no preventive `/clear` offer, no CONTINUAR between agents.
  2. Automatic handoff: if an agent skill asks for CONTINUAR, the orchestrator answers by proceeding.
  3. After Scout: expand the plan with one task per module; do **not** show the doc-level menu; persist specs organization atomically with `scout_suggestion` immutable and non-destructive writing. `specs_choice = auto` uses `surface.json`'s suggested granularity; if absent, use `module` and warn.
  4. Conflicts that the normal flow would ask about become **warnings**: divergent structure on disk (RF-11) and `config.user.toml` override (RF-18) → apply the safe behavior (create a new structure in parallel, preserve everything, keep the override active), accumulate the warning for the final report.
  5. Gaps: with `answer_mode = file`, no agent asks in chat; every doubt goes to `questions.md` with context and a 🔴 marker. With `chat`, pauses are allowed because the user chose them.
  6. Checkpoints remain mandatory after each agent; autonomy does not excuse resumability.
  7. At the end, run the semantic regression check normally.
- **The closed list of legitimate stops:** migration undecided; `answer_mode = chat`; unrecoverable error (IO, corrupt `state.json`/`config.toml`, output folder not writable); risk of violating the non-destructive rule; context exhaustion (save checkpoint, tell the user to resume with `/reversa-autonomous`). **Any other urge to ask is not a legitimate stop** — choose the safe default, record it in the final report, and continue.
- **Resume:** if `phase` is set, redo only section 0 and unanswered questions; show progress (✅ done, 🔄 current, ⏳ pending); resume the next pending task **without asking CONTINUAR**; do not offer `/clear`.
- **Final report:** phases/agents and generated artifacts; counts by confidence (🟢/🟡/🔴); pending questions in `questions.md`; accumulated warnings; next-step suggestions.
- **What it establishes:** a usable autonomy contract — **one interview, safe defaults, a closed stop list, mandatory checkpoints, and an absolute non-destructive limit.** This is the best model in either repo for "run without supervision without going off the rails."
- **Inputs / outputs:** state, plan, config and the interview answers in; artifacts, checkpoints, questions and a final report out.
- **Assumptions and dependencies:** the `reversa` skill and references; a state/config write mechanism; the role skills; an interactive menu or numbered fallback.
- **Failure handling:** the closed stop list is the failure policy; unrecoverable errors stop; ambiguities become warnings; context exhaustion checkpoints and pauses.
- **Real mechanism or prompt/doc:** **prompt/doc**, E1. The non-destructive limit is mechanically enforced only if the optional hook is wired; in an engine without a hook, autonomy relies on the instruction.
- **Relevance to our method:** **very high.** Our RE agent needs an autonomous mode for long engagements, and this supplies the exact structure: collect decisions once, define legitimate stops, default safely, checkpoint always, never touch outside the territory. For malware/CTF, the stop list would need additions (e.g. containment uncertainty), but the pattern holds.
- **Fit and conflict:** high fit. Conflict: it assumes the target is the user's own project. In malware/CTF, "do not act outside Reversa folders" is not enough — the agent must also not execute the target outside the declared sandbox. Our stop list must add isolation violations.

### V-17 — `agents/reversa-resume/SKILL.md`

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa-resume/SKILL.md` (141 lines, read in full).
- **What it is:** despite the name, this is **not** the discovery-pipeline resume. It resumes a paused **forward-cycle feature** and swaps it with the currently active one. The discovery resume lives in `reversa/references/step-02-resume.md`.
- **Invocation:** `disable-model-invocation: true` — user-invoked only.
- **Initial checks:** resolve `output_folder` and `forward_folder` from state; read `.reversa/active-requirements.json`; abort if it is missing (point to `/reversa-requirements`) or if `paused-features` is absent/empty. Apply `before-resume` hooks from `.reversa/hooks.yml`, filtering `enabled: false`, using the same logic as the other forward skills.
- **Physical-stage detection — the key mechanic.** For each paused entry, check the folder:
  - no `requirements.md` → `vazio`;
  - `requirements.md` present, no `roadmap.md` → `requirements`;
  - `roadmap.md` present, no `actions.md` → `plan`;
  - `actions.md` with at least one unchecked row `| ... | [ ] |` → `coding-em-progresso`;
  - `actions.md` with all rows `[X]` → `done`.
  A missing folder → `ausente` (the entry is an orphan). For in-progress, count checked vs unchecked. The stage is therefore **derived from the artifacts on disk**, not from a separate mutable flag.
- **Listing and choice:** a numbered list with id, physical stage, pause date and progress; orphans are marked as such. The user must choose; the skill explicitly does not choose for them.
- **Orphan handling:** no swap; ask whether to remove the orphan entry; if yes, remove only that entry and write `active-requirements.json` atomically; if no, exit unchanged.
- **The swap:**
  - Build a pause entry for the currently active feature from all fields except `paused-features`, plus `paused-at` (ISO 8601) and `paused-from-stage` (detected physical stage).
  - Current stage `requirements`/`plan`/`coding-em-progresso` → push to `paused-features` (pause).
  - Current stage `done` → discard from active, do **not** push; the folder stays untouched. A finished feature does not occupy a paused slot.
  - Current stage `vazio` → discard from active (corruption), do not push.
  - Remove the chosen feature from `paused-features`.
  - New active record: `schema-version: 1`, `feature-dir`, `feature-id`, `short-name`, `started-at` from the chosen feature, `current-stage` from the chosen or the detected physical stage, `stages-completed` from the chosen or `[]`, updated `paused-features`.
  - Legacy entries without the rich fields fall back to the detected stage and the current time, and the fallback is reported to the user.
  - **Atomic write: tempfile plus rename.**
- **After:** apply `after-resume` hooks; report the resumed feature, its physical stage, progress, the previous active feature's destination, and the next suggested skill based on stage. It ends with CONTINUAR and does **not** auto-execute the next skill.
- **What it establishes:** **state derived from artifacts, not from a flag.** This is the most important mechanic in the file. It also shows atomic JSON replacement and explicit orphan handling.
- **Inputs / outputs:** active-requirements JSON, feature folders and hooks in; a swapped active record, reports and hook effects out.
- **Assumptions and dependencies:** the forward-cycle feature layout; `active-requirements.json` schema; the hook runner; atomic rename semantics.
- **Failure handling:** missing active/paused lists abort with instructions; orphan entries are handled explicitly; legacy entries fall back with a reported warning; no automatic next-step execution.
- **Real mechanism or prompt/doc:** **prompt/doc with a real derived-state algorithm**, E1. The algorithm is precise enough to implement, but it is instructions to an agent, not code.
- **Relevance to our method:** **very high.** Our RE agent must resume an engagement from whatever is on disk after a crash or a new session. The physical-stage table is exactly the right idea: derive progress from the artifacts, not from a self-reported phase. The atomic write and orphan handling are also directly reusable.
- **Fit and conflict:** high fit. Conflict: the feature layout is specific to Reversa's forward cycle; our engagement layout differs. The principle transfers, the filenames do not.

### V-18 — `agents/reversa-scout/SKILL.md` (Scout / reconnaissance)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa-scout/SKILL.md` (82 lines, read in full).
- **What it is:** the reconnaissance role. It maps the target's surface and produces the structured handoff the later roles consume.
- **Invocation and phase:** `disable-model-invocation: true`, phase `reconhecimento`. Reads `output_folder` (default `_reversa_sdd`) and `doc_level` (default `essencial`) from state.
- **The process, step by step:**
  1. **Directory tree**, excluding `node_modules`, `.git`, `.reversa`, `_reversa_sdd`, `dist`, `build`, `coverage`, `__pycache__`, `.cache`. The exclusion list is explicit, which keeps the inventory about the project rather than its dependencies.
  2. **Technologies and frameworks** from configuration files: languages by extension with counts; frameworks/libraries from `package.json`, `requirements.txt`, `pom.xml`, `go.mod`, `Gemfile`, `Cargo.toml`, `composer.json`; critical dependency versions; package managers.
  3. **Entry points:** application entries (`main`, `index`, `app`, `server`, `bootstrap`); configuration (`.env.example`, `config/`, `settings`); CI/CD (`.github/workflows/`, `Jenkinsfile`, `.gitlab-ci.yml`); `Dockerfile` and `docker-compose.yml`; `package.json` scripts (start, build, test, deploy).
  4. **Database schema — superficial only.** If DDL, migrations, schemas or ORM models exist, **list them**; the Data Master does the detailed analysis. This is an explicit role boundary.
  5. **Test coverage estimate:** test frameworks; count of `*.test.*` / `*.spec.*` files.
  6. **Specs-organization suggestion** in `surface.json.organization_suggestion`, using ordered heuristics and stopping at the first clearly dominant signal:
     - centralized routing (`routes.*`, `urls.py`, `*Controller.cs`, `@RestController`, `app.get/post/...`, `Router()`) → `endpoint`;
     - top-level folders named by domain (`src/<domain>/`, `app/<domain>/`, `internal/<domain>/`) → `module`;
     - Gherkin/BDD/E2E specs (`features/*.feature`, BDD `*.spec.*`, `cypress/e2e/*.cy.*`) → `use-case`;
     - two or more signals of similar weight → `hybrid`;
     - no clear signal → `feature` fallback, with feature names extracted from domain filenames, main classes or CLI commands in `organization_suggestion.features`.
     - Always fill `granularity` (one of the five, never `custom`), `rationale` (one sentence in the installation language), and `signals` with `type` and `evidence` (relative paths proving the signal).
- **Outputs:** `_reversa_sdd/inventory.md` and `dependencies.md`; `.reversa/context/surface.json`. The JSON is the structured handoff other roles read; the schema is in `references/surface-schema.md`.
- **Checkpoint:** the Scout reports generated files and a summary (languages, main framework, modules); the orchestrator saves the state checkpoint.
- **What it establishes:** a **bounded reconnaissance** — explicit exclusions, config-derived technology facts, entry-point inventory, a deliberate shallow DB pass, and a suggestion that always carries its evidence paths. The role boundary (Scout lists DB artifacts; Data Master analyzes them) prevents duplicate deep work.
- **Inputs / outputs:** project tree and config files in; two Markdown inventories plus `surface.json` out.
- **Assumptions and dependencies:** the project is readable; config files follow common names; the `surface.json` schema exists.
- **Failure handling:** none explicit. A project with no config files simply yields fewer facts; the heuristic falls back to `feature`.
- **Real mechanism or prompt/doc:** prompt/doc describing a real procedure, E1. The heuristics are precise enough to implement, but the skill is instructions.
- **Relevance to our method:** **very high.** This is the reconnaissance layer our brief calls "UI, Data, Business logic, Functionality, UX, System" — the Scout covers the system/technology surface and hands off data depth. The evidence-carrying suggestion is a pattern worth copying: never recommend an organization without naming the files that justify it.
- **Fit and conflict:** high fit. Conflict: the Scout's DB pass is intentionally shallow, and our brief's Data layer needs more; the division of labor is right, but our Data role must be mandatory, not optional.

### V-19 — `agents/reversa-archaeologist/SKILL.md` (Archaeologist / excavation)

- **URL read:** `https://raw.githubusercontent.com/sandeco/reversa/main/agents/reversa-archaeologist/SKILL.md` (95 lines, read in full).
- **What it is:** the deep per-module code analysis role. It consumes the Scout's module list and produces the technical analysis and structured module data.
- **Invocation and inputs:** user-invoked, phase `escavacao`. Reads `output_folder` (default `_reversa_sdd`), `doc_level` (default `completo` here), `.reversa/plan.md` (modules to analyze) and `.reversa/context/surface.json`.
- **`doc_level` controls the artifact set** — the exact table:
  - `code-analysis.md`: always; `essencial` embeds a data summary.
  - `data-dictionary.md`: only `completo`/`detalhado`; `essencial` uses a table inside `code-analysis.md`.
  - `flowcharts/[module].md`: only `completo`/`detalhado`; `essencial` describes the flow in text.
  - `modules.json`: always.
  - `detalhado` additionally produces `flowcharts/[module]-[function].md` for each main function with non-trivial logic.
- **The analysis dimensions, per module:**
  1. **Control flow** — main functions/methods with name, parameters, return; complex conditionals; loops containing business logic; error/exception handling.
  2. **Algorithms and logic** — non-trivial algorithms; data transformations and conversions; calculations, formulas and rules embedded in code; validation logic.
  3. **Data structures** — models, entities, DTOs, interfaces; data dictionary fields with type, requiredness and default; nested structures and relationships.
  4. **Metadata and configuration** — constants and enums with domain names; feature flags/toggles; per-environment configurable parameters.
- **Checkpoint per module:** after each module, report completion so the orchestrator saves `checkpoints.archaeologist.modules_analyzed` in state. The analysis is therefore resumable at module granularity.
- **Preventive pause:** after **3 or more modules** in the session, or when the just-finished module required intense reading, offer pause vs continue. The checkpoint must be confirmed before offer option 2; the user decides; the pause is never forced. The wording explains why: it preserves analysis quality for the following modules.
- **Outputs:** `_reversa_sdd/code-analysis.md` and `.reversa/context/modules.json` always; data dictionary and flowcharts conditionally; `modules.json` follows `references/modules-schema.md`.
- **Transversal layout:** these artifacts live at the root of `<output_folder>/`, outside the unit folders; the `<unit>/requirements.md|design.md|tasks.md` layout belongs to the Writer. An optional per-unit `legacy-mapping.md` is allowed when granularity is `module`, listing the legacy files that compose the module with paths and lines, and it must preserve an existing unit folder (Writer/Visor may have created it).
- **Confidence scale:** the same 🟢 CONFIRMADO / 🟡 INFERIDO / 🔴 LACUNA.
- **What this establishes:** a **module-by-module, checkpointed, depth-configurable analysis procedure with an explicit output contract.** The role boundary with the Writer is stated to prevent two artifact layouts colliding.
- **Inputs / outputs:** module list, surface context, doc level and source code in; consolidated analysis, structured modules, dictionary and flowcharts out.
- **Assumptions and dependencies:** the modules exist and are readable; the `modules-schema.md` exists; the orchestrator saves the checkpoint; the model can actually read and reason over the code.
- **Failure handling:** none explicit beyond the checkpoint/pause. There is no per-module failure artifact; a module that cannot be analyzed would have to be reported by the agent.
- **Real mechanism or prompt/doc:** **prompt/doc.** E1. Crucially, the \"excavation\" is an instruction to the model, not a static-analysis engine. The repo's documentation scripts were found to be skeletons (V-31 onward), so there is no hidden AST pipeline behind this role.
- **Relevance to our method:** high. The four dimensions map closely to our Business logic / Data / Functionality layers, and the `doc_level` table is a clean way to scale artifact depth without changing the procedure. The per-module checkpoint is the right resumption granularity.
- **Fit and conflict:** high fit for procedure, but the depth depends entirely on the executing model. Our brief's evidence levels require more than confidence marks: a module claim must cite the evidence and name its limitations. The Archaeologist's output has no per-claim evidence pointer, only a global confidence mark.



## 7. Reversa — mechanic register

_Empty until a mechanic is identified from the log._

## 8. Cross-repo view and the owner's decision list

_Empty until both reading logs are complete._
