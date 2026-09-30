## Purpose

Formalizes the Mental Model Agent as agent #1 of the one-engine family: global definition, per-workspace data, the only builder of mental models, never having a mental model itself, and the KB-first iron rule.

## ADDED Requirements

### Requirement: The Mental Model Agent is a one-engine reusable agent
The Mental Model Agent SHALL be a standalone agent with one global definition and per-workspace data: each build writes its model kinds under the current workspace's `mental-models/<subject>/`. The agent SHALL use mode: all — usable as a primary agent in any workspace and spawnable as a sub-agent mid-session for a mental-model build.

#### Scenario: A build in a new workspace
- **WHEN** the Mental Model Agent is used in a workspace
- **THEN** it writes the model kinds under that workspace's `mental-models/`, keeping the engine global

### Requirement: The Mental Model Agent is the only builder of mental models
The Mental Model Agent SHALL be the only agent that builds mental models. No other agent (including the ontology, documentation, CBR, video-editing, or software-assurance agents) SHALL build its own mental model; each SHALL receive its mental model from the Mental Model Agent.

#### Scenario: Another agent needs a mental model
- **WHEN** any other agent needs a mental model
- **THEN** the Mental Model Agent builds it, and the other agent does not build one itself

### Requirement: The Mental Model Agent never has a mental model
The Mental Model Agent SHALL NOT have a mental model of its own. It is the builder, not the built.

#### Scenario: A build of the Mental Model Agent is requested
- **WHEN** anyone requests a mental model of the Mental Model Agent itself
- **THEN** the agent refuses, because it is the builder and never gets one

### Requirement: A knowledge base must exist before a mental model is built
For every mental-model build, a knowledge base SHALL exist first. The mental model SHALL be derived from the knowledge base (the source material); without a KB there SHALL be no mental model.

#### Scenario: No knowledge base yet
- **WHEN** a build is requested before its knowledge base exists
- **THEN** the agent stops, records the gap, and asks for the knowledge base rather than building from nothing