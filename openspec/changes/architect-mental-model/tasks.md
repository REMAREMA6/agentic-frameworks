## 1. Knowledge base (iron rule: KB first)

- [ ] 1.1 Gather the Architect knowledge base: **expert system-design and software-architecture material** — the papers, books, and worked accounts of people who design systems, covering how they decide what should exist, weigh architecture against effort, set boundaries, and know a decision is settled. Use real citations. Per ruling 15 this is **not** OpenSpec's own method, this repository's boundaries, or the role split: those are the subject the Architect administers, not the expert the model is built from. Do not gather the repository's own architecture as source material.
- [ ] 1.1a Record in the report which material was deliberately excluded, and why — the repository's own architecture and the Architect's existing practice are excluded because a model built from them restates what the Architect already believes.
- [ ] 1.2 Place the knowledge base under the Architect framework's intent layer so the Mental Model Agent can read it; record what was fetched and what was deliberately excluded

## 2. Architect mental model (built by the Mental Model Agent)

- [ ] 2.1 Run the Mental Model Agent on the Architect knowledge base (CTA framework: Understand → Extract → Analyze → Represent, three-judge gates between phases)
- [ ] 2.2 Place the resulting model in the Architect's own workspace as `mental-model/`, mirroring the documentation framework's shape, and confirm the Architect is not permitted to read it — it owns it, the Decision agent reads it on its behalf
- [ ] 2.3 Confirm every shipped pattern cites a real source line, and that the Build Report records gaps and any judge disagreement with user sign-off — no pattern ships untraceable, and no disagreement is majority-voted away
- [ ] 2.4 Confirm the model indexes and navigates: a small index, so the Decision sub-agent can find the relevant part without reading everything

## 3. The real/helper classification

- [ ] 3.1 Record in the change report that the Architect is real agent #2 of 7, and that the Mental Model Agent, Decision sub-agent and the three judges are helpers with no mental model
- [ ] 3.2 Verify no helper agent was given a mental model as a side effect of this work

## 4. Consultation path check

- [ ] 4.1 Verify the Architect does not read its own model directly: a real decision is handed to the Decision sub-agent, which consults the model and returns the decision
- [ ] 4.2 Verify the honest case: with no model built, the Architect says so and asks the user instead of guessing

## 5. Registry and validation

- [ ] 5.1 Update `openspec/tasks-registry.md` TASK-011 with the state of the work
- [ ] 5.2 Validate this change: `openspec validate architect-mental-model` passes
- [ ] 5.3 Validate the whole overseer: `openspec validate --all` passes
- [ ] 5.4 Write the implementation report to `openspec/tasks/TASK-011/implementation-report.md`, with the gate evidence quoted
