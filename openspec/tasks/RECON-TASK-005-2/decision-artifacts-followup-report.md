# RECON-TASK-005-2 — Follow-up: Decision sub-agent writes decision artifacts

**Date:** 2026-09-25
**Done by:** the Architect directly (user instruction: "do it yourself and write report in recon2 folder")
**Why:** the owner's decision — the Decision sub-agent **can and should write decision artifacts**. RECON-TASK-005-2 had made it fully read-only (`edit: deny`, `write: deny`); the owner corrected that: the agent that hands over a decision must be able to record it.

---

## 1. What changed

### 1.1 The agent file — `~/.config/opencode/agent/decision-subagent.md`

| Before | After |
|---|---|
| `permission: { edit: deny, write: deny, bash: allow }` | `permission: { read: allow, bash: allow, edit: {"*": deny, "**/.opencode/artifacts/**": allow}, write: {"*": deny, "**/.opencode/artifacts/**": allow} }` |
| description: "...It decides nothing on its own authority and modifies nothing... Read-only — edit and write denied." | description: "...It decides nothing on its own authority... It is read-only except for the one thing it records: a written decision artifact (a decision.md under .opencode/artifacts/), which it may create or update." |
| Body: "You are ... a reader, a reasoner, and **nothing else**." / "You **modify nothing.** You are read-only..." | Body: "You are ... a reader, a reasoner, and the recorder of the decision you hand back." / "You **modify nothing except the one artifact this role exists to produce.**" |
| "What you hand back" — message only | "What you hand back" — message + writes the same decision to `decision.md` under `.opencode/artifacts/<decision-id>/`; "Write the artifact only if the dispatch names a decision id." |
| "What you never do": "Never modify anything... Read-only, always." / "Probing, **editing**, and running things are the asking agent's work." | "Never modify anything except the decision artifact." / "Probing, running things, and fixing what you read are the asking agent's work... write only the artifact." |

**The lock is still structurally tight:** the `*` deny comes first, the single
`.opencode/artifacts/**` allow comes second (last-match-wins → the allow applies
only to that path class), and nothing else widened. Web stays unlisted (denied by
default for this agent's tool set — unchanged from before).

### 1.2 The decision register — `agentic-frameworks/decision/`

All artifacts that described the agent as fully read-only were updated to match:

- `decision/openspec/changes/generic-decision-consultant/design.md`
  - **D2 rewritten:** "read-only except the decision artifact" — why, the exact
    permission block, and the consequence: the video editing framework's
    decision-gate flow (written `decision.md` artefacts) **now works as
    described** instead of being ended.
  - **S5 (boundary test) rewritten:** writes outside `.opencode/artifacts/**`
    denied; a write to `.opencode/artifacts/<decision-id>/decision.md` succeeds.
  - **Out of scope:** removed the "video framework's decision-gate flow" bullet
    (the tension it described is resolved).
- `decision/openspec/changes/generic-decision-consultant/proposal.md` — "What
  changes" bullet now reads "read-only except for its own decision artifact
  (`edit: deny` / `write: deny` with a single allow for `.opencode/artifacts/**`)".
- `decision/openspec/changes/generic-decision-consultant/tasks.md` — the
  read-only bullet updated; "Not done here" now states nothing outstanding
  (the one consequence was resolved by this follow-up).
- `decision/openspec/config.yaml` — context line: "modifies nothing else, decides
  nothing on its own authority" + records its decision as an artifact under
  `.opencode/artifacts/`.

### 1.3 The TASK-005 report (F-01, the stale agent-state sentence)

`openspec/tasks/TASK-005/implementation-report.md` described the agent as built
(which was superseded the same day by the two recons). A dated **State note** was
added at the top listing the current state: `bash: allow`, mental model at
`documentation/mental-model/`, framework folder blocked, per-workspace docs still
writable, both copies byte-identical at 13,130 bytes, build-report corrections.

### 1.4 Registry

`openspec/tasks-registry.md` RECON-TASK-005-2 row now carries a follow-up note
pointing at this report. Plan doc (`Downloads/documentation-framework-review.md`)
had no read-only claim for Decision — untouched.

---

## 2. Not changed (deliberately)

- **No framework, no mental model, no knowledge base** in `decision/` — D3 intact.
- **The rule** — "no agent consults its own framework directly; only the Decision
  sub-agent consults frameworks / mental models and hands the decision over" —
  intact, verbatim, in README, proposal, design.
- **Mirror:** none exists for `decision-subagent.md` (global-only copy) — nothing
  to sync.
- **Video editing framework:** out of scope; its decision-gate flow is now
  compatible again but its register was not touched by me.

## 3. Verification

- **Agent file read back in full** after edits — frontmatter parses as the new
  permission map; body statements consistent (see §1.1).
- Video-specific vocabulary check → **clean**: `rg -in 'video|ffmpeg|junior|senior editor|artifact_writer|domain-brain|ENTRY\.md'`
  on the agent file → no matches. (Note: `judge` does appear once — "the asking
  agent's judges" in §What-you-hand-back — as the *generic* reference to a
  framework's own human/agent gate, which is exactly what the written artifact is
  for; it is not the video framework's `judge` sub-agent vocabulary, which remains
  absent.)
- Absolute read-only claims removed → verified: `rg -in 'modifies nothing|You are
  read-only|edit: deny, write: deny|Read-only — edit and write denied'` on the
  agent file → no matches (only the deliberate "read-only except the decision
  artifact" phrasing remains).
- `openspec validate --all` → 13 passed, 0 failed (run after all edits).

## 4. One honest caveat

The permission change is **static and structural** (same shape the recon-2 tester
proved live for the Documentation Agent: last-match-wins matcher, deny-first
then scoped allow). A live probe of the Decision agent was **not** run here — the
runtime spawn path stays provider-blocked in this environment, exactly as the
recon-1/recon-2 testers recorded. If you want the same live-probe proof for this
agent, a tester session can run it against a mock `.opencode/artifacts/` path.