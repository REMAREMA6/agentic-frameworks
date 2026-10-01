# TASK-014 Implementation Report — Decision governance / enforcement layer (Tier 6, Gap 28 event gate)

## Status

Complete. All 18 tasks (1.1–4.7) done in the change `decision-governance-enforcement`;
0 remaining. The framework now has a mechanically enforced decision-governance layer: the
agent declares every edit decision, the declaration is checked (PDP) before anything runs,
only calls under an approved decision execute (PEP at the tool boundary), the actual work is
compared against the declared scope by a deterministic check, three read-only judges must
all agree, and disagreement or out-of-scope work halts for the user. Enforcement lives in an
**OpenCode plugin on the `tool.execute.before` hook** (design D7) — a single choke point
before every primary-agent tool call. `tools/` was not changed, no material was gathered,
and the mental model / ontology were not touched.

## Scope

Exactly the files the task permits changed — the 6 documentation files, plus the enforcement
plugin (new, outside `tools/`) and the standalone precondition test plugin:

- `methodology/framework/skeleton.md`
- `methodology/framework/artifacts.md`
- `methodology/framework/editing-core.md`
- `methodology/intent/knowledge-base/index.md` (navigation pointer only)
- `.opencode/agent/video-editing-agent.md`
- `.opencode/skills/video-editing/SKILL.md`
- `.opencode/plugins/decision-gate.ts` (new — the enforcement plugin)
- `.opencode/plugins/precondition-test.ts` (new — created for the 3.0 precondition, removed after the test)
- `openspec/changes/decision-governance-enforcement/design.md` (D7 / implementation status)
- `openspec/changes/decision-governance-enforcement/evidence/*.md` (precondition + dry-run + verification evidence)

`tools/` itself is untouched (still exactly `probe`, `edit`, `validate`); `tools/validate`'s
I1–I5 behavior is unchanged. Dry-run evidence lives outside the repo in
`/tmp/opencode/dryrun-decision-governance/`.

## What changed, per task

### 1.1 — skeleton.md: parts 3/4/5/6 gain the mechanism

- **Part 3 (Rules)** — new invariant family **I6+ (decision-tag invariants)**: a tool call
  is valid only when it carries — or is authorized by — an open, approved decision tag, enforced
  at the tool boundary; the family is the mechanism layer, never craft judgment. Cites the
  `trustgate-policycheckpoint-agentmesh` material.
- **Part 4 (Process)** — the five-state **decision sub-lifecycle**
  (`AWAITING DECISION → EVALUATING DECISION (PDP) → ACTING (PEP) → EVALUATING WORK (judges) →
  CLOSED`) nests inside the Plan and Assemble stages, and is documented as **the event-gate
  mechanism `raw-footage-shot-discovery` D9 recorded** (Gaps 25/26). Cites
  `langgraph-checkpointers` for state holding/persistence between steps.
- **Part 5 (Artifacts)** — the **decision record** and **work log** added as kind-2 runtime
  artifacts; cites `w3c-prov-o` (provenance) and `ieee-xes` (event-log shape).
- **Part 6 (Validation)** — the **deterministic conformance check** (work log vs declared
  scope; same shape as I1–I5: pass/fail, no craft judgment) and **judging-step guidance** that
  the three judges must all agree and that disagreement/failure raises to the user. Cites the
  conformance-checking, llm-as-a-judge, prover-verifier, checkable-answers, selfcheckgpt,
  constitutional-ai, debate, and fresh-eyes materials.

### 1.2 — artifacts.md: decision record + work log templates

- Intro now counts the artifacts: one decision record per decision cycle, one work log per
  finished edit.
- **Decision record template** — declared scope, goal, reason, informed-by brain elements,
  state history (declared/approved/acted/closed with timestamps), judge verdicts, and the
  user's decision when a judge disagrees or the comparison fails.
