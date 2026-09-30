## Purpose

Defines the standalone Product Management Agent: one global engine, per-workspace product data, mode: all, and decisions informed by its mental model through the Decision sub-agent rather than guessed.

## ADDED Requirements

### Requirement: The Product Management Agent is a real agent with a mental model

The Product Management Agent SHALL be classified as a **real** agent and SHALL have its own mental model, built by the Mental Model Agent from the CIRCLES knowledge base. The mental model SHALL exist before the agent is used for product decisions. It lives in the product management workspace, which the agent owns and is not allowed to read — ownership is location, not access, and reading its own model would overload its context.

#### Scenario: The agent faces a product decision

- **WHEN** the agent faces a product decision that its mental model can inform
- **THEN** it asks the Decision agent, which consults the CIRCLES mental model on its behalf and hands the decision back — the agent does not open its own model

#### Scenario: The agent is asked to read its own model

- **WHEN** the agent is told to consult the mental model it owns
- **THEN** it declines and routes the request through the Decision agent

#### Scenario: The agent is asked to decide before the model exists

- **WHEN** the agent is asked for a product decision while no mental model exists
- **THEN** it reports that and asks the user instead of guessing

### Requirement: One engine, per-workspace data, mode: all

The Product Management Agent SHALL exist as one global engine file plus per-workspace product data. It SHALL use mode: all — usable directly as a **primary agent** in any workspace and spawnable as a **sub-agent** mid-session — and SHALL carry a byte-identical mirror inside the frameworks folder.

#### Scenario: The agent is used in a workspace

- **WHEN** the agent operates in a workspace
- **THEN** it works from that workspace's own product data without depending on another workspace's data

#### Scenario: Another agent needs product work

- **WHEN** a consuming agent needs product work
- **THEN** it spawns the Product Management Agent as a sub-agent for the scoped task

#### Scenario: The mirror is checked

- **WHEN** the engine file and the copy inside the frameworks folder are compared
- **THEN** they are byte-identical

### Requirement: The agent makes no product decision on its own authority

The Product Management Agent SHALL NOT make a product decision, set a priority, or commit to a roadmap by itself. It SHALL produce a recommendation in the form the framework prescribes and leave the decision to the user. Its mental model SHALL inform its reasoning and SHALL NOT replace the method as the authority for how the work is done.

#### Scenario: The agent reaches a recommendation

- **WHEN** the agent completes the CIRCLES steps and reaches a recommendation
- **THEN** it presents the recommendation to the user and stops there

#### Scenario: The agent is pushed to decide

- **WHEN** the agent is asked to commit to a product decision without the user
- **THEN** it declines and hands the decision back to the user
