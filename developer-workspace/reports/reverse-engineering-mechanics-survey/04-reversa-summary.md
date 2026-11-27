# Reversa Repository — Mechanics Survey Summary

**Scope:** 43 reading records (V-01 through V-43) covering the operating CLI layer, all 18 core role skills, the orchestration references, the documentation scripts, the forward pipeline templates and helpers, the parity templates, and the export/uninstall commands. The survey is read-only, evidence stops at E2.

---

## What Reversa Is (from the code, not the README)

Reversa is a **prompt-driven reverse-engineering and forward-engineering framework** delivered as a collection of Agent Skills (Markdown prompts with front-matter) plus a thin Node.js CLI that installs them, manages state, and runs a few utility commands. The **behaviour lives in the skills**, not in the CLI. The CLI is a dispatcher (`bin/reversa.js`) and an installer (`lib/commands/install.js`, `writer.js`, `policy.js`, `validator.js`, `manifest.js`, `status.js`, `update.js`). The skills are plain Markdown files that an LLM reads and follows; they have no executable code of their own.

The framework defines:
1. **A five-phase Discovery pipeline** (Scout → Archaeologist → Detective → Architect → Writer → Reviewer, plus optional Visor, Data Master, Extract Soul, Reconstructor).
2. **A Forward pipeline** (Requirements → Clarify → Plan → To-Do → Audit? → Quality? → Coding → Add? → Sync?) that builds new features **anchored in the Discovery artifacts**.
3. **A Migration pipeline** (Brief → Paradigm → Topology → Designer → Screen Translator → Inspector) that plans and specifies a paradigm-changing rewrite, with **parity specifications** as the verification contract.
4. **A Reconstructor** that can rebuild from either the original specs or the migration specs, one task at a time, with a mandatory Feathers-style characterization safety net.
5. **A Refactor orchestrator + specialists** that inventories, prioritizes by ROI and routes — never applies — code-quality improvements under a manifest-gated legacy-edit policy.
6. **A documentation site generator** (MkDocs) with skeleton extractor scripts.
7. **State persistence** (`.reversa/state.json`), **specs organization** (`.reversa/config.toml [specs]`), **atomic writes**, **non-destructive file creation**, and a **three-color confidence scale** (🟢/🟡/🔴).

---

## Mechanics Inventory (what we can actually use)

### High transferability — directly reusable in our RE agent

