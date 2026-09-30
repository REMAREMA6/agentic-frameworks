# Testing — TASK-002: Build change `build-orchestrator` (MOBMAS ontology + Orchestrator as Ontology Manager)

You are the tester in a separate session. You did NOT do the building. Your job is to check the work honestly and report PASS/FAIL for each check, with what you actually saw. Do NOT fix anything — the builder fixes, the tester reports.

One note up front: running `tools/ontology-validate.mjs` in this test is a test *of the tool itself* (it was just built). That is not "using the validation tool as your testing instrument" for other work — the architecture rule about the Tester not using the tool governs normal testing *, this* task is testing the tool.

## What the change was supposed to do

Replace the Orchestrator's codify-and-validate layer with the real MOBMAS framework: an ontology at `ontology/` (concepts/relations/constraints + permanent rules), a standalone deterministic validation tool at `tools/ontology-validate.mjs`, the Orchestrator agent rewritten as the Ontology Manager (`~/.config/opencode/agent/orchestrator.md`), and the old `validator.mjs`/`validate_artifact` wiring retired. The contract is the spec deltas in `openspec/changes/build-orchestrator/specs/` — check the work against them.

## Checks

1. **Ontology exists and mirrors the architecture** — `ontology/ontology.yaml` and `ontology/permanent-rules.md` exist at the project root.
   PASS if the YAML parses, has concepts/relations/constraints sections, every relation and constraint names only existing concepts, and the permanent rules in `permanent-rules.md` appear as constraints in `ontology.yaml`.
   FAIL if the file is missing, unparseable, references unknown concepts, or permanent rules are not recorded once and clearly.

2. **Tool exists and passes a good input** — from the project root run:
   `node tools/ontology-validate.mjs --ontology ontology/ontology.yaml --manifest tools/fixtures/good.json`
   PASS if output is `{ "passed": true, ... }` with exit code 0.
   FAIL otherwise (missing file, crash, or reported failures).

3. **Tool fails loudly on bad inputs** — using the builder's fixtures (or your own minimal ones), replay these cases:
   - a manifest referencing a concept not in the ontology → `passed: false`, failure names the concept;
   - a manifest with a relation not declared in the ontology → `passed: false`, failure names the relation;
   - a manifest violating a constraint → `passed: false`, failure names the constraint.
   Also corrupt `ontology.yaml` (or feed the tool a non-YAML file) → the tool aborts with an error and never reports `passed: true`.
   PASS if every case behaves as described.
   FAIL if any case passes when it should fail, or fails without naming the rule/detail, or silently passes on malformed YAML.

4. **Unauthorized writes to ontology/ or openspec/ are rejected** — a manifest touching `ontology/permanent-rules.md` or `openspec/specs/roles-boundaries/spec.md` WITHOUT listing it under `authorized_touches` → `passed: false`, path named.
   PASS if rejected and named. FAIL if accepted.

5. **Orchestrator agent is the Ontology Manager** — read `~/.config/opencode/agent/orchestrator.md`.
   PASS if: the body describes MOBMAS duties (owns ontology + permanent rules, runs the framework cycle on architecture changes, never decides what should exist, never builds/tests/writes tasks, never runs the validation tool); permissions show read/glob/grep/list allowed, write/edit only under `ontology/**`, and bash/task/webfetch/websearch/architecture_*/validate_artifact denied; there is no mention of codifying, codified artifacts, or `validate_artifact`.
   FAIL if any of those is missing or any old "translation/validation layer" language remains.

6. **Old wiring retired, Tester untouched** — grep the repo root and `~/.config/opencode/agent/` + `~/.config/opencode/plugins/` for `validate_artifact`, `validator.mjs`, `.codified`.
   PASS if hits are only in this change's planning files (`openspec/`), the old `validator.mjs` is gone from the repo root, backups of deleted files exist outside the repo, and `~/.config/opencode/agent/software-assurance-agent.md` is unchanged and mentions no validation tool.
   FAIL if active references remain, backups are missing, or the Tester file was edited.

7. **Planning still validates** — from the project root run `openspec validate --all`.
   PASS if all items validate. FAIL if anything fails (this would also mean the builder changed planning files, which was not authorized).

## Decision

- All checks pass → report TESTING PASSED with the evidence you collected.
- Any check fails → report exactly which check failed and what happened (copy the error/refusal/output), and do NOT fix anything yourself.