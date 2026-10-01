# TASK-028 — Testing report

Task: **workspace brain + entry file: unconditional brain check (gate-enforced),
per-workspace ENTRY.md as mandatory first read**
(`openspec/tasks/TASK-028/task.md` + `openspec/tasks/TASK-028/testing.md`).
Session: separate tester session (verification only), 2026-09-19.
Methodology: `TASK-028-prescribed-verification` 1.0.0 (prescribed-checklist).

## Verdict

**PASS** — C0 ✓ C1 ✓ C2 ✓ C3 ✓ C4 ✓ C5 ✓ C6 ✓ C7 ✓ C8 ✓

## What was tested

Independent re-verification that the live system implements the change and that the
builder's evidence is authentic, fresh, and reproducible:

- **C0** Provenance — builder evidence in-repo (`.saa/evidence/TASK-028-compliance-report.md`),
  global-first mirror parity holds:
  `sed '4,10d' plugins/decision-gate.ts | sha256sum` == `sha256sum
  ~/.config/opencode/plugins/decision-gate.ts` == `bfc9fba0115163da5bf03701d35d2c0ade399044236b053946cee4b0b5e572ea`
  (new post-change sha, not the pre-change `5e4b8557…`); MIRROR header lines 4–10 intact.
- **C1** Harness re-run — `node --experimental-strip-types /tmp/opencode/task028/e2e-runtime.ts`
  → **`E2E VERIFY: ALL PASS (53/53)`**, RUN_EXIT=0; COPY CHECK byte-identity to the live
  loaded gate (71/71 bytes), no skipped checks.
- **C2** Gate enforcement (B1) — decide_validate schema has `domain_consulted` after
  `informed_by`; `domainConsultedError` rejects missing/empty/whitespace, accepts the
  explicit "workspace absent — checked, none found" phrase and named workspace elements;
  wiring is same `missing`-array style as `informed_by` (not a separate early return);
  the record persists `domain_consulted`; `brainResolves` and the phase guard still run.
- **C3** Sub-agent (B2) — unconditional brain check on EVERY dispatch (`No dispatch
  condition may skip this check`), entry file read before brain navigation, conditional
  dispatch language removed (`(when the dispatch names a workspace and that workspace has a
  declaration)` = 0), `Domain consulted:` field embedded in the decision document; repo ==
  global byte-identical.
- **C4** Video agent (B3) — entry-file-first read section (ENTRY.md at workspace root,
  framework → methodology/manifest.md — one rule, not two), every dispatch (scout AND
  craft) always includes workspace context and names the workspace, passes
  `domain_consulted` to the PDP; repo == global byte-identical.
- **C5** Skill (B3) — explicit `## 0. Read the workspace entry file first` step 0; sections
  1–7 + Consumers intact; no global skill copy (project-local only).
- **C6** Working procedure + skeleton + manifest (B4) —
  `openspec/working-procedures/workspace-entry-file.md` (live index, mandatory first read,
  points-never-copies, manual update discipline); skeleton awareness-layer note present;
  `git diff HEAD -- methodology/manifest.md` empty (manifest still the front door);
  tiny-chunk-delegation and checkpoint-50 templates untouched.
- **C7** Regressions/tooling (B5) — `isVideoEditingSession` guards intact; declared-brain
  hard block intact; `tsc --noEmit --strict … decision-gate.ts` clean (exit 0);
  `openspec validate --all` 8/8; `openspec doctor` root ok; git status scoped;
  `shorts-studio` = 0 in gate/agents/skill/procedure/skeleton/specs (only the prohibition
  text itself in task files).
- **C8** Report — implementation-report.md maps every benchmark B1–B5 to evidence; evidence
  files present under `.saa/evidence/TASK-028-*`; the harness command + exit 0 are stated
  and were re-run fresh by the tester.

## Evidence

- `.saa/evidence/TASK-028-testing-evidence.md` — full check-by-check evidence, hashes, and
  the verbatim fresh harness run output (`E2E VERIFY: ALL PASS (53/53)`, exit 0).
- Builder's evidence: `.saa/evidence/TASK-028-compliance-report.md`;
  `/tmp/opencode/task028/proof-output.txt` (3499 B).
- Gate/agent shas (tester-gathered): gate (global + parity) `bfc9fba0…`;
  decision-subagent `01668a7c…` both copies; video-editing-agent `0e940b8a…` both copies.

## Not covered / notes

- Deterministic proof re-enacts the hooks with the extracted pure function and structural
  text checks; a live session exercising the gate's full plugin lifecycle end-to-end
  (declared decision → PDP reject on missing domain evidence) was not run — the wiring,
  schema, record-persistence, and behavioral lines cover the same semantics and match the
  task's prescribed checks.
- Registry task entry left **UNCHECKED** — ticking it is the Architect's call after
  reviewing this report, not the tester's.

(For the Architect: this report and `.saa/evidence/TASK-028-testing-evidence.md` are the
evidence of completion; the task registry checkbox remains unticked until reviewed.)