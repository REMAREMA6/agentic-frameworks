## 1. Formalize the one-engine status

- [ ] 1.1 Update the global definition `~/.config/opencode/agent/mental-model-agent.md` (and byte-identical project copy) to state: one global engine + per-workspace `mental-models/<subject>/` data, mode: all (primary + spawnable sub-agent)
- [ ] 1.2 State in the definition: the agent is the only builder of mental models and never has one itself

## 2. Codify the KB-first iron rule

- [ ] 2.1 Add to the definition: a knowledge base must exist before any build; requesting a build without a KB stops with a gap report asking for the material
- [ ] 2.2 Verify the refusal scenario: a request for a mental model of the agent itself is refused

## 3. Validation

- [ ] 3.1 Validate this change: `openspec validate mental-model-agent-one-engine` passes
- [ ] 3.2 Validate the whole overseer: `openspec validate --all` passes