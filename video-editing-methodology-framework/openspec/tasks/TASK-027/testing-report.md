# TASK-027 — Testing report (tester, separate session)

- Task: checkpoint-50-plugin — the 50%-context checkpoint trigger for video-editing sessions
- Change: `openspec/changes/checkpoint-50-plugin/`
- Report by: big-pickle (Software Assurance Agent, tester session)
- Date: 2026-09-19
- Methodology: `TASK-027-prescribed-verification` 1.0.0 (prescribed-checklist)
- Checks source: `openspec/tasks/TASK-027/testing.md` (C0–C8); benchmarks `openspec/tasks/TASK-027/task.md` (B1–B6)
- Evidence file: `.saa/evidence/TASK-027-testing-evidence.md` (full outputs embedded)
- Session type: verification-only — nothing built, fixed, or changed by this session

## Verdict

**PASS** — C0 ✓ C1 ✓ C2 ✓ C3 ✓ C4 ✓ C5 ✓ C6 ✓ C7 ✓ C8 ✓

The checkpoint-50 plugin delivers the claimed behavior: triggered by real per-message token figures, fires exactly once at 50% in a video-editing session, re-armed only by compaction, injects the framework's EXISTING checkpoint procedure (no new procedure), deployed byte-identical to the global plugins dir and registered, agent+skill wired, scope held, tooling green, and evidence preserved.

## Check results

### C0 — Provenance / anti-drift — PASS

Fresh harness run reproduced from the framework root:

```
node --experimental-strip-types /tmp/opencode/task027/e2e-runtime.ts > /tmp/opencode/task027/tester-run-output.txt 2>&1
EXIT=0
E2E VERIFY: ALL PASS (58/58)
```

COPY CHECK: all 6 extracted bodies + the `CHECKPOINT_INSTRUCTION` literal are byte-identical to the LIVE loaded plugin (`~/.config/opencode/plugins/checkpoint-50.ts`), plus 6 body round-trip checks and the folded byte-identity check. The harness header names the live plugin path. Full output in the evidence file.

### C1 — B1 fires once at 50% — PASS

Harness group (a): below 50% → no injection (`len=0`); past 50% → exactly one (`len=1`); the injected text is the constant; later turns above 50% → no re-fire (`lens=0,0`). Also independently confirmed in my spot-execution (T1/T2/T5).

### C2 — B2 once-per-session unless compaction frees room — PASS

Harness group (d): after the first fire, a simulated compaction event clears the once-flag (`fired=false`) and resets usage (`used=0`); re-crossing 50% after compaction fires a second checkpoint (`len=1`). Both legs demonstrated. Also independently confirmed (T5/T6/T7/T8/T9).

### C3 — B3 instruction references existing procedure — PASS

Harness group (e) passes all six sub-checks. I read the `CHECKPOINT_INSTRUCTION` constant in the live plugin source: it references the existing `tiny-chunk-delegation.md` (Step 2.5) and the existing fill-in template `templates/checkpoint-50.md`, names the artifact `<workspace>/.opencode/checkpoint-state.md`, tells the agent to stop, and waits for the user's continue-or-not decision. No new procedure is authored in the instruction.

### C4 — B4 global deployment byte-identical + registered — PASS

- `diff plugins/checkpoint-50.ts ~/.config/opencode/plugins/checkpoint-50.ts` → exit 0 (identical).
- sha256 both copies: `3ccfa5c4ad327fd293108b8e372bcee6cec58e4cb9312494453258ad3e1b586e`.
- No MIRROR header (fresh file pair — project and global are the same bytes).
- `~/.config/opencode/opencode.jsonc` fully parses as JSON (string-aware JSONC strip), the checkpoint plugin is registered (last entry), and the decision gate remains registered.
- `tsc` and `openspec` tooling also operate on these exact files (see C6).

### C5 — B5 agent + skill wiring — PASS

- Global agent copy byte-identical to the repo copy: diff exit 0, sha `541fe3e9…` both.
- Agent: `## The checkpoint-50 stop` section added at line 254 — stops editing immediately, points at the existing tiny-chunk Step 2.5 and the existing template (explicitly "not a new one"), names the artifact path, stops for the user's decision. All pre-existing headings remain.
- Skill: `## 7. The checkpoint-50 stop` added at line 262 — same content, references the existing template, stops for the user. Pre-existing sections 1–6 + Consumers are external intact.
- Addition not rewrite: `git diff HEAD` on both files contains zero `-` lines mentioning checkpoint (the diff's other deletions are pre-existing uncommitted state from earlier groups).

### C6 — B6 scope held + regressions + tooling — PASS

- Regressions: short video-editing session below 50% → no instruction (`used=425/limit=2000`); non-video session at >100% usage → no injection (`len=0`).
- `tsc --noEmit --strict --target es2022 --module esnext --moduleResolution bundler plugins/checkpoint-50.ts` → exit 0, clean.
- `openspec validate --all` → 8 passed, 0 failed; `openspec doctor` → root ok.
- `git status --porcelain` → only the intended files plus pre-existing state. `plugins/decision-gate.ts` untouched by this change (its working-tree diff is the pre-existing declared-brain work; mtimes 2026-09-17). Main specs (`openspec/specs/*.md`) show pre-existing M from earlier groups (mtimes 06:42/06:43), NOT a change here — the change's spec content is delta-only under `openspec/changes/checkpoint-50-plugin/specs/`.
- No consumer workspace name: `shorts-studio` appears zero times in the plugin, both agent copies, the skill, the implementation report, and the harness dir. The only occurrences in the repo are the task's own prohibition sentences in `task.md:71`/`testing.md:101`.

### C7 — Minimal independent check — PASS

My own spot-execution, independent of the harness, splices the six functions + instruction from the LIVE plugin into a fresh module and drives a 50%-of-20000 scenario through the plugin's own maps.

```
node --experimental-strip-types /tmp/opencode/task027/spot-check.ts
SPOT CHECK: PASS (13/13)
SPOT_EXIT=0
```

Confirms: below-50% silence, exactly-once at the crossing, no re-fire, compaction clears flag+usage, second fire after compaction, non-video never fires, and byte-identity of my splice with the live plugin (sha256 prefix `3ccfa5c4ad327fd2`). Full output in the evidence file.

### C8 — Evidence preservation — PASS

`.saa/evidence/TASK-027-testing-evidence.md` exists (non-/tmp) and embeds: the full harness run output (58/58, exit 0), the spot-execution output (13/13, exit 0), plugin diff/sha pair, opencode.jsonc registration snippet, agent/skill heading excerpts, tsc output, openspec validate --all + doctor outputs, and the git status excerpt. The `/tmp/opencode/task027/` harness location is documented; the evidence file intentionally embeds full outputs so a `/tmp` reboot loss cannot destroy the proof.

## Known limitations / notes

- As designed (testing.md), the deterministic proof re-enacts the hooks via a controllable usage feed instead of a long-lived live session (a short real session cannot pass 50% of the context limit; a long one is impractical in this CLI).
- The implementation-side `.saa/evidence/TASK-027-compliance-report.md` exists and was left intact (this tester's evidence is in the separate testing-evidence file above).

## Checkbox

The registry checkbox for **CHECKPOINT-50 PLUGIN** (and the tasks-registry entry) is left **UNCHECKED** — ticking is the owner's (Architect's) moment-three call after this report is accepted.