# TASK-027 Implementation Report — Checkpoint-50 plugin: context-triggered save-point at 50%

Date: 2026-09-19. Implementer: build agent (framework maintenance session),
report completed by primary agent after the build agent reported the
deliverables were incomplete.

## Status

Complete. The checkpoint-50 plugin is implemented, deployed globally
byte-identical, registered alongside the decision gate, wired into the
video-editing agent and skill, and proven by a deterministic harness that
extracts the live bodies from the **loaded plugin**
(`~/.config/opencode/plugins/checkpoint-50.ts`) and re-checks byte-identity at
run time. Result: **`E2E VERIFY: ALL PASS (58/58)`, exit 0**. Tooling is green
(`tsc --noEmit --strict` clean on the plugin; `openspec validate --all` 8/8;
`openspec doctor` root ok). Nothing else changed: opencode's compaction is not
registered or touched, the decision gate is untouched by this task, and no new
checkpoint procedure was authored — the injected instruction points at the
existing tiny-chunk / `checkpoint-50.md` procedure.

This report completes the two deliverables the build agent had not produced:
`openspec/tasks/TASK-027/implementation-report.md` (this file) and
`.saa/evidence/TASK-027-compliance-report.md`.

## Open technical point resolution (task 1.2, D2 — data surface)

The task's flagged open point — whether the installed SDK exposes per-message
token usage — is resolved **in the affirmative**. The installed SDK
(`~/.config/opencode/node_modules/@opencode-ai/sdk` **1.18.29**) exposes the
exact per-message token figures opencode measures and a compaction event:

- `types.gen.d.ts` line 128 `export type Message = UserMessage | AssistantMessage`;
  `AssistantMessage.tokens` at lines 117–125:
  `{ input, output, reasoning, cache: { read, write } }` — all five figures.
- `EventMessageUpdated` at lines 129–134: `{ type: "message.updated",
  properties: { info: Message } }` — per-message update carrying the tokens.
- `EventSessionCompacted` at lines 419–424: `{ type: "session.compacted",
  properties: { sessionID } }` — the compaction-confirmed signal.
- `Model.limit.context` at line 1278 (`export type Model`).

