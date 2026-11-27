# Cross-Repo View — Reversa vs REA

This view compares the two surveyed repos on the mechanics that matter for our RE agent. Both are **mechanics sources only**; the method is fixed in the brief.

---

## At a glance

| Dimension | Reversa | REA |
|---|---|---|
| **What it is** | Prompt-driven RE/forward/migration framework (skills + thin CLI) | Verification/evidence runtime (MCP server + CLI + TypeScript core) |
| **Primary artifact** | Markdown skills + state files + specs folders | Evidence ledger, investigation records, runtime observation |
| **Evidence discipline** | Three-color confidence (🟢/🟡/🔴) on every statement | Semantic evidence identity (SHA-256), four authority levels, coverage vs page exhaustion |
| **Runtime** | No runtime for analysis; forward skills assume user presence; Reconstructor needs executable environment | MCP server, debugger attach, browser CDP, process control; explicit passive-vs-action boundary |
| **Persistence** | `.reversa/state.json` (phase tracker), `.reversa/config.toml` (specs org), `_reversa_sdd/` (specs), `_reversa_forward/` (features), `_reversa_refactor/` (quality) | EvidenceLedger (immutable, idempotent record, staged import, bounded retention), InvestigationRecords, ResidualUnknown |
| **Verification** | Parity specs (Gherkin) + characterization tests (Feathers) + regression-watch on re-extraction | Investigation lifecycle: pinned checkpoint/export/import/reset across processes; 313 MCP calls qualified; uncheckpointed loss not qualified |
| **Safety / isolation** | Manifest-gated legacy-edit policy (fail-closed hook), config is user-only, non-destructive writer | Runtime observation rules: declared host effects, cleanup, capture is not a sandbox, debugger close ≠ target death |
| **Progress tracking** | Phase + checkpoints per agent + created-files; resume from artifacts; context-overflow save | Session records with export/import/snapshot; reset owns process + artifact cleanup; status probes derive from complete facts |
| **Unknowns / gaps** | `questions.md` (🔴 for human), `gaps.md`, `ambiguity_log.md` (migration), `screen_deviation_log.md` | ResidualUnknown: stable identity from question+domain+scope, full-state revisions, mutation-evidence chain, resolution dispositions |
| **Extensibility** | Skills (prompt files), engine templates, forward hooks, custom specs granularity | Investigation tools (generic provider evidence lifecycle), evidence lifecycle hooks, register tools |

---

## Mechanics that appear in both (convergent patterns)

1. **Explicit phase/state machine** — Reversa: `reconhecimento → escavacao → interpretacao → geracao → revisao`; REA: investigation lifecycle (source retained → derived → linked → delivered). Both have checkpoints and resume.
2. **Atomic writes with fallbacks** — Reversa: `config.toml.tmp` → rename; REA: EvidenceLedger staged import, metadata replacement, revision-conflict refusal.
3. **Human-gated ambiguity** — Reversa: `[DÚVIDA]` markers, questions.md, ambiguity_log.md, hybrid mode requires explicit lists; REA: ResidualUnknown with stable identity, full-state revisions, resolution dispositions (verified requires evidence).
4. **Non-destructive by default** — Reversa: `_writeNew` only creates absent, modified files preserved on update/uninstall; REA: ledger never evicts, retention allowance fixed, sources retained before derived.
5. **Evidence traceability** — Reversa: confidence marks + legacy source citations in every template; REA: semantic evidence identity (content SHA-256, display metadata excluded), immutable ledger with pre-admission envelope.
5. **Configuration as user-owned** — Reversa: `config.user.toml` overrides, config write always denied by hook; REA: limits registry with sources and bounds, invalid launch config is failure not fallback.
6. **Re-run / re-engagement discipline** — Reversa: regression-watch on re-extraction (three greens → archive, red → alert); REA: session record export/import/snapshot, reset owns cleanup, cancellation at last safe point.

---

## Mechanics unique to Reversa (forward/migration specific)

- **Delta-over-legacy forward templates** — requirements/roadmap/actions as deltas citing `_reversa_sdd/` artifacts, confidence inheritance, atomic tasks with `[//]` parallelism.
- **Migration paradigm decision + parity specs** — mandatory metric/window/blocker, paradigm-transition dimension table, Gherkin with traceability headers.
- **Screen Translator (literal/modernized/hybrid)** — deterministic golden capture, deviation log that gates handoff, refusal to describe unseen screen.
- **Reconstructor bottom-up data-first order** — per-task read set, stop after each task, characterization safety net, 🔴 downgrade when refused.
- **Refactor orchestrator + specialists** — proposal-only, seven-verb taxonomy, ROI by impact×cost×risk, confidence tied to safety net.
- **Specs-organization decision gate** — key-by-key merge, atomic write, immutable scout suggestion, disk-conflict heuristic.

