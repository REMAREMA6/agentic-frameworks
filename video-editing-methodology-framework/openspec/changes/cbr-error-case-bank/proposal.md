## Why

The video editing agent has no memory of solved errors. When a command fails, it
re-derives the fix from scratch every time. The same failure classes keep recurring
and each recurrence costs fresh attempts, tokens, and the owner's time. The framework
houses *intent* (the brain), but the agent's own *operational experience* — errors it
hit and verified fixes for them — is discarded after each session.

The CBR (case-based reasoning) method family is the established answer for exactly
this, and the framework has captured that research in the knowledge base
(`methodology/intent/knowledge-base/case-based-reasoning-methodology.md`,
2026-09-23). The owner has decided the plan and confirmed the flow across sessions:
**a CBR agent owns everything about case-based reasoning** (storage, bank
organization, documentation), built on top of a **CBR mental model** built first from
the papers; the **video agent does its own read-only lookups for speed**; each
**workspace the video editing agent works in has its own case bank** — where the
mistake happened is where the case is stored (the CBR agent derives the location from
its current workspace); cases are documented only when an error took **3+ failures**
to solve (solved within 2 failures → nothing is recorded); on the third failure the
video agent **raises the matter to the owner**; and over time the owner copies a
workspace's bank and fuses it into that workspace's mental model so the **decision
agent also considers the accumulated cases**. The CBR planning/architecture belongs
to this framework; the runtime case banks live per-workspace.

## What Changes

- **Build order: mental model first.** The first build step is a simple task to the
  mental-model agent: derive the CBR mental model from the stored papers — nothing
  else. The CBR agent is then built **on top of that mental model**.
- **Case banks, one per workspace.** Every workspace the video editing agent works in
  has its own case bank at that workspace's root (`<workspace>/case-bank/`), outside
  that workspace's declared brain. A mistake committed while working in shorts-studio
  is stored in **shorts-studio's** case bank; a mistake committed while working in
  the framework is stored in the **framework's** case bank. The CBR agent derives the
  storage location from its current workspace. One plain markdown file per solved
  error: **problem** (command, error message, expected vs actual), **solution** (the
  verified fix), **outcome** (how the fix was verified — probe, validate, or a
  concrete check), **metadata** (date, workspace, tool, related files). Append-only;
  raw verified episodes are the record — no LLM-rewritten consolidation.
