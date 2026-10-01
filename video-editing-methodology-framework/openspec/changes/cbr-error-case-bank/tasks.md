## 1. CBR mental model (first — nothing else)

- [x] 1.1 Send the simple task to the mental-model agent: derive the CBR mental
  model from the stored knowledge-base papers
  (`methodology/intent/knowledge-base/case-based-reasoning-methodology.md`) —
  papers → mental model, nothing else. No other build work happens before this.

## 2. Case bank foundation (workspace-scoped)

- [x] 2.1 No pre-created bank folders. The case bank is the **CBR agent's to
  create**, not the build's: a workspace gets its `case-bank/` (folder + short
  README defining the per-case fields problem / solution / outcome / metadata, the
  **workspace-scoped rule** — every workspace the video editing agent works in has
  its own `case-bank/` at its root; where the mistake happened is where the case is
  stored — and the append-only, verified-only, novelty-gated retention rules, per
  `specs/agent/cbr-case-bank/spec.md`) only when the CBR agent records its first
  verified case there. No `case-bank/` folder exists anywhere at build time — not
  at the framework root, not in any consumer workspace.
- [x] 2.2 Write the working procedure `openspec/working-procedures/cbr-error-learning.md`:
  how the CBR agent derives the current workspace's bank location and **creates
  the bank (folder + README) on first record** — the layout and README content are
  fixed here so any CBR agent can create a conforming bank; when to look up
  (on the 2nd occurrence of an error, in the current workspace's bank), what a
  lookup sends and returns (failing command + error → case + explicit difference
  statement, or "no similar precedent"); when to record (3+ failures, solved,
  verified → declare a non-editing chore and spawn the CBR agent; solved within 2
  failures → no spawn, no case); the 3rd-occurrence raise-to-owner rule; the
  export-for-mental-model step; and the fallback to research when no case matches.
- [x] 2.3 Create the export mechanism described in the working procedure — a plain
  mergeable document of a workspace's cases (e.g. `<workspace>/case-bank/export-YYYY-MM-DD.md`
  produced by combining case files) that never modifies the bank itself.

## 3. CBR agent (built on top of the mental model)

- [x] 3.1 Write `.opencode/agent/cbr-subagent.md` (project copy): the CBR agent owns
  everything about case-based reasoning — how cases are stored, **where the current
  workspace's case bank lives** (each workspace has its own `case-bank/` at its
  root) and **creates it (folder + README) when it records the first case there**,
  how the bank is organized, and documenting solved errors. It is spawned by
  the video agent only after 3+ failures and then a verified solve, inside a
  declared non-editing chore; it writes a case only when the fix is verified
  (concrete outcome) and novel (no near-duplicate); it never performs the video
  agent's lookups; it never edits the brain, the framework layers, or the intent of
  any consumer workspace, and never rewrites/consolidates/deletes existing cases.
- [x] 3.2 Deploy the global mirror `~/.config/opencode/agent/cbr-subagent.md`
  byte-identical with the project copy (verify with `diff`) per the existing mirror
  discipline (TASK-024/028 pattern).

## 4. Video agent and skill wiring (process-only)

- [x] 4.1 Add the error-path steps to `.opencode/agent/video-editing-agent.md`:
  on the 1st occurrence of an error, research as today; on the 2nd occurrence,
  perform a read-only lookup in the **current workspace's** case bank directly (no
  sub-agent spawn), reuse/adapt a matched case (implicit adaptation) and verify, and
  when no case matches research and solve; on the 3rd occurrence, raise the matter
  to the owner instead of retrying; after an error solved only after 3+ failures,
  declare a non-editing chore and spawn the CBR agent to record the case; solved
  within 2 failures → no spawn, no case; the agent never writes any case bank
  itself.
- [x] 4.2 Add the matching process-only bullet(s) to
  `.opencode/skills/video-editing/SKILL.md` (the error-handling portion of the
  process — no craft rules added), per the proposal's impact list.
- [x] 4.3 **Gate enabler (owner ruling 2026-09-24): allow an edit-capable subagent
  spawn while a chore is open.** In `plugins/decision-gate.ts`, `tool.execute.before`
  `task` branch, the edit-capable spawn allowance currently requires the editing
  phase `acting` (lines 1008–1017) — a chore never sets that phase, so the CBR
  agent could never be spawned inside a declared recording chore in a governed
  session. Change it so an edit-capable subagent MAY be spawned while the chore
  track is open (`choreOpen(s.chore)`, declared or working, not submitted), in
  addition to editing `acting`. No name-based exceptions; `agentPermissionEditCapable`
  stays generic; the chore OR-branch (primary agent's own edits during
  `chore_working`) is untouched. Deploy the loaded global copy
  (`~/.config/opencode/plugins/decision-gate.ts`) first, then sync the repo mirror
  `plugins/decision-gate.ts` byte-identical apart from its MIRROR header, per the
  established discipline. Then re-run the TASK-030 chore-demo: the CBR agent spawn
  inside the declared chore succeeds, it writes the case, the chore closes and the
  three judges pass it with no mental model. **DONE 2026-09-24** — both plugin
  copies edited, mirror parity verified (`diff` shows only the 7-line MIRROR
  header), `openspec validate --all` 10/10; record in
  `openspec/tasks/TASK-030/gate-enabler-implementation-report.md`.

