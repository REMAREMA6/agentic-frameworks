# TASK-031 — File 2 of 2 — REMOVE THE VALIDATE LAYER: testing task (for the tester)

This is the **tester's task**. A separate agent session — you did NOT build this
work and you have not seen the implementer's session. Your job is to verify the
finished work from scratch: read the task files, the reports, and the actual
state on disk, run your own independent checks, and record your verdict.

## What was built (verify this, don't trust it)

The REMOVE THE VALIDATE LAYER change (`openspec/changes/remove-validate-layer/`
— proposal, design, tasks, 3 delta specs; `openspec validate --all` 11/11 PASS):

1. **Gate surgery** — `decide_validate` removed from both gate copies;
   `decide_declare` absorbs the full declaration record (writes it with
   `declared_at`, structural completeness check only) and moves the phase
   straight to `acting`; the state machine has no `approved` phase.
2. **Agent/skill text** — the video-editing agent's two-job flow (gather the
   whole package, then hand it over and execute the returned methodology), the
   decision sub-agent's methodology-decider role with the request-more loop,
   the skill lifecycle step without approve/validate.
3. **Working procedure + runbook** — `openspec/working-procedures/
   decision-subagent.md` purged of validate/approved/PDP references;
   `openspec/tasks/TASK-030/chore-demo.md` dec-001 section drops the
   `decide_validate` call (historical dec-001/chore-001 records untouched).

Read first: `openspec/tasks/TASK-031/task.md`, the change's proposal/design/
tasks/3 delta specs, and `openspec/tasks/TASK-031/implementation-report.md`.
Then verify **independently** — do not take the report's word.

## Checks

### A. Gate surgery
1. `decide_validate` is gone from `~/.config/opencode/plugins/decision-gate.ts`
   AND the repo mirror `plugins/decision-gate.ts` (`rg "decide_validate"` = 0 in
   both files, tool registrations and definitions).
2. `decide_declare` takes the full declaration payload (decision_id, scope,
   scope_spec, goal, reason, informed_by, domain_consulted, record_path), writes
   the record JSON with `declared_at`, enforces structural completeness only
   (fields present, non-empty), and transitions the phase to `acting` in the
   same call.
3. The state machine has no `approved` phase; the decision track reads
   `idle → decision_declared → acting → evaluating → closed → idle`.
4. `decide_amend` keeps its structural shape check (decision_id matches,
   non-empty; phase stays acting) and its wording says "structural shape check",
   not "PDP shape check".
5. Every other decision tool is behaviorally identical: scope enforcement, work
   log, `decide_compare`, `decide_close`, `decide_cycle`, three judges. The
   chore track is untouched (no chore tool/schema/phase changed).
6. Mirror parity: the global gate and the repo mirror are byte-identical apart
   from the 7-line MIRROR header (`diff` both ways); `node --check` passes both.

### B. Agent and skill text
7. `.opencode/agent/video-editing-agent.md` has the two-job flow — Job 1 gather
   the whole package, Job 2 hand the package to the decision sub-agent and
   execute the returned methodology, provide-and-re-present when the sub-agent
   requests more analysis; declare-before-acting wording has no approval
   checkpoint. Byte-identical with `~/.config/opencode/agent/`.
8. `.opencode/agent/decision-subagent.md` has the methodology-decider role:
   receives the whole package, decides the methodology, may request more
   probing/analysis, returns short plain-word decision documents with citable
   brain elements for `informed_by`, "not enough information" rather than
   guess. Non-edit-capable artifact-writer profile is intact (edit: deny,
   write: allow thinking artifacts, `artifact_writer: true` in description).
   Byte-identical with `~/.config/opencode/agent/`.
9. The three judge files carry no wording that references the validate layer
   (or, if they did, it is purged) — judges evaluate post-work against the
   decision record, work log, and work report.
10. `.opencode/skills/video-editing/SKILL.md` lifecycle step reads gather →
    consult decision sub-agent → declare → act → judges → closed; no `approved`
    step, no `decide_validate` mention (the mechanical `tools/validate` script
    is a separate, unrelated edit-plan checker — its presence is fine).
11. `openspec/working-procedures/decision-subagent.md` has no
    validate/approved/PDP references.
12. `openspec/tasks/TASK-030/chore-demo.md` dec-001 section drops the
    `decide_validate` call; the recorded demo artifacts (dec-001/chore-001
    record JSONs) were NOT rewritten.

### C. Behavioral proof (fixture session — never a real consumer workspace)
13. A fixture declaration writes the decision record and moves straight to
    `acting` — no `decide_validate` is called and no `approved` phase appears.
14. The decision sub-agent decides the methodology from the whole handed
    package; the request-more loop works (the agent provides and re-presents).
15. Acting inside the declared scope passes conformance; out-of-scope work is
    flagged and routes via `decide_amend` or raise — never silently accepted.
16. An undeclared edit-capable call is still refused at the tool boundary.
17. Citation integrity is verified post-work: an unresolvable citation fails
    the traceability judge (verify the judge path exists and reads the
    decision record/work log/work report; you are not required to fabricate a
    live disagreement).
18. The chore track still operates: a chore declares, works, closes, and the
    three judges pass it with no mental model (verify from the CHANGE + gate
    code + any existing chore record; do not break a real workspace).
19. `openspec validate --all` passes in the framework repo (11/11).
20. Grep sweep across the gate, agents, skill, working procedure, runbook: no
    `decide_validate`, no `approved` phase wording, no "PDP" (historical demo
    records excepted).

## Verdict

For each check record PASS/FAIL with your executed evidence (what you read, ran,
and found). If any check fails, the work is not done — say exactly what is
missing or wrong. Write your verdict to
`openspec/tasks/TASK-031/testing-report.md`.