---

## Mechanics unique to REA (evidence/runtime specific)

- **Semantic evidence identity** — SHA-256 of semantic content only; display names, local paths, caller spellings excluded; unknown identity from question+domain+scope digest.
- **Immutable ledger with bounded retention** — idempotent `record`, staged atomic `import`, metadata replacement, revision-conflict refusal, retention = V8 heap / 4, refusal never evicts.
- **Runtime observation vs action boundary** — passive observation only unless host effect declared; capture is not a sandbox; debugger close is not target death.
- **Investigation lifecycle** — retain sources before derived; derive then link then deliver; partial-error path; reconstruction verification is `analyst-inference` (not `shipped-artifact`).
- **ResidualUnknown** — stable identity from question+domain+scope; full-state revisions guarded by expected_revision; resolution dispositions (verified requires evidence, withdrawn/out-of-scope do not).
- **Session records** — bundle export/import/snapshot; receipts are pointers; cancellation checked at last safe point before atomic merge; reset owns process and artifact cleanup.
- **Status probes derive from complete facts** — only advertised families; availability derived from complete facts then narrowed; explicit omitted fields.

---

## What our RE agent should take from each

### From Reversa (structure & workflow)
- Phase tracker + per-agent checkpoints + created-files registry + context-overflow save → **engagement record**
- Specs-organization decision gate with atomic write + immutable suggestion + disk-conflict heuristic → **task registry setup**
- Physical stage detection from artifacts (not flags) → **engagement status**
- `[DÚVIDA]` / `questions.md` / `gaps.md` / `ambiguity_log.md` → **owner question protocol**
- Delta-over-legacy templates with confidence inheritance → **reconstruction task spec**
- Parity spec template (metric/window/blocker, paradigm dimensions, Gherkin traceability) → **verification plan**
- Non-destructive writer, manifest-gated uninstall → **artifact generation + cleanup**
- Characterization safety net (Feathers) + green-before/green-after + 🔴 downgrade → **backend method** (already adopted)

### From REA (evidence & runtime discipline)
- Semantic evidence identity (content SHA-256, metadata excluded) → **evidence ledger**
- Four authority levels + coverage vs page exhaustion → **evidence classification**
- Immutable ledger: idempotent record, staged import, revision-conflict refusal, bounded retention → **evidence storage**
- Runtime observation rules (passive only unless host effect declared, cleanup, capture ≠ sandbox) → **isolation gate**
- ResidualUnknown with stable identity, full-state revisions, resolution dispositions → **unknown tracking**
- Session record export/import/snapshot with cancellation at safe point → **engagement portability**
- Status from complete facts, not advertisements → **health reporting**

---

## Conflicts to resolve (owner decisions)

| Conflict | Reversa | REA | Our brief | Decision needed |
|---|---|---|---|---|
| **Build order** | Data-first (DB → domain → units → API) | N/A (no build) | Functionality → Business logic → Data → UI | Pick one; they cannot coexist as defaults |
| **Confidence vs evidence** | Three-color on every statement | Four authority levels + coverage | E0–E3 evidence levels | Use both; don't collapse |
| **Autonomy** | Chat-bound (`CONTINUAR` per step) | No chat assumption (MCP/CLI) | Autonomous with batch policy | Define batch policy with checkpoint granularity |
| **Engagement identity** | `project` name only | No engagement concept | Target/scope/ownership/isolation at top | Define engagement record schema |
| **Parity applicability** | Only on migration re-extraction | Investigation lifecycle (always) | Optional verification phase | Frame parity as conditional on rebuild |
| **Unknown handling** | `[DÚVIDA]` cap of 3, questions.md | ResidualUnknown with stable identity | Evidence-ledger with authority | Merge: questions → ResidualUnknown entries |

---

## Verdict

**Reversa** supplies the **workflow skeleton**: phases, checkpoints, templates, decision gates, forward/migration structure, characterization safety net, non-destructive discipline.

**REA** supplies the **evidence backbone**: semantic identity, immutable ledger, authority classification, runtime isolation rules, unknown tracking, session portability.

**Together they cover the full mechanics surface** our RE agent needs — if we select the right pieces and resolve the conflicts above. The mechanic registers (`03-rea-mechanics/README.md`, `06-reversa-mechanics/README.md`) are the assembly points; the owner decisions (`08-owner-decisions.md`) record the selections.