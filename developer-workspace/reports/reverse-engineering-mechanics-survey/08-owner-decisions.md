# Owner Decisions — Reverse-Engineering Agent Mechanics Selection

This file records the owner's selections from the survey. Each decision is a **yes / no / adapt** on a specific mechanic, with a one-line rationale. The Architect will use this to build the RE agent's engagement record, task templates, and verification plan.

**Instructions for the owner:** read the cross-repo view (`07-cross-repo-view.md`) and the repo summaries (`01-rea-summary.md`, `04-reversa-summary.md`). For each row below, write **YES**, **NO**, or **ADAPT** in the `Decision` column and a one-line `Rationale`. Leave rows blank to defer.

---

## From Reversa — Workflow & Structure

| # | Mechanic | Source | Decision | Rationale |
|---|---|---|---|---|
| R-01 | Phase tracker + per-agent checkpoints + created-files registry + context-overflow save | `state-schema.md`, `checkpoint-guide.md`, `step-02-resume.md` |  |  |
| R-02 | Specs-organization decision gate: key-by-key merge, atomic write, immutable scout suggestion, disk-conflict heuristic | `step-03-specs-organization.md` |  |  |
| R-03 | Physical stage detection from artifacts (file existence/checks), not flags | `reversa-resume`, `reversa-forward` |  |  |
| R-04 | `[DÚVIDA]` marker + `questions.md` + `gaps.md` + `ambiguity_log.md` (migration) | `reversa-forward`, templates, `step-04-regression-check.md` |  |  |
| R-05 | Delta-over-legacy forward templates: cite SDD artifacts, inherit confidence, atomic tasks with `[//]` parallelism | Forward body templates |  |  |
| R-06 | Parity specification template: mandatory metric/window/blocker, paradigm-transition dimensions, Gherkin with traceability headers | `parity_specs.md`, `parity_test.feature` |  |  |
| R-07 | Non-destructive writer (`_writeNew` only creates absent) + manifest-gated uninstall preserving modified files | `writer.js`, `uninstall.js` |  |  |
| R-08 | Characterization safety net (Feathers): green-before/green-after, gated diffs, 🔴 downgrade when refused | `reversa-restructure` |  |  |
| R-09 | Reconstructor: per-task read set, stop after each task, dependency-ordered tasks | `reversa-reconstructor` |  |  |
| R-10 | Build order: **data-first** (DB → domain → units → API → flows) — conflicts with brief | `reversa-reconstructor` canonical order |  |  |
| R-11 | Three-color confidence (🟢/🟡/🔴) on every statement vs E0–E3 evidence levels | Universal in Reversa |  |  |
| R-12 | Chat-bound pacing (`CONTINUAR` per step) → needs batch policy for autonomy | Writer, Reviewer, Reconstructor, Forward |  |  |
| R-13 | Specs granularity menu (6 options) + manual reset by clearing config | `step-03-specs-organization.md` |  |  |
| R-14 | Screen Translator: literal/modernized/hybrid, deterministic golden capture, deviation log gates handoff | `reversa-screen-translator` |  |  |
| R-15 | Refactor orchestrator: proposal-only, seven-verb taxonomy, ROI by impact×cost×risk, confidence tied to safety net | `reversa-refactor` |  |  |
| R-16 | Migration paradigm decision + Inspector parity coverage adaptation | `paradigm_decision.md`, `reversa-inspector` |  |  |
| R-17 | Declarative prerequisite checkers (`verify-prerequisites`, `bind-to-extraction`) | SH/PS helpers |  |  |
| R-18 | Documentation skeleton scripts (explicitly incomplete, labelled) | `templates/documentation/scripts/` |  |  |

---

## From REA — Evidence & Runtime Discipline

