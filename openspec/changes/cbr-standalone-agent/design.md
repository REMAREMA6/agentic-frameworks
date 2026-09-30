## Context

See proposal.md — Why. The CBR agent (`cbr-subagent.md`) already exists globally and is spawned by the video-editing agent after 3+ failures inside a non-editing chore. Its authoritative mechanics live in the video-editing framework's working procedure and delta specs (`openspec/working-procedures/cbr-error-learning.md`, `openspec/changes/cbr-error-case-bank/specs/`). The 27 patterns sit in the video-editing mental model (TASK-030 addition). This change makes CBR standalone without changing its mechanics.

## Goals / Non-Goals

**Goals:**
- CBR = one global engine + per-workspace `case-bank/` data + mode: all (sub-agent + primary).
- The 27 patterns become CBR's own mental model — copy first, remove after proof.
- Reuse the existing mechanics (gates, bank layout, append-only) unchanged.

**Non-Goals:**
- Changing the CBR mechanics (similarity, thresholds, case fields) — they are already specified and verified.
- Removing the patterns before standalone CBR is proven.
- Touching the video-editing mental model's other 259 patterns.

## Decisions

1. **Copy first, remove after proof.** The 27 patterns are copied to CBR's side as its mental model artifact. Only when the standalone CBR passes its checks are they removed from the video-editing model. Risk of data loss is zero; risk of premature removal is avoided.
2. **Keep the mechanics as-is.** The standalone change is about independence (mode, ownership of patterns, per-workspace data), not about re-designing CBR. The specs the video-editing framework already verified remain the authoritative mechanics.
3. **Global file is already the engine.** `cbr-subagent.md` is already global; the change updates its mode/scope so it can serve as primary agent too, and clarifies its pattern ownership.
4. **Mode: all from one definition.** The same global definition describes both the sub-agent behavior (spawned inside a declared chore) and the primary behavior (user-directed), keeping one source of truth.

## Risks / Trade-offs

- **Two copies of the 27 patterns during migration** → temporary by design; removal only after proof. The removal task is gated on the standalone CBR's test passing.
- **CBR mechanics living inside the video-editing framework** → if CBR is to be fully standalone, its authoritative procedure/specs should eventually live with CBR; this change keeps them referenced, and a later change can move them under CBR's own openspec.
- **Per-workspace banks diverge in format** → the existing fixed README and case-field spec keep banks uniform; the novelty gate compares against every existing case in the current bank.

## Migration Plan

1. Copy the 27 patterns to CBR's side (its own mental model artifact), keeping the video-editing model untouched.
2. Update the global CBR agent definition for standalone mode (mode: all, pattern ownership).
3. Prove standalone CBR works (task + testing in the video-editing framework and/or a consumer workspace).
4. Only after proof: remove the 27 patterns from the video-editing mental model (286 → 259) and re-validate that model's gates.

## Open Questions

- None. The authoritative mechanics are already specified; this change only re-homes the agent and its patterns.