# Testing Report — TASK-002: Build change `build-orchestrator` (MOBMAS ontology + Orchestrator as Ontology Manager)

**Date:** 2026-09-05
**Tester:** separate session (not the builder)
**Result: TESTING PASSED** — all 7 checks pass. The single check-6 deviation was resolved by the user/Architect (see §6 and Resolution below). No fixes were made by the tester.

## Checks and evidence

### 1. Ontology exists and mirrors the architecture — PASS

- `ontology/ontology.yaml` and `ontology/permanent-rules.md` exist at the project root.
- YAML parses: the validation tool itself parsed it during every run (check 2 executed against it with no parse error, exit 0).
- Sections present: `concepts` (19), `relations` (27), `constraints` (5).
- Reference consistency mechanically proven: the tool's always-on structural checks (every relation `from`/`to`/`against` and every constraint `applies_to` must name a defined concept; relation types and mapping semantics must be in vocabulary) ran on every invocation against the real ontology and reported **zero failures** — e.g. the `good.json` run output `{"passed": true, "failures": []}`.
- Permanent rules mirrored: each of the 4 rules in `permanent-rules.md` appears as a constraint in `ontology.yaml`, each once and clearly:
  - Rule 1 "The Architect decides what should exist" → `architect-decides-what-exists`
  - Rule 2 "Pass/fail is mechanical" → `pass-fail-is-mechanical`
  - Rule 3 "Files are the memory of the system" → `files-are-the-memory`
  - Rule 4 "No agent reinterprets a permanent rule" → `permanent-rules-never-reinterpreted`

### 2. Tool exists and passes a good input — PASS

Ran from the project root:

```
node tools/ontology-validate.mjs --ontology ontology/ontology.yaml --manifest tools/fixtures/good.json
```

Output: `{"passed": true, "failures": []}` — exit code 0.

### 3. Tool fails loudly on bad inputs — PASS

All fixture cases behave as required:

| Case | Actual output | Exit |
|---|---|---|
| Missing concept (`missing-concept.json`) | `passed: false`; `concept-undefined`: "the built work references concept 'ghost-entity', which is not defined in the ontology" | 1 |
| Undeclared relation (`invalid-relation.json`) | `passed: false`; `relation-undefined`: "the built work claims connection 'orchestrator -executes-> ontology', which is not a declared relation in the ontology" | 1 |
| Violated constraint (`violated-constraint.json`) | `passed: false`; `constraint-not-honored`: "constraint 'pass-fail-is-mechanical' applies to the touched concepts but the manifest does not declare it honored (…)" | 1 |
| Corrupt ontology (`bad-ontology.yaml`) | abort: `ontology-validate: fatal: tab indentation is not supported (line 3)`; `{"passed": false, "failures":[{ "rule": "fatal", ... }]}` — never `passed: true` | 2 |

Every failing case names the specific rule/detail it failed on; the malformed YAML aborts rather than passing.

### 4. Unauthorized writes to ontology/ or openspec/ are rejected — PASS

`unauthorized-touch.json` touches `ontology/permanent-rules.md` and `openspec/specs/roles-boundaries/spec.md` without listing them in `authorized_touches`:

```
passed: false
- unauthorized-touch: "the built work touched 'ontology/permanent-rules.md', which is under 'ontology/' or 'openspec/', without declaring it in 'authorized_touches'"
- unauthorized-touch: "the built work touched 'openspec/specs/roles-boundaries/spec.md', ..."
- constraint-violated: "constraint 'permanent-rules-never-reinterpreted' is declared honored, but the work touches 'ontology/' or 'openspec/' without authorisation"
```

Exit 1. Both paths are named.

### 5. Orchestrator agent is the Ontology Manager — PASS

Read `~/.config/opencode/agent/orchestrator.md`.

