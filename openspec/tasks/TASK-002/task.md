# TASK-002 — Build change `build-orchestrator` (MOBMAS ontology + Orchestrator as Ontology Manager)

## Why

The Orchestrator is currently a codify-and-validate translator: it makes "codified copies" of the Architect's writing and checks them against codified rules, using judgment plus a checker tool. That layer is being replaced by the real MOBMAS framework (Tran & Low 2008), whose core idea is one central **ontology** — a file that is the formal, structured record of the system: what parts exist, how they connect, what rules apply. Everything else gets checked against that file, mechanically. Full motivation and design live in `openspec/changes/build-orchestrator/` (proposal.md, design.md, specs/); read them before building. The spec files in that change are the contract — the code, agent files, and ontology must satisfy them.

In plain words, the outcome is:

- **The Orchestrator becomes the Ontology Manager.** Its only job is keeping `ontology/` correct and never stale. No translating, no judging. It owns the permanent rules — the few rules that never change.
- **A validation tool** (`tools/ontology-validate.mjs`) — a plain, dumb script. Its whole job is reading the ontology and mechanically checking built work against it: does the work refer to concepts that exist? Are the connections legal relations? Are the constraints respected? Pass/fail with the reason named. No AI.
- **The Builder** runs that tool after building. **The Tester** never runs it. **The Tester's agent file is untouched.**

## What to change

Create the ontology and tool, rewrite the Orchestrator agent, retire the old wiring. Files:

### 1. NEW `ontology/ontology.yaml` (project root, outside `openspec/`)

The system's Ontology Model — an MAS Application Ontology in the MOBMAS sense (spec `ontology`, design decision 2). Structured YAML with three sections:

