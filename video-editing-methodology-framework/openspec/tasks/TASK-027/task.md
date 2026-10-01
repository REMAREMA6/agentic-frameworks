# TASK-027 — Checkpoint-50 plugin: context-triggered save-point at 50%

## What and why

Long video-editing sessions run out of context. opencode's own compaction (at
~75–80% usage, model-dependent) summarizes the old conversation into a small
(~4K-token), **lossy** checkpoint and continues — anything the agent was carrying
that did not make it into that summary is gone from active context, and if it was
never written to disk it is lost. The framework already documents the right
behavior — the tiny-chunk checkpoint procedure
(`openspec/working-procedures/tiny-chunk-delegation.md` +
`openspec/working-procedures/templates/checkpoint-50.md`: stop, write where the
edit stands, what is done, what is left, split remaining work into chunks,
write the artifact, then stop) — but nothing **enforces** that the agent actually
does it before opencode compacts.

This task builds the enforcement: **checkpoint-50**, a plugin that watches the
video-editing session's context usage and triggers at **50%** — long before
opencode's own compaction point — then injects an instruction into the session
that sends the agent to the EXISTING checkpoint procedure. The agent writes the
checkpoint artifact to disk and stops for the user's continue-or-not decision.
When opencode later compacts at its own point, the details of the work are
already safe in the artifact; nothing real is lost.

The user's ruling (2026-09-18) is precise and constrains everything below:

- We borrow ONLY opencode's **trigger/detection mechanism** — how it detects
  context filling — and use OUR 50% threshold. We do NOT modify opencode's
  compaction in any way (timing, summary, configuration, behavior).
- The trigger is what **enforces the existing procedure** — no new checkpoint
  procedure is invented anywhere.
- Fires **once per session**; a second checkpoint only becomes possible after a
  later compaction frees room and usage crosses 50% again.
- The agent writes the checkpoint artifact and **stops**; the user decides
  continue-or-not.

The change `openspec/changes/checkpoint-50-plugin/` is fully planned and
validated (proposal, delta specs, design decisions D1–D5, tasks 1.1–4.5). Work
touches the plugin, its global deployment, the video-editing agent definition,
and the skill — plus verification. Nothing else changes: not opencode, not the
decision lifecycle, not the brain block, not the judges, not the checkpoint
procedure itself.

## Scope

