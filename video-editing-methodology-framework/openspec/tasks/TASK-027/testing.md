# TASK-027 — Testing task (Checkpoint-50 plugin)

## What this is

A separate testing session, independent of the implementer (you did not build
this work). You verify the finished work against the task
(`openspec/tasks/TASK-027/task.md`) and its benchmarks B1–B6, using the
implementer's report, the deterministic proof, and your own independent checks.
You record your verdict and full executed evidence.

## What was built (read this first, then verify — never trust prose)

The checkpoint-50 plugin: a session-scoped opencode plugin that watches the
video-editing session's context usage, fires **once at 50%**, injects a
checkpoint instruction via `experimental.chat.system.transform`, and clears its
once-flag on compaction so a second checkpoint becomes possible only after room
is freed. The injected instruction points at the framework's EXISTING
checkpoint procedure (`openspec/working-procedures/templates/checkpoint-50.md`,
tiny-chunk delegation) — no new procedure. Files:

- `plugins/checkpoint-50.ts` (project) ↔ `~/.config/opencode/plugins/checkpoint-50.ts`
  (global, byte-identical) — registered in `~/.config/opencode/opencode.jsonc`.
- `.opencode/agent/video-editing-agent.md` (+ global copy byte-identical) and
  `.opencode/skills/video-editing/SKILL.md` — checkpoint response wording.
- Proof harness under `/tmp/opencode/task027/`; evidence under `.saa/evidence/`.

## Checks

### C0 — Provenance / anti-drift (the harness must be valid evidence)

- The harness under `/tmp/opencode/task027/` must extract the plugin's scoping,
  detection, injection, and flag logic from the **LIVE loaded plugin**
  (`~/.config/opencode/plugins/checkpoint-50.ts`) and at run time re-extract and
  byte-compare (COPY CHECK), following the TASK-023/024/026 pattern. If the
  harness instead tests a private reimplementation or a stale copy, it is NOT
  valid evidence.
- PASS requires: the header names the live plugin path; COPY CHECK passes for
  every extracted element; exit 0 with a final ALL-PASS line.
- Reproduce the harness run yourself from the framework root and confirm the
  output ends with the ALL-PASS line and `exit 0`.

### C1 — B1: fires once at 50% in a video-editing session

- The harness drives the detection/injection logic with a controllable usage
  feed: no instruction injected below 50%; exactly one instruction injected at
  the crossing; absent before, present once after. Confirm the plugin's logic
  is genuinely driven by the scalable feed (not a hardcoded constant).
- PASS requires: deterministic evidence of the single-fire-at-crossing behavior.

### C2 — B2: once-per-session unless compaction frees room

- After the first fire, continuing below the threshold produces no second
  injection; a simulated compaction event clears the flag; re-crossing 50%
  after that makes a second injection possible.
- PASS requires: both legs demonstrated in the harness output (flag behavior
  on simulated compaction).

### C3 — B3: injected instruction matches the existing procedure

- The instruction text references `checkpoint-50.md` / the tiny-chunk
  procedure and does not define a new procedure (no invented checklist of
  steps). Read the instruction constant(s) in the plugin source yourself.
- PASS requires: the reference is present and no counter-invented procedure.

### C4 — B4: global deployment, byte-identical, registered, JSON valid

- `diff plugins/checkpoint-50.ts ~/.config/opencode/plugins/checkpoint-50.ts` →
  empty (run it yourself).
- The plugin is registered in `~/.config/opencode/opencode.jsonc`.
- The JSON still parses AND the decision gate remains registered (the
  implementer's edit did not break the existing config). Check the gate loads
  by confirming it is still listed and the JSON is valid JSON.

### C5 — B5: agent + skill wording

- `.opencode/agent/video-editing-agent.md` contains the checkpoint response
  (on the instruction: stop, perform the framework's checkpoint procedure,
  write `<workspace>/.opencode/checkpoint-state.md`, stop for the user's
  continue-or-not decision; resume only on the user's word), points at the
  existing procedure, and invents no new one.
- Global agent copy `~/.config/opencode/agent/video-editing-agent.md` is
  byte-identical to the project copy (run `diff` yourself).
- `.opencode/skills/video-editing/SKILL.md` has the short checkpoint-50
  reference.
- All pre-existing sections of the agent file and skill are intact (this was
  an addition, not a rewrite).

### C6 — B6: scope held + regressions + tooling

- The harness proves: a short video-editing session (below 50%) receives no
  instruction; a non-video session receives none regardless of usage.
- `tsc --noEmit --strict --target es2022 --module esnext --moduleResolution
  bundler plugins/checkpoint-50.ts` passes clean (run it yourself).
- `openspec validate --all` → all pass; `openspec doctor` → root ok (run them
  yourself in the framework repo).
- `git status` (framework repo): only the intended files — `plugins/checkpoint-50.ts`
  (new), `.opencode/agent/video-editing-agent.md`,
  `.opencode/skills/video-editing/SKILL.md`, this task's report/evidence files —
  plus the pre-existing state from earlier groups. Nothing else changed. Confirm
  `plugins/decision-gate.ts` and `openspec/specs/*` are untouched.
- No consumer workspace name: `grep -rn shorts-studio` over `openspec/tasks/TASK-027/`
  and `/tmp/opencode/task027/` finds nothing in this task's created content.

### C7 — Minimal independent check (spot-execution)

- Reproduce at least one behavioral claim yourself without the harness:
  extract the relevant logic from the LIVE plugin into a fresh module and run a
  small case — e.g. the usage-vs-50%-threshold decision for a known feed value,
  or the once-flag toggling across a simulated compaction. Record your command,
  output, and your extraction source's sha prefix. This mirrors the C3
  spot-execution precedent from TASK-026.

### C8 — Evidence preservation

- `.saa/evidence/TASK-027-testing-evidence.md` exists (non-/tmp; survives a
  reboot). Embed: your harness run output (full), the spot-execution output,
  the `diff`/sha of the two plugin copies, the `opencode.jsonc` registration
  snippet, the tsc output, the `openspec validate --all` + `openspec doctor`
  output, and the relevant `git status` excerpt. If anything cannot be
  reproduced (e.g. /tmp was wiped), say so explicitly and rely on the
  embedded evidence.

## Verdict

Record: **PASS** if every check C0–C8 passes with evidence; otherwise **FAIL**
naming the failing checks and what is missing. Leave the registry checkbox
for CHECKPOINT-50 PLUGIN UNCHECKED — ticking is the owner's (Architect's)
moment-three call after this report passes.

Then report the plain-language result back: which checks passed/failed, and
the evidence path.