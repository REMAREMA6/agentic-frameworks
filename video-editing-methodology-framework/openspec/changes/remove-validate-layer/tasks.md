## 1. Gate surgery — remove the validate layer (both copies, mirror discipline)

- [x] 1.1 **Remove `decide_validate`.** In `~/.config/opencode/plugins/decision-gate.ts`
  (loaded global copy first), delete the `decide_validate` tool entirely — its
  schema (`decision_id`, `scope`, `scope_spec`, `goal`, `reason`, `informed_by`,
  `domain_consulted`, `stage`, `record_path`) and its handler (record write with
  `declared_at`, structural + referential checks, `approved` transition). Per the
  owner ruling 2026-09-24: only declare remains; **from declaring to acting
  directly, from acting to judges**.
- [x] 1.2 **`decide_declare` absorbs the declaration.** Extend `decide_declare` to
  take the full declaration payload (decision_id, scope, scope_spec, goal, reason,
  informed_by, domain_consulted, record_path): it writes the decision record JSON
  with `declared_at` set at declare time (moving the record write out of
  `decide_validate`), enforces the **structural completeness** check only (fields
  present, non-empty; no referential/brain resolution), and transitions the phase
  to `acting` in the same call. The gate has no separate `approved` state.
- [x] 1.3 **Drop the `approved` phase from the state machine.** The decision track
  phases become `idle → decision_declared → acting → evaluating → closed → idle` —
  declare moves straight to acting. `decide_amend`'s structural shape check is
  retained (decision_id matches, non-empty; phase stays acting); update its wording
  from "PDP shape check" to "structural shape check".
- [x] 1.4 **Keep every other decision tool behavior identical.** Scope enforcement,
  work log, `decide_compare`, `decide_close` (opens evaluation, blocks edit-capable
  calls), `decide_cycle` (judges, user ruling) — no behavior change. Chore track
  100% untouched.
- [x] 1.5 **Mirror sync + checks.** Copy to the repo mirror
  `plugins/decision-gate.ts`, re-insert the 7-line MIRROR header after line 3,
  verify `diff` shows only the header, `node --check` both copies. Grep:
  `decide_validate` 0 remaining, `approved` phase references 0 in the state machine.

## 2. Agent and skill text (both mirrors, process-only)

- [x] 2.1 Update `.opencode/agent/video-editing-agent.md` (+
  `~/.config/opencode/agent/`, byte-identical): the two-job flow — Job 1 gather the
  whole package (probe media, collect skill/procedures/materials); Job 2 hand the
  package to the decision sub-agent ("this is the skill, what the owner said, the
  videos/sounds/analysis — what is your decision?") and execute the returned
  methodology; where the sub-agent requests more probing/analysis, provide and
  re-present until complete. The agent SHALL NOT derive craft judgment or
  methodology itself. Declare-before-acting wording updated: declaration moves
  directly to acting, no approval checkpoint.
- [x] 2.2 Update `.opencode/agent/decision-subagent.md` (+ global mirror,
  byte-identical): methodology-decider role — receives the whole package, decides
  the methodology (what to change, where, how much, when to stop), may request more
  probing/analysis (loop), returns short decision documents in plain words with
  citable brain elements for the acting agent's `informed_by`; "not enough
  information" rather than guess. Non-edit-capable artifact-writer stays (edit:
  deny, write: allow thinking artifacts, `artifact_writer: true` marker in
  description).
- [x] 2.3 Update the three judge files if their wording references validation —
  verify only; if the reference check is not in the judge files no edit is needed.
  Judges evaluate post-work against the decision record, work log, and work report
  — unchanged.
- [x] 2.4 Update `.opencode/skills/video-editing/SKILL.md` (methodology framework):
  the enforced-lifecycle step becomes gather → consult → declare decision
  sub-agent → act → judges → closed; no `approved` step, no validate mention
  (the consult-before-declare order follows the delta spec — see report flag).
- [x] 2.5 Update `openspec/working-procedures/decision-subagent.md`: purge
  validate/approved/PDP references; declare-then-consult flow per the owner ruling
  (lifecycle line corrected to gather → consult → declare → act → judges → closed
  per the delta spec — see report flag).

## 3. Runbook and demo alignment

- [x] 3.1 Update `openspec/tasks/TASK-030/chore-demo.md`: the dec-001 section drops
  the `decide_validate` call; the flow reads declare (writes record, moves to
  acting) → summon decision sub-agent → act → judges. **Note:** the recorded demo
  artifacts dec-001/chore-001 were produced under the old lifecycle and remain
  valid historical records — do not rewrite their record JSONs.
- [ ] 3.2 Re-run the runbook through the new lifecycle in a fixture session to
  prove declare → acting with no approval step, sub-agent methodology decision,
  acting, judges' evaluation — record the verification in the implementation report.

## 4. Verification

- [x] 4.1 `openspec validate --all` passes (10/10, all changes valid incl. this one).
       Run: 11/11 PASS (11 items incl. the registry change).
- [ ] 4.2 End-to-end: in a fixture session, (a) declare writes the record and moves
  straight to acting with no `decide_validate` and no `approved` phase; (b) the
  decision sub-agent decides the methodology from the handed package, request-more
  loop works; (c) acting inside scope passes conformance, out-of-scope work is
  flagged and routes via `decide_amend` or raise; (d) undeclared edit-capable calls
  are still refused; (e) `decide_close` opens evaluation, three judges evaluate,
  both PASS and disagreement/user-ruling paths work; (f) chore track still closes
  judged-pass with no mental model (chore-001 discipline intact).
- [ ] 4.3 All reports present (implementation + testing) for this change; mirror
  parity verified for every edited file (`diff` = MIRROR header only where
  applicable); grep sweep: no `decide_validate` / `approved` / "PDP" references
  left in gate, agents, skill, working procedure, or runbook (historical demo
  records excepted).