- **Work log template** — per call: decision tag, tool, arguments, timestamp, outcome; written
  by the enforcement point at the tool boundary (not by the agent's narrative).

### 1.3 — editing-core.md: decision sub-lifecycle nested in Plan/Assemble

- **Plan** — every decision made here runs through the decision sub-lifecycle before acting.
- **Assemble** — the stage's decisions likewise run through the sub-lifecycle and carry the
  I6+ decision tag at the tool boundary.

### 1.4 — KB index.md: navigation-only pointer

- New **"Framework-layer construction status"** subsection after the Enforcement prior-art
  table: the 32 Gap-28 / enforcement materials are now cited as framework-layer construction
  material (like skeleton.md cites its own), and must not enter
  `methodology/intent/mental-model/`. No material file was modified, added, or ranked.

### 2.1 — video-editing-agent.md: declare-first workflow

- Frontmatter description now names the `decide` tool and the governance behavior: declares
  every edit decision, acts only within approved scope, submits completed work to the three
  judges, raises disagreements to the user.
- Process section gains **"Every decision is declared and governed"** — five steps: declare →
  PDP check → act within approved scope → submit to the judges (all three must agree) → raise
  disagreements to the user (never auto-resolve, never silently accept out-of-scope work).
- Tools section adds `tools/decide` (PDP, PEP, comparison, judging packet) and notes the edit
  tool boundary is gated by the I6+ decision tag.
- Runtime artifacts section now lists the decision record per cycle and the work log.

### 2.2 — SKILL.md: runnable governance workflow

- Description and workflow run `probe → discover shots → declare → plan → edit → validate →
  judge → report`.
- **Declare** step: before any edit-changing action, declare through the sub-lifecycle via
  `tools/decide`, carrying scope/goal/reason/informed-by; never act on an undeclared decision.
- **Edit** step: PEP tag discipline — only edit-changing calls under the approved decision tag.
- **Judge** step: submit record + work log to the three read-only judges; all three must agree;
  on disagreement leave the declared scope does not silently pass — raise to the user.
- Runtime artifacts updated (decision record per cycle, work log); boundary framing updated —
  the decision gate is a second mechanical edge (never craft); the judges compare actual work
  to declared scope (governance, not creative verdicts).
- One pre-existing typo fixed ("an untagged. call" → "an untagged call,").

### 3.0 — Hook precondition test (PASS, evidence recorded)

- Built `.opencode/plugins/precondition-test.ts`; on installed **OpenCode 1.18.30** the
  `tool.execute.before` hook **fires** and **blocks** by throwing:
  `PRECONDITION-BLOCK-CHECK: precondition test blocked read of /tmp/opencode/precondition-sentinel.txt`,
  with `"state":{"status":"error"}` and no file contents returned. Test plugin removed after
  the test. Full evidence: `evidence/precondition-3.0.md`. The `stop` condition never engaged —
  the plugin was built only on this evidence, never on assumption (tasks.md 3.0 / B9).

### 3.1 — design.md D7 recorded

- D7 records the resolved placement: OpenCode plugin on `tool.execute.before`; phase machine
  `idle → decision_declared → approved → acting → closed`; the `declare_decision` /
  validation / `close_decision` tools; edit-capable classification incl. `bash` itself; the
  subagent spawn gate (deny-by-permission-profile); and the hook-feasibility precondition.
  D3 now cites D7. An **implementation-status** note was appended summarizing this build and
  pointing at the evidence.

### 3.2 — The enforcement plugin (`.opencode/plugins/decision-gate.ts`)

- Shared phase state persisted to a state JSON (env `OPENCODE_DECISION_GATE_STATE`, else
  `<parent>/.opencode/decision-gate/state.json`).
- **`decide_declare`** — records a claimed decision id; callable only from `idle`.
- **`decide_validate`** (the PDP) — the only call that flips the phase to `approved`; checks
  structural completeness (decision_id, scope, scope_spec, goal, reason, informed_by, stage)
  and referential validity (every `informed_by` entry resolves as a file or as a pattern id
  inside a brain document), and that the decision_id matches the declaration. Never judges
  quality.
- **`decide_close`** — allowed only from `approved`/`acting`; moves the phase to `closed`
  (edit-capable work now stops at the gate until judging concludes).
- **`tool.execute.before`** (the PEP / I6+) — blocks every edit-capable call (`bash`,
  write/edit tools) unless the phase is `approved`/`acting`; the first permitted edit-capable
  call flips `approved → acting`. Read-only tools, `tools/probe` / `tools/validate` bash
  commands, and the governance tools themselves are never blocked.
- **`tool.execute.after`** — records each permitted edit-changing call into
  `${record_path}.worklog.json` (tool, args, outcome, decision id, timestamp) — machine
  evidence, not the agent's narrative.
- **`decide_cycle`** — returns the phase to `idle` only after judging concludes: outcome
  `judged-pass` requires all three verdicts PASS; disagreement rejects `judged-pass` and
  raises to the user; `user-ruled-*` requires the user's decision text and records it in the
  decision record. A new `declare_decision` cannot open while the previous cycle is unjudged.

### 3.3 — Subagent spawn gate (deny-by-permission-profile)

- The hook intercepts `task` calls and refuses them unless the phase is `acting` **when the
  target subagent has an edit/write/bash permission profile** — read from `.opencode/agent/`,
  `.opencode/agents/`, or `~/.config/opencode/agent/`; read-only profiles (e.g. the three
  judges, `explore`) are never blocked. The rule is generic — no subagent name is hardcoded.

### 3.4 — Work-comparison check + judging wiring

- **`decide_compare`** — deterministic conformance (same shape as I1–I5): declared
  `scope_spec` (array of `{tool, args_includes[]}`) vs the actual work log; PASS, or FAIL
  naming each out-of-scope entry; never comments on quality/style.
- Judging sequencing enforced by the phase machine — `closed` gates `decide_cycle`, which
  resets to `idle` only on judged-pass-all-agree or a user ruling.
- `tools/validate`'s I1–I5 behavior is unchanged (verified 4.4).

### 4.1–4.7 — Verification (all PASS)

- **4.1 Happy-path dry-run** — scripted cycle: pre-declare `write` refused with the gate
  error → declare → validate (approved) → act within scope (bash + write) → close → compare
  PASS → judged-pass (3× PASS) → idle. Phase trace: `idle → decision_declared → approved →
  acting → closed → idle`. (`evidence/dryrun-4.1.md`)
- **4.2 Out-of-scope dry-run** — `scope_spec` covered only `mkdir`; the agent also wrote an
  undeclared file. The PEP allowed it (phase approved/acting) but `decide_compare` **FAIL**ed
  naming `write …extra.txt`; the extra work was **not** silently accepted — the cycle routed
  to the user (`user-ruled-continue`, ruling recorded). (`evidence/dryrun-4.2.md`)
- **4.3 Judge-disagreement dry-run** — comparison PASS but one judge returned FAIL;
  `decide_cycle` refused `judged-pass` (`"judged-pass requires all three judges to agree
  (PASS); disagreement must be raised to the user"`); the user's ruling (`user-ruled-revise`)
  was recorded verbatim in the decision record. (`evidence/dryrun-4.3.md`)
- **4.4 Scope-held check** — 0 of the 32 Gap-28 / enforcement materials in
  `methodology/intent/mental-model/` (that dir still holds exactly the 7 pre-existing files);
  `tools/validate` I1–I5 unchanged. (`evidence/verify-4.4.md`)
- **4.5 D9 linkage** — skeleton.md Part 4 records the decision sub-lifecycle **is** the
  event-gate mechanism `raw-footage-shot-discovery` D9 recorded. (`evidence/verify-4.5.md`)
- **4.6 Precondition evidence** — recorded and PASS on installed OpenCode 1.18.30; the plugin
  claims work only on that evidence. (`evidence/verify-4.6.md` + `precondition-3.0.md`)
- **4.7 Spawn-gate dry-run** — `task general` refused at `idle` and at `approved`
  (verbatim gate errors), `task explore` (read-only profile) permitted with no decision,
  `task general` permitted once `acting`. (`evidence/dryrun-4.7.md`)

The dry-runs surfaced two real bugs, both fixed and re-verified: the phase transition helper
was recording transitions without advancing `s.phase`; and the work-log writer was logging
read-only calls, which the conformance check would then flag as out-of-scope. Both fixes are
in the final plugin; the evidence above was re-recorded against the fixed version.

## Verification — scope

- Only the permitted files changed (Scope above). `tools/` untouched — still exactly
  `probe`, `edit`, `validate`.
- No knowledge-base **material** file modified, added, or ranked — only `index.md`'s
  navigation changed.
- `methodology/intent/mental-model/` and `methodology/intent/ontology/` not changed by this
  work; 0 of the 32 materials present there.
- The plugin typechecks clean (`tsc --noEmit`, strict, against `@opencode-ai/plugin` 1.18.29;
  `@types/node` added as a devDependency in `.opencode/`).
- Dry-run evidence lives in `/tmp/opencode/dryrun-decision-governance/`, outside the repo;
  the change docs carry compact per-run evidence files in
  `openspec/changes/decision-governance-enforcement/evidence/`.

## Benchmarks B1–B11

| Benchmark | Outcome |
| --- | --- |
| B1 — framework docs describe the mechanism (I6+, sub-lifecycle, artifacts, comparison, judging, citations, D9 linkage) | PASS (1.1–1.4, 4.5) |
| B2 — undeclared actions are refused by the hook before executing | PASS (4.1 step 0; plugin `tool.execute.before`) |
| B3 — PDP: declare only from idle; incomplete/unresolved declarations rejected with reason; only validate flips to approved | PASS (plugin decide_declare/decide_validate; 4.1/4.2/4.3 phases) |
| B4 — edit-capable classification holds: bash + write/edit gated; read-only + governance never blocked | PASS (4.1 step 3a gated bash under idle; read-only `explore` spawn free) |
| B5 — only tagged calls run and are recorded (work log: tag/args/timestamp/outcome) | PASS (4.1 worklog content) |
| B6 — deterministic comparison: in-scope passes, out-of-scope fails naming the mismatch, not silently accepted | PASS (4.1, 4.2) |
| B7 — judges must all agree; disagreement/failure → stop + user ruling recorded; new decision blocked until judged | PASS (4.3; `judged-pass` refused on FAIL) |
| B8 — run leaves a complete trail (plan, validation report, decision records, work log) | PASS (4.1 artifacts `dec-001.json*`, worklog, output file) |
| B9 — hook precondition proven, not assumed | PASS (3.0 evidence, 4.6) |
| B10 — spawn gate generic by permission profile | PASS (4.7; `general` = edit-capable profile, `explore` = read-only) |
| B11 — scope held: 0 materials in mental-model, I1–I5 unchanged, tools/ gained nothing, no material gathered | PASS (4.4) |

## Artifacts

- `openspec/tasks/TASK-014/implementation-report.md` (this file)
- `openspec/tasks/TASK-014/task.md`, `testing.md` (pre-existing)
- `openspec/changes/decision-governance-enforcement/` — `design.md` (D7 + implementation
  status), `tasks.md` (18/18 complete), `evidence/` (precondition-3.0, dryrun-4.1/4.2/4.3/4.7,
  verify-4.4/4.5/4.6)
- `.opencode/plugins/decision-gate.ts` (the enforcement plugin)
- Dry-run evidence (outside repo): `/tmp/opencode/dryrun-decision-governance/` — prompts,
  run streams (`run-4.1b/4.2/4.3/4.7.json`), `gate-state.json`, `dec-00*.json` (records),
  `*.worklog.json`, `*.log` (audit), `output.txt`

## Notes

- `skeleton.md` stayed structural — it gained the mechanism and its citations, no craft rules,
  pacing numbers, or engine syntax.
- The mechanism checks structure, never craft — nothing in it scores, ranks, or rejects work
  on taste or style (spec scenario "Structurally valid but unconventional decision passes").
- The decision gate is documented as a second **mechanical** edge; the three judges compare
  actual work to declared scope (governance), not creative quality.
- The plugin is auto-loaded from `.opencode/plugins/` on new OpenCode sessions (verified on
  1.18.30); the current builder session predates the plugin, so its own edits were not gated.
- A tester session per `testing.md` (checks C1–C14) is the next step; the evidence above
  already exercises the executed checks (C4, C5, C6, C7, C8, C9, C13).