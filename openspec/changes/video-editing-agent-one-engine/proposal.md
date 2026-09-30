## Why

The video-editing agent is the fifth agent in the one-engine family. It already has its framework (the editing methodology, its own openspec, gates, validators) and its mental model (286 patterns). What the plan requires is the same one-engine treatment: a global engine definition reusable in every workspace, with the framework as its data/design and the layer design (skeleton / intent / tool) as the guide — not the folder structure.

## What Changes

- **Formalizes the video-editing agent as one engine + reusable everywhere**: global definition, mode: all — usable as a primary agent in any workspace and spawnable as a sub-agent, with the editing framework as its domain.
- **Design-over-folders is stated**: what matters is the layers — skeleton, intent (mental model, ontology, knowledge base, case bank, documentation), tool layer — not the folder structure.
- The agent keeps its existing mental model (286 patterns); no mental-model change here (CBR pattern migration is a separate change).
- The agent's memory use is formalized per the memory architecture: consult documentation after the 1st failure, the case bank after the 2nd, the user after the 3rd; the decision sub-agent checks the case bank before full reasoning (semantic job); the case bank also has its episodic job (the video-editing agent checks it directly after the 2nd failure); working memory is the agent's own small routing script — the only thing always running.

## Capabilities

### New Capabilities
- `video-editing-agent-one-engine`: the video-editing agent as a formalized one-engine reusable agent — global definition, layer design (skeleton / intent / tool), memory-use rules (documentation → case bank → user ladder; case bank dual role: semantic for the decision sub-agent, episodic for the video agent; working memory as the always-running routing script), mode: all (primary + spawnable sub-agent).

### Modified Capabilities
- (none at the overseer level — the editing framework's own openspec governs its mechanics; this change adds the engine-status capability)

## Impact

- Global definition `~/.config/opencode/agent/video-editing-agent.md` gets the one-engine/layer/memory wording formalized (mirror discipline already exists).
- No change to the editing framework mechanics, the gates, the validators, or the mental model.
- The memory ladder rules become explicit so the framework's consumers behave consistently.