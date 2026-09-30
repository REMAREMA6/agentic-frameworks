## 1. Formalize the one-engine status

- [ ] 1.1 Update the global definition `~/.config/opencode/agent/video-editing-agent.md` (and byte-identical project copy) to state: one global engine + works in any workspace, mode: all (primary + spawnable sub-agent), editing framework as domain
- [ ] 1.2 State the layer design in the definition: skeleton / intent (mental model, ontology, knowledge base, case bank, documentation) / tool — the design guides, not the folder structure

## 2. Codify the memory ladder

- [ ] 2.1 Add to the definition: 1st failure → consult documentation; 2nd failure → consult case bank; 3rd failure → ask the user; never guess before consulting
- [ ] 2.2 Add the case bank dual role: decision sub-agent checks it before full reasoning (semantic); video agent checks it standalone after the 2nd failure (episodic)
- [ ] 2.3 State working memory in the definition: the agent's own small routing script — the only thing always running; it routes to the external memories and holds nothing permanent

## 3. Validation

- [ ] 3.1 Validate this change: `openspec validate video-editing-agent-one-engine` passes
- [ ] 3.2 Validate the whole overseer: `openspec validate --all` passes