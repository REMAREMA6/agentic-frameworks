# Reverse-Engineering Repo Mechanics Survey

Date started: 2026-11-08
Split into records: 2026-11-09
Owner: Victor
Author: Architect
Companion plan: [reverse-engineering-mechanics-survey-plan.md](../../plans/reverse-engineering-mechanics-survey-plan.md)

## What this is

A **read-only** survey of two repos, Reversa and REA, for mechanics our own reverse-engineering agent can reuse. No repo code was run, installed, cloned into this project, or copied into the agent. The survey stops at E2 (coherent by code-read); E3 only comes from the agent using a mechanic in real work.

## Status

- **REA**: 17 files read and logged; repo summary written; mechanic register pending.
- **Reversa**: 43 files read and logged; **repo summary written**; reading log complete (43 records).
- **Cross-repo view**: [written](07-cross-repo-view.md).
- **Owner decision list**: [written](08-owner-decisions.md).

## How to read this survey

1. Read [00-method.md](00-method.md) for the rules, evidence levels and sources.
2. Read the repo summary for the conclusion: [REA](01-rea-summary.md), [Reversa](04-reversa-summary.md).
3. Read the cross-repo comparison: [07-cross-repo-view.md](07-cross-repo-view.md).
4. Read the owner decision list: [08-owner-decisions.md](08-owner-decisions.md).
5. Open the one record you need from the tables below.
6. Assemble and select candidates in the registers: [REA](03-rea-mechanics/README.md), [Reversa](06-reversa-mechanics/README.md).

## Evidence levels

- **E0 — Claim only.** The README or docs say it exists; the code has not been traced.
- **E1 — Code-read.** The code or text was traced and it appears to do what is claimed.
- **E2 — Coherent.** Code-read plus clear inputs, outputs, and assumptions; no obvious break in the logic.
- **E3 — Proven in use.** The reverse-engineering agent used it in real work and the result is recorded.

## REA records

| ID | Record | One-line finding | Evidence |
|---|---|---|---|
| [R-01](02-rea-log/R-01-package-json.md) | `package.json` | `rea-agents` v6.8.0: MCP server plus CLI, many `verify:*` scripts, optional Frida; lifecycle dependencies (MCP SDK, zod, playwright-core, node-pty). | E1 |
| [R-02](02-rea-log/R-02-skill-md.md) | `SKILL.md` | Model-facing procedure: the skill installs instructions only; the connected server tool list and schemas win; seven-step broad-investigation workflow. | E1 |
| [R-03](02-rea-log/R-03-evidence-workflows.md) | `references/evidence-workflows.md` | Evidence vocabulary and discipline: authority, confidence, coverage versus page exhaustion, runtime action boundaries. | E1 |
| [R-04](02-rea-log/R-04-runtime-observation.md) | `references/runtime-observation.md` | Runtime rules: passive observation versus action, declared host effects and cleanup, debugger close is not target death, capture is not a sandbox. | E1 |
| [R-05](02-rea-log/R-05-investigation-lifecycle.md) | `docs/verification/investigation-lifecycle.md` | Verification report: pinned checkpoint/export/import/reset across processes; 313 MCP calls; uncheckpointed process loss not qualified. | E0 |
| [R-06](02-rea-log/R-06-limits-and-recovery.md) | `docs/design/limits-and-recovery.md` | Curated limits registry with effective values, sources, bounds and remediation; invalid launch config is a failure, not a silent fallback. | E1 |
| [R-07](02-rea-log/R-07-api-contracts.md) | `docs/api-contracts.md` | Offline OpenAPI/GraphQL declaration inventory; never resolves `$ref` or contacts endpoints; page exhaustion never upgrades coverage. | E1 |
| [R-08](02-rea-log/R-08-evidence-ledger.md) | `EvidenceLedger.ts` | Immutable ledger: idempotent record, staged atomic import, metadata replacement, revision-conflict refusal, bounded retention with no eviction. | E2 |
| [R-09](02-rea-log/R-09-register-investigation-tools.md) | `registerInvestigationTools.ts` | Workflow lifecycle: retain sources, derive, link, deliver; partial-error path; reconstruction verification is `analyst-inference`. | E2 |
| [R-10](02-rea-log/R-10-investigation-records.md) | `InvestigationRecords.ts` | Facade over the ledger; every unknown mutation generates its own Evidence; recovery payloads are admitted before construction. | E2 |
| [R-11](02-rea-log/R-11-evidence-domain.md) | `evidence.ts` | Semantic evidence identity from semantic content only; display metadata excluded; strict schema, tamper rejection, pre-admission envelope. | E2 |
| [R-12](02-rea-log/R-12-residual-unknown.md) | `residualUnknown.ts` | Stable unknown identity from question, domain and scope; full-state revisions; mutation-evidence chain; resolution dispositions. | E2 |
| [R-13](02-rea-log/R-13-register-evidence-tools.md) | `registerEvidenceTools.ts` | Generic provider evidence lifecycle: sources first, `observed` confidence, reuse before duplicate, admission before construction. | E2 |
| [R-14](02-rea-log/R-14-register-session-record-tools.md) | `registerSessionRecordTools.ts` | Bundle export/import/snapshot and unknown tools; receipts are pointers; cancellation checked at the last safe point before atomic merge. | E2 |
| [R-15](02-rea-log/R-15-investigation-retention.md) | `InvestigationRetention.ts` | Retention allowance is a fixed quarter of live V8 heap; separate authentication admission; exact refusal numbers; never evicts. | E2 |
| [R-16](02-rea-log/R-16-register-reset-investigation-tool.md) | `registerResetInvestigationTool.ts` | Reset owns process and artifact cleanup; both owners settle under a drain; combined failure; no false completion. | E2 |
| [R-17](02-rea-log/R-17-register-session-status-tool.md) | `registerSessionStatusTool.ts` | Status probes only advertised families; availability derived from complete facts then narrowed; explicit omitted fields and identity check. | E2 |

