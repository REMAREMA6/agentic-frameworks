# TASK-016 — Testing: Problems Register (P-1..P-8)

This is the testing task for TASK-016. It is written to be handed to a separate
tester session that did not do the building. The tester runs a fresh checkout /
clean go, executes the checks below, records evidence, and reports PASS/FAIL per
check with the evidence named.

The tester must not modify any built artifact. Record all evidence, then produce
the testing report.

## What was built (scope of this test)

TASK-016 lands the problems register (P-1..P-8) across: the decision-gate plugin
(global at `~/.config/opencode/plugins/decision-gate.ts` plus repo mirror
`plugins/decision-gate.ts`), the two live specs
(`openspec/specs/methodology/video-editing/spec.md`,
`openspec/specs/agent/video-editing/spec.md`),
`methodology/framework/skeleton.md`, `.opencode/agent/video-editing-agent.md`,
`.opencode/skills/video-editing/SKILL.md`, `openspec/problems-register.md`, a new
working procedure `openspec/working-procedures/mental-model-refinement.md`, and a
dated addendum in
`openspec/changes/archive/2026-09-13-decision-governance-enforcement/design.md`.

The framework behavior is a decision lifecycle:
`idle → decision_declared → approved → acting → evaluating → closed`, enforced by
the plugin at the tool boundary. Three judges (separate read-only agents)
evaluate completed work against the framework's mental model; all three must
agree for the cycle to close; on disagreement the user is called and the user's
ruling passes evaluation. `decide_compare` is the deterministic conformance aid —
PASS/FAIL on scope containment, informational only, never the evaluation.

TASK-016 adds: the declaration/scope separation (P-1), a scope-amendment path via
a new `decide_amend` tool with no new phase (P-2), judge verdicts carrying
evidence + mental-model basis (P-3), the mental-model feedback loop (P-4), and
the confirmed positions P-5..P-8 including "actions inside the approved scope are
logged, not declared" and the fix of the residual SKILL.md wording.

## Checks

### C1 — Plugin: scope held, no new phase, still compiles

- Read the global plugin's phase type: Phase values are exactly
  `idle | decision_declared | approved | acting | evaluating | closed` — no new
  values (P-2 constraint).
- Read `decide_amend`: exists; is callable from `acting`; re-runs the PDP shape
  check on the amended scope + scope_spec; records the amendment (decision record
  `amendments` array + audit line); keeps the phase `acting`.