The plugin therefore reads **real session data**: `chat.params` populates the
session-scoping map and the model context limit; the `event` hook accumulates
`info.tokens` (input + output + reasoning + cache.read + cache.write) on every
`message.updated` per session; `session.compacted` clears the once-flag and the
accumulated usage. No fake counter exists — every figure comes from the
session. The plugin Hooks surface is confirmed in the plugin SDK
(`~/.config/opencode/node_modules/@opencode-ai/plugin/dist/index.d.ts`): `event`
(line 175), `chat.message` (line 187), `chat.params` (line 203),
`experimental.chat.system.transform` (line 265). The task's suggested
`experimental.session.compacting` hook is bypassed in favor of the `event`
`session.compacted` signal, which the task explicitly permits ("or to the
closest real compaction signal the SDK exposes") and is the semantic match — a
fire-and-listening event that confirms context was freed.

## What was built

### 1. Plugin — `plugins/checkpoint-50.ts` (145 lines, sha256 `3ccfa5c4ad327fd2…`)

- **Session scoping (1.1, D1)** — module-level `sessionAgents` Map
  (`sessionID → agent id`), populated by `chat.params` (`input.agent`, fires
  before every LLM turn) and `chat.message`, with `isVideoEditingSession`
  against the same `VIDEO_EDITING_AGENT = "video-editing-agent"` constant the
  decision gate uses. Non-video sessions see no checkpoint behavior.
- **Context-usage detection (1.2, D2)** — per-session accumulator
  (`sessionUsage`) fed by the `event` hook's `message.updated` token figures,
  compared against `model.limit.context` at threshold `0.5`. Summation mirrors
  what opencode measures (input/output/reasoning/cache.read/cache.write);
  monotonic per-message-id delta so repeated updates of the same message do not
  double-count.
- **One-shot injection (1.3, D3)** — `experimental.chat.system.transform`
  appends `CHECKPOINT_INSTRUCTION` to the session's `system` array the first
  time the threshold is crossed; a per-session in-memory `fired` flag prevents
  re-fire.
- **Once-flag clearing (1.4, D3)** — the `event` hook's `session.compacted`
  clears `fired` and resets accumulated usage, so a second checkpoint only
  becomes possible after a compaction frees room and usage crosses 50% again.
- **Instruction text (1.5, D4)** — references the EXISTING procedure only
  (tiny-chunk delegation, `checkpoint-50.md` template) and the artifact path
  `<workspace>/.opencode/checkpoint-state.md`; no new procedure steps are
  authored.
- **Typecheck (1.6)** — `tsc --noEmit --strict --target es2022 --module esnext
  --moduleResolution bundler plugins/checkpoint-50.ts` passes clean (exit 0).

### 2. Deployment (2.1–2.2)

- Global copy `~/.config/opencode/plugins/checkpoint-50.ts` is **byte-identical**
  to the project copy (`diff` empty; sha256 `3ccfa5c4ad327fd293108b8e372bcee6cec58e4cb9312494453258ad3e1b586e` both).
  Fresh file — no MIRROR header (project and global are the same bytes).
- Registered in `~/.config/opencode/opencode.jsonc` line 27 (`"./plugins/checkpoint-50.ts"`)
  alongside the decision gate (line 26); the JSON parses as valid JSON and the
  decision gate remains listed intact.

### 3. Agent + skill wiring (3.1–3.2)

- `.opencode/agent/video-editing-agent.md` gained the "The checkpoint-50 stop"
  section (stop editing immediately → perform the existing checkpoint procedure
  → write `<workspace>/.opencode/checkpoint-state.md` → stop for the user's
  continue-or-not decision → resume next chunk only on the user's word). It
  points at the existing template and authors no new procedure. Global copy
  `~/.config/opencode/agent/video-editing-agent.md` is byte-identical (sha256
  `541fe3e9bec76b34c297f1ca723e2a2a7bc66e01d1ec5b220c97ebac4ddd3f4f` both;
  `diff` empty).
- `.opencode/skills/video-editing/SKILL.md` gained section 7, "The
  checkpoint-50 stop" — a short reference pointing at the existing template,
  naming the artifact path, and stopping for the user.

## Proof harness (deterministic)

Under `/tmp/opencode/task027/`: `extract.js` reads the **live loaded plugin**
and extracts `isVideoEditingSession`, `sumMessageTokens`, `accumulateUsage`,
`thresholdCrossed`, `maybeInjectCheckpoint`, `clearSessionCheckpoint`, and the
`CHECKPOINT_INSTRUCTION` literal (brace-balanced, string/comment-aware).
`e2e-runtime.tmpl.ts` + generated `e2e-runtime.ts` embed the bodies, re-extract
from the live plugin at run time (COPY CHECK), run structural source-order
checks, deploy-parity checks, registration checks, agent/skill wiring checks,
and behavioral groups. Full output below (also preserved at
`/tmp/opencode/task027/proof-output.txt`; re-run fresh for this report, exit 0):

```
1. COPY CHECK — copied bodies (embedded) vs loaded plugin (byte-identity)
  copy isVideoEditingSession: PASS — (62 bytes / 62 bytes live)
  copy sumMessageTokens: PASS — (158 bytes / 158 bytes live)
  copy accumulateUsage: PASS — (333 bytes / 333 bytes live)
  copy thresholdCrossed: PASS — (59 bytes / 59 bytes live)
  copy maybeInjectCheckpoint: PASS — (360 bytes / 360 bytes live)
  copy clearSessionCheckpoint: PASS — (130 bytes / 130 bytes live)
  copy CHECKPOINT_INSTRUCTION literal: PASS — (818 bytes / 818 bytes live)
  bodies/isVideoEditingSession.body.txt round-trip: PASS
  bodies/sumMessageTokens.body.txt round-trip: PASS
  bodies/accumulateUsage.body.txt round-trip: PASS
  bodies/thresholdCrossed.body.txt round-trip: PASS
  bodies/maybeInjectCheckpoint.body.txt round-trip: PASS
  bodies/clearSessionCheckpoint.body.txt round-trip: PASS
  folded: all 6 copied bodies + instruction literal byte-identical to the loaded plugin

2. STRUCTURAL source-order checks (live hook text)
  register chat.params: PASS
  register chat.message: PASS
  register event hook: PASS
  register experimental.chat.system.transform: PASS
  session.compacted handled in event hook: PASS
  message.updated handled in event hook: PASS
  five token figures summed: PASS
  threshold constant = 0.5: PASS
  scoping constant = video-editing-agent: PASS
  scoping check mirrors decision gate: PASS
  does NOT register experimental.session.compacting: PASS
  does NOT register experimental.compaction.autocontinue: PASS
  event hook only listens (never returns a compaction policy): PASS

3. DEPLOY parity — global plugin == repo plugin (byte-identical, no MIRROR header)
  global == project (sha256): PASS — 5952 bytes / 5952 bytes
  no MIRROR header (fresh file, both copies are the same bytes): PASS
  plugin: 145 lines sha256 3ccfa5c4ad327fd2…

4. REGISTRATION — opencode.jsonc (JSON valid; decision gate intact)
  opencode.jsonc is valid JSON: PASS
  checkpoint-50 registered: PASS
  decision-gate still registered (config intact): PASS

5. AGENT + SKILL wiring
  global agent copy == repo agent copy (sha256): PASS
  agent has checkpoint-50 stop section: PASS
  agent says stop editing immediately: PASS
  agent points at existing tiny-chunk procedure: PASS
  agent points at existing template (no new one): PASS
  agent names the artifact path: PASS
  agent stops for the user decision: PASS
  skill has checkpoint-50 reference: PASS
  skill points at existing template, not a new one: PASS
  skill says stop for the user: PASS
  skill names the artifact path: PASS

6. BEHAVIORAL checks

(a) 4.1 — one-shot fire at 50% in a video-editing session
  below 50%: no injection: PASS — len=0
  past 50%: exactly one injection: PASS — len=1
  injected instruction is the constant: PASS
  no re-fire on later turns above 50%: PASS — lens=0,0

(b) 4.2 — short video-editing session below 50%: no instruction
  no injection below 50%: PASS — used=425/limit=2000

(c) 4.3 — non-video session receives nothing regardless of usage
  non-video session: no injection even >100%: PASS — len=0

(d) 4.4 — compaction clears the once-flag, second fire at 50% again
  first fire past 50%: PASS
  compaction clears once-flag: PASS — fired=false
  compaction resets accumulated usage: PASS — used=0
  second checkpoint fires at 50% again after compaction: PASS — len=1

(e) B3 — instruction references existing procedure only
  references tiny-chunk delegation: PASS
  references the checkpoint-50 template: PASS
  names the artifact path: PASS
  tells agent to stop: PASS
  waits for user decision: PASS
  no new procedure authored in the instruction: PASS

E2E VERIFY: ALL PASS (58/58)
plugin verified: 145 lines sha256 3ccfa5c4ad327fd2…
```

The harness is idempotent (re-run twice, identical `ALL PASS`) and was
re-executed fresh for this report from the framework root, exit 0.

## Tooling validations (B6)

- `npx tsc --noEmit --strict --target es2022 --module esnext --moduleResolution
  bundler plugins/checkpoint-50.ts` → **clean, exit 0**.
- `openspec validate --all` (framework repo) → **8 passed, 0 failed (8 items)**
  (spec/agent/decision-subagent, spec/agent/video-editing,
  change/any-folder-video-editing, change/checkpoint-50-plugin,
  change/footage-perception-materials, spec/methodology/video-editing,
  change/video-editing-methodology, change/workspace-brain-and-entry). Exit 0.
- `openspec doctor` (framework repo) → **OpenSpec root: ok**, references none.
  Exit 0.

## Benchmarks

- **B1 (fires at 50%)** — Defender-driven: COPIES of the live
  `maybeInjectCheckpoint`/`thresholdCrossed`/`accumulateUsage` bodies, driven by
  a controllable usage feed, show no injection below 50%, exactly one at the
  crossing, instruction constant present, and no re-fire. **PASS** (proof groups
  1, 2, 6a).
- **B2 (once-per-session unless room freed)** — Group 6d: first fire past 50%,
  no second injection below threshold, simulated compaction clears the flag and
  resets usage, second injection possible after re-crossing. **PASS**.
- **B3 (existing procedure)** — Group 6e: the `CHECKPOINT_INSTRUCTION` constant
  (byte-identical to the live plugin, group 1) references tiny-chunk delegation
  and the `checkpoint-50.md` template, names the artifact path, stops for the
  user; no invented checklist. **PASS**.
- **B4 (deployed globally)** — Groups 3–4: global == project byte-identical
  (`diff` empty, sha256 equal), plugin registered in `opencode.jsonc`, JSON
  valid, decision gate intact. **PASS**.
- **B5 (agent responds)** — Group 5: agent file states the checkpoint response
  (stop → procedure → write artifact → stop for user), points at the existing
  procedure, global agent copy byte-identical; skill references checkpoint-50.
  **PASS**.
- **B6 (regressions + tooling)** — Groups 2/6b/6c: short video session gets no
  instruction, non-video session gets none regardless of usage, opencode
  compaction not registered/touched; `tsc` clean; `openspec validate --all`
  8/8; `openspec doctor` ok; `git status` shows only intended files (see
  Scope held); no consumer workspace name appears in any created content
  (grep over the plugin, agent, skill, harness, and this task's report files:
  no match). **PASS**.

## Scope held

Only intended files were touched by this task: `plugins/checkpoint-50.ts`
(project, untracked-new, tracked for the change), the two copies outside the
repo (`~/.config/opencode/plugins/checkpoint-50.ts`,
`~/.config/opencode/agent/video-editing-agent.md`), the registration in
`~/.config/opencode/opencode.jsonc`, `.opencode/agent/video-editing-agent.md`,
`.opencode/skills/video-editing/SKILL.md`, and this task's report files.
`plugins/decision-gate.ts` shows a working-tree diff but it is the
**pre-existing uncommitted TASK-019/020 declared-brain work** that predates
this task (domain-brain `loadDeclaredBrain`/`resolveIntoDeclaredBrain` blocks —
not a TASK-027 change). No spec (delta or main), no procedure file
(`tiny-chunk-delegation.md`, `checkpoint-50.md` template — untouched, only
referenced), no tasks.md checkbox, no registry entry changed. opencode's own
compaction is untouched by construction (no compaction hook registered — proven
in proof group 2). The registry checkbox for CHECKPOINT-50 PLUGIN and the
parent change stay UNCHECKED until moment three.

## Open items for the owner

- Independent verification is the separate tester session
  (`openspec/tasks/TASK-027/testing.md`) — run it, then record verdict, executed
  proof output, and evidence in `.saa/evidence/TASK-027-testing-evidence.md`.
- Moment three (ticking the change's `tasks.md`, the registry entry, and
  archiving — spec sync + archive) belongs to the change-confirmation step.
- Live-run note (proof protocol step 4): a real long-lived video-editing
  session driven past 50% was not feasible in this CLI; per the task and design
  Migration 4, the deterministic harness with an injected usage feed is the
  primary evidence and stands. (TASK-026's documented `Console`-provider
  limitation also applies to custom-subagent spawns here.)