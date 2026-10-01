# TASK-015 — Decision-gate state machine correction: evaluation must pass before closed

## What and why

TASK-014 built the decision-governance mechanism as: declare → PDP → act → compare →
judge → close. The recorded model today (specs, framework docs, skill, agent file, and
the plugin's tool descriptions) says the deterministic comparison check is what closes
the lifecycle, and that the judges "compare the actual work against the declared scope."

That is **not** the model the user wants, and the user corrected it (2026-09-13):

- **The judges evaluate the work against the mental model** — is the edit aligned with
  how the framework says editing should be done? They look at the declared decision(s),
  the work, the work log, and the work report.
- **The deterministic check (`decide_compare`, literal token conformance) is NOT the
  evaluator** and is NOT a substitute for the judges. It never passes or fails the work.
- **Evaluation is its own step between acting and closed, and it MUST be passed before
  the cycle can close** — passed EITHER by the three judges (all three agree PASS) OR
  by the user's ruling (the user is called **only** when the judges disagree).
- Corrected phase machine:
  `idle → decision_declared → approved → acting → (evaluation) → closed → idle`

This task brings every recorded artifact — and the plugin's enforced behavior — in line
with the corrected model.

## What to change

**1. `plugins/decision-gate.ts` — the enforced behavior (primary).**

The phase machine currently has no evaluation step: `Phase = "idle" |
"decision_declared" | "approved" | "acting" | "closed"`, `decide_close` moves
approved/acting → `closed` *before* judging, and `decide_cycle` requires the phase to
already be `closed`. This lets a cycle close before evaluation passes — exactly what the
user forbade. Change:

- Introduce an evaluation step in the phase machine between `acting` and `closed`
  (e.g. an `evaluating` phase), so the recorded lifecycle is
  `idle → decision_declared → approved → acting → evaluating → closed → idle`.
- A cycle SHALL NOT reach `closed` until evaluation has passed: all three judges PASS,
  or the user ruled (called only because the judges disagreed).
- `decide_close` (description + transitions) must not move a cycle to `closed` before
  evaluation passed; closing is the *result* of a passed evaluation, not a prelude to it.
- `decide_cycle` (description + transitions) must record the evaluation outcome —
  `judged-pass` = the three judges evaluated the work against the mental model and all
  three PASSed; `user-ruled-*` = the user ruled after judge disagreement. Remove the
  wording "judged-pass requires the comparison to have passed."
- `decide_compare` (description) must state plainly: deterministic conformance aid,
  informational/mechanical, **not** the work-evaluator, **not** a substitute for the
  judges, and its PASS/FAIL neither opens nor closes a cycle.
- Keep the PDP (`decide_validate`) and the PEP (edit-capable calls blocked unless the
  phase is approved/acting) exactly as they are.

**2. `openspec/specs/methodology/video-editing/spec.md`** — correct the lifecycle and
judging requirements:

- "Requirement: Decisions are governed by an enforced lifecycle" (lines ~82–106):
  replace "the actual work is then compared against the declared scope; and only a
  passing comparison closes the lifecycle" with the corrected flow — after acting, the
  work is evaluated by the three judges against the mental model; the cycle closes only
  after evaluation has passed (judges all agree, or the user ruled on disagreement). The
  comparison check is no longer what closes the lifecycle.
- "Scenario: An approved decision is acted within scope" and "Scenario: Work outside the
  declared scope fails comparison": keep the deterministic check as a mechanical
  conformance aid that flags out-of-scope work, but it does not evaluate the work and
  does not close the cycle.
- "Requirement: Comparison check is deterministic and rejects" (lines ~173–190): reframe
  as an informational deterministic conformance check — never the work-evaluator.
- "Requirement: Judges must agree and disagreements are raised to the user" (lines
  ~192–209): state that the judges evaluate alignment with the mental model using the
  decision record, work log, and work report; all three must agree; the user is called
  only when they disagree; evaluation passes before CLOSED.
- "Requirement: Decision enforcement is mechanical, never craft" (lines ~108–113):
  reconcile with the corrected model — the *deterministic* mechanism stays mechanical,
  while the judge-evaluation step is where alignment with the mental model is judged.

**3. `openspec/specs/agent/video-editing/spec.md`** — correct:

- "Requirement: Agent submits work to the judges and accepts the verdict" (lines
  ~104–109): submit the decision record + work log to the **judges**, who evaluate the
  work against the mental model; CLOSED only after evaluation passed (judges all agree,
  or user ruled).
- "Requirement: Agent raises disagreements and failures to the user" (lines ~115–133):
  the user is called when the judges do not all agree; the deterministic comparison
  failure is a separate mechanical matter (extra work not silently accepted → new
  decision cycle or raised), not the work evaluation.

**4. `methodology/framework/skeleton.md`** — the Process line (lines ~106–114) already
shows `… → EVALUATING WORK (judges) → CLOSED`; make the Validation part (lines
~164–177) consistent: the deterministic conformance check is a mechanical aid and is not
the evaluation; the judging step evaluates alignment with the mental model and must pass
before CLOSED.

**5. `.opencode/agent/video-editing-agent.md`** — the decision-gate tool list (lines
~129–145): describe `decide_compare` as deterministic conformance aid (not the
evaluator), `decide_cycle` as recording the judges' mental-model evaluation (all three
must agree; user called only on disagreement), and `decide_close` as closing *after*
evaluation passed. Fix the listed call order (currently compare → cycle → close; the
evaluation step sits between acting and closed).