- **Lookup skeleton.** A lightweight, read-only lookup mechanism so the **video
  agent** can find similar cases itself, fast: weighted similarity over structured
  symptom fields (error signature > command > tool), a similarity threshold τ, and
  an output of matched cases plus an **explicit difference statement** (or "no
  similar precedent" below the threshold).
- **CBR agent.** A new global sub-agent (`.opencode/agent/cbr-subagent.md` + global
  mirror) that owns **everything** about the case-based reasoning: how cases are
  stored, where the current workspace's bank lives, how that bank is organized, and
  documenting cases. It is **not** in the lookup path — the video agent looks up
  directly for speed. It is **spawned by the video agent only after an error took 3+
  failures and was then solved**, to document the case in the current workspace's
  bank. Documentation runs through the existing non-editing chore machine (no new
  mechanism).
- **Video agent error flow (owner-confirmed).**
  1. **First time** an error appears → it researches (as today).
  2. **Second time** the same error appears → it performs a **read-only lookup** in
     the current workspace's case bank: found → reuse/adapt the stored fix, verify,
     pass; not found → research and solve.
  3. **Third time** it is still failing → it **raises the matter to the owner**.
  - It **spawns the CBR agent only after 3+ failures** (and then a solve) to
    document the case. **Solved within 2 failures → no spawning, no case.**
  - It **never writes** the case bank — read access only (prompt-level restriction;
    enforcement not required per the owner).
- **Mental-model fusion over time.** When a workspace's bank grows, the owner takes a
  copy and fuses it into that workspace's mental model, so the decision agent also
  considers the accumulated cases when making decisions it hands to the video agent.
  Integration runs through the existing mental-model-refinement path; the framework
  never edits a mental model.
- **One minimal gate enabler (owner ruling 2026-09-24).** The recording path needs
  the CBR agent to write inside a declared non-editing chore, but the D7 spawn gate
  permits edit-capable subagent spawns only while the editing phase is `acting` —
  which a chore never sets. The gate's `task` spawn branch gains one additional
  allowance: an edit-capable subagent may be spawned while the chore track is open
  (`choreOpen(s.chore)`, declared/working, not submitted), alongside editing
`acting`. No name-based exceptions, no change to the editing lifecycle or to
   judging — the only new mechanism in this change is that one spawn allowance.
   Everything else remains prompt-level and file-based: only new files plus process
   line(s) in the video agent definition and the video-editing skill.
- **Artifact-writer role architecture (2026-09-24, demo enabler).** Running the
  chore-demo needs the decision sub-agent and the three judges to write their
  thinking to disk (decision documents, verdict artifacts) and the video agent to
  reuse one session instead of re-spawning. The decision sub-agent and the three
  judge definitions become artifact-writers: `edit: deny` + `write: allow`
  (artifact files only) + an `artifact_writer: true` marker that lives in the
  frontmatter **description text** (not in the `permission:` block — opencode's
  config schema accepts only allow/deny rule values there; a boolean key breaks
  config load). The gate's `readPermissionProfile` scans the whole frontmatter
  block for the marker substring, and `agentPermissionEditCapable` classifies
  `edit: deny` + artifact-writer as **non-edit-capable**, so these sub-agents can
  be spawned or resumed in any phase despite `write: allow`. The video agent
  spawns the decision sub-agent once and resumes the same session (same `task_id`
  + `subagent_type`) for every consult; each judge writes its verdict artifact
  (`judge-<name>.md`) and returns a one-line confirmation; the video agent reads
  the verdict artifacts, closes on all-PASS, and on ANY judge FAIL stops and
  raises the matter to the owner before closing anything.

## Capabilities

### New Capabilities
- `agent/cbr-case-bank`: the error case bank, **per workspace** — where it lives
  (`<workspace>/case-bank/`, outside that workspace's declared brain), the per-case
  schema (problem / solution / outcome / metadata), the read-only lookup skeleton
  (weighted symptom similarity, threshold τ, explicit difference statement, "no
  similar precedent"), the retention rules (verified-only at 3+ failures,
  novelty-gated, append-only, raw episodes first-class, no auto-consolidation), the
  plain export format for the mental-model hand-off, and the zero-training
  ingestion property — a stored case is usable by the lookup immediately, with no
  retraining or re-indexing step.
- `agent/cbr-sub-agent`: the CBR agent — built on top of the CBR mental model; owns
  all case-based reasoning (storage design, bank organization, documentation,
  deriving the bank location from its current workspace); spawned by the video agent
  only after a 3+-failure solve; not in the lookup path; never edits the brain or the
  framework layers; never rewrites, consolidates, or deletes cases.

### Modified Capabilities
- `agent/video-editing`: the agent's error path becomes the owner-confirmed flow —
  first occurrence researches; second occurrence performs a read-only lookup in the
  current workspace's case bank (reuse a matched fix, else research); third
  occurrence raises the matter to the owner; the agent spawns the CBR agent only
  after 3+ failures and then a solve, and never writes the case bank.

## Impact

- **New files (framework):** `.opencode/agent/cbr-subagent.md` + global mirror at
  `~/.config/opencode/agent/cbr-subagent.md`,
  `openspec/working-procedures/cbr-error-learning.md`. The framework's own `case-bank/`
  starts empty; any workspace's `case-bank/` is created on first recorded case.
- **Modified files (framework):** `.opencode/agent/video-editing-agent.md`
  (error-path steps), `.opencode/skills/video-editing/SKILL.md` (process-only
  error-handling bullet — no craft rules), and the change's own specs/design/tasks.
  **Modified for the artifact-writer role architecture (2026-09-24):**
  `.opencode/agent/decision-subagent.md` + global mirror, the three judge files
  (`.opencode/agent/judge-*.md`) + global mirrors, the decision-gate plugin
  (carve-out + frontmatter marker scan — both copies), `methodology/framework/
  artifacts.md` (label renamed to "informed by (brain element — cited for the
  judge)"), and `openspec/tasks/TASK-030/chore-demo.md` (A.1/A.5 artifact flow).
- **Routing task (first build step):** a simple task to the mental-model agent — CBR
  mental model from the stored papers, nothing else.
- **Consumer workspaces (e.g. shorts-studio):** receive their own `case-bank/` folder
  only when a solved error is recorded there — that is the design, not a violation.
  No other CBR files are written into a consumer.
- **Untouched:** `methodology/` (framework + intent layers), the compilation
  tracks, all existing specs' requirements (the artifact-writer role architecture
  is ADDED behavior, not a rewrite of the read-only reasoner contract — the
  decision sub-agent still never edits video, runs media tools, or declares
  decisions; it only gains write access for thinking artifacts, kept
  non-edit-capable by the gate marker).
- **Non-goals:** no semantic-embedding service in v1; no retrieval-quality
  benchmarks; no changes to the decision lifecycle; no enforced write-block on the
  case bank (prompt-level only, per the owner).