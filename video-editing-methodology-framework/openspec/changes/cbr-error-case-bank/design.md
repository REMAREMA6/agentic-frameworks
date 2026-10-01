## Context

See proposal.md — Why. Current state and constraints that shape the approach:

- The framework already separates concerns rigidly: the video editing agent is
  hard-blocked from the declared brain (`methodology/intent/**` — all three parts),
  the decision sub-agent is the only brain reader, and every brain-cited craft
  decision runs through the decision-gate lifecycle.
- The framework already has a **non-editing chore machine** (TASK-029, 2026-09-21):
  a governed two-state path for non-editing work — declare a chore, work with tools
  allowed, the three judges check it with **no mental model**. Case recording is
  exactly this kind of work (file maintenance in whichever workspace the error
  happened, which is not intent-layer work), so the CBR recording step reuses that
  machine instead of inventing a new one.
- The research stored in `methodology/intent/knowledge-base/case-based-reasoning-methodology.md`
  (2026-09-23) grounds the technical choices: CBR case tuple (problem/solution/
  outcome/metadata), retrieval as weighted similarity with threshold τ, adaptation
  as select → transform → compose with **implicit** adaptation preferred for LLMs
  ("Keep Adaptation Simple", ICCBR 2026), retention gated by utility/novelty,
  raw verified episodes first-class (arXiv 2605.12978), and the trust-maximising
  report format — nearest case + explicit difference (Wilkerson 2024).
- The owner's decided plan (confirmed 2026-09-23): build the **CBR mental model
  first** (a simple task to the mental-model agent: papers → mental model, nothing
  else), then build the **CBR agent on top of the mental model**. The CBR agent
  owns everything about case-based reasoning: storage, bank organization,
  documenting, and **deriving the bank location from its current workspace** — every
  workspace the video editing agent works in has **its own case bank**, and where
  the mistake happened is where the case is stored. The **video agent does its own
  read-only lookups directly** for speed (prompt-level read-only; enforcement not
  required). Error flow by occurrence: 1st → research; 2nd → read-only lookup in the
  current workspace's bank (found → reuse + verify; not found → research + solve);
  3rd → raise the matter to the owner. The video agent spawns the CBR agent **only
  after 3+ failures then a solve** to document the case; **solved within 2 failures
  → no spawning, no case**. Over time the owner copies a workspace's bank and fuses
  it into that workspace's mental model so the **decision agent also considers the
  accumulated cases**. The CBR planning/architecture belongs to the editing
  framework; the runtime case banks live per-workspace.
- Domain-brain block is dynamic from `.opencode/domain-brain.json`. The framework's
  declaration covers `methodology/intent/**` (mental model, ontology, knowledge
  base). A workspace's `case-bank/` at its root is therefore OUTSIDE the block, so
  the video agent can read it without a carve-out.

## Goals / Non-Goals

**Goals:**
- One per-workspace, governed, durable memory of verified fixes wherever the video
  editing agent works.
- Second-occurrence reuse: on the 2nd occurrence of an error, the agent looks up the
  current workspace's bank itself (read-only) and reuses a verified fix when one
  matches.
- Escalation: 1st research, 2nd lookup, 3rd raise to the owner — no retry loops.
- One CBR authority: the CBR agent owns storage, organization, and documentation,
  built on top of the CBR mental model, and knows where each workspace's bank lives.
- Record only verified, novel solves that took 3+ failures to reach; never rewrite
  or consolidate any bank.
- Reuse the existing chore machine and sub-agent discipline. One minimal gate
  enabler (owner ruling 2026-09-24, Decision 9): the gate permits spawning an
  edit-capable subagent (the CBR agent) while a chore is open — the recording
  path's missing enabler.
- Persist the judgment trail on disk: decision documents and judge verdicts are
  written as artifacts by artifact-writer sub-agents (the decision sub-agent and
  the three judges), so a governed cycle leaves a durable, readable record and
  sessions are resumed rather than re-spawned (owner ruling 2026-09-24,
  Decision 10).

**Non-Goals:**
- No semantic-embedding service integration in the first design (structured weighted
  similarity over symptom fields only — deterministic, zero new dependencies).
- No retrieval-quality benchmarks or RAG/index engines.
- No changes to the decision lifecycle, the research-first rule, or the brain.
- No enforced write-block on the case banks (prompt-level only, per the owner).
- No automatic recording — the recording chore is declared by the agent, judged by
  the same three judges.

## Decisions

