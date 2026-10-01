# TASK-031 — File 2 of 2 — REMOVE THE VALIDATE LAYER: implementation task (for the Builder)

This is the **Builder's task** for the REMOVE THE VALIDATE LAYER work (change
`openspec/changes/remove-validate-layer/` — proposal, design, tasks, 3 delta
specs; `openspec validate --all` 11/11 PASS). File 1 is the registry entry —
this is your plain-language job description.

Read the change's proposal, design, and the three delta spec files first — they
are the law. The specs are the contract; where this file and the specs disagree,
the specs win and you flag it.

## What to build

### 1. Gate surgery — remove the validate layer (both copies, mirror discipline)

In `~/.config/opencode/plugins/decision-gate.ts` (loaded global copy **first**,
then the repo mirror `plugins/decision-gate.ts`):

- **Delete the `decide_validate` tool entirely** — its schema (decision_id,
  scope, scope_spec, goal, reason, informed_by, domain_consulted, stage,
  record_path) and its handler (record write with `declared_at`, structural +
  referential checks, `approved` transition). Per the owner ruling: **only
  declare remains — from declaring to acting directly, from acting to judges**.
- **`decide_declare` absorbs the declaration.** Extend it to take the full
  declaration payload (decision_id, scope, scope_spec, goal, reason,
  informed_by, domain_consulted, record_path): it writes the decision record
  JSON with `declared_at` set at declare time, enforces the **structural
  completeness** check only (fields present, non-empty; no referential/brain
  resolution), and transitions the phase to `acting` in the same call.
- **Drop the `approved` phase from the state machine.** The decision track
  phases become `idle → decision_declared → acting → evaluating → closed →
  idle`.
- **`decide_amend` keeps its structural shape check** (decision_id matches,
  non-empty; phase stays acting). Update its wording from "PDP shape check" to
  "structural shape check". No behavioral change.
- **Keep every other decision tool behavior identical**: scope enforcement,
  work log, `decide_compare`, `decide_close` (opens evaluation, blocks
  edit-capable calls), `decide_cycle` (judges, user ruling), three judges.
  Chore track 100% untouched.

Mirror discipline: edit the global copy first, copy to the repo mirror,
re-insert the 7-line MIRROR header after line 3, verify `diff` shows only the
header, `node --check` both copies. Grep: `decide_validate` 0 remaining,
`approved` phase references 0 in the state machine.

### 2. Agent and skill text (both mirrors, process-only)

- `.opencode/agent/video-editing-agent.md` (+ `~/.config/opencode/agent/`,
  byte-identical): the two-job flow — Job 1 gather the whole package (probe
  media, collect skill/procedures/materials); Job 2 hand the package to the
  decision sub-agent ("this is the skill, what the owner said, the
  videos/sounds/analysis — what is your decision?") and execute the returned
  methodology; where the sub-agent asks for more probing/analysis, provide and
  re-present until complete. The agent SHALL NOT derive craft judgment or
  methodology itself. Declare-before-acting wording updated: the declaration
  moves directly to acting, no approval checkpoint.
- `.opencode/agent/decision-subagent.md` (+ global mirror, byte-identical):
  methodology-decider role — receives the whole package, decides the
  methodology (what to change, where, how much, when to stop), may request
  more probing/analysis (loop), returns short decision documents in plain words
  with citable brain elements for the acting agent's `informed_by`; "not enough
  information" rather than guess. Non-edit-capable artifact-writer stays
  (edit: deny, write: allow thinking artifacts, `artifact_writer: true` marker
  in description).
- The three judge files: verify only — if their wording references validation,
  adjust; judges evaluate post-work against the decision record, work log, and
  work report — unchanged.
- `.opencode/skills/video-editing/SKILL.md` (methodology framework): the
  enforced-lifecycle step becomes gather → declare → consult decision sub-agent
  → act → judges → closed; no `approved` step, no validate mention.
- `openspec/working-procedures/decision-subagent.md`: purge
  validate/approved/PDP references; declare-then-consult flow per the owner
  ruling.

### 3. Runbook and demo alignment

- `openspec/tasks/TASK-030/chore-demo.md`: the dec-001 section drops the
  `decide_validate` call; the flow reads declare (writes the record, moves to
  acting) → summon decision sub-agent → act → judges. **Note:** the recorded
  demo artifacts dec-001/chore-001 were produced under the old lifecycle and
  remain valid historical records — do NOT rewrite their record JSONs.
- Re-run the runbook through the new lifecycle in a fixture session to prove
  declare → acting with no approval step, sub-agent methodology decision,
  acting, judges' evaluation — record the verification in your report.

### 4. Verification (your own, before hand-off)

- `openspec validate --all` passes (11/11).
- End-to-end in a fixture session: (a) declare writes the record and moves
  straight to acting with no `decide_validate` and no `approved` phase; (b) the
  decision sub-agent decides the methodology from the handed package,
  request-more loop works; (c) acting inside scope passes conformance,
  out-of-scope work is flagged and routes via `decide_amend` or raise; (d)
  undeclared edit-capable calls are still refused; (e) `decide_close` opens
  evaluation, three judges evaluate, both PASS and disagreement/user-ruling
  paths work; (f) chore track still closes judged-pass with no mental model.

## Benchmarks — the tester will check these

After this change:

1. When the user (or the demo runbook) declares a decision in a governed
   session, the decision record is written with `declared_at` and the phase
   moves straight to `acting` — there is no `decide_validate` actually callable
   and no `approved` state.
2. When the agent holds a gathered package (skill + procedures + materials +
   analysis), the decision sub-agent decides the methodology from that whole
   package — and when it asks for more probing/analysis, the agent provides it
   and re-presents until the sub-agent answers.
3. When the agent acts inside the declared scope, conformance passes; when work
   exceeds scope, it is flagged and routes via `decide_amend` or is raised —
   never silently accepted.
4. When an undeclared edit-capable call is attempted, the tool boundary still
   refuses it.
5. When the judges evaluate completed work, citation integrity is verified
   post-work (a citation that does not resolve fails the traceability judge)
   — the gate never rejects on citation grounds before acting.
6. The chore track still closes judged-pass with no mental model; nothing in
   the chore machine changed.
7. `openspec validate --all` passes (11/11); `diff` shows global gate vs repo
   mirror differ only by the MIRROR header; `node --check` passes both copies;
   grep sweep: no `decide_validate` / `approved` / "PDP" references left in
   the gate, agents, skill, working procedure, or runbook (historical demo
   records excepted).

## Report

Write your report to `openspec/tasks/TASK-031/implementation-report.md` — what
you built, where, how you verified each benchmark, and the exact output of your
verification runs.