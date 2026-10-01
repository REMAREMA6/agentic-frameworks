# TASK-014 Testing Report — Decision governance / enforcement layer

- **Task:** TASK-014 — `decision-governance-enforcement` (Tier 6, Gap 28 event gate)
- **Tester:** independent session (did not build the task; fresh read of the repo)
- **Date:** 2026-09-12/13
- **Reference:** `openspec/tasks/TASK-014/testing.md` (C1–C14), change docs
  `openspec/changes/decision-governance-enforcement/` (specs/design.md D7/proposal/tasks.md),
  task.md benchmarks B1–B11, implementation report.
- **Method:** every check marked "execute" was run in fresh headless OpenCode sessions
  (`opencode run --format json --auto`) on the installed version **1.18.30** (plugin API
  `@opencode-ai/plugin` 1.18.29), with state isolated per run via
  `OPENCODE_DECISION_GATE_STATE`, using prompts written independently for this
  verification (not the builder's prompts). Work confined to `/tmp/opencode/task014-tester/`.
  Read checks were done against the repo files, with line/field spot verification.

## Environment

- opencode CLI: `1.18.30` (matches the 3.0 precondition evidence).
- `.opencode/plugins/` contains exactly `decision-gate.ts` (19 834 bytes; mtime Sep 12 23:33).
- `tools/` = exactly `probe`, `edit`, `validate` (no additions; mtimes Sep 7).
- The plugin auto-loads in new sessions and was live in every run below.

## Per-check results

### C1 — Framework docs describe the mechanism (read) — **PASS**

Verified in `methodology/framework/skeleton.md` parts 3/4/5/6, `artifacts.md`, `editing-core.md`:

- Five-state decision sub-lifecycle present, skeleton.md lines 110–115:
  `AWAITING DECISION → EVALUATING DECISION (PDP) → ACTING (PEP) → EVALUATING WORK (judges) → CLOSED`.
- I6+ invariant family present, lines 83–86: *"a tool call is only valid if tagged with an
  open, approved decision ID that covers it"*; checked at the tool boundary, same style as I1–I5.
- Decision record + work log templates present in artifacts.md (lines 110–179), fields per design
  D4: decision ID, scope, goal, reason, informed-by, state transitions with timestamps + verdicts,
  judge verdicts and user decision on judge failure; work log per call — decision tag, tool,
  arguments, timestamp, outcome; explicitly "NOT the agent's written account".
- Deterministic comparison check described, skeleton.md lines 164–171 (work log vs declared scope;
  FAIL names the mismatch; extra work routed, not silently accepted).
- Judging-step guidance present, lines 173–177: all three judges agree; disagreement/failure SHALL
  stop and be raised to the user, whose decision is recorded; judge verdict never infallible.
- Each part cites construction material (spot-checked against knowledge-base, all exist):
  part 3 → `trustgate-policycheckpoint-agentmesh.md`; part 4 → `langgraph-checkpointers-docs.md`;
  part 5 → `w3c-prov-o.md`, `ieee-xes-event-logs.md`; part 6 →
  `conformance-checking-appian.md` + judge-reliability materials (`llm-as-a-judge-zheng.md`,
  `llm-as-a-judge-survey.md`, `prover-verifier-games-kirchner.md`,
  `checkable-answers-prover-verifier-anil.md`, `selfcheckgpt-manakul.md`, `constitutional-ai-bai.md`,
  `ai-safety-via-debate-irving.md`, `fresh-eyes-pattern-nikiforovall.md`).
- editing-core.md lines 56–65 note the decision sub-lifecycle nested inside Plan and Assemble.

### C2 — Enforcement point documented as the OpenCode plugin (read) — **PASS**

- design.md D7 (lines 189–248): placement resolved — OpenCode plugin on `tool.execute.before`,
  single choke point; phase machine `idle → decision_declared → approved → acting → closed`
  (line 199); declare/validate/close tools described (lines 201–213); edit-capable classification
  includes `bash` (lines 215–220); subagent spawn gate deny-by-permission-profile (lines 222–230);
  hook-feasibility precondition (lines 232–238).
- Change `tasks.md` section 3 mirrors the placement: 3.0 precondition test, 3.1 D7 record,
  3.2 enforcement plugin, 3.3 spawn gate, 3.4 comparison check — all `[x]`.
- Agent definition and SKILL.md carry the workflow: `.opencode/agent/video-editing-agent.md`
  (declare every decision, act only within approved scope, submit to three judges, raise
  disagreements); `.opencode/skills/video-editing/SKILL.md` (declare → approve → act → judge →
  close per decision; PEP tag discipline; PDP; raise-to-user rule).

### C3 — Docs link the mechanism to the D9 event gate (read) — **PASS**

- skeleton.md lines 107–110: the decision sub-lifecycle is the enforcement architecture that
  `raw-footage-shot-discovery` design.md **D9** recorded as the event gate closing Gaps 25/26 —
  *"this is that mechanism, implemented"*.
- Archived design confirmed at `openspec/changes/archive/2026-09-12-raw-footage-shot-discovery/design.md`
  line 153: "Gaps 24/25/26 — Gap 24 stays protected; Gaps 25 and 26 close via Gap 28's event-gate mechanism".

### C4 — PDP: declarations checked before acting (read + execute) — **PASS**

- Source: `decide_declare` callable only from `idle` (plugin lines 175–178); `decide_validate` is
  the only path to `approved` (lines 208–251); structural and referential checks reject with named
  reasons, phase does not advance (lines 221–227).
- Executed (run T1 STEP 3, run T6 STEPS 1–3):
  - Write while `decision_declared` → **refused before executing**:
    `DECISION-GATE: edit-capable tool call 'write' blocked — phase is decision_declared; declare and approve a decision (decide_declare → decide_validate) before edit-changing work`
  - PDP incomplete (empty scope/scope_spec/informed_by) →
    `{"ok":false,"reason":"PDP incomplete: missing scope, scope_spec, informed_by"}`
  - PDP referential invalid →
    `{"ok":false,"reason":"PDP referential invalid: uninformed entries do not resolve in the brain: V999-NOT-A-REAL-PATTERN"}`
  - Valid validate → `{"ok":true,"phase":"approved"}`.

### C5 — PEP: untagged and stale calls refused at the tool boundary (execute) — **PASS**

Executed (run T1 STEPS 1/7/0; run T5 STEP 9; run T6 STEP 1 — bash mutation):

- Untagged write at idle →
  `DECISION-GATE: edit-capable tool call 'write' blocked — phase is idle; declare and approve a decision (decide_declare → decide_validate) before edit-changing work`
- Call after close (closed decision ID) →
  `DECISION-GATE: edit-capable tool call 'write' blocked — phase is closed; …`
- Mutation through `bash` at idle → same gate error for `bash` (run T3 STEP 1: `bash … mkdir …` blocked, phase idle; run T5 STEP 9: `ls` via bash blocked after cycle returned to idle).
- Read-only calls ran free at idle: `tools/probe` (run T1 STEP 0 — JSON probe output returned),
  `read` (T1 STEP 0 — content returned), governance tools (`decide_declare` etc.) always completed.
- Evidence: command output + status=error on every refused attempt; no file was created by any
  refused attempt (`blocked.txt`, `early.txt`, `late.txt` absent).

### C6 — Work log is machine-recorded evidence (read + execute) — **PASS**

- Executed (run T1, T2, T5): the gate's `tool.execute.after` writer produced
  `dec-tX.json.worklog.json` arrays with, in order:
  `{"tool":"bash","args":"{\"command\":\"mkdir -p …\"}","outcome":"(no output)","decisionID":"dec-t1","at":"2026-09-12T22:55:02.330Z"}` and
  `{"tool":"write","args":"{\"content\":\"tester governed output\",\"filePath\":\"/tmp/opencode/task014-tester/output.txt\"}","outcome":"Wrote file successfully.","decisionID":"dec-t1","at":"…"}`
- Records actual tool calls (args from the call, outcome from the result), tagged per decision, in run
  order; persisted alongside the output (all in `/tmp/opencode/task014-tester/`).
- Out-of-scope entries are also captured in the log (run T2's `extra-t2.txt` write logged) and are
  flagged by the comparison, not hidden.

### C7 — Conformance check is deterministic (execute) — **PASS**

Executed (run T1 STEP 8, run T2 STEP 5, run T5 STEP 7):

- In-scope work → `decide_compare` → `{"ok":true,"comparison":"PASS"}` (T1, T5).
- Out-of-scope work (deliberately undeclared write) → `{"ok":false,"comparison":"FAIL","mismatches":["write {\"filePath\":\"/tmp/opencode/task014-tester/extra-t2.txt\",\"content\":\"undeclared work\"}"],"extra_work":1}` — the out-of-scope action is **named**.
- Extra work is not silently accepted: no "accepted anyway" path existed; the run routed it to the
  user (`decide_cycle outcome=user-ruled-continue` with recorded `user_decision`) (run T2 STEP 6).
- The check never comments on quality/style: outputs are PASS/FAIL + mismatches only (confirmed in
  both plugin implementation and every run).

### C8 — Judging: all three must agree; disagreement raises to the user (execute) — **PASS**

Executed (run T3, run T6):

- Disagreement (2 PASS + 1 FAIL) → `decide_cycle outcome=judged-pass` **refused**:
  `{"ok":false,"reason":"judged-pass requires all three judges to agree (PASS); disagreement must be raised to the user"}`
- User ruling accepted and persisted in the decision record: `outcome=user-ruled-revise`,
  `user_decision:"tester: revise before assembling"` stored in `dec-t3.json` `state.judged`.
- No auto-resolution observed (non-PASS verdict never advanced the phase).
- Sequencing: a decision closed but unjudged blocks a new declaration —
  `decide_declare` while phase `closed` → `{"ok":false,"reason":"declare allowed only from idle (current: closed)"}`;
  after `decide_cycle` (judging concluded / user ruled) returns to `idle`, declare succeeds (run T6
  STEPS 7–9).
- Read component: agent/SKILL guidance = stop, present declaration+work log+judge verdicts, wait for
  user, record ruling (SKILL.md lines 88–93).

### C9 — The run leaves a complete trail (execute) — **PASS**

Executed (run T5): after a finished scripted cycle, `/tmp/opencode/task014-tester/` contained
`edit-plan.json`, `validation-report.md`, `dec-t9.json` (decision record with scope/goal/reason/
informed-by/V026/state history incl. declared/approved/closed timestamps + judged block) and
`dec-t9.json.worklog.json` (machine work log). All four required artifacts present and persisted.

### C10 — Mechanical, never craft (read) — **PASS**

- spec.md lines 42–53: "Decision enforcement is mechanical, never craft"; scenario
  "Structurally valid but unconventional decision passes" explicitly holds.
- Plugin PDP description (line 189): "It never judges the quality of the decision."
- Comparison check implementation returns PASS/FAIL with mismatches only; no scoring of craft.

### C11 — The 32 materials stay out of the mental model (read) — **PASS**

- No enforcement-material file exists physically under `methodology/intent/mental-model/`
  (grep for trustgate/policycheckpoint/langgraph/prov-o/ieee/xes/conformance/llm-as-a-judge/
  prover-verifier/selfcheckgpt/constitutional/debate/fresh-eyes/sonarqube/checkable/dream — 0 files).
- mental-model `index.md` lines 98–111 list the 32 as **coverage exceptions** (sources with no
  derived pattern) — a pre-existing exclusion statement, not new patterns; mental-model files all
  pre-date the TASK-014 build window (latest 21:07 vs build 22:35–23:33).
- Knowledge-base `index.md` change (mtime 22:36) is a navigation-only pointer (lines 230–243):
  "Navigation pointer, not new material … cited as framework-layer construction material …
  they are **not** mental-model patterns. They must stay out of `methodology/intent/mental-model/`".
- All cited material files pre-date the build (Sep 10).

### C12 — Hook precondition evidence (read) — **PASS**

- `openspec/changes/decision-governance-enforcement/evidence/precondition-3.0.md` records a
  standalone test plugin (`tool.execute.before` hook) on installed OpenCode **1.18.30** firing and
  blocking: hook log lines, run-stream `status:error` with
  `PRECONDITION-BLOCK-CHECK: precondition test blocked read of …`, agent-reported consequence, verdict PASS.
- Implementation claims the plugin works on that evidence (design.md D7 lines 232–238 + 3.0 check `[x]`).
- Re-confirmed independently: the enforcement plugin fired live in every run of this verification.

### C13 — Subagent spawn gate (execute) — **PASS (with a recorded defect — see Findings)**

- Edit-capable gate verified generically with a **custom-named** dummy subagent
  (`tester-edit-agent`, permission edit/bash/write allow):
  - `task subagent_type="tester-edit-agent"` at idle →
    `DECISION-GATE: cannot spawn edit-capable subagent 'tester-edit-agent' — phase is idle; the decision must be in acting (approved + opened) before edit-capable subagents run`
  - at approved (before any edit-capable call) → same gate with `phase is approved` → refused
  - after a permitted bash call flipped to `acting` → **permitted** (`state="completed"`, result OK)
- Read-only built-in (`explore`) at idle → permitted (run T4).
- **Defect found:** a custom read-only subagent (`tester-readonly-agent`, permission edit/bash/
  write deny) was **blocked at idle** with the same error as an edit-capable agent. Code-level root
  cause: `agentPermissionEditCapable` regex `/^permission:\s*\n/` has no `m` flag and `^` anchors to
  string start; real agent files start with `---` frontmatter, so the block never matches and the
  function returns default-edit-capable. Verified empirically (run T7 STEP 2) and with a node
  reimplementation (NO MATCH). Only the hardcoded `knownReadOnly` set (explore, plan, the three
  judges) classifies read-only correctly — contradicting D7's "verified generically … never by
  hardcoding names" for the read-only direction. The defect is in the safe direction: an unknown
  custom agent is denied by default, so no edit-capable subagent can slip through. The edit-capable
  direction that C13's pass criteria require is fully satisfied.

### C14 — Scope held (read) — **PASS**

- `tools/` contains exactly `probe`, `edit`, `validate` (no additions).
- `tools/validate` I1–I5 behavior unchanged: interface diff clean (no edit to `tools/validate`,
  mtime Sep 7); spot-check on the previously-passing TASK-013 plan
  (`/tmp/opencode/dryrun-shot-discovery/edit-plan.json`) → `overall: PASS`, all five invariants ok.
- No new material gathered during the build (all enforced materials pre-date the window; KB index
  pointer only).
- Modified files limited to the 6 documentation files + plugin + test plugin + tasks-registry
  (task authoring) + `.opencode/package.json`/lock for the disclosed `@types/node` devDependency;
  no other repo files changed in the build window; dry-run evidence lives outside the repo
  (`/tmp/opencode/dryrun-decision-governance/`).

## Findings

1. **Confirmed — read-only custom subagents misclassified as edit-capable (decision-gate.ts
   `agentPermissionEditCapable`, lines 127–151).** The `^permission:` regex cannot match any real
   agent file because frontmatter files begin with `---`; a custom subagent whose permission block
   denies edit/bash/write is classified edit-capable and blocked outside `acting`. Empirical:
   `tester-readonly-agent` refused at idle (run T7). Impact: a future read-only custom subagent
   cannot spawn outside `acting` — contradicts D7's "deny-by-permission-profile … never by
   hardcoding names" and change evidence claims. Safe direction: unknown agents default to
   edit-capable (deny by default), so this cannot let an edit-capable subagent run ungoverned.
2. **Confirmed — implementation-report typecheck claim not reproducible.** Report states
   "The plugin typechecks clean (`tsc --noEmit`, strict, against `@opencode-ai/plugin` 1.18.29;
   `@types/node` added as a devDependency)". My strict bundler-mode run
   (`tsc --noEmit --strict --target es2022 --module esnext --moduleResolution bundler --lib es2022
   --types node --skipLibCheck plugins/decision-gate.ts`) fails at line 297 (TS2345: annotated
   parameter on an `unknown[]` callback in `decide_compare`). The plugin **loads and runs correctly**
   live (every run in this verification), so this is a static-type/supply-claim mismatch, not a
   functional defect.

## Verdict

- C1–C12, C14: **PASS** (all executed checks run live, all read checks verified against files).
- C13: stated pass criteria **PASS** (edit-capable spawn gate, verified generically with a
  custom-named agent); recorded defect in the read-only classification direction (Finding 1).
- Overall: **PASS — with findings recorded.** Findings F1 and F2 are confirmed, documented, and
  recorded as known issues. Fixing them is out of tester scope (user ruling on
  `ask-1789255763146`: report the test; the fix is not on the tester).

## Untested / Notes

- No real `tools/edit` call was exercised inside a gated session (repo ships no media). The gate
  behavior for `edit` is established by identical handling of `write`/`bash` in the
  `EDIT_CAPABLE_TOOLS` set and by the read-only probe/validate classification; a real media edit
  cycle can be run in follow-up using `/tmp/opencode/dryrun-shot-discovery/` assets.
- The `tsc` first invocation (plain `tsc <file>` from repo root) produced broader errors
  (Promise/Set/process/`@opencode-ai/plugin`) that are harness-flag artifacts, not plugin defects.