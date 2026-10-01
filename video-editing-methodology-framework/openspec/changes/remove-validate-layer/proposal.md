## Why

The live chore-demo (dec-001) and the owner's architecture review showed the
validate layer now validates nothing. It was built when the video agent decided
its own methodology: the gate's pre-decision permission check (`decide_validate`,
the `approved` phase) existed to verify the agent's declaration — its `informed_by`
citations, its `domain_consulted` evidence — against the mental model before acting.
With the owner-confirmed role split, all craft thinking is offloaded to the
decision sub-agent: the video agent gathers and declares, the sub-agent decides the
methodology. Nothing the video agent decides itself needs a pre-act check anymore,
so the validate layer is a redundant checkpoint that only slows each step down.
Owner ruling (2026-09-24): **remove the validate layer, keep only declare** —
**from declaring to acting directly, from acting to judges.**

## What Changes

- **BREAKING — the validate layer is removed.** The `decide_validate` tool (the
  pre-decision permission check / PDP) is removed from the decision gate, and the
  `approved` phase is removed from the decision state machine. The lifecycle
  becomes: **declare → the decision sub-agent decides the methodology → act →
  judges → closed**. Nothing is approved between declare and acting.
- **Declare writes the record and moves to acting directly.** The declaration
  (scope, goal, reason, and the `informed_by` / `domain_consulted` material from
  the decision document) is written by `decide_declare`; the phase moves straight
  to `acting`. Citation integrity is no longer pre-validated by the gate: the
  decision sub-agent's decision document is the citation source, and the judges
  verify traceability after the work (the traceability judge already does this).
- **The video agent simplifies to two jobs.** (1) **Gather everything** — probe
  video/audio/assets/text, collect the skill, procedures, and materials. (2)
  **Hand the whole package to the decision sub-agent** — "this is the skill, this
  is what the owner said, these are the videos/sounds/analysis — what is your
  decision?" The sub-agent decides the methodology, consults the mental model, and
  may request more probing/analysis until the package is complete (loop); the
  agent then **executes** what the sub-agent decided. Judges are unchanged.
- **The decision sub-agent decides the methodology.** Its role is the methodology
  decision for the declared work, not only craft judgment on questions; it can
  ask for more analysis when the package is incomplete. It stays non-edit-capable
  (artifact-writer role from the CBR change — write for thinking artifacts only).
- **The case bank is the learning mechanism, not more guardrails.** Process
  mistakes (for example the agent acting without summoning the sub-agent) surface
  at the judges; the failure is recorded as a case and the agent retrieves it next
  time ("I was supposed to summon the decision sub-agent"). The CBR error path
  (research → case-bank lookup → raise to owner) is unchanged.
- **Untouched:** the chore track (it never had a validate layer), the judges'
  evaluation, `decide_amend`/`decide_compare`/`decide_close`/`decide_cycle`
  (mechanical — `decide_amend` keeps its shape check; "approved" wording is
  purged), the CBR agent, the case bank, the mental model, and both compilation
  tracks.

## Capabilities

### New Capabilities
(none — this change modifies existing behavior, it introduces no new capability)

### Modified Capabilities
- `methodology/video-editing`: the enforced-decision-lifecycle requirement changes
  — the pre-decision permission check and the `approved` phase are removed; the
  lifecycle is declare → sub-agent methodology decision → acting → judges → closed;
  tool calls require an open, declared decision tag (not an approved one); scope
  amendments keep their mechanical shape check but no "approved" re-approval
  wording; citation integrity is verified by the judges after the work, not by the
  gate before it.
- `agent/video-editing`: the declare-before-acting requirement changes — there is
  no approval step; the agent declares from the gathered package, summons the
  decision sub-agent with the whole package for the methodology decision (the
  sub-agent may request more analysis), and then executes; `informed_by` /
  `domain_consulted` come from the returned decision document and the judges
  verify traceability post-work.
- `agent/decision-subagent`: the sub-agent decides the methodology for the declared
  work, receives the full package, and may request more probing/analysis until the
  package is complete; non-edit-capable stays (artifact-writer role) — the
  "read-only reasoner" wording is reconciled with the existing artifact-writer
  role.

## Impact

- **Gate plugin, both copies** (`~/.config/opencode/plugins/decision-gate.ts` +
  `plugins/decision-gate.ts` mirror): remove the `decide_validate` tool and its
  schema/signature; `decide_declare` writes the decision record and moves the phase
  to `acting`; the `approved` phase is removed from the state machine; mirror
  parity discipline unchanged (global first, mirror copy, MIRROR header, `diff`
  shows only the header).
- **Agent files:** `.opencode/agent/video-editing-agent.md` (+ global mirror) —
  two-job flow (gather → hand package → execute), declare-without-approval;
  `.opencode/agent/decision-subagent.md` (+ global mirror) — methodology-decider
  wording, may-request-more-analysis.
- **Skill:** `.opencode/skills/video-editing/SKILL.md` — process-only lifecycle
  step updates (declare → consult → act → judges; no approve).
- **Working procedure:** `openspec/working-procedures/decision-subagent.md` if it
  references validate/approved.
- **Runbook:** `openspec/tasks/TASK-030/chore-demo.md` — the dec-001 section drops
  the validate call (declare → sub-agent → act → judges).
- **Specs:** three modified capabilities (deltas in `specs/`).
- **Untouched:** chore machine, judges' definition, CBR agent, case bank, mental
  model, the decision track's mechanical tools other than the removed one.