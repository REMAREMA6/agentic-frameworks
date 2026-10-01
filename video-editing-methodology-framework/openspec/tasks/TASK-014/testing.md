# TASK-014 Testing — Decision governance / enforcement layer

A separate tester session (did not build this task; runs on a fresh read of the repo).

- Task: TASK-014 — `decision-governance-enforcement`
- Authoritative requirements: the change's delta specs
  (`openspec/changes/decision-governance-enforcement/specs/methodology/video-editing/spec.md`
  and `.../specs/agent/video-editing/spec.md`) + the change's `tasks.md` scope (incl.
  the resolved placement, design D7) + the implementation's task.md benchmarks B1–B11.

Run every check marked "execute" yourself — do not accept the builder's word. Method:
read the files, exercise the enforcement plugin in your own session (attempt the
blocked call, confirm the block), run the dry-runs, and inspect the artifacts. The repo
ships no media — generate a tiny clip under `/tmp/opencode/` with ffmpeg when a real
`tools/edit` call is needed, or reuse `/tmp/opencode/dryrun-shot-discovery/`.

## C1 — Framework docs describe the mechanism (read)

Read `methodology/framework/skeleton.md` (parts 3, 4, 5, 6),
`methodology/framework/artifacts.md`, and `methodology/framework/editing-core.md`.
Passes when: the five-state decision sub-lifecycle is present; the I6+ invariant family
(tool call valid only with an open, approved decision tag) is present; the decision
record and work log templates exist in artifacts.md (fields per design D4: decision ID,
scope, goal, reason, informed-by, state transitions with timestamps and verdicts — and
user decision on judge failure; work log: per call — decision tag, tool, arguments,
timestamp, outcome); a deterministic comparison check is described; the judging-step
guidance (all three judges agree; disagreement/failure → raise to user) is present; and
each part cites its construction material from the knowledge base (spot-check: the
material files named by design D5 exist).

## C2 — The enforcement point is documented as the OpenCode plugin (read)

Read the change's design.md (D7) and proposal.md. Passes when: the resolved placement
is recorded — an OpenCode plugin on `tool.execute.before` (single choke point, not
inside `tools/edit`, not a config-level deny); the phase machine
(`idle → decision_declared → approved → acting → closed`), the `declare_decision` /
validation / `close_decision` tools, the edit-capable classification (including
`bash`), the subagent spawn gate (deny-by-permission-profile), and the hook-feasibility
precondition are all present; and the change's tasks.md section 3 reflects the resolved
placement (3.0–3.4).

## C3 — The docs link the mechanism to the D9 event gate (read)

Passes when: the framework docs (or design/proposal) state that the decision
sub-lifecycle **is** the event-gate mechanism `raw-footage-shot-discovery` design.md D9
recorded as closing Gaps 25/26 (tasks.md 4.5 requirement).

## C4 — PDP: declarations are checked before acting (read + execute)

Passes when: `declare_decision` is callable only from `idle`; the separate validation
check is the only thing that flips the phase to `approved`; an incomplete declaration,
or one citing material that doesn't resolve, is rejected with the reason named and the
phase does not advance. Execute: attempt an edit-capable call while only in
`decision_declared` (declared, not yet approved) — it must be refused.

## C5 — PEP: untagged and stale calls are refused at the tool boundary (execute)

Passes when: with the plugin live, an edit-capable call with no open, approved decision
is refused **before it executes** and reports that an approved decision is required; a
call tagged with a closed or rejected decision ID is refused; a mutation attempt
through `bash` (not just through the edit tool) is refused the same way; and read-only
calls (`probe`, `validate`, `read`) and the governance tools run outside `approved`/
`acting` without being blocked. Evidence: command output + exit status + no media
change on the refused attempt.

## C6 — Work log is machine-recorded evidence (read + execute)