1. **Build order: CBR mental model first, then the CBR agent on top of it.**
   The first step of this change is a simple task to the mental-model agent: derive
   the CBR mental model from the stored knowledge-base papers — nothing else. Then
   the CBR agent is defined and built on top of that mental model. Rationale: the
   owner's ruling — the mental model is the foundation; the agent inherits its
   grounding from it rather than being designed in parallel.

2. **Bank location: per workspace — `<workspace>/case-bank/`, one markdown file
   per case, created by the CBR agent on first record.** Every workspace the video
   editing agent works in has its own case bank at that workspace's root, outside
   that workspace's declared brain. A mistake
   committed in shorts-studio is stored in shorts-studio's `case-bank/`; a mistake
   committed in the framework is stored in the framework's `case-bank/`. The CBR
   agent owns the bank entirely: it derives the storage location from its current
   workspace and **creates the bank (folder + README) when it records the first
   verified case there** — no `case-bank/` is pre-created by the build, the
   framework never seeds any bank, and banks exist only where a case has actually
   been recorded. Rationale (owner's
   ruling): errors are workspace-specific — a fix learned in shorts-studio's ffmpeg
   pipeline is a shorts-studio fact; banks travel with the work, and nothing gets
   mixed across workspaces. The case bank is the CBR agent's to create, not the
   Architect's or the Builder's. Alternatives considered: `methodology/intent/…` →
   rejected (it is brain content; the video agent is hard-blocked; CBR knowledge is
   the agent's operational memory, not craft intent). One global framework-root bank
   → rejected by the owner's ruling (each workspace should have its own). Plain
   files (greppable, diffable, append-only) retained as the storage form.

3. **Video agent looks up in the current workspace's bank directly, read-only; the
   CBR agent owns everything CBR.** The video agent performs its own case-bank
   lookups (second occurrence of an error) in the workspace it is working in — fast
   path, no sub-agent spawn, read-only by prompt-level restriction (the owner
   accepts prompt-level; enforcement is not required). The CBR agent is the
   authority for all *writing/keeping* side of CBR: how cases are stored, where the
   current workspace's bank lives, how the bank is organized, and documenting solved
   errors — spawned by the video agent **only after 3+ failures and then a solve**
   (inside a declared chore). Solved within 2 failures → no spawn, no case.
   Rationale: the owner's confirmation — the repository of experience is
   intentionally low-traffic (only hard-won solves), so an always-spawned reader is
   wasted latency; direct reads keep the common path fast while the CBR agent keeps
   the bank governed.

4. **Retrieval: weighted similarity over structured symptom fields with threshold τ.**
   Symptom fields per case: command, tool, error signature (error message text +
   exit code), plus optional context tags. On lookup, the video agent computes a
   weighted overlap similarity (term overlap on normalized fields, weights:
   error signature > command > tool), keeps candidates ≥ τ (design default τ = 0.5),
   and returns the top match with the **explicit difference statement** (the
   values/terms present in the current error but absent in the stored case).
   Rationale: deterministic, no new services, aligns with the research's
   feature-weighted similarity and thresholded retrieval. Alternatives: embedding
   cosine similarity → deferred (would add a provider dependency to the framework;
   recorded as an open question below), exact-string matching alone → too brittle.

5. **Recording as a non-editing chore.** The video agent, after 3+ failures + veri-
   fied solve, declares a chore (existing `chore_declare`/`chore_close`/`chore_cycle`),
   spawns the CBR agent, which writes the case file into the current workspace's
   `case-bank/` inside chore_working via the chore-legal tool calls, and the three
   judges verify the case file against the declaration + work log with no mental
   model. Novelty gate: compare the new problem's symptom fields against the bank
   before writing; near-duplicate → refuse (per spec "Duplicate attempt is refused").
   Rationale: the chore machine already exists and its definition (registry/artifact
   maintenance, procedures) covers case recording. Alternative: a new decision-gate
   state for CBR → rejected (new mechanism; TASK-029 explicitly says reuse the
   machine, don't invent).

6. **Implicit adaptation, no rule engine.** The difference statement + stored
   solution is given to the model, which adapts it (select → transform → compose)
   per "Keep Adaptation Simple". Rationale: research-backed (implicit > explicit for
   LLM-based CBR). Alternative: hand-coded adaptation rules → rejected.

7. **Retention policy: verified-only + novelty gate + append-only + no
   consolidation.** Recording refuses unverified fixes (no concrete outcome),
   refuses duplicates, never edits existing case files, never LLM-rewrites any bank
   (raw verified episodes remain first-class, per arXiv 2605.12978). Rationale:
   the "Useful Memories Become Faulty" result is directly about LLM-rewritten memory
   degrading; the design makes consolidation impossible rather than gated.

8. **Occasional export → owner fuses into that workspace's mental model → decision
   agent considers cases.** A workspace's `case-bank/` exports as one readable
   document (e.g., `<workspace>/case-bank/export-YYYY-MM-DD.md` or a concat of all
   cases). On the owner's request, an occasional copy is handed to that workspace's
   mental-model process, which fuses it into the mental model through the existing
   mental-model-refinement path, so the decision agent also considers accumulated
   cases. The framework never edits a mental model and never moves a case across
   workspaces.

9. **Gate enabler: an edit-capable subagent may be spawned while a chore is open
   (owner ruling 2026-09-24).** The recording path requires the CBR agent — an
   edit-capable subagent under the generic permission-profile classification — to
   write case files inside a declared non-editing chore. The D7 spawn gate
   (`plugins/decision-gate.ts`, `tool.execute.before` `task` branch) permits
   edit-capable subagent spawns only while the editing phase is `acting`; a chore
   never sets that phase (separate track, single lock), so in a governed session
   the CBR agent could never be spawned to record a case. Ruling: the spawn gate's
   allowance is extended — an edit-capable subagent MAY be spawned while the chore
   track is open (`choreOpen(s.chore)`, i.e. declared or working, not submitted),
   in addition to editing `acting`. Nothing else changes: no name-based exceptions
   (classification stays by permission profile), the editing lifecycle is
   untouched, the chore OR-branch keeps governing the primary agent's own edits,
   and chore judging stays three-judge / no-mental-model. This reverses the
   earlier "no plugin change" goal in this design (that promise was based on the
   chore machine alone; the D7 spawn gate's interaction with chores was a blind
   spot, exposed by the live TASK-030 chore attempt 2026-09-24).

10. **Artifact-writer role architecture (owner ruling 2026-09-24, demo enabler).**
    The chore-demo (and every cycle) needs the decision sub-agent and the three
    judges to persist their judgment on disk and the video agent to reuse one
    session. The decision sub-agent and the three judge definitions become
    **artifact-writers**:
    - **Permission profile:** `edit: deny`, `write: allow` (write allowed only
      for the thinking artifacts each produces), `bash: allow` (custom-subagent
      platform requirement), plus a marker `artifact_writer: true`.
    - **Marker placement (schema correction, found live 2026-09-24):**
      `artifact_writer: true` CANNOT be a key inside the `permission:` block —
      opencode's config schema accepts only allow/deny rule values per key and
      rejects a boolean (`Expected PermissionRuleConfig, got true
      permission.artifact_writer`). The marker therefore lives in the agent
      file's frontmatter **description text** (a plain string, schema-safe), and
      the gate's `readPermissionProfile` detects it by scanning the whole
      frontmatter block for the substring `artifact_writer: true`
      (`fm[1].includes("artifact_writer: true")`), setting
      `profile["artifact_writer"] = "true"` regardless of section.
    - **Gate carve-out:** `agentPermissionEditCapable` returns non-edit-capable
      when `edit` is `deny` AND the artifact-writer marker is present — even with
      `write: allow`. Rationale: these agents write only thinking artifacts, never
      edit-work; the gate's whole classification exists so the correct agents get
      spawned/resumed in any phase without being mistaken for workers.
    - **Artifact paths:** decision sub-agent writes
      `<workspace>/.opencode/artifacts/<decision-id>/decision.md` (FOR THE JUDGE
      basis/citations + FOR THE VIDEO AGENT instruction); each judge writes
      `<workspace>/.opencode/artifacts/<decision-id>/judge-<name>.md` (verdict,
      reason, evidence used, basis). Per-judge files avoid judge write races.
    - **Spawn once / resume:** the video agent spawns the decision sub-agent once
      (scout) and resumes the same session (same `task_id` + `subagent_type`) for
      every later dispatch; judges are spawned per evaluation. Non-edit-capable ⇒
      spawnable/resumable in any phase (idle for scout, evaluating for judges).
    - **Minimal returns:** the decision sub-agent returns only the fields the
      junior needs (`informed_by` entries, `Domain consulted` evidence, the
      directive verbatim); each judge returns one line
      `Verdict: PASS|FAIL — written to <path>`. The video agent reads the three
      verdict artifact files; all PASS → settle judged-pass; **any FAIL → stop
      and raise the record + work log + verdict artifacts to the owner** and wait
      for the ruling. No auto-resolve of judge failures or disagreement.
    Rationale: durable artifacts the judges can cite, a warm resumed session per
    role (no re-scout), minimal return surface (junior never re-derives or reads
    the senior's full reasoning), and a hard fail-stop rule so a failed evaluation
    always reaches the owner. Out of scope: no change to the CBR agent's
    classification (it stays edit-capable by profile, spawnable in a chore via
    Decision 9).

11. **Gate tools never demand ambient runtime context from the agent (owner ruling
    2026-09-24, exposed by the live chore-demo run).** Every gate tool required the
    primary agent to pass its own opencode `session_id` argument (`args.session_id`)
    — yet the agent has no legitimate way to read it (bash is gated while idle, env
    is unreachable, opencode storage is out of scope). Worse, the value is never
    validated against the actual session: it is only written into record metadata,
    while the real enforcement (`isVideoEditingSession`) uses the runtime's own
    `input.sessionID` in the hooks. The SDK already hands every tool execute
    handler a `ToolContext` that carries the real `sessionID` (and the plugin's
    hooks receive `input.sessionID`). Ruling: delete the `session_id` parameter
    from all seven gate tool schemas and source the session id from the runtime
    context (`context.sessionID` / `input.sessionID`) instead. The agent calls all
    gate tools without a session id; record metadata becomes the real session id
    (it was previously whatever string the agent happened to type). Principle this
    encodes: **governance inputs must only ever demand values the governed agent
    can legitimately read; ambient identity comes from the runtime, never from
    agent-supplied arguments.** No change to phase machine, chore track, or any
    enforcement behavior — `tool.execute.before/after` already used the runtime
    id.

## Risks / Trade-offs

- [Threshold τ = 0.5 is a guess] → The lookup reports "no similar precedent" plus
  the similarity score; the owner can tune τ after real cases exist. Spec behaviour
  (thresholded lookup) is unchanged.
- [Terrible first cases poison lookups] → Recording requires verification + novelty
  gate + chores; an obviously wrong case is caught by the three judges at the chore
  close.
- [Per-workspace banks duplicate similar fixes across workspaces] → Accepted: each
  workspace's errors are its own; the working procedure can note a fix learned in
  one workspace as metadata for a future one, but no automatic cross-workspace copy
  (multi-workspace sync is a later owner decision).
- [Case bank grows unboundedly] → Novelty gate refuses near-duplicates; raw files
  are cheap; periodic owner review via the export.
- [Video agent's prompt-level read-only could be violated] → Accepted by the owner
  (no enforcement); the CBR agent remains the write authority and the chore track
  governs every write.
- [Semantic similarity deferred may return weaker matches in prose-heavy errors]
  → accepted for v1; recorded as an open question; structured symptom fields carry
  the workload.
- [Graceful degradation: bank missing/empty] → lookup returns "no similar
  precedent"; error handling falls back to research (1st occurrence) or raising to
  the owner (3rd occurrence). No hard dependency.

## Migration Plan

1. **Mental model first:** send the simple task to the mental-model agent — the CBR
   mental model from the stored knowledge-base papers, nothing else.
2. Write the working procedure `openspec/working-procedures/cbr-error-learning.md`
   (workspace-scoped: how the CBR agent derives the current workspace's bank, when
   to look up, when to record, export).
3. Write `.opencode/agent/cbr-subagent.md` + global mirror (byte-identical, per
   TASK-024/028 discipline).
4. Add the process lines to the video agent definition + video-editing skill
   (2nd-occurrence read-only lookup in the current workspace's bank; 3rd-occurrence
   raise to owner; spawn CBR agent only after 3+ failures + solve). No `case-bank/`
   folder is pre-created anywhere at build time.
5. The CBR agent creates each workspace's `case-bank/` (folder + README) in the
   workspace where the error happened, when it records the first verified case
   there (per the working procedure's layout). No bank is seeded by the build, and
   a consumer workspace's bank is never created by the framework.
6. Rollback: delete any `case-bank/` folders, the CBR sub-agent files, and the
   agent/skill lines; nothing else changes (no plugin, no spec-locked behavior
   outside the change).

## Open Questions

- Should v2 add semantic embedding similarity (a provider dependency) to the
  retrieval, or keep structured similarity only? Deferrable — the spec's thresholded
  lookup is satisfied either way; revisit after real cases.
- Should a fix verified in one workspace ever be copied to another workspace's bank
  automatically? Deferrable — v1 keeps banks strictly per-workspace; cross-workspace
  sync is a later owner decision. (Note: banks are never seeded by anyone; the
  framework has no mechanism to create or prime another workspace's bank.)