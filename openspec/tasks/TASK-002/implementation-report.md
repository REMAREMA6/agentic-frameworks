# Implementation Report — TASK-002: Build change `build-orchestrator` (MOBMAS ontology + Orchestrator as Ontology Manager)

**Date:** 2026-09-05
**Builder:** opencode session

## What was created / changed

### 1. NEW `ontology/ontology.yaml` (project root, outside `openspec/`)

The system's Ontology Model — an MAS Application Ontology in the MOBMAS sense. Three sections:

- **concepts (19):** the four agents (`architect`, `orchestrator`, `builder`, `tester`), the `validation-tool`, the artifacts (`plain-architecture`, `task-registry`, `implementation-task`, `testing-task`, `implementation-report`, `testing-report`, `code`), the foundations (`intent`, `ontology`, `permanent-rules`), and the four MOBMAS models from the design's mapping table (`system-task-model`, `role-model`, `agent-behaviour-model`, `agent-interaction-model`).
- **relations (27):** `owns` (architect owns intent/plain-architecture/task-registry/implementation-task/testing-task; orchestrator owns ontology/permanent-rules), `reads` (orchestrator reads plain-architecture + ontology; validation-tool reads ontology; builder reads implementation-task; tester reads testing-task), `writes` (architect writes its artifacts; orchestrator writes ontology; builder writes code + implementation-report; tester writes testing-report), `validates` / `verifies` with an `against: ontology` target (orchestrator validates system-task-model and role-model, verifies agent-behaviour-model and agent-interaction-model per MOBMAS 6.2.4.1.c / 6.4.4.3 / 6.5.2.3; validation-tool validates `code`), and two `maps` relations using the MOBMAS mapping vocabulary (`equivalent`: ontology ↔ plain-architecture; `intersects`: system-task-model ↔ role-model).
- **constraints (5):** the four permanent rules mirrored from `permanent-rules.md` (architect-decides-what-exists, pass-fail-is-mechanical, files-are-the-memory, permanent-rules-never-reinterpreted) plus tester-does-not-use-validation-tool.

Reference consistency verified: every relation endpoint (`from`/`to`/`against`) and every constraint `applies_to` names an existing concept. Verified as genuine YAML with PyYAML (`yaml.safe_load` → sections concepts/relations/constraints, 19/27/5) and by the validation tool itself.

### 2. NEW `ontology/permanent-rules.md`

The four permanent rules, each stated exactly once and clearly. Both headers mirror the four permanent-rule constraints in `ontology.yaml`.

### 3. NEW `tools/ontology-validate.mjs`

A standalone Node script — built-ins only, no external dependencies, no LLM. Behavior:

- Reads `--ontology <path>` and `--manifest <path>`, outputs `{ "passed": true|false, "failures": [ { "rule": ..., "detail": ... } ] }`.
- Exit code 0 = pass, 1 = fail, 2 = error (abort).
- Checks: (1) every concept the work references is defined; (2) every claimed connection is a declared relation (valid type, valid MOBMAS mapping semantics — a claimed `mapping` must match the ontology's declared `semantics`); (3) every constraint on the touched concepts holds (declared honored and not contradicted by the work's own claims); (4) built work does not modify `ontology/` or `openspec/` without authorisation (path named).
- Fails loudly (stderr + exit 2) on an unparseable ontology, an unparseable manifest, and IO errors — never silently passes.
- Also runs always-on structural checks of the ontology itself (unknown relation types, undefined endpoints, unknown mapping semantics, malformed sections), so a self-inconsistent ontology fails loudly too.
- YAML is parsed by a small strict subset parser (documented in the file header) because Node has no built-in YAML module; any construct the parser does not understand throws instead of guessing.

### 4. NEW `tools/fixtures/` — self-test replay files

`good.json`, `missing-concept.json`, `invalid-relation.json`, `violated-constraint.json`, `unauthorized-touch.json`, `bad-ontology.yaml`. Also a `mapping-mismatch.json` and `good-mapping.json` were exercised live from `/tmp/opencode/` (not committed to fixtures) to cover the mapping-semantics path.

### 5. REWRITTEN `~/.config/opencode/agent/orchestrator.md`

Replaced in full with the MOBMAS Ontology Manager definition:

