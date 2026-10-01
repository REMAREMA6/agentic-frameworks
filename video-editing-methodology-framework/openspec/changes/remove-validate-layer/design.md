## Context

See `proposal.md` — Why. The decision gate (`~/.config/opencode/plugins/decision-gate.ts`
+ repo mirror `plugins/decision-gate.ts`, parity = header only) currently enforces a
lifecycle `idle → decision_declared → approved → acting → (evaluating) → closed →
idle`. `decide_declare` claims the decision id; `decide_validate` (the PDP) then
writes the decision record JSON with `declared_at`, checks structural completeness
(decision_id, scope, goal, reason, informed_by, domain_consulted, scope_spec),
referential validity (informed_by resolves to real brain entries, domain-consulted
evidence present), and flips the phase to `approved`; acting then begins. The live
chore-demo proved the sound parts of this machinery (declared scope + work log +
judges), and the owner's architecture now offloads ALL methodology thinking to the
decision sub-agent — so the pre-act referential check validates nothing the agent
itself decided. Owner ruling (2026-09-24): remove the validate layer; keep declare;
declare → acting directly; acting → judges.

## Goals / Non-Goals

**Goals:**
- Remove the `decide_validate` tool and the `approved` phase from the gate, both copies.
- `decide_declare` becomes the single pre-act checkpoint: it accepts the full
  declaration record, writes it with `declared_at`, and moves the phase to `acting`.
- Keep every other piece of the decision track working exactly as it does now:
  scope enforcement, work log, `decide_amend`, `decide_compare`, `decide_close`,
  `decide_cycle`, and the three judges.
- Keep the chore track 100% untouched (it never had a validate layer).
- Keep the first-job/second-job shape of the video agent and the methodology-decider
  role of the decision sub-agent aligned with the existing artifact-writer
  architecture (no new mechanism).

**Non-Goals:**
- No change to the judges' evaluation (mental-model-based, three verdicts, user
  ruling on disagreement).
- No change to the CBR error path or the case bank.
- No change to `decide_amend`'s structural shape check — the amendment shape check
  is mechanical (decision_id matches, non-empty) and is NOT the validate layer.
- No behavior change to the chore machine.

## Decisions

**D1 — Remove `decide_validate` entirely; `decide_declare` absorbs its record write.**
`decide_declare` gains the full record payload (decision_id, scope, scope_spec, goal,
reason, informed_by[], domain_consulted, record_path), writes the record JSON with
`declared_at` set at declare time, and transitions the phase to `acting` in the same
call. The gate then has no separate approval state. Rationale: the owner's flow has
exactly one pre-act checkpoint — declaring "what he's going to do based on
procedures and materials". Alternatives considered: keeping `decide_validate` as a
hollow no-op (rejected — a dead tool invites confusion), or moving validation into
`decide_declare` (rejected — the referential check is gone by design; see D2).

**D2 — Drop referential validation from the gate; the judges own citation integrity.**
The pre-act check that `informed_by` resolves to real brain entries and
`domain_consulted` is present moves OUT of the gate. `decide_declare` records the
fields exactly as the decision document returns them; the traceability judge
verifies them post-work. Rationale: this is the honest trade-off of removing the
validate layer — errors move from pre-work to post-work, and the judge + case bank
are the recovery path. The structural completeness check (fields present, non-empty)
STAYS at declare so the record is always judge-usable.

**D3 — Both gate copies, same edit, mirror discipline.**
Edit the global `~/.config/opencode/plugins/decision-gate.ts` first, copy to the repo
mirror, re-insert the 7-line MIRROR header after line 3, verify `diff` shows only the
header, `node --check` both copies. Rationale: established sync discipline from every
previous gate change (gate enabler, session_id fix).

**D4 — Agent/skill/wiring updates in one pass.**
`.opencode/agent/video-editing-agent.md` (+ mirror): two-job flow — Job 1 gather the
whole package, Job 2 hand the package and execute the returned methodology; declare
writes the record with no approval step. `.opencode/agent/decision-subagent.md`
(+ mirror): methodology-decider wording + may-request-more-analysis loop.
`.opencode/skills/video-editing/SKILL.md`: process-only lifecycle step update
(gather → declare → consult sub-agent → act → judges; no approve).
`openspec/working-procedures/decision-subagent.md`: purge validate/approved
references. `openspec/tasks/TASK-030/chore-demo.md`: dec-001 section drops the
validate call (declare → sub-agent → act → judges). Rationale: the runbook is the
thing the demo re-runs; it must exercise the new lifecycle.

**D5 — `decide_amend` keeps its structural shape check; wording only.**
The spec and tool descriptions stop saying "re-approved by the same PDP shape check"
and say "re-checked by the same structural shape check". No behavioral change to the
tool. Rationale: the shape check on an amendment is a mechanical sanity check
(decision_id matches, non-empty), not a methodology validation.

## Risks / Trade-offs

- **Citation errors now surface post-work, not pre-work** → the traceability judge
  already catches them (proven live: dec-001 traceability FAIL), and the failure
  class becomes a case-bank entry; the CBR path (research → lookup → raise) applies.
- **A regression in `decide_declare`'s record write could break judge-ability** →
  the structural completeness check stays at declare; mirror parity + `node --check`
  + `openspec validate --all` gate the change.
- **Stale docs referencing `approved`/PDP linger** → swept in D4 (specs, working
  procedure, runbook) and the delta specs; `openspec validate --all` 10/10 holds.
- **Demo artifacts dec-001/chore-001 were produced under the old lifecycle** → they
  remain valid historical records; the chore-demo re-run (check 19 re-verify) uses
  the new lifecycle.

## Migration Plan

1. Edit gate (global) → mirror → parity (D3). `node --check` both.
2. `decide_declare` signature + record write + acting transition (D1); remove
   `decide_validate` tool + `approved` phase (D1/D3).
3. Update agent files, skill, working procedure, runbook (D4).
4. Update delta specs → main specs on sync; registry entry added; `openspec validate
   --all` 10/10.
5. Rollback if needed: revert the single gate file (both copies) and the agent/skill
   text edits — the change is purely additive-removal in one plugin file plus prose.

## Open Questions

None that would change the specs, approach, or tasks. The ordering nuance (declare
then consult the sub-agent, per the owner's flow) is captured in the specs and the
runbook rewrite.