**6. `.opencode/skills/video-editing/SKILL.md`** — step 3 (lines ~99–109) and step 7
(lines ~126–129): judges compare the work against the **mental model** (not "the actual
work against the declared scope"); the deterministic check is not the evaluator; the
user is called only when the judges disagree.

**7. `openspec/changes/archive/2026-09-13-decision-governance-enforcement/`** — add a
dated correction note to the record (design.md D1/D6 and the archived spec copies, per
the registry entry) so the archive states the corrected model without rewriting history:
evaluation by the judges against the mental model, user only on judge disagreement,
nothing closes before evaluation passes, deterministic check never the evaluator.

## Benchmarks

- **B1 — Corrected lifecycle recorded everywhere.** After this change, reading the
  spec lifecycle requirement, skeleton.md (Process + Validation), the agent file's tool
  list, the skill's declare/judge steps, and the plugin's tool descriptions all show the
  same corrected machine: `idle → decision_declared → approved → acting → (evaluation)
  → closed → idle`, with evaluation required before a cycle closes.
- **B2 — No close before evaluation.** After this change, when the agent tries to close
  a decision whose evaluation has not passed (judges have not all PASSed and no user
  ruling exists), the cycle does **not** reach `closed` — the tool refuses or holds it
  in the evaluation step.
- **B3 — Judges evaluate against the mental model.** After this change, the recorded
  judging step says the three judges evaluate whether the work aligns with the
  framework's mental model (using the decision record, work log, and work report), and
  no artifact describes the deterministic check as the work-evaluator.
- **B4 — Deterministic check is never the evaluator.** After this change,
  `decide_compare`'s description explicitly says it is a deterministic conformance aid
  and NOT the evaluation / NOT a substitute for the judges; its PASS/FAIL neither opens
  nor closes a cycle.
- **B5 — User called only on judge disagreement.** After this change, the recorded rule
  says the user is consulted when the three judges do not all agree; the user's ruling
  passes evaluation and lets the cycle close; the agent never auto-resolves disagreement.
- **B6 — Happy path still works.** After this change, the full cycle
  declare → validate → act → evaluate (all three judges PASS) → closed → idle proceeds,
  and untagged edit-capable calls are still refused before execution (PEP intact).
- **B7 — Scope held.** After this change: no mental-model/ontology changes; `tools/`
  still exactly `probe`/`edit`/`validate` and I1–I5 behavior unchanged; no new material
  gathered; `decide_validate` (PDP) behavior unchanged; unchanged round-1/round-2
  decision-gate behavior except the described corrections.

## Constraints

- Only the listed files change (plugin + the six doc/spec/skill/agent files + the dated
  archive correction note). No mental-model or ontology changes. No tools/ changes.
- The correction note in the archive is a dated addendum that preserves history — do
  not silently rewrite the archived change as if it had always said this.
- The user's corrected model is authoritative; where an old artifact conflicts with it,
  the artifact changes — not the user.