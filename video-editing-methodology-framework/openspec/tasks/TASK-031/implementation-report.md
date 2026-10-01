# TASK-031 — Implementation report — REMOVE THE VALIDATE LAYER

Built by: the Builder session (openspec-architect)
Build date: 2026-09-25
Change: `openspec/changes/remove-validate-layer/` — proposal, design, tasks,
3 delta specs (`agent/video-editing`, `agent/decision-subagent`,
`methodology/video-editing`); `openspec validate --all` 11/11 PASS.

## What was built

### 1. Gate surgery — `decide_validate` removed, `decide_declare` absorbs the declaration (both copies)

Edited `~/.config/opencode/plugins/decision-gate.ts` (loaded global copy) first,
then rebuilt the repo mirror `plugins/decision-gate.ts`.

- **`decide_validate` deleted entirely** — its schema (`decision_id`, `scope`,
  `scope_spec`, `goal`, `reason`, `informed_by`, `domain_consulted`, `stage`,
  `record_path`) and its handler (record write with `declared_at`, structural +
  referential checks, `approved` transition) are gone. `rg "decide_validate"`
  = 0 in both copies.
- **`decide_declare` now absorbs the declaration.** It takes the full payload
  (`decision_id, scope, scope_spec, goal, reason, informed_by[],
  domain_consulted, record_path`), writes the decision record JSON with
  `declared_at` set at declare time, enforces the **structural completeness**
  check only (fields present, non-empty; no referential/brain resolution), and
  transitions the phase straight to `acting` in the same call. Its error text is
  `declaration incomplete: missing <field>`; it refuses a declare only when a
  non-editing chore is open or the structural shape is incomplete.
- **No `approved` phase.** The decision track is
  `idle → decision_declared → acting → evaluating → closed → idle`
  (`decision_declared` kept per task.md line 31). `type Phase` no longer contains
  `"approved"`. The header phase-machine comment reads
  "validate layer removed 2026-09-25, change remove-validate-layer".
- **`decide_amend`** kept its structural shape check behavior (decision_id
  matches, non-empty; phase stays acting); wording changed from "PDP shape
  check" to "structural shape check".
- **Everything else on the decision track untouched in behavior**: scope
  enforcement, work log, `decide_compare` ("LATEST declared scope"),
  `decide_close` (opens evaluation, blocks edit-capable calls), `decide_cycle`
  (three judges, user ruling), the three judges.
- **Chore track untouched** — no chore tool/schema/phase changed; two comments
  reworded only ("no PDP and no brain" line retained, description of the
  declare→acting move).
- Dead helpers removed: `brainResolves`, `grepBrain`,
  `declaredDomainBrainDirs` (the referential/brain-resolution machinery they
  served is gone with the validate layer). `domainConsultedError` kept — it
  backs the structural `domain_consulted` presence check at declare.
- `GOVERNANCE_TOOLS` no longer includes `decide_validate`; the spawn message
  says "(acting)" not "(approved + opened)"; the before-hook edit-capable guard
  reads `if (s.phase !== "acting")` with message "...phase is ${s.phase};
  declare a decision (decide_declare) before edit-changing work"; the
  approved→acting transition block is gone; `editingAlive = s.phase === "acting"`.

### 2. Agent and skill text (both mirrors, byte-identical)

