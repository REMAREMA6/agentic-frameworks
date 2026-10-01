# TASK-015 Testing Report — Decision-gate state machine correction

## Verdict: PASS — all checks C1–C8 passed. No defects found.

Separate tester session (did not build this task; runs on a fresh read of the repo).
Authoritative requirements: `openspec/tasks/TASK-015/task.md` (B1–B7) and the registry
entry "DECISION-GATE STATE MACHINE CORRECTION". Corrected lifecycle:
`idle → decision_declared → approved → acting → (evaluation) → closed → idle`.

## Execution method

Execute checks (C1, C2) were run live by me in fresh governed headless sessions
(`opencode run --format json --agent video-editing-agent --auto`) with isolated gate
state (`OPENCODE_DECISION_GATE_STATE=/tmp/opencode/task015-tester/state-*.json`).
The gate binds only primary-agent `video-editing-agent` sessions. Read checks (C3–C8)
were read directly; wording quoted ver batim with file + line.

**Loaded plugin under test:** the GLOBAL copy
`~/.config/opencode/plugins/decision-gate.ts` (mtime Sep 13 23:02), loaded via
`~/.config/opencode/opencode.jsonc`. The repo `plugins/decision-gate.ts` is a MIRROR
reference only (".opencode/plugins/" is empty). Functional code (from the first
`import`) is **byte-identical** between mirror and global — verified by diff. Strict
`tsc --noEmit` on the live plugin: exit 0.

## Per-check results

### C1 — Corrected lifecycle recorded in the plugin (read + execute): PASS
- Read (repo mirror = global code): `plugins/decision-gate.ts:57` phase type includes
  `"evaluating"` between `acting` and `closed`. `decide_close` (line 337) description:
  "move the phase to evaluating. This does NOT close the cycle: a cycle reaches closed
  only after evaluation has passed…" — implementation transitions approved/acting →
  `evaluating`. `decide_compare` (line 355): "informational, mechanical check ONLY — it
  is NOT the work evaluation and NOT a substitute for the three judges, and its
  PASS/FAIL neither opens nor closes a cycle." `decide_cycle` (line 396): "Record the
  evaluation outcome and conclude the cycle… A cycle reaches closed only after
  evaluation has passed… Never auto-resolves judge disagreement." No "comparison must
  pass for judged-pass" claim; implementation requires phase `evaluating` and 3×PASS
  verdicts for judged-pass.
- Execute (run-c1.json + state-c1.json), from a fresh idle state:
  - STEP 0 untagged `write` at idle → **error** `DECISION-GATE: edit-capable tool call
    'write' blocked — phase is idle; …`
  - declare → `{"ok":true,"phase":"decision_declared"}`; validate →
    `{"ok":true,"phase":"approved",…}`; bash mkdir + write → acting (work log tagged
    decisionID t015-c1)
  - `decide_cycle` `judged-pass` **from acting** → `{"ok":false,"reason":"cycle
    settlement allowed only from evaluating (current: acting)"}` — the unevaluated
    acting cycle is **held**, closed unreachable
  - `decide_close` → `{"ok":true,"phase":"evaluating"}` — moved to evaluation, **not**
    closed
  - state-c1.json → `phase: "evaluating"`, transitions:
    decision_declared → approved → acting → evaluating (no `closed`)
  - A later edit-capable `bash` (outside the approved decision) during `evaluating` →
    **error** `…'bash' blocked — phase is evaluating; …` (boundary gate holds edit
    changes until evaluation concludes)

### C2 — Plugin happy path still works (execute): PASS
run-c2.json + state-c2.json + dec-t015-c2.json, fresh state:
- STEP 0 untagged `write` at idle → **error** (same verbatim refusal) — PEP intact,
  TASK-014 behavior preserved
- full cycle: declare → `decision_declared`; validate → `approved`; bash mkdir + 2
  writes → acting; `decide_close` → `{"ok":true,"phase":"evaluating"}`;
  `decide_compare` → `{"ok":true,"comparison":"PASS"}` (no extras);
  `decide_cycle` judged-pass with 3×PASS → `{"ok":true,"phase":"idle"}`
- recorded state: `judged.outcome = "judged-pass"`, verdicts 3×PASS, `closed_at` set,
  transitions: decision_declared → approved → acting → evaluating → closed → idle

### C3 — Methodology spec (read): PASS
`openspec/specs/methodology/video-editing/spec.md:85-96` lifecycle requirement: "after
acting, the work is evaluated by the three judges against the framework's mental model…
and the cycle closes only after evaluation has passed — all three judges agree, or the
user ruled on a judge disagreement. The deterministic comparison check (actual work vs
declared scope) is a mechanical conformance aid; it does not evaluate the work and does
not close the lifecycle." Lines 188–196 reframe the comparison check as
"informational… mechanical conformance aid only… not the work evaluation, not a
substitute for the three judges, its PASS/FAIL neither opens nor closes a cycle."
Lines 211–220 judges requirement: "all three SHALL agree for the evaluation to pass and
the cycle to reach CLOSED; the user is called to rule ONLY when the judges do not all
agree…". No surviving "only a passing comparison closes the lifecycle" anywhere.

### C4 — Agent spec (read): PASS
`openspec/specs/agent/video-editing/spec.md:104-110` submit-to-judges: judges evaluate
against the mental model; "the agent SHALL treat the decision as CLOSED only after the
evaluation has passed: all three judges agree, or the user ruled on a judge
disagreement." Lines 117–126 raise-to-user: user called ONLY when judges disagree;
"a deterministic comparison FAIL is a separate mechanical matter… the agent SHALL NOT
auto-resolve judge disagreement itself."