- [x] 4.4 **Artifact-writer role architecture (owner ruling 2026-09-24, demo
  enabler).** The demo needs the decision sub-agent and the three judges to write
  artifacts and the video agent to reuse one session. Rewrite
  `.opencode/agent/decision-subagent.md` and the three judge files (`judge-traceability`,
  `judge-domain-relevance`, `judge-cognitive-content`) in both mirrors
  (`.opencode/agent/` + `~/.config/opencode/agent/`, byte-identical): artifact
  writers — `edit: deny`, `write: allow` (thinking artifacts only), `bash: allow`,
  with the frontmatter marker `artifact_writer: true` in the **description text**
  (NOT inside `permission:` — opencode's config schema accepts only allow/deny
  values per key; discovered live 2026-09-24 via `Expected PermissionRuleConfig,
  got true permission.artifact_writer`). Update the gate in both copies
  (loaded global first, then repo mirror): `readPermissionProfile` scans the whole
  frontmatter block for the `artifact_writer: true` substring and sets the profile
  key; `agentPermissionEditCapable` returns non-edit-capable when `edit: deny` AND
  the marker are present. Update `.opencode/agent/video-editing-agent.md` in both
  mirrors: spawn the decision sub-agent once, resume the same session (same
  `task_id` + `subagent_type`) for every consult; judges write
  `judge-<name>.md` verdict artifacts and return one-line confirmations; the video
  agent reads the three verdict artifacts; all PASS → judged-pass; **any FAIL →
  stop and raise to the owner**. Rename the artifacts label to "informed by (brain
  element — cited for the judge)" in `methodology/framework/artifacts.md`. Update
  `openspec/tasks/TASK-030/chore-demo.md` A.1 (senior writes the decision doc,
  spawn once/resume) and A.5 (judges write verdict artifacts, read them, FAIL →
  stop). **DONE 2026-09-24** — all eight agent files + both gate copies edited;
  parity verified (DECISION/TRACE/DOMAIN/COGNITIVE/JUNIOR/GATE-PARITY-OK); marker
  grep 1-per-file in description only, none in permission blocks; `node --check`
  passes; frontmatter-parse simulation classifies all four agents non-edit-capable;
  `openspec validate --all` passes. **ADDENDUM 2026-09-24 (the session_id
  correction, runbook-blocking):** the live chore-demo run exposed that every gate
  tool demanded the agent pass its own `session_id` argument although the agent
  cannot legitimately read it and the value was never validated (real enforcement
  uses the runtime `input.sessionID`; the SDK's `ToolContext` already carries the
  true session id into every tool handle). Fixed: removed `session_id` from all
  seven gate tool schemas; tool bodies use `context.sessionID` (decide_declare,
  decide_validate, decide_close, decide_cycle, chore_declare) — verified
  `args.session_id` 0 remaining, `context.sessionID` 7 uses, `node --check` ok,
  both copies, mirror parity `diff` = only the MIRROR header; `chore-demo.md`
  updated (six `session_id` references removed); delta spec gained the "Gate tools
  never demand ambient runtime context" requirement; design.md Decision 11 records
  the owner ruling.

## 5. End-to-end verification

- [ ] 5.1 No seeding anywhere. Real banks grow only through recorded chores (CBR
  agent creates the bank on first record). Verification proves the mechanics with a
  fixture bank the test itself builds (e.g., a scratch workspace or under
  `/tmp/opencode`) — fixtures are test infrastructure, never a real workspace's
  `case-bank/`, and nothing is pre-created at build time.
- [ ] 5.2 End-to-end verification: (a) with a case present in the current
  workspace's bank (recorded through the chore path), the video agent on the
  second occurrence of the error looks up the **current workspace's** bank directly
  and receives the case + difference statement, not a from-scratch re-derivation;
  (b) with no matching case, lookup reports "no similar precedent" and the agent
  researches; (c) on the third occurrence without a verified solve, the agent raises
  the matter to the owner; (d) a solved 3+-failure error records a case inside a
  declared chore (CBR agent writes, into the workspace where the error happened) and
  the three judges pass it with no mental model, while an error solved within 2
  failures records nothing; (e) an unresolved error and a near-duplicate recording
  are both refused; (f) each workspace's `case-bank/` is readable by the video agent,
  a case recorded in the framework lands only in the framework's bank, and a case
  recorded in a consumer workspace lands only in that consumer's own bank; (g) all
  reports present (implementation + testing), `openspec validate --all` passes.