- **concepts** — the parts that exist, mirroring the current plain architecture. At minimum: the four agents (`architect`, `orchestrator`, `builder`, `tester`), the `validation-tool`, the artifacts (plain architecture, task registry, implementation/testing tasks, implementation/testing reports), `intent` (the Architect's should-exist authority), `ontology` (itself), and `permanent-rules`.
- **relations** — connections between concepts with MOBMAS mapping vocabulary (`equivalent`, `subsumes`, `intersects` where relevant). At minimum: `owns` (who owns what — e.g. architect owns intent and plain architecture; orchestrator owns ontology and permanent rules), `reads`/`writes` (who may touch what — orchestrator reads+writes ontology, validation-tool reads ontology, builder reads task/writes code+report, tester reads testing task/report), `verifies`/`validates` (validation-tool validates built work against ontology; orchestrator validates models against ontology).
- **constraints** — the rules that survive this change: only the Architect decides what should exist; pass/fail is mechanical, never LLM judgment; files are the memory of the system; the Tester does not use the validation tool; no agent reinterprets a permanent rule.

Every relation and constraint must name only concepts that exist in `concepts`. Mirror the plain architecture — do NOT add, drop, or re-categorize content.

### 2. NEW `ontology/permanent-rules.md`

Each permanent rule stated exactly once, clearly. At minimum (they must match the constraints in `ontology.yaml`):

1. Only the Architect decides what should exist.
2. Pass/fail decisions about built work are mechanical — a plain script, never LLM judgment.
3. Files are the memory of the system — architecture, ontology, tasks, reports, and validation results live in files.
4. No agent, including the Orchestrator, changes, weakens, or reinterprets a permanent rule.

### 3. NEW `tools/ontology-validate.mjs`

A standalone Node script — Node built-ins only, no external dependencies, no LLM. It belongs to no agent. Behavior:

- Reads the ontology at `--ontology <path>` and a work manifest at `--manifest <path>` (the Builder writes the manifest describing built work — see the manifest example below).
- Mechanically checks, against the ontology:
  1. every concept the work references is defined in the ontology;
  2. every claimed connection is a declared relation (valid type, valid mapping semantics);
  3. every constraint on the touched concepts holds;
  4. built work does not modify `ontology/` or `openspec/` without authorisation (the manifest lists touched paths and any authorized touches; an unauthorized path under those folders → fail, path named).
- Output: `{ "passed": true|false, "failures": [ { "rule": ..., "detail": ... } ] }` on stdout. Exit code 0 on pass, non-zero on fail.
- If `ontology.yaml` is malformed/unparseable → abort with a clear error, never pass.

Example manifest shape (your choice, but it must support these checks):
```json
{
  "concepts": ["orchestrator", "ontology", "validation-tool"],
  "relations": [{"from": "orchestrator", "to": "ontology", "type": "owns"}],
  "touched": ["tools/ontology-validate.mjs"],
  "authorized_touches": ["ontology/ontology.yaml", "ontology/permanent-rules.md", "tools/ontology-validate.mjs"]
}
```

Self-test with fixtures before you finish: a known-good manifest → `passed: true`; a missing-concept manifest → fail naming the concept; an invalid-relation manifest → fail naming the relation; a violated-constraint manifest → fail naming the constraint; a malformed `ontology.yaml` → abort with an error. Keep these fixtures in `tools/fixtures/` so the tester can replay them.

### 4. REWRITE `~/.config/opencode/agent/orchestrator.md`

Replace the whole file with the Ontology Manager on MOBMAS (spec `roles-boundaries` added requirement — "The Orchestrator is the Ontology Manager and runs on MOBMAS"):

- **Role text:** owns the ontology and the permanent rules; on every architecture change runs the MOBMAS cycle: inspect the changed architecture (System Task Model + Role Model) → refine the Ontology Model → validate those models against it (MOBMAS 6.2.4.1.c) → verify the affected agent behaviour/interaction models against it (6.4.4.3, 6.5.2.3) → control the update, permanent rules excluded → report drift or consequences to the user in plain language. It answers ontology-related queries with scope slices for the user to relay. It never decides what the system should become, never builds/tests, never writes tasks, never decides if code is correct, and never runs the validation tool.
- **Permissions (frontmatter):** `read`/`glob`/`grep`/`list` allowed; `write`/`edit` allowed ONLY under `ontology/**` (folder-level rule, everything else denied); `bash`, `task`, `webfetch`, `websearch`, all `architecture_*` tools, and `validate_artifact` denied.
- **Text cleanup:** remove every reference to codifying, codified artifacts, `validate_artifact`, "translation and verification layer", and the old two-check flow. It is not the "validator".

### 5. RETIRE the old wiring (after grep, with backups)

1. Grep the repo root and `~/.config/opencode/agent/` + `~/.config/opencode/plugins/` for `validate_artifact`, `validator.mjs`, and `.codified`. Expect matches only in the old Orchestrator definition (which you are rewriting/deleting) and this change's planning files (`openspec/`).
2. Back up, outside the repo, anything you delete (e.g. `/tmp/opencode/backup-validator/` holding the old `validator.mjs` and the `validate_artifact` plugin file) until the change is confirmed archived.
3. Delete `validator.mjs` at the repo root and the `validate_artifact` tool wiring/plugin file that nothing active references.
4. Do NOT touch `~/.config/opencode/agent/software-assurance-agent.md` (the Tester) — verify it is unchanged and mentions no validation tool.

### 6. During and after building

- Run `openspec validate --all` from the project root — it must pass (it validates planning files; you should not have changed them, only read them).
- In your plain implementation report (write it at `openspec/tasks/TASK-002/implementation-report.md`), state what you created/changed, the validation tool's own result on your fixtures, and any deviation from this task.
- The spec sync/archive step (retiring `orchestrator-validator`, landing the new specs) is the Architect's job after reports are confirmed — do NOT run `openspec sync-specs` or `openspec archive` yourself.

## Benchmarks — how the user will know this worked

- When the user opens `ontology/ontology.yaml` and `ontology/permanent-rules.md`, the ontology mirrors the architecture (four agents, validation tool, artifacts, permanent rules) in concepts/relations/constraints, and the YAML parses.
- When the user runs `node tools/ontology-validate.mjs --ontology ontology/ontology.yaml --manifest tools/fixtures/good.json` → `passed: true`, exit 0.
- When the user runs it on the bad fixtures → `passed: false` with the rule and detail named for each (missing concept, invalid relation, violated constraint), non-zero exit.
- When the user feeds it a malformed `ontology.yaml` → it aborts with an error; it never passes.
- When a fresh Orchestrator session starts, its definition describes the MOBMAS Ontology Manager duties, never mentions codifying or `validate_artifact`, and its permissions show: read/glob/grep/list allowed; write/edit only under `ontology/**`; bash/task/web/architecture_*/validate_artifact denied.
- When the user greps repo + agent config for `validate_artifact` / `validator.mjs` / `.codified`, the only hits are in this change's planning files (backed-up old files live outside the repo).
- `openspec validate --all` passes.
- `~/.config/opencode/agent/software-assurance-agent.md` is byte-identical to before (no validation-tool mention added).