## 1. Delta specs

- [x] 1.1 Write the `agent-workspace` delta spec: REMOVED "Two copies — the mirror and the live one"; ADDED "Four live pieces", "The mirror is a build kit, not a second copy", "The engine's output is a baked artifact", "The knowledge base is part of the build kit, never any live piece", "The mental model is part of the live global"; MODIFIED "The mirror carries a README that makes the agent shippable" to the four-pieces reconstruction wording
- [x] 1.2 Write the `roles-boundaries` delta spec: REMOVED "Every agent is mirrored byte-identically in the agentic framework" (reason + migration for the 2026-09-27 amendment's tracked gap); MODIFIED "Every agent has its own workspace holding everything about it" to the v10 workspace shape; ADDED "Every agent has a build-kit mirror in the agentic framework" and "The one rule about linking"
- [x] 1.3 Confirm the linking rule lives in exactly one delta (`roles-boundaries`), so one rule has one home

## 2. Planning artifacts

- [x] 2.1 Write `design.md` for the change (decisions on delta-vs-direct-edit split, linking-rule home, REMOVED-over-MODIFIED for the byte-identical requirement, v10 amendment superseding v9)
- [x] 2.2 Write `tasks.md` for the change

## 3. Validation

- [x] 3.1 Validate this change: `openspec validate architecture-v10` passes
- [x] 3.2 Validate the whole overseer: `openspec validate --all` passes

## 4. Apply — sync the main specs (later moment, owner's go)

- [x] 4.1 Run the delta sync so `openspec/specs/agent-workspace/spec.md` and `openspec/specs/roles-boundaries/spec.md` receive the requirement operations
- [x] 4.2 Direct main-spec edit — `agent-workspace`: Purpose and Source of record line move from v9 to v10 (the delta form cannot carry a Purpose change)
- [x] 4.3 Direct main-spec edit — `roles-boundaries`: add the v10 amendment section that supersedes the v9 amendment section, keeping the two points v10 keeps (Decision agent reads two models, workspace wins; methodology vs mental model never same source) and replacing the mirror point with the build-kit rule
- [x] 4.4 Re-validate: `openspec validate --all` passes after the sync and the two direct edits