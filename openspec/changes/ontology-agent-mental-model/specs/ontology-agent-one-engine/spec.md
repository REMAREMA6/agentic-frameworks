## Purpose

Defines the ontology framework as a standalone one-engine reusable agent: global engine, per-workspace ontology data, mode: all, and its own mental model built by the Mental Model Agent from an ontology knowledge base.

## ADDED Requirements

### Requirement: The ontology framework is a standalone reusable agent
The ontology framework SHALL be run by a standalone agent: one global engine file plus per-workspace ontology data. The agent SHALL use mode: all — usable directly as a **primary agent** in any workspace and spawnable as a **sub-agent** mid-session.

#### Scenario: The ontology agent is used in a workspace
- **WHEN** the ontology agent operates in a workspace
- **THEN** it serves that workspace's ontology (concepts, relations, constraints) without depending on any other framework

#### Scenario: Another agent spawns it
- **WHEN** a consuming agent needs ontology work
- **THEN** it spawns the ontology agent as a sub-agent for the scoped task

### Requirement: The ontology agent has its own mental model
The ontology agent SHALL have its own mental model, built by the Mental Model Agent from an ontology knowledge base. The knowledge base SHALL exist before the mental model is built (iron rule), and the mental model SHALL be built before the ontology agent is operational. The mental model lives in the ontology agent's own workspace, which the agent owns but is not allowed to read — ownership is location, not access.

#### Scenario: The ontology agent must decide
- **WHEN** the ontology agent faces a decision (for example, whether a concept or relation belongs in the ontology, or whether a constraint holds)
- **THEN** it asks the Decision agent, which consults the ontology mental model on its behalf and hands the decision back — the agent does not open its own modell

#### Scenario: The ontology agent is asked to read its own model
- **WHEN** the ontology agent is told to consult the mental model it owns
- **THEN** it declines and routes the request through the Decision agent, because reading its own model would overload its context

### Requirement: The mental model does not replace the ontology methodology
The ontology mental model SHALL support decisions only; it SHALL NOT replace the ontology framework's methodology (Uschold & King method, MOBMAS ontology model). The methodology remains the authority for how ontology work is done.

#### Scenario: Ontology work is performed
- **WHEN** ontology work is performed
- **THEN** the methodology governs the steps, and the mental model only informs the decisions within those steps