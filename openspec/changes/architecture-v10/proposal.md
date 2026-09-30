# Proposal: architecture-v10

## Why

The owner set plan **v10** as the plan of record (ruling 2026-09-30), but the codified architecture
still carries **v9**: `agent-workspace` names v9 as its source of record and describes a
mirror-first, two-copies workspace; `roles-boundaries` declares a byte-identical mirror requirement
that v10 explicitly rejects (v10 lines 45–49: "The mirror and the live global are not
byte-identical, on purpose"). The tasks already speak v10 (TASK-030 was updated); the specs do not.
The code must catch up to the decided architecture.

## What Changes

- **BREAKING — the mirror is now a build kit, not a second copy.** Replace the v9 "two copies"
  requirement with v10 §2's four live pieces (live global, live engine, target project, data per
  workspace) and a mirror that is a **build kit** — a copy of the live global, a copy of the live
  engine, an empty data workspace with a README, and anything else a builder needs (the KB).
- **BREAKING — byte-identical mirror rule removed.** The mirror is not byte-identical to the live
  global, on purpose; the two are compared by content and intent, not by diffing paths (v10 lines
  45–49).
- **The editing flow flips.** Design and edit in the **live global**; rebuild the mirror to match it
  when it changes; run the live engine wherever the work is (v10 lines 51–52). The old flow
  (design/edit in the mirror, copy the mirror back) is gone.
- **The engine's output is a baked artifact.** The payload (`lib/master.mjs` or equivalent) is
  generated from the live global, never hand-edited, never a second source of truth; on disagreement
  the live global wins and the payload is regenerated (v10 lines 116–118).
- **The data workspace is never templated or shipped.** One empty folder per target project, created
  by the engine; different every time (v10 lines 25–26, 111–114). No openspec register inside the
  mirror: openspec is the agent's data workspace, not part of the build kit (owner ruling
  2026-09-30).
- **The knowledge base is part of the build kit, never the live setup** (owner ruling 2026-09-30).
- **Mental model location is part of the live global** — hidden dot-folder `.mental-model/<agent>/`
  (v10 lines 75–77).
- **Linking rule codified** — identity: no linking; skills and commands: linking is fine; mental
  model: thinking only, no linking (v10 §5).
- **Unchanged and already matching v10:** methodology vs mental model never from the same source,
  nobody reads their own mental model, the Decision agent reads two models and the workspace's wins,
  skills-and-commands-never-tools, the 12 agents (7 with mental model, CIRCLES for product
  management).

## Capabilities

### New Capabilities

None. This change modifies existing capabilities; no new capability path is introduced.

### Modified Capabilities

- `agent-workspace`: the workspace shape and mirror contract change — four live pieces and a
  mirror-as-build-kit replace the two-copies / mirror-first requirement; the engine output becomes a
  baked artifact from the live global; the source of record moves from v9 to v10.
- `roles-boundaries`: the byte-identical mirror requirement is replaced by the v10 build-kit rule;
  the v9 amendment section is superseded by v10; the linking rule is added.

## Impact

- **Specs:** `openspec/specs/agent-workspace/spec.md` and `openspec/specs/roles-boundaries/spec.md`
  will receive delta specs in this change, then be synced.
- **No agent code, skills, or commands change.** The other specs (`architect-moments`,
  `architect-toolbox`, `mental-model-*`, `ontology`) are untouched.
- **The task registry:** the TASK-030 files already speak v10; this change makes the codified
  architecture agree with them. No registry entries change.
- **Later work is governed by v10:** any agent built after this (including TASK-030's build) uses
  the v10 mirror = build kit shape.