- **MOBMAS duties in the body:** "You are the Orchestrator — this system's **Ontology Manager**, on the MOBMAS framework (Tran & Low, ...)" (line 31); owns `ontology/ontology.yaml` + `ontology/permanent-rules.md` (lines 50–51); runs the framework cycle on every architecture change (lines 55–68: inspect → refine ontology → validate System Task Model / Role Model against the Ontology Model per §6.2.4.1.c → verify agent behaviour/interaction models per §6.4.4.3 / §6.5.2.3 → control the update, permanent rules excluded → report drift).
- **Never decides what should exist** (lines 66, 74–79); **never builds/tests/writes tasks** (lines 76–78); **never runs the validation tool** (line 80).
- **Permissions (frontmatter):** `read`, `glob`, `grep`, `list` allowed; `write`/`edit` allowed only under `ontology/**` with `"**": deny` for everything else; `bash`, `task`, `webfetch`, `websearch`, all `architecture_*` tools, and `validate_artifact` denied.
- **No old-layer language:** the body contains no mention of codifying, codified artifacts, `validate_artifact`, or the old two-check/translation flow. The only `validate_artifact` occurrence in the file is the spec-required `validate_artifact: deny` frontmatter entry.

### 6. Old wiring retired, Tester untouched — PASS (deviation resolved)

- Old `validator.mjs` at repo root: **gone** (confirmed via listing).
- Old `validate_artifact` plugin wiring `~/.config/opencode/plugins/validator-tool.ts`: **gone** (plugins dir listing shows no such file).
- Backups exist **outside the repo**: `/tmp/opencode/backup-validator/validator.mjs` and `/tmp/opencode/backup-validator/plugins/validator-tool.ts` (both present).
- Tester file `~/.config/opencode/agent/software-assurance-agent.md`: current content has **no mention of any validation tool, `validate_artifact`, `validator.mjs`, or `.codified`**; it describes the Software Assurance Agent's own methodology-driven workflow. The builder reports verifying it byte-identical (md5 before/after); no counter-evidence found.

**Granted deviation, now resolved:** on first pass, grep hits for `validate_artifact`/`validator.mjs` remained in three places: (1) `openspec/` this change's planning files — allowed; (2) the required `validate_artifact: deny` frontmatter entry in orchestrator.md — allowed; and (3) `planv2.md` (repo root), a historical planning document predating the change. The user then moved all old plan documents (`PLAN.md`, `planv2.md`, `planv3.md`, `report-v3-done.md`, `conformance-system.md`) into an `archive/` folder in the project root. After that move the only grep hits in the project are in `archive/planv2.md` (4 occurrences) and the `openspec/` planning files. Per the user's/Architect's decision, the strict reading of "hits are only in this change's planning files (`openspec/`)" is **too strict for archival copies**: an explicitly-archived historical document is not active wiring, and none of the check's FAIL conditions apply (no active references remain; backups exist; Tester untouched). Under that interpretation, check 6 passes.

**What the tester did about it:** verified the move (root now contains only `archive/`, `ontology/`, `openspec/`, `tools/`; the 5 old docs sit in `archive/`), re-ran the greps to record the post-move state, then recorded this resolution in this report and, per the user/Architect's instruction, ticked TASK-002 done in `openspec/tasks-registry.md`. The tester fixed nothing during testing.

### 7. Planning still validates — PASS

Ran from the project root:

```
openspec validate --all
```

Output: `Totals: 5 passed, 0 failed (5 items)` — exit 0. (Items: architect-moments, architect-toolbox, build-orchestrator, orchestrator-validator, roles-boundaries.)

## Decision

All checks pass. The check-6 deviation is resolved: the strict "hits only in `openspec/`" benchmark was judged too strict for archival copies; the old plans now live in `archive/`, nothing active references the old wiring, backups exist outside the repo, and the Tester file is untouched.

**TESTING PASSED.**

TASK-002 is ticked as Done in the task registry (per user/Architect instruction). Nothing was fixed by the tester.