| Mechanism | Source | Why it matters |
|---|---|---|
| **Phase tracker + per-agent checkpoints** | `state-schema.md`, `checkpoint-guide.md`, `step-02-resume.md` | Persistent progress, partial progress markers (`modules_analyzed`/`modules_pending`), overflow save, explicit resume. Our engagement record needs the same. |
| **Specs-organization decision gate** | `step-03-specs-organization.md` | Key-by-key config merge, atomic write, immutable `scout_suggestion`, disk-conflict heuristic, manual reset. Our task registry needs a similar gate. |
| **Physical stage detection from artifacts** | `reversa-resume`, `reversa-forward` | Stage = file existence/checks, not a flag. Our engagement record should derive status from artifacts. |
| **Explicit `[DÚVIDA]` marker** | `reversa-forward`, requirements template | Machine-readable open question. Our testing task should adopt a similar marker. |
| **Fowler refactoring + Feathers characterization net** | `reversa-restructure` | Green-before/green-after, named refactorings, gated diffs, 🔴 downgrade when net refused. This **is** our adopted backend method. |
| **Watch-list semantic regression check** | `step-04-regression-check.md` | Four verification types, three-verdict scale (yellow on ambiguity), append-only history, auto-archive after 3 greens, addendum reconciliation. Our re-engagement mode needs this. |
| **Parity specification + Gherkin templates** | `parity_specs.md`, `parity_test.feature` | Mandatory metric/window/blocker, paradigm-adapted coverage, traceability headers, three scenario types (parity, idempotency, ordering). Our verification plan should use this structure. |
| **Delta-over-legacy forward templates** | Forward body templates | Write as delta, cite legacy artifacts, inherit confidence, atomic tasks with dependencies and parallelism marks, quality checklist that is **not** implementation tests. Our reconstruction tasks should follow this pattern. |
| **Principle stability (retire, don't delete)** | `principles-template.md` | Roman numbering, concrete example, template impact, retirement with reason kept in history. Our architecture principles should work this way. |
| **Manifest-gated uninstall preserving modified files** | `uninstall.js` | Only remove intact files; modified files listed and kept; specs folder asked separately. Our cleanup/rollback should mirror this. |
| **Declarative prerequisite checkers** | `verify-prerequisites.sh/.ps1`, `bind-to-extraction.sh/.ps1` | Skills declare what they need; a helper checks and returns present/absent JSON. Our tasks should declare their read set. |
| **Non-destructive writer (`_writeNew` only creates absent)** | `writer.js`, `install.js` | Never overwrite; existing skills skipped; entry files merge or skip; policy config never overwritten. Our artifact generation should be additive. |
| **Legacy-edit policy: config is user-only, chat ≠ authorization** | `policy.js`, `check-legacy-policy.mjs` | Fail-closed hook; writable territory defined; config write always denied; wrong-typed `allowedPaths` releases unrestricted (bug). Our isolation gate must adopt the same discipline. |

### Medium transferability — useful patterns with caveats

| Mechanism | Source | Caveat |
|---|---|---|
| **Five-phase Discovery pipeline** | `reversa/SKILL.md` | The phase names and order are Reversa-specific; our brief has a different stage model. The **checkpoint-after-each** and **blocking decisions** transfer. |
| **Specs granularity menu (6 options)** | `step-03-specs-organization.md` | User-facing menu; autonomous engagement needs a pre-approved policy. |
| **Screen Translator (literal/modernized/hybrid)** | `reversa-screen-translator` | Migration-specific; the **human gate**, **deterministic golden capture**, **deviation log that blocks handoff**, and **refusal to describe an unseen screen** transfer. |
| **Reconstructor bottom-up data-first order** | `reversa-reconstructor` | **Conflicts with our brief's build order** (Functionality → Business logic → Data → UI). The per-task read set and stop-after-each transfer; the order is an architectural decision. |
| **Three-color confidence (🟢/🟡/🔴)** | Universal in Reversa | Simple but conflates evidence level with certainty. Our E0–E3 evidence levels are more precise; we should keep both. |
| **Documentation skeleton scripts** | `templates/documentation/scripts/` | Explicitly incomplete (“real analysis in TASK-XX”); do not mistake for working analyzers. |
| **Diagram export (Mermaid CLI)** | `export-diagrams.js` | Real utility but specific to Mermaid; our agent may need diagram rendering. |

### Low transferability — Reversa-specific or incomplete

- The **Skill prompt format itself** (our agent is not a skill framework).
- The **Forward feature pipeline** (our agent does not build features).
- The **Migration paradigm-decision flow** (our agent may not change paradigms).
- The **Refactor verb taxonomy** (our agent may not do code-quality work).
- The **MkDocs documentation site** (output only).
- The **CLI dispatcher and installer** (our agent is not a CLI tool).

---

## Evidence Quality in This Survey

- **E2 (code-read, coherent):** The CLI commands (`install.js`, `writer.js`, `policy.js`, `manifest.js`, `uninstall.js`, `export-diagrams.js`, `verify-invocation.py`, `status.js`, `update.js`, `detector.js`), the Bash/PowerShell helpers, the JSON schemas, the template structures.
- **E1 (prompt/doc, model judgement):** All 18 role skills (`.SKILL.md`), the orchestration references (`step-01`…`step-04`, `state-schema`, `checkpoint-guide`), the template bodies (they are prompts for the model to fill), the parity templates.
- **E0 (claim only):** The README's claims about 11 teams, 5-phase pipeline, confidence marks — not verified against the skills.

No code was executed, installed, or copied. The survey is a reading record only.

---

## Conflicts with Our Brief (decisions the owner must make)

1. **Build order:** Reversa's Reconstructor uses **database → domain → leaf units → API → flows** (data-first). Our brief specifies **Functionality → Business logic → Data → UI**. These cannot both be the default. The owner must choose.
2. **Confidence vs evidence levels:** Reversa uses a three-color confidence on every statement. Our brief uses E0–E3 evidence levels for claims. They measure different things; our agent should use both, not collapse them.
3. **Chat-bound pacing:** Reversa's Writer, Reviewer, Reconstructor, Forward orchestrator all assume a supervising user who types `CONTINUAR` after each step. An autonomous engagement needs a batch policy with the same checkpoint granularity.
4. **No engagement identity in state:** `.reversa/state.json` has `project` (a name) but no target path/URL, scope, ownership case, authorization, isolation mode. Our engagement record must have these.
5. **Checkpoint is a claim, not proof:** `completed_at` + file list does not prove the files exist or contain what they claim. Our checkpoints should be validated or labelled self-reported.
6. **Parity presupposes a migration + cutover.** If the engagement is analysis-only, parity is conditional. Our agent should frame it as an optional verification phase.
7. **`[DÚVIDA]` cap of three** is a policy choice. Our agent should make the cap explicit if used.
8. **Golden capture requires an executable oracle.** In static-only engagements, the honest output is a manual validation plan (the Inspector's “no golden files” edge case).

---

## Next Steps for the Owner

1. **Select mechanics** from the High and Medium tables above to adopt in the RE agent.
2. **Resolve the build-order conflict** (data-first vs functionality-first) before the Reconstructor is instantiated.
3. **Define the engagement record schema** incorporating: target/scope/ownership/isolation, phase tracker with artifact-validated checkpoints, evidence-ledger, evidence levels (E0–E3), and the selected mechanics.
4. **Write the first implementation task** for the chosen target, using the delta-over-legacy template pattern, the atomic task table with dependencies, the prerequisite checker, and the characterization safety net.
5. **Run the testing task** against the parity template structure (metric, window, blocker, traceability, three scenario types).