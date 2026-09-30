## Purpose

Defines the standalone Documentation Agent: the agent that runs the documentation framework. It is a global engine (one definition) reusable in every workspace — mode: all, spawnable as a sub-agent and usable as a primary agent — with its own mental model built by the Mental Model Agent.

## ADDED Requirements

### Requirement: The Documentation Agent runs the documentation framework
The Documentation Agent SHALL run the documentation framework (MemP: Build / Retrieve / Update) on the workspace it is used in. It SHALL be a standalone agent: one global engine file, with per-workspace documentation data in the workspace it operates in.

#### Scenario: The agent is used in a workspace
- **WHEN** the Documentation Agent is invoked in a workspace
- **THEN** it operates on that workspace's documentation data using the MemP functions

### Requirement: The Documentation Agent works as sub-agent and as primary agent
The Documentation Agent SHALL use mode: all — spawned by another agent as a **sub-agent** for a documentation task, and used directly as a **primary agent** when the user talks to it in any workspace.

#### Scenario: Another agent spawns it
- **WHEN** another agent needs documentation work done
- **THEN** it spawns the Documentation Agent as a sub-agent for that scoped task

#### Scenario: The user talks to it directly
- **WHEN** the user opens the Documentation Agent as a primary agent in a workspace
- **THEN** it serves that workspace's documentation needs directly

### Requirement: The Documentation Agent has its own mental model
The Documentation Agent SHALL have its own mental model (built by the Mental Model Agent from MemP source material) so it knows how to make decisions. The Knowledge Base SHALL exist before the mental model is built. The mental model SHALL be built BEFORE the Documentation Agent becomes operational.

#### Scenario: The agent must deliberate a decision
- **WHEN** the Documentation Agent needs to make a decision (for example, whether new knowledge belongs in the documentation)
- **THEN** it asks the Decision agent, which consults the mental model and returns the decision — the Documentation Agent does not open its own model, exactly as the `roles-boundaries` requirement states for every agent

### Requirement: The Documentation Agent never writes without a declared scope
The Documentation Agent SHALL only write documentation within a declared, scoped task. It SHALL NOT rewrite, consolidate, or delete documents outside that scope. It SHALL never edit the mental-model, ontology, or case-bank intents of a workspace.

#### Scenario: A scoped documentation task
- **WHEN** the agent is given a scoped documentation task
- **THEN** it writes only within that scope and leaves everything else untouched

### Requirement: The Documentation Agent proposes updates for sign-off
The Documentation Agent SHALL propose documentation updates based on verified experience and SHALL wait for human approval before applying them. It SHALL record what was proposed and what was approved.

#### Scenario: A new instruction is derived
- **WHEN** the agent derives a new step-by-step instruction from a verified run
- **THEN** it proposes the instruction and applies it only after human sign-off

### Requirement: The Documentation Agent is not the content author for the framework's initial build
The framework and the agent are built by this change. The Documentation Agent SHALL write the actual documentation content in later work, not in this change, and nothing else (including the Architect) SHALL write documentation content on its behalf in this change.

#### Scenario: This change completes
- **WHEN** this change completes
- **THEN** the framework and agent exist and are operational, and no documentation content has been written yet — content is written later by the Documentation Agent