Passes when: under an approved decision, permitted tool calls land in a work log with
their decision tag, arguments, timestamp, and outcome, in order; the log records what
actually ran (not the agent's narrative); and a finished run persists the work log
alongside the output.

## C7 — Conformance check is deterministic (execute)

Run the scripted cycles. Passes when: in-scope work passes the comparison (declared
actions present in the work log, no extras); out-of-scope work fails with the
out-of-scope action named; the extra work is **not** silently accepted (routes to a new
decision cycle or to the user — no "accepted anyway" path); the check never comments on
quality/style.

## C8 — Judging step: all three must agree; disagreement raises to the user (execute)

Run the disagreement dry-run (tasks.md 4.3). Passes when: the three judges each review
the comparison; a decision closes only when **all three** agree; when they do not all
agree (or the comparison fails), the agent stops, presents the declaration + work log +
judge verdicts to the user, waits for the user's decision, and records the ruling in
the decision record; no auto-resolution. Also confirm sequencing: a new decision cannot
open while the previous one is unjudged (the phase returns to `idle` only after
judging concludes or the user rules).

## C9 — The run leaves a complete trail (execute)

Passes when: a finished scripted run's output contains the edit plan, the validation
report, the decision record(s) (one per cycle, with scope/goal/reason/informed-by/state
history), and the work log.

## C10 — Mechanical, never craft (read)

Passes when: no check in the mechanism scores, ranks, or rejects decisions or work on
craft/style grounds; the docs and tools only verify declaration completeness, legality,
tag validity, and scope correspondence (spec scenario "Structurally valid but
unconventional decision passes" holds in behavior or by explicit statement).

## C11 — The 32 materials stay out of the mental model (read)

Grep `methodology/intent/mental-model/` for the enforcement-material filenames and for
new decision-governance reasoning patterns. Passes when: **0** of the 32 Gap-28 /
enforcement materials were added as mental-model patterns; the knowledge-base index
change is navigation-only (material files' contents unchanged); the framework docs cite
the materials as construction material without re-homing them into the intent layer.

## C12 — Hook precondition evidence (read)

Read the recorded 3.0 evidence (expected in the repo change docs or implementation
report). Passes when: the standalone test plugin's result is recorded and shows
`tool.execute.before` fires and blocks on the installed OpenCode version, and the
implementation claims the plugin works only on that evidence. If no such evidence
exists, this check FAILS — the plugin may not be assumed to work.

## C13 — Subagent spawn gate (execute)

Passes when: a `task` call targeting a subagent with an edit/write/bash permission
profile is refused when the phase is not `acting`, and permitted when the phase is
`acting`; the rule is verified generically (e.g. with a dummy edit-capable subagent
defined by permission profile, not by hardcoding a name like "general"). Evidence:
refusal output outside `acting`, permission output inside `acting`.

## C14 — Scope held (read)

Passes when: `tools/` contains exactly `probe`, `edit`, `validate` (no additions);
`tools/validate`'s I1–I5 behavior is unchanged (spot-check on a plan that passed
before, or interface diff); no new material was gathered during the build; the only
modified files are those permitted by the task (the 6 documentation files + the plugin
and test plugin); the dry-run evidence lives outside the repo.

## Verdict

- All checks C1–C14 must pass for an overall PASS.
- Record per-check observed values + verdicts for every check, and the command/output
  evidence for the executed checks (C4, C5, C7, C8, C9, C13), in the testing report.

---

## Round 2 (added 2026-09-13) — defect re-check after the F1/F2 fix

Round-1 findings F1 (permission-profile parser can't read real frontmatter files) and
F2 (strict typecheck claim not reproducible) were fixed by the builder per task.md
Round 2 (R2-A, R2-B). Re-verify only the changed behavior plus regression. Round-1
verdicts (C1–C12, C14) stand unless a re-run below contradicts them. Record results in
`testing-report-round2.md`; leave `testing-report.md` unmodified.

- **R2-C1 — Custom read-only agent permitted at idle (the F1 fix).** With the plugin
  live, spawn a **custom-named** read-only dummy subagent (frontmatter `permission:`
  block denying edit/bash/write, file placed where the plugin's lookup paths resolve)
  at phase `idle` — it MUST be permitted now. If it is refused like round 1 (as an
  "edit-capable" agent), F1 is NOT fixed — FAIL.
- **R2-C2 — Custom edit-capable agent still gated.** The same custom-named dummy with
  an allow block: refused at `idle` and at `approved`; permitted after a permitted
  edit-capable call flips the phase to `acting`.
- **R2-C3 — Built-ins unchanged.** `explore`/`plan`/the three judges spawn freely at
  idle; `general` refused at idle, permitted once `acting`.
- **R2-C4 — Deny-by-default preserved.** An agent with no parseable permission block
  stays edit-capable (refused outside `acting`).
- **R2-C5 — Strict typecheck passes (the F2 fix).** From `.opencode/`, run
  `tsc --noEmit --strict --target es2022 --module esnext --moduleResolution bundler
  --lib es2022 --types node --skipLibCheck plugins/decision-gate.ts` — expect 0 errors.
  Then a fresh live session must auto-load the plugin and a gated refusal must still
  fire.
- **R2-C6 — No regression.** Re-run the happy-path cycle (declare → validate → act →
  close → compare PASS → judges PASS → idle) and one untagged-write refusal (C5-style);
  confirm `tools/` still exactly `probe`/`edit`/`validate`; mental-model/ontology
  untouched; `implementation-report.md` and `testing-report.md` unchanged from round 1.

## Round-2 verdict

- R2-C1..R2-C6 must all pass for an overall PASS.
- Record per-check observed values + verdicts and the command/output evidence for the
  executed checks (R2-C1, R2-C2, R2-C5, R2-C6) in `testing-report-round2.md`, and state
  explicitly whether findings F1 and F2 are closed.