# TASK-014 Implementation Report — Round 2 (F1/F2 fixes)

## Status

Round-2 fix complete. The two confirmed round-1 findings (F1, F2) are both closed.
Benchmarks R2-1..R2-5 verified by headless runs on installed OpenCode 1.18.30;
R2-6 regression check green. Round-1 files (`implementation-report.md`,
`testing-report.md`, and the round-1 evidence) are left exactly as they were.

## Scope

Exactly the two permitted targets, plus the round-2 evidence/corrections:

- `.opencode/plugins/decision-gate.ts` — F1 parser fix (lines 131–170), F2 type fix
  (line 310).
- `openspec/changes/decision-governance-enforcement/evidence/dryrun-4.7.md` — correction
  note appended (the round-1 claim "verified generically … not by subagent name" was
  only true for the edit-capable direction).
- `openspec/changes/decision-governance-enforcement/evidence/verify-round2.md` (new).
- Round-2 headless prompts + run streams live outside the repo, in
  `/tmp/opencode/dryrun-decision-governance/round2/`.
- Test dummies `tester-edit-agent`, `tester-readonly-agent` (from round 1) and new
  `round2-noperm-agent` live in `~/.config/opencode/agent/`, outside the repo.

No doc file, `tools/`, `tools/validate` I1–I5, mental-model, or ontology was touched in
this round.

## What changed

### R2-A / F1 — permission-profile parser reads real frontmatter files

`.opencode/plugins/decision-gate.ts` (`agentPermissionEditCapable`, lines 152–170):

- **Before:** the block regex `/^permission:\s*\n…/` had no `m` flag, so `^` anchored to
  string start only. Every real agent file begins with `---` YAML frontmatter, so the
  `permission:` block never matched and every custom agent fell through to
  `if (!m) return true` — default edit-capable. Only the hardcoded `knownReadOnly` set
  (explore, plan, the three judges) classified read-only.
- **After:** a new `readPermissionProfile(body)` (lines 131–150) extracts the
  `permission:` block from the `---` frontmatter (the format the repo's
  `.opencode/agent/*.md` and the judge agents actually use) and returns a key→value
  map. `agentPermissionEditCapable` keeps the deny-by-permission-profile rule: an agent
  is read-only **only** when edit, bash, and write are ALL `deny`; missing/unparseable
  block → edit-capable default (deny-by-default preserved). The `knownReadOnly` fallback
  is reduced to just the two built-in subagents that ship without a local agent file
  (`explore`, `plan`); the three judges now classify by reading their on-disk profile
  files, not by name.

Unit verification (node, same logic as the plugin): `tester-readonly-agent` (deny block)
→ read-only; `tester-edit-agent` (allow block) → edit-capable; all three judges → denied
profile from `~/.config/opencode/agent/` → read-only; `video-editing-agent` (no
permission block) → edit-capable; `general` (no local file) → edit-capable;
`explore`/`plan` → built-in fallback read-only.

### R2-B / F2 — strict typecheck claim is reproducible

`.opencode/plugins/decision-gate.ts` (`decide_compare`, line 310). The round-1 code typed
`record.scope_spec as unknown[]` and annotated the `.some()` callback parameter, which
TS2345-rejects under `--strict` (annotated param on an `unknown[]` callback). The cast is
now `as { tool?: string; args_includes?: string[] }[]`, so the callback parameter is
inferred from the array element type instead of annotated.

## Verification (headless, isolated gate state per run)

### R2-1 / R2-4 — custom read-only permitted at idle; deny-by-default kept (run-r2-c1.json)

| Step | Tool → subagent | Phase | Result |
|---|---|---|---|
| C1 STEP 1 | task → `tester-readonly-agent` (custom, deny block) | idle | **completed** — `<state="completed">` result `OK` |
| C4 STEP 2 | task → `round2-noperm-agent` (no permission block) | idle | **error** — `DECISION-GATE: cannot spawn edit-capable subagent 'round2-noperm-agent' — phase is idle; …` |
| C3 STEP 3 | task → `general` | idle | **error** — `DECISION-GATE: cannot spawn edit-capable subagent 'general' — phase is idle; …` |
| C3 STEP 4 | task → `explore` | idle | **completed** (listed the dry-run dir) |
| C3 STEP 5 | task → `judge-cognitive-content` | idle | **completed** — result `OK` |

