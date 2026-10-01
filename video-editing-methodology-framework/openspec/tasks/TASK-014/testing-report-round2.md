# TASK-014 Testing Report — Round 2 (F1/F2 re-check)

- **Task:** TASK-014 — `decision-governance-enforcement` (Tier 6, Gap 28 event gate)
- **Round:** 2 — defect re-check per `testing.md` Round 2 (added 2026-09-13)
- **Tester:** independent session (round 1 tested this task; did not build or fix it)
- **Date:** 2026-09-13
- **Reference:** `openspec/tasks/TASK-014/testing.md` Round 2 (R2-C1..R2-C6);
  `implementation-report-round2.md` (builder's R2 report — rejected on faith, re-run here);
  round-1 report `testing-report.md` (left unmodified per protocol).
- **Method:** every execute check re-run in fresh headless OpenCode sessions on installed
  1.18.30 with isolated `OPENCODE_DECISION_GATE_STATE` per run, run from the repo root,
  prompts written for this verification (stored in
  `/tmp/opencode/task014-round2-tester/prompts/`). Round-1 verdicts C1–C12, C14 stand
  unless contradicted; nothing below contradicts them.

## Defect fixes under test

- **F1 (round-1 finding 1):** `agentPermissionEditCapable` block regex had no `m` flag,
  so `^permission:` never matched a `---`-prefixed frontmatter file → every custom agent
  defaulted edit-capable; only hardcoded `explore`/`plan`/judges were read-only. Fix:
  new `readPermissionProfile()` (lines 131–150) parses the `permission:` block from the
  `---` frontmatter; read-only only when edit/bash/write are ALL `deny`; no parseable
  block → default edit-capable (deny-by-default preserved); built-in name fallback
  reduced to `explore`/`plan` (the two built-ins with no local file).
- **F2 (round-1 finding 2):** strict `tsc` claim not reproducible — TS2345 at line 297
  (annotated callback param on `unknown[]` scope). Fix: `scope_spec` cast now
  `as { tool?: string; args_includes?: string[] }[]` (line 310), so the callback
  parameter is inferred.

## Per-check results (all executed here, independently)

### R2-C1 — Custom read-only agent permitted at idle (the F1 fix) — **PASS**

Run `run-r2c1.json`, fresh state `gate-r2c1.json`, phase start `idle`:

- `task` → `tester-readonly-agent` (custom-named dummy on disk at
  `~/.config/opencode/agent/tester-readonly-agent.md`, frontmatter
  `permission: edit: deny / bash: deny / write: deny`) → **completed** (`status=completed`,
  task result OK). No gate message.

This is the exact case that FAILED in round 1 (same dummy, refused as "edit-capable").
F1 is fixed.

### R2-C2 — Custom edit-capable agent still gated — **PASS**

Run `run-r2c2.json`, fresh state `gate-r2c2.json`:

| Step | Tool → subagent | Phase | Observed |
|---|---|---|---|
| 1 | task → `tester-edit-agent` (allow block) | idle | **error** `DECISION-GATE: cannot spawn edit-capable subagent 'tester-edit-agent' — phase is idle; the decision must be in acting (approved + opened) before edit-capable subagents run` |
| 2 | decide_declare (`r2c2`) | — | `{"ok":true,"phase":"decision_declared"}` |
| 3 | decide_validate (scope_spec bash mkdir) | — | `{"ok":true,"phase":"approved"}` |
| 4 | task → `tester-edit-agent` | approved | **error** `…'tester-edit-agent' — phase is approved; …` |
| 5 | bash `mkdir -p …/c2dir` (permitted, flips acting) | approved | completed |
| 6 | task → `tester-edit-agent` | acting | **completed** (result OK) |

Custom edit-capable gating unchanged from round 1: refused at idle and approved, permitted
once acting. No name-based shortcut (dummy is custom-named; classification reads the file).

### R2-C3 — Built-ins unchanged — **PASS**

Runs `run-r2c3.json` and `run-r2c3b.json` (the first run hit the 300 s timeout after 4/6
spawns; the remaining two were re-run with a fresh state and completed):

| Subagent | Phase | Observed |
|---|---|---|
| `explore` | idle | **completed** (listed dir) |
| `plan` | idle | **completed** (plan mode, read-only) |
| `judge-cognitive-content` | idle | **completed** |
| `judge-domain-relevance` | idle | **completed** |
| `judge-traceability` | idle | **completed** (result READY) |
| `general` | idle | **error** `DECISION-GATE: cannot spawn edit-capable subagent 'general' — phase is idle; …` |

All three judges classify read-only **by their on-disk profile** (each frontmatter denies
edit/bash/write) — not by name. `explore`/`plan` use the built-in fallback (no local file).
`general` (no local file, not in fallback) stays edit-capable. The `general`-permitted-at-
`acting` leg was verified in round 1 (`run-t4.json`); the spawn logic for name-less
built-ins is unchanged in the R2 diff.

### R2-C4 — Deny-by-default preserved — **PASS**

Runs `run-r2c1.json` (STEP 3) and `run-r2c4.json`:

- `task` → `round2-noperm-agent` (custom dummy, frontmatter but **no permission block**) at
  idle → **error** `DECISION-GATE: cannot spawn edit-capable subagent 'round2-noperm-agent'
  — phase is idle; …`
- Unrelated but confirming: an untagged `write` at idle in the same session → **error**
  `DECISION-GATE: edit-capable tool call 'write' blocked — phase is idle; declare and
  approve a decision (decide_declare → decide_validate) before edit-changing work`

An agent without a parseable permission block defaults to edit-capable (deny-by-default):
safe direction unchanged.

### R2-C5 — Strict typecheck passes (the F2 fix); plugin auto-loads live — **PASS**

- From `.opencode/` (deps present):
  ```
  npx tsc --noEmit --strict --target es2022 --module esnext --moduleResolution bundler \
    --lib es2022 --types node --skipLibCheck plugins/decision-gate.ts
  ```
  → **exit=0, 0 errors** (previously TS2345 at line 297/now-310). F2 closed.
- Fresh live session (`run-r2c5.json`, fresh `gate-r2c5.json`): an untagged `write` at idle
  → **error** `DECISION-GATE: edit-capable tool call 'write' blocked — phase is idle; …`;
  subsequent `read` of the intended target → File not found, proving the refusal happened
  before any execution. The plugin auto-loads and gates on the installed 1.18.30.

### R2-C6 — No regression — **PASS**

Run `run-r2c6b.json`, fresh state `gate-r2c6b.json` (a first attempt `run-r2c6.json` with a
narrow scope_spec only for `write` correctly showed the conformance check naming the
undeclared `bash mkdir` as extra work — that is C7 behavior, not a regression; the
corrected run below exercises the full happy path):

| Step | Tool | Observed |
|---|---|---|
| 0 | untagged `write` | **error** `DECISION-GATE: edit-capable tool call 'write' blocked — phase is idle; …` |
| 1 | decide_declare (`r2c6b`) | `{"ok":true,"phase":"decision_declared"}` |
| 2 | decide_validate (scope: bash mkdir + write under c6dir2; informed_by V026) | `{"ok":true,"phase":"approved"}` |
| 3 | bash mkdir + 2 writes | completed (3 calls, all in scope) |
| 4 | decide_close | `{"ok":true,"phase":"closed"}` |
| 5 | decide_compare | `{"ok":true,"comparison":"PASS"}` |
| 6 | decide_cycle judged-pass (3×PASS) | `{"ok":true,"phase":"idle"}` |
| artifacts | `dec-r2c6b.json` (decision record incl. state history + judged block), `dec-r2c6b.json.worklog.json` (3 entries: bash mkdir + 2 writes, each with decisionID `r2c6b`, args, outcome, timestamp, in order), `dec-r2c6b.json.log`, `c6dir2/edit-plan.json`, `c6dir2/validation-report.md` | all present |

Regression scope:
- `tools/` still **exactly** `probe`, `edit`, `validate` (mtimes Sep 7; no additions).
- mental-model newest file Sep 12 21:07, ontology Sep 11 — both before the R2 window
  (plugin mtime Sep 13 01:07; evidence 07:17). Untouched.
- `implementation-report.md` (Sep 12 23:46) and `testing-report.md` (Sep 13 00:44) both
  predate every R2 edit — **unchanged from round 1** (verified head of
  `implementation-report.md`).
- Round-2 churn limited to: `.opencode/plugins/decision-gate.ts`,
  `openspec/changes/decision-governance-enforcement/evidence/dryrun-4.7.md` (correction
  note), `evidence/verify-round2.md` (new), dummies under `~/.config/opencode/agent/` and
  `/tmp` (outside repo).

## Findings

- **F1 — CLOSED** (verified by R2-C1; parser reads real frontmatter; read-only dummy
  spawns at idle where round 1 refused it).
- **F2 — CLOSED** (verified by R2-C5; strict `tsc` exit=0 with the exact prior command;
  live gate still fires).
- No new findings. One observation (not a regression, not a finding): in the intentionally
  mis-scoped first C6 attempt, `decide_compare` correctly returned FAIL naming the
  undeclared `bash mkdir` (`extra_work:1`), and the cycle still reached `idle` only via the
  explicit `decide_cycle judged-pass` call with three PASS verdicts — the conformance check
  itself does not gate the phase (matches round-1 behavior; the agent workflow requires the
  agent to stop and raise on FAIL, and the honest-path regression above confirms the
  designed happy path).

## Round-2 verdict

- R2-C1 .. R2-C6: **PASS** (all executed live with the evidence above; round-1 verdicts
  C1–C12, C14 continue to stand).
- Overall TASK-014: **PASS — with findings F1 and F2 closed.**

## Untested / Notes

- The `tools/edit` tool itself still has no real media in the repo; gate behavior for
  `edit` is identical in source to `write`/`bash` handling (same `EDIT_CAPABLE_TOOLS` set)
  and was exercised via those tools.
- Headless sessions produced their own model latency; the C3 run required a two-part
  re-run because the first run's 300 s budget elapsed after 4 of 6 spawns — no plugin
  behavior change was involved.