## Reversa records

| ID | Record | One-line finding | Evidence |
|---|---|---|---|
| [V-01](05-reversa-log/V-01-bin-reversa.md) | `bin/reversa.js` | Thin CLI dispatcher; six commands via lazy import; behavior lives in `lib/commands` and the role skills. | E2 |
| [V-02](05-reversa-log/V-02-install-command.md) | `lib/commands/install.js` | Per-agent times per-engine install; deduped entry files; additive reinstall; no rollback on a partial install. | E2 |
| [V-03](05-reversa-log/V-03-detector.md) | `lib/installer/detector.js` | Fourteen-engine catalog and project-local detection; command-name injection guard. | E2 |
| [V-04](05-reversa-log/V-04-writer.md) | `lib/installer/writer.js` | The write policy: `_writeNew` never overwrites; existing skills are skipped; entry files merge or skip; policy config is never overwritten. | E2 |
| [V-05](05-reversa-log/V-05-policy.md) | `lib/installer/policy.js` | Writable territory plus fail-safe legacy-edit release; config is user-only; a chat request is not authorization. | E2 |
| [V-06](05-reversa-log/V-06-validator.md) | `lib/installer/validator.js` | Installation means the state file parses; a corrupt state is treated as absent, silently. | E2 |
| [V-07](05-reversa-log/V-07-manifest.md) | `lib/installer/manifest.js` | SHA-256 content manifest: intact, modified, missing; a corrupt manifest is treated as empty, silently. | E2 |
| [V-08](05-reversa-log/V-08-status-command.md) | `lib/commands/status.js` | Thin state readout; does not verify that the phase artifacts exist. | E2 |
| [V-09](05-reversa-log/V-09-update-command.md) | `lib/commands/update.js` | Hash-based update: modified directories skipped wholesale, modified entry files preserved; manifest drops modified entries; offline version drift. | E2 |
| [V-10](05-reversa-log/V-10-state-json.md) | `templates/state.json` | Phase tracker only: no engagement identity, scope, ownership case or evidence ledger; `checkpoints` is untyped. | E2 |
| [V-11](05-reversa-log/V-11-plan-template.md) | `templates/plan.md` | Five-phase role plan, user-editable; persists the specs-organization choice; Tracer needs an accessible system. | E2 |
| [V-12](05-reversa-log/V-12-hooks-readme.md) | `templates/hooks/README.md` | Instruction-level guardrail versus optional mechanical gate; hook wiring is manual. | E2 |
| [V-13](05-reversa-log/V-13-check-legacy-policy-hook.md) | `templates/hooks/check-legacy-policy.mjs` | Real fail-closed PreToolUse gate: always-writable territory, config write always denied, outside-project not judged; wrong-typed `allowedPaths` releases (bug). | E2 |
| [V-14](05-reversa-log/V-14-verify-invocation.md) | `scripts/verify-invocation.py` | CI lockstep for user-invoked versus model-invoked across Claude Code and Codex; no third state. | E2 |
| [V-15](05-reversa-log/V-15-reversa-orchestrator.md) | `agents/reversa/SKILL.md` | State-driven sequential roles; checkpoint after each; blocking phase decisions; three-color confidence; non-destructive rule. | E1 |
| [V-16](05-reversa-log/V-16-reversa-autonomous.md) | `agents/reversa-autonomous/SKILL.md` | One initial interview; closed stop list; safe defaults; mandatory checkpoints; non-destructive limit in autonomy. | E1 |
| [V-17](05-reversa-log/V-17-reversa-resume.md) | `agents/reversa-resume/SKILL.md` | Physical stage derived from artifacts, not a flag; atomic active/paused swap; orphan handling; user chooses. | E1 |
| [V-18](05-reversa-log/V-18-reversa-scout.md) | `agents/reversa-scout/SKILL.md` | Bounded reconnaissance: explicit exclusions, config facts, shallow DB pass, evidence-carrying specs-organization heuristic. | E1 |
| [V-19](05-reversa-log/V-19-reversa-archaeologist.md) | `agents/reversa-archaeologist/SKILL.md` | Per-module four-dimension analysis; doc-level artifact table; per-module checkpoint; prompt-only, no AST engine. | E1 |
| [V-20](05-reversa-log/V-20-reversa-detective.md) | `agents/reversa-detective/SKILL.md` | Implicit business knowledge: Git archaeology, business rules, state machines, RBAC matrix, ADRs; most claims are inferred, not observed. | E1 |
| [V-21](05-reversa-log/V-21-reversa-architect.md) | `agents/reversa-architect/SKILL.md` | C4 levels 1–3, complete ERD, integrations, technical debt and Spec Impact Matrix; synthesis without independent verification. | E1 |
| [V-22](05-reversa-log/V-22-reversa-writer.md) | `agents/reversa-writer/SKILL.md` | Folder-per-unit specs, one file at a time, non-destructive; code-spec coverage matrix; omit rather than invent NFRs. | E1 |
| [V-23](05-reversa-log/V-23-reversa-reviewer.md) | `agents/reversa-reviewer/SKILL.md` | Source re-check, cross-unit completeness, optional independent Codex review, human gap questions and confidence report; in-place reclassification has no revision history. | E1 |
| [V-24](05-reversa-log/V-24-reversa-visor.md) | `agents/reversa-visor/SKILL.md` | Screenshot-only UI analysis: screen inventory, element taxonomy, state comparison, navigation flow; screenshot set bounds the inventory. | E1 |
| [V-25](05-reversa-log/V-25-reversa-data-master.md) | `agents/reversa-data-master/SKILL.md` | Database fallback ladder (DDL, migrations, ORM, screenshots, read-only connection); source-based confidence; triggers/procedures coverage. | E1 |
| [V-26](05-reversa-log/V-26-reversa-extract-soul.md) | `agents/reversa-extract-soul/SKILL.md` | One-file executive synthesis: purpose, 3–5-file sampled central entities, founding decisions with cited evidence, gaps; no credential collection. | E1 |
| [V-27](05-reversa-log/V-27-reversa-reconstructor.md) | `agents/reversa-reconstructor/SKILL.md` | Token-bounded, resumable, dependency-ordered rebuild: per-task read set, bottom-up data-first order, stop after each task, no parity check in original mode. | E1 |
| [V-28](05-reversa-log/V-28-reversa-forward.md) | `agents/reversa-forward/SKILL.md` | Routing-only forward orchestrator: physical stage from artifacts, six-option granularity menu, `[DÚVIDA]` marker, atomic config write; one internal `.gitkeep` contradiction. | E1 |
| [V-29](05-reversa-log/V-29-reversa-refactor.md) | `agents/reversa-refactor/SKILL.md` | Proposal-only refactor orchestrator: context folders, seven-verb taxonomy, ROI by impact×cost×risk, confidence tied to safety net, user-only edit policy. | E1 |
| [V-30](05-reversa-log/V-30-reversa-restructure.md) | `agents/reversa-restructure/SKILL.md` | Fowler-named refactoring with mandatory Feathers characterization tests, green-before/green-after proof, gated diffs, proof-or-revert; unproven work downgrades to 🔴. | E1 |
| [V-31](05-reversa-log/V-31-reversa-inspector.md) | `agents/reversa-inspector/SKILL.md` | Parity proof obligation: shadow/characterization/contract/data modes, acceptance metric + window + cutover blocker, paradigm-transition dimension table, Gherkin specs not executable tests. | E1 |
| [V-32](05-reversa-log/V-32-reversa-screen-translator.md) | `agents/reversa-screen-translator/SKILL.md` | Two-phase human-gated UI translation: platform detector with ⚠️ ambiguous, literal/modernized/hybrid trade-offs, literal text preservation, deterministic golden capture, deviation gate; refuses to describe an unseen screen. | E1 |
| [V-33](05-reversa-log/V-33-state-schema.md) | `agents/reversa/references/state-schema.md` | Persisted run state: phase tracker, per-agent checkpoint registry, created-files list, chat/file answer mode, doc-level forced choice; runtime state separated from config; no engagement identity or evidence ledger. | E2 |
| [V-34](05-reversa-log/V-34-checkpoint-guide.md) | `agents/reversa/references/checkpoint-guide.md` | Single-writer checkpoint discipline: read-before-write, save per phase, partial-progress markers, overflow save with resume prompt. | E2 |
| [V-35](05-reversa-log/V-35-step-01-first-run.md) | `agents/reversa/references/step-01-first-run.md` | Guarded first-run: language/project name forced, root-folder scan adapts plan, explicit plan approval, then handoff to Scout. | E2 |
| [V-36](05-reversa-log/V-36-step-02-resume.md) | `agents/reversa/references/step-02-resume.md` | Migration-aware resume: pre-check surfaces orthogonal workflow, four-option menu, explicit handoff (“type the command yourself”), progress summary from checkpoints. | E2 |
| [V-37](05-reversa-log/V-37-step-03-specs-organization.md) | `agents/reversa/references/step-03-specs-organization.md` | Decision gate for specs granularity: key-by-key config merge, atomic write, immutable scout suggestion, disk-conflict heuristic, manual reset by clearing config. | E2 |
| [V-38](05-reversa-log/V-38-step-04-regression-check.md) | `agents/reversa/references/step-04-regression-check.md` | Watch-list regression check on re-extraction: four verification types, three-verdict scale (yellow on ambiguity), append-only history, auto-archive after 3 greens, addendum reconciliation. | E2 |
| [V-39](05-reversa-log/V-39-doc-scripts.md) | `templates/documentation/scripts/` (5 files) | Onda 1 skeletons: modules walk, empty deps graph, spec index, chronicle date extraction, soul section split; explicit “real analysis in TASK-XX” labels. | E2 |
| [V-40](05-reversa-log/V-40-export-uninstall.md) | `lib/commands/export-diagrams.js`, `uninstall.js` | Mermaid CLI renderer with timeout & temp files; manifest-gated uninstall preserving modified files, typed confirmation, specs folder asked separately. | E2 |
| [V-41](05-reversa-log/V-41-forward-scripts.md) | `templates/forward/scripts/sh/` (3 helpers) + `templates/engines/AGENTS.md` | Context-binding contract (bind-to-extraction), feature-folder bootstrap (prepare-roadmap), declarative prerequisite checker (verify-prerequisites); command registry with policy injection. | E2 |
| [V-42](05-reversa-log/V-42-parity-templates.md) | `templates/migration/artifacts/parity_specs.md`, `parity_test.feature` | Parity spec template with mandatory metric/window/blocker, paradigm-adapted coverage, Gherkin template with traceability headers and three scenario types. | E1 |
| [V-43](05-reversa-log/V-43-forward-templates.md) | `templates/forward/` (body templates, hooks, setup, PS/SH helpers) | Delta-over-legacy templates with confidence inheritance, atomic task tables, quality checklist not impl tests, principle retirement not deletion, regression-watch config. | E1/E2 |

## What is not here

- **Analyzer implementations.** Neither repo's analyzers (Ghidra, JADX, ASAR, browser, etc.) were read; the survey covers the lifecycle they sit behind.
- **Any adopted mechanic.** Nothing has been adopted, installed or copied. The mechanic registers are empty until assembled from the logs.
- **A methodology.** The RE method is fixed in the brief; the repos are a mechanics source only.
