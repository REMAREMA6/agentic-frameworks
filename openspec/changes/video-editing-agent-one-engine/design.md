## Context

See proposal.md — Why. The video-editing agent already has the editing framework (its own openspec with verified changes: video-editing-methodology, cbr-error-case-bank, remove-validate-layer, etc.), its mental model (286 patterns), the gates and validators. This change formalizes its one-engine status, the layer design, and the memory ladder. It does not change the editing mechanics.

## Goals / Non-Goals

**Goals:**
- One global engine + works in any workspace, mode: all (primary + spawnable sub-agent).
- Layer design (skeleton / intent / tool) stated as the guide, folders follow.
- Memory ladder (docs → case bank → user) and case bank dual role formalized.

**Non-Goals:**
- Changing the editing framework mechanics, the gates, the validators, or the mental model.
- The CBR pattern migration (separate change: cbr-standalone-agent).
- Writing documentation content (separate framework: documentation-framework-memp).

## Decisions

1. **Status quo, formalized.** The agent already works this way; the change makes the engine pattern and memory rules explicit and enforceable.
2. **Layer design is the guide.** Skeleton (structure/rules), intent (mental model, ontology, knowledge base, case bank, documentation), tool (tools used). Folders are where files sit; they are not the design.
3. **Memory ladder stays as specified.** 1st failure → documentation; 2nd → case bank; 3rd → user. Never guess before consulting. The decision sub-agent checks the case bank before full reasoning (semantic job) and the video agent checks it standalone after the 2nd failure (episodic job).
4. **No interference.** This change touches only the agent's definition wording — the editing methodology, gates, and validators are untouched.

## Risks / Trade-offs

- **Formalization could drift into editing-framework changes** → Non-Goals are explicit; the change is definition wording only.
- **The memory ladder could conflict with existing failure paths** → the ladder matches the memory architecture already agreed (docs door first, case-bank door second, user third); verified in the specs.

## Migration Plan

1. Update the global `video-editing-agent.md` definition (and byte-identical project copy) with the one-engine, layer-design, and memory-ladder wording.
2. No mechanics change; no mental-model change; no validator change.
3. Verify the ladder scenarios in a consumer workspace.

## Open Questions

- None.