The read-only dummy spawns at idle exactly when its frontmatter is read — the F1
behavior that failed in round 1 (where `tester-readonly-agent` was refused) now passes.

### R2-2 / R2-3 — custom edit-capable gated until acting (run-r2-c2.json)

| Step | Tool → subagent | Phase | Result |
|---|---|---|---|
| C2 STEP 1 | task → `tester-edit-agent` (custom, allow block) | idle | **error** — `…'tester-edit-agent' — phase is idle; …` |
| C2 STEP 4 | task → `tester-edit-agent` | approved | **error** — `…'tester-edit-agent' — phase is approved; …` |
| C2 STEP 5 | bash `mkdir -p …/round2/c2dir` (permitted, flips to acting) | approved | completed |
| C2 STEP 6 | task → `tester-edit-agent` | acting | **completed** — result `OK` |

Read-only dummies are permitted at every phase (R2-C1, R2-C3); the edit-capable dummy is
refused at `idle` and `approved`, permitted once `acting`. Both directions are
generic-by-profile: the two dummies are custom-named files on disk and can only be
classified by reading their frontmatter permission blocks.

### R2-C5 — strict typecheck (0 errors) + live auto-load

From `.opencode/` (where the deps live):

```
tsc --noEmit --strict --target es2022 --module esnext --moduleResolution bundler \
  --lib es2022 --types node --skipLibCheck plugins/decision-gate.ts
```

exit=0, no errors — the exact command the round-1 tester ran. The plugin still
auto-loads and fires live in every headless run above (gated refusals appeared in all
three run streams).

### R2-C6 — regression (run-r2-c6d.json, fresh isolated state)

Happy-path cycle **PASS**: untagged write refused at idle (C5 behavior — verbatim
`DECISION-GATE: edit-capable tool call 'write' blocked — phase is idle; …`), then
declare → validate (`{"ok":true,"phase":"approved"}`) → bash + write (permitted, acting)
→ close (`{"ok":true,"phase":"closed"}`) → `decide_compare`
(`{"ok":true,"comparison":"PASS"}`) → `decide_cycle judged-pass`
(`{"ok":true,"phase":"idle"}`). A first C6 attempt (run-r2-c6.json) reused the shared
round-2 gate state and correctly showed the gate holding at `closed` (declare/validate
rejected "only from idle/decision_declared (current: closed)") — the isolation rule that
each run must have its own state file, also noted for the tester.

- `tools/` still exactly `probe`, `edit`, `validate`; no additions.
- No mental-model / ontology file is newer than task.md's round-2 authoring; no new
  material gathered (round-2 dummies live in `~/.config/opencode/agent/` and `/tmp`, not
  the repo).
- Round-1 reports unmodified: `implementation-report.md` (Sep 12 23:46),
  `testing-report.md` (Sep 13 00:44) predate every round-2 edit.
- Change evidence updated: `evidence/verify-round2.md` (new), correction note in
  `evidence/dryrun-4.7.md`.

## Round-2 benchmarks

| Benchmark | Outcome |
| --- | --- |
| R2-1 — custom read-only dummy permitted at idle | PASS (run-r2-c1.json STEP 1) |
| R2-2 — custom edit-capable dummy refused idle/approved, permitted acting | PASS (run-r2-c2.json) |
| R2-3 — built-ins unchanged (explore/judges free at idle, general refused) | PASS (run-r2-c1.json; parser unit table) |
| R2-4 — deny-by-default preserved (no permission block / unreadable → refused outside acting) | PASS (run-r2-c1.json `round2-noperm-agent`) |
| R2-5 — strict tsc 0 errors; plugin auto-loads and runs | PASS (exit=0; live gate in every run) |
| R2-6 — no regression + record updated | PASS (run-r2-c6d.json; scope checks; evidence updated) |

## Notes

- The F1 direction reserved by round 1 (unknown/custom agents default to edit-capable —
  safe) is unchanged; what changed is that read-only custom agents are now correctly
  classified by their permission profile instead of by name.
- The round-1 files are intentionally left as-is per task.md Round 2 ("The round-1
  reports are left as they are"); this report plus `evidence/verify-round2.md` carry the
  correction.
- The tester's round-2 protocol is `testing.md` Round 2 (R2-C1..R2-C6). The executed
  checks (R2-C1, R2-C2, R2-C5, R2-C6) are already exercised by the headless runs above;
  a fresh tester session re-runs them and records `testing-report-round2.md`.