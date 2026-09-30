## Context

See proposal.md — Why. Current state: product management is real agent #6 in the plan and has no artifacts on disk. The recipe is already proven by documentation (TASK-005): a workspace with its own openspec register, knowledge base first, mental model built by the Mental Model Agent, then a global agent with a permission block and a byte-identical mirror. The blueprint fixes the method (CIRCLES, seven steps), the workspace (`agentic-frameworks/product-management/`), and the rules (standalone, procedural only, human sign-off, one small index, one engine plus per-workspace data).

## Goals / Non-Goals

**Goals:**

- A product-management framework that stands on its own: CIRCLES as the method, a real knowledge base, a judge-gated mental model
- One agent that works in any workspace, in either mode, with its mental model informing its reasoning
- Nothing that constitutes a product decision

**Non-Goals:**

- No product decisions, priorities, roadmap or product data
- No redesign of CIRCLES, and no judgment rules inside the framework — judgment lives in the mental model
- Not touching the Architect, ontology or software-assurance mental models
- No video-editing or other field-specific wording anywhere in the framework

## Decisions

- **Follow the documentation recipe exactly, changing only the subject.** Documentation is the only real agent whose whole chain is built and tested, so copying its order and shape removes a whole class of decisions. The alternative — designing a lighter or heavier PM setup — would be inventing structure with nothing to validate it against.
- **CIRCLES is the method, and it stays the authority for the steps.** The mental model informs judgment inside those steps and does not replace them. Alternative: letting the model drive the process. Rejected — a model that changes the method is a method nobody wrote down.
- **The knowledge base is real fetched material, not a summary written from memory.** This is the same iron rule documentation followed. A knowledge base authored in the same session as the model would launder assumptions into citations, and the traceability gate would pass patterns that trace to nothing external.
- **`mode: all` with per-workspace data.** The agent is usable directly by the user and spawnable by other agents, and product data stays in the workspace it belongs to. Alternative: one shared product folder at the frameworks level. Rejected — product data is workspace-specific and would collide across workspaces.
- **The agent cannot decide; it recommends.** Product decisions are the least reversible calls in the system, and no agent in this architecture commits to one without the user. This is written as a spec requirement, not left to the agent's judgment.
- **The mirror is byte-identical, same as documentation's.** One real agent, two identical files, verified with a comparison rather than assumed.

## Risks / Trade-offs

- **A framework that recommends but never decides can look toothless.** Accepted deliberately: the method's output is a recommendation the user signs off, and the spec says so explicitly so neither side mistakes it for a decision engine.
- **CIRCLES is a real method but not a universal one.** It carries its own assumptions about how product decisions get made. The framework states the steps; the knowledge base and the mental model are where its limits and fit get examined. If the material shows the method does not fit a case, that surfaces as a gap rather than being papered over.
- **The same consultation question as the other real agents.** The standing rule is that no agent consults its own framework directly, so the agent's mental model is consulted through the Decision sub-agent. The unbuilt ontology spec currently says the opposite; the conflict is recorded there and needs one ruling for both.
- **Seven steps is a long chain for a single recommendation.** Accepted: the method's value is in not skipping steps, and the spec requires the order rather than a summary of it.
- **A second agent consulting frameworks through the Decision sub-agent adds a hop.** Accepted for the same reason as elsewhere: the rule exists so no agent reasons from its own framework unchecked.