| # | Mechanic | Source | Decision | Rationale |
|---|---|---|---|---|
| E-01 | Semantic evidence identity: SHA-256 of semantic content only; display metadata excluded | `evidence.ts` |  |  |
| E-02 | Four authority levels + coverage vs page exhaustion | `evidence-workflows.md` |  |  |
| E-03 | Immutable ledger: idempotent record, staged atomic import, metadata replacement, revision-conflict refusal, bounded retention (V8 heap / 4), refusal never evicts | `EvidenceLedger.ts` |  |  |
| E-04 | Runtime observation rules: passive only unless host effect declared; cleanup; capture ≠ sandbox; debugger close ≠ target death | `runtime-observation.md` |  |  |
| E-05 | ResidualUnknown: stable identity from question+domain+scope; full-state revisions guarded by expected_revision; resolution dispositions (verified requires evidence) | `residualUnknown.ts` |  |  |
| E-06 | Investigation lifecycle: retain sources before derived, derive → link → deliver, partial-error path, reconstruction verification is `analyst-inference` | `registerInvestigationTools.ts` |  |  |
| E-07 | Session records: bundle export/import/snapshot; receipts are pointers; cancellation at last safe point before atomic merge; reset owns process + artifact cleanup | `registerSessionRecordTools.ts`, `registerResetInvestigationTool.ts` |  |  |
| E-08 | Status probes: only advertised families; availability from complete facts then narrowed; explicit omitted fields | `registerSessionStatusTool.ts` |  |  |
| E-09 | Limits registry with effective values, sources, bounds, remediation; invalid launch config is failure not silent fallback | `limits-and-recovery.md` |  |  |
| E-10 | Generic provider evidence lifecycle: sources first, `observed` confidence, reuse before duplicate, admission before construction | `registerEvidenceTools.ts` |  |  |

---

## Cross-Cutting Conflicts (must decide)

| # | Conflict | Reversa position | REA position | Brief position | Decision | Rationale |
|---|---|---|---|---|---|---|
| C-01 | **Build order** | Data-first (DB → domain → units → API) | N/A | Functionality → Business logic → Data → UI |  |  |
| C-02 | **Confidence vs evidence** | Three-color on every statement | Four authority + coverage | E0–E3 evidence levels |  |  |
| C-03 | **Autonomy pacing** | Chat-bound (`CONTINUAR` per step) | No chat (MCP/CLI) | Autonomous with batch policy |  |  |
| C-04 | **Engagement identity** | `project` name only | None | Target/scope/ownership/isolation at top |  |  |
| C-05 | **Parity applicability** | Only on migration re-extraction | Investigation lifecycle (always) | Optional verification phase |  |  |
| C-06 | **Unknown handling** | `[DÚVIDA]` cap of 3, `questions.md` | ResidualUnknown with stable identity | Evidence-ledger with authority |  |  |
| C-07 | **Evidence authority for reconstruction** | Confidence marks + legacy citations | Semantic SHA-256 + authority levels | Both |  |  |

---

## Mechanics to assemble into registers (next step)

The owner's **YES** decisions above become entries in:
- `03-rea-mechanics/README.md` (REA mechanic register)
- `06-reversa-mechanics/README.md` (Reversa mechanic register)

Each entry uses the **M-template**:

```
## M-<nn> — <Mechanic name>

- **Source:** <file/record>
- **What it is:** <one sentence>
- **Adopted as:** <verbatim / adapted / inspired>
- **Where it lives in our agent:** <engagement record / task template / verification plan / evidence ledger / isolation gate / unknown tracker / health reporter>
- **Integration notes:** <dependencies, conflicts, required adaptations>
- **Evidence level:** E1 / E2 (from survey)
- **Owner decision:** YES / ADAPT — <date>
```

---

## Deferred / Not in this survey

- Analyzer implementations (Ghidra, JADX, ASAR, browser, etc.) — not read.
- Any mechanic not listed above — not adopted until explicitly decided.
- The RE agent's methodology — fixed in the brief; this survey only supplies mechanics.

---

*Record updated by the owner. The Architect will read this file and build the selected mechanics into the agent.*