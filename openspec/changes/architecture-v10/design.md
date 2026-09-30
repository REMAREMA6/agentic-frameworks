## Context

See proposal.md — Why. The codified architecture still speaks v9 while the owner's plan v10 is the
plan of record (ruling 2026-09-30): `agent-workspace` names v9 as its source of record and describes
a mirror-first, two-copies workspace; `roles-boundaries` declares a byte-identical mirror requirement
that v10 explicitly rejects. The task files already speak v10 (TASK-030 was updated); the specs do
not. The delta specs in this change carry the requirement-level operations; the remaining changes are
main-spec edits the delta form cannot express.

## Goals / Non-Goals

**Goals:**
- Both modified capabilities sync to v10: four live pieces, mirror-as-build-kit, baked engine
  artifact, KB-in-build-kit, mental-model-in-live-global, not-byte-identical, flipped editing flow,
  linking rule.
- Source of record moves from v9 to v10 in both specs, and the v9 amendment in `roles-boundaries` is
  superseded by a v10 amendment.

**Non-Goals:**
- No agent code, skills, or commands change.
- No registry changes (TASK-030 already speaks v10).
- The other specs (`architect-moments`, `architect-toolbox`, `mental-model-*`, `ontology`) are
  untouched — v10 does not change them.
- No sync into `openspec/specs/` and no archive happen in this change's planning; that is a later
  moment.

## Decisions

1. **Delta specs carry requirement operations; direct main-spec edits carry everything else.** The
   delta format supports ADDED / MODIFIED / REMOVED / RENAMED requirements. Two things in this change
   are not requirement operations and must be edited directly in the main specs when the change is
   applied: (a) the `agent-workspace` **Purpose** and its **Source of record** line (v9 → v10), and
   (b) the `roles-boundaries` **v9 amendment section** at the bottom, which the delta cannot
   dismantle. Tasks mark these as direct edits, done at apply time, not in the delta.
2. **The linking rule lives in `roles-boundaries`, not `agent-workspace`.** It is a cross-agent
   boundary rule (identity never names another agent; skills/commands may link; mental model is
   thinking only), so it belongs with the constitution next to the mental-model-access rule — one
   rule, one home. An early draft placed it in both deltas; duplicating it across two capabilities
   would create two sources of truth.
3. **The byte-identical mirror requirement is REMOVED, not MODIFIED.** The requirement's own name
   ("byte-identically") states the v9 behavior v10 rejects; a MODIFIED block must keep the exact
   header, which would leave the false name in place. REMOVED + ADDED ("Every agent has a build-kit
   mirror") is the honest encoding, with the reason and migration recorded.
4. **The workspace-contents requirement is MODIFIED in place.** "Every agent has its own workspace
   holding everything about it" survives under v10 with its contents updated to the v10 shape
   (engine, instructions, mental model, data workspace) and the case-bank location made explicit. The
   header needs no change, so it is a MODIFIED block carrying the full new content.
5. **The v9 amendment's still-true points are preserved by the v10 amendment, not deleted.** The
   Decision agent reading two mental models (workspace wins) and methodology-vs-mental-model remain
   true in v10; only the mirror-as-whole-workspace point (v9 §2) is replaced by the build-kit rule.
   The v10 amendment supersedes the v9 section, keeps the two unchanged points, and replaces the
   mirror point.

## Risks / Trade-offs

- **A MODIFIED delta that does not match the existing header fails to sync** → verified headers
  against the current main specs while writing the deltas: "Every agent has its own workspace holding
  everything about it" (`roles-boundaries` line 123) and "The mirror carries a README that makes the
  agent shippable" (`agent-workspace` line 123) both match exactly, whitespace-insensitive.
- **REMOVED requirement carries an inline amendment that vanishes with it** → the `roles-boundaries`
  byte-identical requirement contains the 2026-09-27 amendment about the deleted Decision agent
  mirror. The REMOVED block's Migration notes the tracked-gap accounting survives; the v10
  amendment's mirror point records that the Decision agent's absence is still tracked, not an
  accidental drift.
- **New "build-kit mirror" requirement could be read as re-imposing byte-identity** → the ADDED
  requirement states the not-byte-identical rule in its own text and names the comparison test
  (content and intent, never diffing paths), so a reader cannot fall back to the old reading.
- **The delta cannot rewrite the `agent-workspace` Purpose** → handled by a direct edit at apply
  time (Decision 1); the task is explicit so it is not forgotten.

## Migration Plan

1. Apply the change: validate, run the delta sync for `agent-workspace` and `roles-boundaries`.
2. Direct main-spec edits at apply time: `agent-workspace` Purpose + Source of record → v10;
   `roles-boundaries` add the v10 amendment section superseding the v9 section.
3. Re-validate the whole overseer (`openspec validate --all`) after the sync and edits.
4. Rollback: the delta sync and the two direct edits are isolated to `openspec/specs/`; reverting is
   re-applying the archived change's inverse. No code, skills, or commands are touched.

## Open Questions

- None. All rulings are on record from the owner (2026-09-29 and 2026-09-30), and the delta and
  main-spec edits follow from them directly. The only deferrable unknown — the exact wording of the
  v10 amendment's mirror point — is resolved here by Decision 5 and can be refined at apply time
  without changing the specs or task breakdown.