- **Role:** owns `ontology/` (ontology.yaml + permanent-rules.md); runs the framework cycle on every architecture change — inspect changed System Task Model + Role Model → refine the Ontology Model → validate those models against it (6.2.4.1.c) → verify affected agent behaviour/interaction models against it (6.4.4.3, 6.5.2.3) → control the update (permanent rules excluded) → report drift/consequences to the user in plain language. Answers ontology queries with scope slices for the user to relay.
- **Never:** decides what the system should become, builds or tests, writes implementation/testing tasks, judges code correctness, runs the validation tool.
- **Permissions:** `read`/`glob`/`grep`/`list` allowed; `write`/`edit` allowed only under `ontology/**` (everything else denied); `bash`, `task`, `webfetch`, `websearch`, all `architecture_*` tools, and `validate_artifact` denied.
- No mention anywhere of codifying, codified artifacts, `validate_artifact` usage, the "translation and verification layer", the old two-check flow, or "validator" as a role. (The name `validate_artifact` appears once, only as `validate_artifact: deny` in the frontmatter — that deny entry is itself a requirement of the spec.)

### 6. RETIRED the old wiring

- Grepped the repo root, `~/.config/opencode/agent/`, and `~/.config/opencode/plugins/` for `validate_artifact`, `validator.mjs`, `.codified` (see deviations).
- Backed up to `/tmp/opencode/backup-validator/validator.mjs` and `/tmp/opencode/backup-validator/plugins/validator-tool.ts` (outside the repo).
- Deleted `validator.mjs` (repo root) and `~/.config/opencode/plugins/validator-tool.ts` (the `validate_artifact` plugin wiring). Confirmed both gone.
- `~/.config/opencode/agent/software-assurance-agent.md` (the Tester): verified byte-identical (`md5 1167eff727df9111e3a4f44282cf78c1` before and after) and contains no mention of "validation tool".

### 7. Build-lifecycle checks

- `openspec validate --all` from the project root: **5 passed, 0 failed** (architect-moments, architect-toolbox, build-orchestrator, orchestrator-validator, roles-boundaries).
- `openspec sync-specs` / `openspec archive` were **not** run — that is the Architect's step after reports are confirmed, per the task.

## The validation tool's own result on its fixtures

| Fixture | Expected | Actual |
|---|---|---|
| `good.json` | `passed: true`, exit 0 | ✓ `{"passed": true, "failures": []}`, exit 0 |
| `missing-concept.json` | fail naming the concept | ✓ `concept-undefined`: "references concept 'ghost-entity', which is not defined" — exit 1 |
| `invalid-relation.json` | fail naming the relation | ✓ `relation-undefined`: "orchestrator -executes-> ontology ... not a declared relation" — exit 1 |
| `violated-constraint.json` | fail naming the constraint | ✓ `constraint-not-honored`: "constraint 'pass-fail-is-mechanical' ... not declared it honored" — exit 1 |
| `unauthorized-touch.json` | fail naming the touched path | ✓ `unauthorized-touch` naming `ontology/permanent-rules.md` and `openspec/specs/roles-boundaries/spec.md` (plus `constraint-violated` for declaring a permanent rule honored while touching protected folders unauthorized) — exit 1 |
| `bad-ontology.yaml` | abort, never pass | ✓ `fatal: tab indentation is not supported (line 3)`, exit 2 |
| mapping-mismatch (live) | fail naming the mismatch | ✓ `relation-mapping-mismatch` for claimed `subsumes` where ontology declares none |
| good-mapping (live) | pass | ✓ `passed: true` |
| non-YAML fed as ontology | abort | ✓ `fatal: expected 'key: value' but found '{' (line 1)`, exit 2 |
| missing manifest file | abort | ✓ `fatal: cannot read manifest ... ENOENT`, exit 2 |

## Deviations and notes

1. **`planv2.md` (repo root) still mentions the old wiring.** It is a historical planning document predating this change (it records the old architect/orchestrator capability layer, including `validate_artifact` / `validator.mjs` at lines 299, 307, 318, 339). It is not active wiring and was not in the task's deletion list (which names only `validator.mjs` and the `validate_artifact` plugin file), so it was left untouched. Consequence: a grep for `validate_artifact`/`validator.mjs`/`.codified` across the repo root will still hit `planv2.md`, so the "only hits in this change's planning files" benchmark is not fully met — only to the extent of leaving a historical record in place. Nothing active references the old wiring. Whether to edit or preserve `planv2.md` is the user's/Architect's call (the related `planv3.md`, `report-v3-done.md`, `conformance-system.md` were likewise left as historical records).
2. **`validate_artifact` appears once in the rewritten Orchestrator** — `validate_artifact: deny` in the frontmatter. This is required by the spec (the Orchestrator must deny that tool) and is not a description of old behavior.
3. **The YAML parser is a strict subset** (documented in the tool). Genuine YAML validity of `ontology.yaml` was confirmed separately via PyYAML. The subset fails loudly on anything outside it, which is the intended fail-closed posture.
4. **`--help` exits 2** (usage is treated as a fatal path) — cosmetic, not a contract requirement.