- Read `decide_cycle`'s verdict schema: each verdict carries `{judge, verdict,
  evidence, basis}`; `judged-pass` requires exactly three PASS verdicts.
- Read `decide_compare`: compares the work log against the latest approved scope
  (original or last amendment).
- Typecheck: strict `tsc --noEmit` on the plugin exits 0.
- Sync: diff global ↔ repo mirror — identical except the MIRROR header note and
  header line count; the MIRROR note is preserved.
- I1–I5 behavior intact: a work-log entry outside the approved scope still flags
  in `decide_compare`; the gate still refuses edit-capable work not tagged with
  an open, approved decision.

### C2 — Functionality: happy path and the amendment path (deterministic execute)

Use the plugin's own tools via its adapter/CLI or by driving the exposed
functions with a fake work-log/decision-record, in an isolated gate state
(e.g. `OPENCODE_DECISION_GATE_STATE` pointed at a fresh temp file). Do not run
the whole agent; keep this check mechanical.

- Clean cycle still works: `decide_declare` → `decide_validate` → act (tagged
  entries logged) → `decide_close` (phase `evaluating`) → `decide_cycle` with
  three PASS verdicts carrying evidence+basis → cycle closes (phase `idle`).
- Amendment path: from `acting`, `decide_amend` with an adjusted scope_spec
  succeeds, phase stays `acting`, the decision record shows the amendment; a work
  entry inside the amended scope passes `decide_compare`; an entry outside both
  the original and amended scope still flags.
- Guard rails hold: `decide_amend` from `idle` (no open decision) is refused;
  `decide_amend` with an empty scope/scope_spec is refused; `decide_cycle` with a
  judge verdict lacking `evidence`/`basis` is refused (schema enforcement);
  `decide_cycle` with anything less than 3 PASS still does not close the cycle.

### C3 — Methodology spec

- P-1: the lifecycle requirement states the declaration is the intended
  objective and the scope is the boundary derived from it; a scenario says
  discovery inside the approved scope is not a violation.
- P-2: a requirement/scenario says scope changes are recorded in the work log and
  amended (re-declaration + approval, same PDP shape) then work continues; an
  un-amended scope break is not silently accepted.
- P-3: the judging requirement says each judge SHALL record the evidence it used
  and the mental-model basis; verdicts are never treated as infallible.
- P-4: a requirement says failure observations route to mental-model refinement
  (working procedure), not a new guardrail.
- P-5..P-8: confirmations present — state machine is process (mechanical, never
  craft); mental model is a refinable source of judgment, never a gate, never a
  hardcoded rulebook; confidence ladder stated, no "objectively a good edit"
  claim; "actions inside the approved scope are logged, not declared" stated
  explicitly.

### C4 — Agent spec

- P-1/P-2 amended: the agent may continue on discovery inside the approved scope;
  to go beyond it, record in the work log + amend (decide_amend → approval) then
  continue; an un-amended scope break routes back (existing behavior).
- P-3: judges record evidence used + mental-model basis.
- P-8 explicit: actions inside the approved scope are logged, not declared; a new
  decision is only for a meaningful change of intent.

### C5 — Framework layer docs

- `methodology/framework/skeleton.md` records P-1..P-8 in the framework layer's
  own words; the corrected lifecycle (evaluating between acting and closed) is
  intact; the amendment is described as a governance tool, not a state.
- `.opencode/agent/video-editing-agent.md`: `decide_amend` in the decision-gate
  tool list; scope-change instruction (record + amend + continue; never drift
  silently); judges cite evidence + mental-model basis.
- `.opencode/skills/video-editing/SKILL.md`: step 3 and step 7 mention
  `decide_amend` and the judges' evidence trail; the residual line is gone — any
  search for "comparing actual work to declared scope" in the skill or anywhere
  in the framework returns nothing.

### C6 — Cross-artifact consistency (grep audit)

Search the live docs and plugin (specs, skeleton, agent file, SKILL.md,
problems-register.md, working procedures, the plugin source) for stale or
contradictory phrasing:

- No live artifact says the judges evaluate by comparing actual work to declared
  scope (they evaluate against the mental model);
- No live artifact says the deterministic `decide_compare`/validation closes the
  cycle or judges the work;
- No live artifact says the mental model or ontology is a gate;
- No live artifact describes a phase set other than the six above;
- No live artifact claims an edit is "objectively a good edit".
  Report each search phrase used and the zero-hit proof for each.

### C7 — Register, register of problems, archive

- `openspec/problems-register.md`: every item P-1..P-8 reads "handled" with a
  dated (2026-09-13) done-note; the header UPDATE note records the completion;
  legend is consistent.
- Archive addendum: `openspec/changes/archive/2026-09-13-decision-governance-enforcement/design.md`
  carries a dated TASK-016 addendum (amendment tool, judges' evidence trail);
  original history preserved, no rewrite (git diff shows only the appended
  section on the archived file).
- The task registry was NOT modified by the implementation: the PROBLEMS REGISTER
  entry is still unchecked (it is ticked at the architect's confirmation gate,
  not by the builder).

### C8 — Scope held (nothing extra touched)

- `git status` before/after verification: only the listed files changed (global
  plugin lives outside the repo — confirm via the implementation report and the
  mirror sync). No `tools/` files changed; no mental-model/ontology files
  changed; no other spec/task/registry file changed.
- The implementation report records the tiny-chunk delegation chunk plan
  (per-chunk budgets, fresh sessions) per the working procedure — this is
  required evidence, not optional.

## How the tester reports

- For each check: PASS/FAIL + evidence (paths + line numbers + command output
  snippets + grep zero-hit logs). C2 is executed, not read-only.
- Use a fresh checkout / clean working tree. Work in an isolated gate state; never
  write to the live decision records used by real cycles.
- If any check fails, name exactly what failed and what the smallest compliant
  fix would be. Do not fix it yourself.

## Note for the tester

The decision-gate plugin is a TypeScript opencode plugin. Its exported functions
`decide_declare`, `decide_validate`, `decide_close`, `decide_compare`,
`decide_cycle` (and now `decide_amend`) are deterministic; you can drive them
with a scripted fake context (a JSON decision record + a JSON work-log array) and
the plugin's own validation logic. The isolated-gate-state pattern from earlier
tasks, `OPENCODE_DECISION_GATE_STATE` pointing at a fresh temp state file, is the
approved way to exercise it without touching real state.