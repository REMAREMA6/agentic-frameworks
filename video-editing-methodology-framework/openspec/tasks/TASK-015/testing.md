# TASK-015 Testing — Decision-gate state machine correction

A separate tester session (did not build this task; runs on a fresh read of the repo).

- Task: TASK-015 — evaluation must pass before closed
- Authoritative requirements: the corrected model in `openspec/tasks/TASK-015/task.md`
  (B1–B7) and the registry entry "DECISION-GATE STATE MACHINE CORRECTION". The
  corrected lifecycle is authoritative:
  `idle → decision_declared → approved → acting → (evaluation) → closed → idle`.

Run every check marked "execute" yourself — do not accept the builder's word. Where a
check compares an artifact's wording, read the artifact directly and quote what it says.

## C1 — Corrected lifecycle recorded in the plugin (read + execute)

Read `plugins/decision-gate.ts`. Passes when: there is an evaluation step in the phase
machine between `acting` and `closed` (an `evaluating` phase or equivalent), the phase
type includes it, `decide_close` cannot move a cycle to `closed` before evaluation
passed, `decide_cycle` records the evaluation outcome (and no longer requires or claims
"the comparison to have passed" for judged-pass), and `decide_compare`'s description
states it is a deterministic conformance aid that is NOT the work-evaluator / NOT a
substitute for the judges. Execute: with the plugin live, confirm the phase cannot reach
`closed` from an unevaluated `acting` cycle (the tool refuses or holds it).

## C2 — Plugin happy path still works (execute)

Passes when: declare → validate → act → evaluate (all three judges PASS) → closed → idle
runs end to end, and an untagged edit-capable call is still refused before execution
(PEP intact, TASK-014 behavior preserved).

## C3 — Methodology spec records the corrected model (read)

Read `openspec/specs/methodology/video-editing/spec.md`. Passes when: the enforced
lifecycle requirement says the work is evaluated by the three judges against the mental
model and the cycle closes only after evaluation has passed (judges all agree, or the
user ruled on disagreement) — and no longer says "only a passing comparison closes the
lifecycle"; the comparison-check requirement frames the deterministic check as an
informational conformance aid, never the work-evaluator; the judges requirement says the
user is called only when the judges disagree and evaluation passes before CLOSED.

## C4 — Agent spec records the corrected model (read)

Read `openspec/specs/agent/video-editing/spec.md`. Passes when: the submit-to-judges
requirement says the judges evaluate the work against the mental model and CLOSED comes
only after evaluation passed (judges all agree, or user ruled); the raise-to-user
requirement calls the user when the judges do not all agree and treats a deterministic
comparison failure as a separate mechanical matter, not the work evaluation.

## C5 — Framework docs and the knowledge layer match (read)

Read `methodology/framework/skeleton.md` (Process + Validation parts),
`.opencode/agent/video-editing-agent.md` (decision-gate tool list), and
`.opencode/skills/video-editing/SKILL.md` (steps 3 and 7). Passes when: none of them
describe the deterministic check as the work-evaluator or as what passes/fails/ closes a
cycle; all describe the judges as evaluating alignment with the mental model; the agent
file's tool list describes decide_compare / decide_cycle / decide_close per the
corrected model and its call order matches action → evaluation → close; the skill says
the user is called only when the judges disagree.

## C6 — Cross-artifact consistency (read)

Read every artifact above and compare. Passes when: all record the same phase machine
`idle → decision_declared → approved → acting → (evaluation) → closed → idle` with
evaluation required before close; there is no remaining artifact anywhere in the repo
that still says the deterministic comparison closes the lifecycle or that the judges
"compare the actual work against the declared scope" as the evaluation. Grep
`openspec/`, `methodology/`, `.opencode/` for "work-comparison", "declared scope",
"comparison closes", "deterministic check" / "decide_compare" descriptions to confirm.

## C7 — Archive states the correction (read)

Read `openspec/changes/archive/2026-09-13-decision-governance-enforcement/`. Passes
when: a dated correction note (addendum) records the corrected model — judges evaluate
against the mental model, user only on judge disagreement, nothing closes before
evaluation passes, deterministic check never the evaluator — and does not silently erase
the original history.

## C8 — Scope held (read)

Passes when: `tools/` still contains exactly `probe`, `edit`, `validate`; I1–I5 behavior
unchanged (spot-check); `methodology/intent/mental-model/` and ontology untouched; no new
material gathered; no files outside the task's listed set were modified (check git
status / timestamps for the session's edits).

## Verdict

- All checks C1–C8 must pass for an overall PASS.
- Record per-check observed values + verdicts, quote the conflicting wording found (if
  any) with file + line, and include command/output evidence for the executed checks
  (C1, C2) in the testing report.