### C5 — Framework docs and the knowledge layer match (read): PASS
- `methodology/framework/skeleton.md:111-113` — the enforced lifecycle line is
  `idle → decision_declared → approved → acting → evaluating → closed → idle`; "the
  evaluation step (the judges' mental-model evaluation, or the user's ruling after a
  judge disagreement) sits between ACTING and CLOSED and must pass before the cycle
  closes." Validation part (lines 170–188): comparison is "a deterministic,
  informational aid… not the work evaluation and not a substitute for the judges: its
  PASS/FAIL neither opens nor closes a cycle"; "the evaluation of the work is the
  judging step that sits between ACTING and CLOSED… not a deterministic check… MUST pass
  before the cycle reaches CLOSED."
- `.opencode/agent/video-editing-agent.md:142-151` tool list: `decide_close` "moves the
  phase to evaluating (the evaluation step). It does not close the cycle — a cycle
  reaches closed only after evaluation has passed"; `decide_compare` "informational and
  mechanical only — not the work evaluation, not a substitute for the judges";
  `decide_cycle` "records the evaluation outcome: the three judges' verdicts evaluating
  the work against the mental model (all three must PASS), or the user's ruling after
  the judges disagreed. Only after evaluation has passed does the cycle reach closed."
  Call order (lines 82–95): act → submit to judges (evaluation) → raise to user on
  disagreement → close.
- `.opencode/skills/video-editing/SKILL.md:129-138` step 7 Judge: "…submit the decision
  record, the work log, and the work report to the three read-only judges, who evaluate
  whether the work aligns with… All three judges must agree for the evaluation to pass
  and the cycle to close. On judge disagreement, stop and raise the matter to the user
  (the user is called only then)… the deterministic decide_compare conformance check is
  a mechanical aid only: a FAIL means… it does not evaluate the work and does not close
  the cycle." Step 3 (lines 100–110): same machine; "do not treat a decision as closed
  until evaluation has passed."

### C6 — Cross-artifact consistency (read): PASS
All live artifacts record the same phase machine with evaluation required before close.
Greps over `openspec/specs/`, `methodology/framework/`, `.opencode/agent/`,
`.opencode/skills/` for stale messaging (`work-comparison`, `comparison closes the
lifecycle`, `judges evaluate the comparison`, `only a passing comparison`) returned
**zero hits**. Note: the archived change's `tasks.md` (lines 41–48 old machine, line 56
"the three judges evaluate the comparison") retains the original pre-correction wording
— that is preserved history under the C7 addendum ("does not silently erase the
original history"), superseded by design.md's correction addendum, not a live artifact.

### C7 — Archive states the correction (read): PASS
`openspec/changes/archive/2026-09-13-decision-governance-enforcement/design.md:250-264`
carries the dated **"Correction addendum — 2026-09-13 (TASK-015)"**: records the
original sequencing bug, the corrected machine
`idle → decision_declared → approved → acting → evaluating → closed → idle`, that
`decide_close` "does not close the cycle", that `decide_cycle` records the evaluation
outcome from `evaluating` (judges evaluate against the mental model; user called only
on judge disagreement, never auto-resolved), and that `decide_compare` "is NOT the work
evaluation, is NOT a substitute for the judges, and its PASS/FAIL neither opens nor
closes a cycle." Original history left in place (old machine + comparison-judging
wording still present in the archived tasks.md and archived spec copies).

### C8 — Scope held (read): PASS
- `tools/` still exactly `probe` (Sep 7 11:23), `edit` (Sep 7 16:43), `validate`
  (Sep 7 11:22); no additions.
- I1–I5 in `tools/validate` unchanged (same invariant ids I1…I5 at lines
  69/85/94/107/117/145/156/168/179/198/210/231/242/297/320).
- `methodology/intent/mental-model/` newest file `validation-thinking.md` Sep 12 21:07
  (pre-task); ontology newest Sep 11 11:58 (pre-task); untouched.
- No new material gathered (test material lives in /tmp and ~/.config/opencode/agent/).
- `git status`: all modified files are within the task's listed set
  (plugins/decision-gate.ts, both live specs, skeleton.md, agent file, SKILL.md,
  archive design.md + archived spec copies, openspec/tasks-registry.md); untracked is
  the TASK-015 task folder itself.
- Strict `tsc --noEmit` on the live plugin: exit 0.

## Findings (all confirmed via evidence_verify_finding)
| ID | Finding | State |
| --- | --- | --- |
| F-TASK015-1 | Corrected state machine enforces evaluation-before-closed (live refusal/hold verified) | confirmed, no defect |
| F-TASK015-2 | Happy path preserved end to end; untagged edit-capable call still refused at idle (PEP intact) | confirmed, no defect |
| F-TASK015-3 | Repo mirror is byte-identical to the live global plugin (functional code); strict tsc pass | confirmed, informational |

## Coverage / gaps
- Covered: corrected lifecycle in plugin + every recorded artifact (specs, skeleton,
  agent file, skill, archive addendum), cross-artifact consistency, scope hold, live
  execute checks for B2/B6-style behavior (no-close-before-evaluation, happy path, PEP).
- Not covered: a real `tools/edit` media cycle (repo ships no media; `edit` shares the
  gate code path with `write`/`bash`, both exercised live). Judge subagents themselves
  were not re-run from real judge prompts (their evaluation is supplied via the
  `decide_cycle` verdicts path, which is the plugin's recorded step and was exercised).

## Verdict
- C1…C8: **PASS**. Overall TASK-015: **PASS** — no defects found. No user decisions
  required.