- **`.opencode/agent/video-editing-agent.md`** (+ `~/.config/opencode/agent/`,
  byte-identical): two-job flow — Job 1 gather the whole package (probe media,
  shot discovery, shot list, master plan, skill/procedures/materials); Job 2
  hand the whole package to the decision sub-agent
  ("this is the skill, what the owner said, the videos/sounds/analysis — what
  is your decision?") and execute the returned methodology; provide-and-re-present
  when the sub-agent requests more probing/analysis. The agent SHALL NOT derive
  craft judgment or methodology itself. Declare-before-acting wording: the
  declaration moves directly to acting, no approval checkpoint. Tools list drops
  `decide_validate`.
- **`.opencode/agent/decision-subagent.md`** (+ global mirror, byte-identical):
  methodology-decider role — receives the whole package, decides the methodology
  (what to change, where, how much, when to stop), may request more
  probing/analysis (loop, provide-and-re-present), returns short plain-word
  decision documents with citable brain elements for the acting agent's
  `informed_by`; "not enough information" rather than guess. Non-edit-capable
  artifact-writer profile intact (`edit: deny`, `write: allow` for its own
  thinking artifacts, `artifact_writer: true` marker in description).
- **Judge files** (all three, repo + global): verified — no wording references
  the validate layer / approval (grep clean), their description carries the
  artifact-writer marker so the gate classifies them non-edit-capable. No
  validate-layer-related edit was needed for this change (their current content
  already evaluates post-work against the decision record, work log, and work
  report).
- **`.opencode/skills/video-editing/SKILL.md`**: the enforced lifecycle step now
  reads **gather → consult decision sub-agent → declare → plan → edit within
  declared scope → validate → judge → report** (§1 process, §2 steps 1-3, §4
  workflow header line + steps 1-9, step-number corrected: Judge is step 8,
  Report is step 9). No `approved` step, no validate-layer mention. Frontmatter
  `description` updated to the same flow.

### 3. Working procedure and runbook

- **`openspec/working-procedures/decision-subagent.md`**: purge validate/
  approved/PDP references; declared scope wording; lifecycle line corrected to the
  spec order **(see flag F2 below)**.
- **`openspec/working-procedures/route-file.md`**: "approved scope" → "declared
  scope".
- **`openspec/working-procedures/domain-precedence.md`**: removed the dangling
  `brainResolves`/PDP reference; replaced with the judges-verify-post-work
  wording.
- **`openspec/tasks/TASK-030/chore-demo.md`**: the dec-001 section drops the
  `decide_validate` call; the lifecycle reading is declare (writes the record,
  moves straight to acting) → run the episode → close → judges → closed. The
  recorded demo artifacts (dec-001/chore-001 record JSONs) were produced under
  the old lifecycle and were **not** rewritten (historical records left intact).

## Verification (run by the Builder before hand-off)

| Check | Result | Evidence |
|---|---|---|
| `node --check` both gate copies | PASS | `GLOBAL SYNTAX OK`, `REPO MIRROR SYNTAX OK` |
| Mirror parity (global vs repo mirror) | PASS | `diff <(sed -n '1,4p' mirror; sed -n '12,$p' mirror) global` → empty; `diff <(sed '1,11d' mirror) <(sed '1,4d' global)` → empty (only the 7-line MIRROR header differs) |
| `openspec validate --all` | 11/11 PASS | `Totals: 11 passed, 0 failed` (incl. change/remove-validate-layer) |
| Grep `decide_validate` | 0 in both gate copies | `rg` on global + mirror |
| Grep `approved` (gate) | only the legitimate negation | global line 507: "There is no separate approval step and no approved phase." (mirror identical) — describing the absence |
| Grep agents (repo + global) | clean | no `approved` / `decide_validate` / PDP wording |
| Grep skill, working procedures, runbook | clean | no `approved` / `decide_validate` / PDP wording |
| Agent mirrors | byte-identical | `cmp` PASS for both agent files; `cmp` PASS for all three judge files |
| State machine | no `approved` phase | `type Phase` union + phase-machine comments verified; field `approved_at` removed |
| Chore track | untouched | no chore schema/tool/phase change |

Deterministic grep sweep across the in-scope files (gate both copies, agents,
skill, working procedures, runbook): no `decide_validate`, no `approved` phase
wording, no "PDP" (the single `approved` hit is the negation describing the
removed phase; two gate comments mention the removed layers only to say they
are gone).

## The fixture-session proof — delegated to the governed tester (checks 3.2, 4.2)

The behavioral proof end-to-end (declare writes the record and moves straight to
acting with no `decide_validate` and no `approved` phase; the decision sub-agent
decides the methodology from the handed package with the request-more loop;
in-scope conformance passes; out-of-scope work flagged; undeclared edit-capable
calls still refused; judges both-PASS and disagreement/user-ruling paths; chore
track still closes judged-pass) **requires a governed `video-editing-agent`
session**, per `openspec/tasks/TASK-030/chore-demo.md` §1:

- the gate's `isVideoEditingSession` binds enforcement to `video-editing-agent`
  primary sessions only — the Builder/`openspec-architect` session is not one;
- the runbook explicitly says the Builder, tester, or Architect session must NOT
  run the demo and would be deterministically refused at `chore_cycle`;
- the gate's `statePath()` resolves from `process.cwd()`, so driving the gate
  tools from this session would write the framework's **real**
  `.opencode/decision-gate/state.json`, not a fixture.

Therefore the fixture re-run is the **tester's** job (`openspec/tasks/TASK-031/
testing.md` checks 13-19), launched as a fresh governed `video-editing-agent`
session with cwd = a scratch fixture (never a real consumer workspace). The
runbook is updated to the new lifecycle and ready to re-run. The Builder's
deterministic verification — which is what CAN be executed outside a governed
session — is complete above. Tasks 3.2 and 4.2 remain unchecked pending the
tester's governed fixture run.

## Flags for the tester / owner

- **F1 — `bash: allow` retained despite "SHALL deny edit and bash".**
  The decision-subagent delta spec says its permission profile "SHALL deny edit
  and bash". The actual agent file keeps `bash: allow` because opencode's
  subagent platform requires it (the artifact-writer mechanism needs bash /
  read tooling; `edit: deny` + `write: allow`-only-for-artifacts is what the
  gate keys on for edit-capable classification). Kept as-is; documented here so
  the discrepancy is a conscious, recorded decision, not an oversight.
- **F2 — order inconsistency between tasks.md and the delta spec (spec wins).**
  `tasks.md` 2.4/2.5 prose said "gather → declare → consult decision sub-agent".
  The `agent/video-editing` delta spec is explicit that the sub-agent is
  consulted **before declaring** ("SHALL consult it ... before declaring a
  decision and again at Plan"; scenario "Agent delegates before declaring"). The
  spec is the contract, so all files (skill §1/§2/§4, agent lifecycle,
  working procedure, runbook) render **consult → declare**. The working
  procedure's lifecycle line was corrected from "gather → declare → consult" to
  "gather → consult decision sub-agent → declare → act → judges → closed", and
  tasks.md 2.4/2.5 were annotated accordingly.
- **F3 — historical demo records untouched.** The TASK-030 demo artifacts
  (`dec-001.json`, `chore-001.json`, work logs) were recorded under the old
  lifecycle (their transitions include `approved`) and remain valid historical
  records — not rewritten, per design D4 and tasks.md 3.1. The framework's
  `.opencode/decision-gate/state.json` is untouched (`phase: idle`).
- **F4 — `openspec/plugins/decision-gate.ts` is a stale historical copy.**
  The `openspec/plugins/` path holds a tracked copy from the TASK-022-029 era
  (Sep 19, 42113 B) that is NOT the live mirror (the doc's own mirror is
  `plugins/decision-gate.ts`, now Sep 25, 55711 B, parity = MIRROR header only).
  Left unedited as out of scope; recommending it be deleted or explicitly marked
  stale in a follow-up so no future session mistakes it for a live copy.
- **F5 — gate-enabler historic docs quote the old "approved + opened" spawn
  message.** `openspec/tasks/TASK-030/gate-enabler-task.md` and
  `gate-enabler-implementation-report.md` quote the pre-change gate message in
  quoted form; they are TASK-030 historical records, out of the sweep (grep
  `approved` shows them, both as quotes of the old gate). Not rewritten.

## Files changed

- `~/.config/opencode/plugins/decision-gate.ts` (global, edited)
- `plugins/decision-gate.ts` (repo mirror, rebuilt, MIRROR header 7 lines)
- `.opencode/agent/video-editing-agent.md` + `~/.config/opencode/agent/`
- `.opencode/agent/decision-subagent.md` + `~/.config/opencode/agent/`
- `.opencode/skills/video-editing/SKILL.md`
- `openspec/working-procedures/decision-subagent.md`
- `openspec/working-procedures/route-file.md`
- `openspec/working-procedures/domain-precedence.md`
- `openspec/tasks/TASK-030/chore-demo.md` (dec-001 section; historical demo
  records untouched)
- `openspec/changes/remove-validate-layer/tasks.md` (checklist ticked; 3.2, 4.2,
  4.3-report-completion left for the tester's governed fixture run)

## Rollback

Revert the single gate file (both copies) plus the agent/skill/working-procedure/
runbook prose edits — the change is one plugin file plus prose (design
Migration Plan step 5). `openspec validate --all` re-runs 11/11 afterwards.