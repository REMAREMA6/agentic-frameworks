## 1. Framework folder and register

- [ ] 1.1 Create `product-management/` alongside `documentation/`, with its own openspec register and the same layer shape as documentation (skeleton, intent, tools)
- [ ] 1.2 Write the small index the agent carries — method, knowledge base, mental model — and verify it is enough to navigate without reading everything
- [ ] 1.3 Check the wording: no video-editing or field-specific terms anywhere in the framework

## 2. Knowledge base (iron rule: KB first)

- [ ] 2.1 Fetch real product-management papers and code as source material for CIRCLES, and record what was fetched and from where
- [ ] 2.2 Place the knowledge base where the framework expects it, with real line references, before any mental model work starts
- [ ] 2.3 Confirm no mental model work began before this step (KB before model, no exceptions)

## 3. Product-management mental model (built by the Mental Model Agent)

- [ ] 3.1 Run the Mental Model Agent on the CIRCLES knowledge base (CTA framework: Understand → Extract → Analyze → Represent, three-judge gates between phases)
- [ ] 3.2 Place the model under the product-management framework as `mental-model/`, mirroring the documentation framework's shape
- [ ] 3.3 Verify every shipped pattern cites a real source line, and that the Build Report records gaps and any judge disagreement with user sign-off — no disagreement majority-voted away
- [ ] 3.4 Confirm the model covers judgment inside the CIRCLES steps, and does not redefine the steps themselves

## 4. Product Management Agent (global engine)

- [ ] 4.1 Write the global engine at `~/.config/opencode/agent/product-management-agent.md` (one engine, mode: all: sub-agent + primary, per-workspace product data, consults its mental model through the Decision sub-agent, CIRCLES remains authority)
- [ ] 4.2 Set the permission block (read/glob/grep/list; write/edit within the product-management scope; task for the Decision sub-agent and the judges)
- [ ] 4.3 Make the agent refuse to decide: it recommends, and the user decides — verify the refusal path with a request to commit to a priority
- [ ] 4.4 Establish the mirror discipline: project copy at `agentic-frameworks/.opencode/agent/product-management-agent.md`, verified byte-identical against the global file
- [ ] 4.5 Write the setup documentation for the mirror — how the global engine is the live one, how the copy is refreshed, and what a consumer needs to know

## 5. Operational check

- [ ] 5.1 Verify the agent loads, reports its scope, and reads the workspace's own product data without depending on another workspace
- [ ] 5.2 Verify a scoped product task runs through the CIRCLES steps in order and stops at the recommendation
- [ ] 5.3 Verify the agent declares when the mental model is missing instead of guessing

## 6. Registry and validation

- [ ] 6.1 Update `openspec/tasks-registry.md` TASK-012 with the state of the work
- [ ] 6.2 Validate this change: `openspec validate product-management-circles` passes
- [ ] 6.3 Validate the whole overseer: `openspec validate --all` passes
- [ ] 6.4 Write the implementation report to `openspec/tasks/TASK-012/implementation-report.md`, with the gate evidence quoted