**In scope (the change's tasks 1–4):**
- `plugins/checkpoint-50.ts` (project copy) — session-scoped plugin: agent
  tracking, context-usage detection at 50%, one-shot instruction injection,
  once-flag clearing on compaction.
- `~/.config/opencode/plugins/checkpoint-50.ts` — byte-identical global copy.
- Registration in `~/.config/opencode/opencode.jsonc` (alongside the decision
  gate).
- `.opencode/agent/video-editing-agent.md` — add the checkpoint response
  instruction (stop, write checkpoint artifact, stop for the user), and sync the
  global copy `~/.config/opencode/agent/video-editing-agent.md` byte-identical.
- `.opencode/skills/video-editing/SKILL.md` — a short reference: the
  checkpoint-50 mechanism exists; on it, follow the checkpoint procedure and
  stop for the user. Points at the existing template; defines nothing new.
- Verification artifacts under `/tmp/opencode/task027/` and
  `.saa/evidence/TASK-027-*`.

**Out of scope (explicitly NOT to be touched):**
- opencode itself (`~/.config/opencode/openCode` internals, compaction, config
  beyond adding the plugin registration).
- The decision-gate plugin, the declared-brain block, the judges, the lifecycle.
- `openspec/working-procedures/tiny-chunk-delegation.md` and
  `openspec/working-procedures/templates/checkpoint-50.md` — referenced,
  never rewritten.
- `openspec/specs/*` main specs and the change's delta specs — lifecycle only
  (sync/archive happen at change confirmation).
- Any consumer workspace name (e.g. `shorts-studio`) must not appear in this
  task's files or artifacts.

## Breakdown

### 1. Plugin implementation (`plugins/checkpoint-50.ts`)

Follow the change's tasks 1.1–1.6 and design D1–D5:

- **Session scoping (1.1, D1)** — mirror the decision gate's pattern exactly:
  a module-level `sessionAgents` Map (`sessionID → agent id`), populated from
  the `chat.params` hook (`input.agent` is required there, fires before every
  LLM turn) and the `chat.message` hook (fires per user message; the gate uses
  both, lines 417–421 of `plugins/decision-gate.ts`), with an
  `isVideoEditingSession`-style check against the same
  `VIDEO_EDITING_AGENT` constant the gate uses. All checkpoint logic is gated
  on that check — a non-video session sees no checkpoint behavior.
- **Context-usage detection (1.2, D2)** — accumulate the session's context
  usage and compare against the model's context limit; threshold = 50%. The
  plugin must base its numbers on the same session data opencode uses for its
  own compaction decision. **Open technical point (verified by me at planning
  time):** the installed SDK (`~/.config/opencode/node_modules/@opencode-ai/plugin`
  1.18.25) exposes the hooks below in `dist/index.d.ts` but I did NOT find a
  per-message token-usage surface (`input`/`output`/`reasoning`/`cache.read`/
  `cache.write`) in the plugin Hooks type. The change's tasks.md 1.2 flags this
  too: **verify the exact data surface at build time** against the installed
  SDK — read `dist/index.d.ts` and any session/lifecycle types it references,
  and check what `chat.message`'s `message`/`parts` actually carry. Wire the
  accumulator to whatever real per-message usage data the SDK exposes. If the
  published SDK genuinely does not expose it, document that finding in the
  implementation report with the SDK version and the exact type evidence, and
  use the closest real proxy available (per-message input character/token
  volume from `chat.message` parts, or the provider-side usage if reachable) —
  never invent a fake counter that does not read the session. The benchmark
  (B1) is behavioral: at ~50% usage in the video-editing session the
  instruction fires once; a deterministic harness with a controllable, injected
  usage feed is the right way to prove it (design Migration step 4 explicitly
  allows simulated thresholds where a real long session is impractical).
- **One-shot injection (1.3, D3)** — when the threshold is first crossed, inject
  the checkpoint instruction via the `experimental.chat.system.transform` hook
  (confirmed present: `dist/index.d.ts` lines 265–269; input `{sessionID?,
  model}`, output `{system: string[]}` — append your instruction to the
  `system` array for that session). Set a per-session in-memory flag so it does
  not re-fire.
- **Once-flag clearing on compaction (1.4, D3)** — clear the flag only when a
  compaction confirms context room was freed. The SDK exposes
  `experimental.session.compacting` (lines 283–291: input `{sessionID}`,
  output `{context: string[]; prompt?}`) — that hook exists specifically so
  plugins know a compaction is happening. Wire the clear there (or to the
  closest real compaction signal the SDK exposes); if you must choose between
  that hook and the autocontinue hook (`experimental.compaction.autocontinue`,
  lines 296–304), the compacting hook is the semantic match.
- **Instruction text (1.5, D4)** — reference the existing procedure, never
  define a new one. The injected instruction says, in substance: "Context is at
  50%. Perform the framework's checkpoint procedure
  (`openspec/working-procedures/templates/checkpoint-50.md`, tiny-chunk
  delegation): stop, write where the edit stands, what is done, what is left,
  split remaining work into chunks, write the checkpoint artifact to
  `<workspace>/.opencode/checkpoint-state.md`, then stop for the user's
  decision." Do not author new procedure steps in the plugin.
- **Typecheck (1.6)** — `tsc --noEmit --strict --target es2022 --module esnext
  --moduleResolution bundler plugins/checkpoint-50.ts` passes clean.

### 2. Deployment (project + global)

- **2.1** — copy `plugins/checkpoint-50.ts` to
  `~/.config/opencode/plugins/checkpoint-50.ts` **byte-identical**; verify the
  deploy with `diff` and record it. (Follow the decision gate's already-
  established precedent: global is the loaded copy, project mirror is kept
  byte-in-sync — the checkpoint plugin has no 7-line MIRROR header; it is a
  fresh file, project and global are the same bytes.)
- **2.2** — register the plugin in `~/.config/opencode/opencode.jsonc` alongside
  the decision gate; the file already lists other plugins there. Keep the JSON
  valid (the decision gate must keep loading after your edit).

### 3. Agent definition and skill wiring

- **3.1** — add the checkpoint response to
  `.opencode/agent/video-editing-agent.md`: when the checkpoint-50 instruction
  arrives, stop editing, perform the framework's existing checkpoint procedure
  (record where the edit stands, what is complete, what remains; split the
  remaining work into chunks), write the checkpoint artifact
  (`<workspace>/.opencode/checkpoint-state.md`), and stop for the user's
  continue-or-not decision. Resume with the remaining chunk plan only on the
  user's word. Do NOT invent a new procedure; point at the existing
  `checkpoint-50.md` template. Sync the global copy
  `~/.config/opencode/agent/video-editing-agent.md` byte-identical (verify
  with `diff`). Preserve every existing section — this is an addition, not a
  rewrite.
- **3.2** — add a short reference in `.opencode/skills/video-editing/SKILL.md`:
  the checkpoint-50 mechanism exists; when it fires, follow the checkpoint
  procedure and stop for the user. It points at the existing template, it does
  not define a new one. (The video-editing skill is project-local — no global
  skill copy exists.)

### 4. Verification artifacts

Per the /tmp-reboot lesson from earlier tasks: full executed proof output must
be embedded in the implementation report AND independently reproduced in the
tester's evidence file at `.saa/evidence/` (non-/tmp). Proof harness lives
under `/tmp/opencode/task027/` (rebootable; the evidence files keep the
executed output).

## Benchmarks (shaped as user-observable behavior)

- **B1 (1.1+1.2+1.3, fires at 50%):** After this change, in a governed
  video-editing session driven past 50% context usage, exactly one checkpoint
  instruction is appended to the session's system prompt by the plugin.
  Deterministic proof: a harness runs the plugin's detection + injection logic
  against a controllable usage feed and records the transform output — expecting
  the instruction present exactly once, at the crossing, and absent before it.
- **B2 (1.4, once-per-session unless room freed):** After this change, the same
  session continues working below 50% without any second injection; after a
  compaction event frees room and usage crosses 50% again, a second injection
  becomes possible. Prove both legs deterministically (flag behavior on
  simulated compaction).
- **B3 (1.5, existing procedure):** The injected instruction text references
  `checkpoint-50.md` / tiny-chunk procedure and contains no new procedure
  steps. Deterministic: extract the instruction constant(s) from the plugin
  source and assert the template path/procedure name appears and no
  counter-invented checklist is embedded.
- **B4 (2.x, deployed globally):** After this change,
  `~/.config/opencode/plugins/checkpoint-50.ts` is byte-identical to
  `plugins/checkpoint-50.ts` (diff empty), the plugin is listed in
  `~/.config/opencode/opencode.jsonc`, and the JSON remains valid with the
  decision gate intact.
- **B5 (3.x, agent responds):** After this change, when a video-editing session
  receives the checkpoint instruction, the agent writes
  `<workspace>/.opencode/checkpoint-state.md` (state, done, remaining, chunks)
  and stops for the user's decision; it resumes only on the user's word. The
  agent file states this, the skill references it, and the global agent copy is
  byte-identical to the project copy.
- **B6 (4.x, regressions + tooling):** A short video-editing session receives no
  checkpoint instruction; a non-video session receives none regardless of usage;
  `tsc --noEmit --strict …plugins/checkpoint-50.ts` is clean; `openspec
  validate --all` and `openspec doctor` pass in the framework repo; `git
  status` shows only the intended files; no consumer workspace name appears.

## Proof protocol (deterministic)

1. Build `plugins/checkpoint-50.ts`; extract the session-scoping, detection,
   injection, and flag constants into a runnable harness under
   `/tmp/opencode/task027/` that can be driven with a simulated usage feed and
   simulated compaction — structure the plugin so the logic is testable with a
   controllable feed (dependency injection or exported pure functions), not
   hardwired to live session plumbing.
2. The harness asserts: no injection below 50%; one injection exactly at the
   crossing; no second injection while below threshold again; flag clears on
   simulated compaction; second injection possible after re-crossing;
   non-video session → no injection at any usage; instruction text references
   the existing procedure.
3. The harness also runs the byte-identity checks against the live loaded
   plugin (`~/.config/opencode/plugins/checkpoint-50.ts`), with the pattern
   used by TASK-023/024/026: extraction from the LIVE file with EMBED markers
   and a runtime COPY CHECK comparing against the live file, so drift between
   source and deployed bytes is caught.
4. Live (optional but valuable): if feasible in this CLI without fighting the
   provider routing limits (TASK-026's documented `Console`-provider issue with
   custom-subagent `task` spawns), run the plugin in a real video-editing
   session and drive usage; the deterministic harness is the primary evidence,
   exactly as TASK-026 established. If the live run is impractical, say so in
   the report — the deterministic proof stands; design Migration 4 permits
   simulated thresholds.
5. Tooling: `tsc --noEmit --strict` clean for the plugin; `openspec validate
   --all` + `openspec doctor` green at the end.

## Regeneration / reuse

The plugin is a fresh file — no regeneration from an existing body is needed,
but the session-scoping and hook patterns MUST be copied from the live
`plugins/decision-gate.ts` (read the gate, mirror its Map + hooks + agent
constant faithfully). The verification harness pattern (extract-from-live +
runtime COPY CHECK + behavioral groups) is reused from TASK-023/024/026 —
follow those established harnesses as the template.

## How to verify (implementer's own check before reporting)

Run the harness; every group PASSes. Run B6's tooling checks; `git status`
shows exactly: the two plugin copies (project tracked, global outside repo),
`opencode.jsonc` (outside repo), the two agent/skill files, this task's
report/evidence files, and nothing else unexpected. Then write the
implementation report to `openspec/tasks/TASK-027/implementation-report.md`
and the compliance report to `.saa/evidence/TASK-027-compliance-report.md`.
Implement only — testing is not the builder's job.

If TASK-027 passes at moment three, the CHECKPOINT-50 PLUGIN registry entry and
its parent change get confirmed and archived (spec sync + archive) — matching
how TASK-026 + `domain-brain-declared-block` were closed.