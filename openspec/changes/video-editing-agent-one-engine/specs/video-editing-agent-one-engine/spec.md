## Purpose

Formalizes the video-editing agent as agent #5 of the one-engine family: global definition reusable in every workspace, layer design (skeleton / intent / tool) as the guide, and the memory-use ladder (documentation → case bank → user; case bank dual role).

## ADDED Requirements

### Requirement: The video-editing agent is a one-engine reusable agent
The video-editing agent SHALL be a standalone agent with one global definition, mode: all — usable in any workspace as a primary agent and spawnable as a sub-agent, with the editing framework as its domain. The agent's behavior SHALL be guided by the layer design (skeleton, intent, tool), not by folder structure.

#### Scenario: The agent works in a new workspace
- **WHEN** the video-editing agent operates in a workspace
- **THEN** it follows the editing framework's layers and produces its outputs, working under that workspace's data

### Requirement: The video-editing agent follows the memory ladder
The video-editing agent SHALL follow the memory ladder on failure: after the **1st failure** it consults the documentation (procedural memory); after the **2nd failure** it consults the case bank (episodic job); after the **3rd failure** it asks the user. The agent SHALL never guess before consulting.

#### Scenario: First failure
- **WHEN** the agent fails once
- **THEN** it consults the documentation before retrying

#### Scenario: Second failure
- **WHEN** the agent fails twice
- **THEN** it consults the case bank before retrying

#### Scenario: Third failure
- **WHEN** the agent fails three times
- **THEN** it asks the user rather than continuing to guess

### Requirement: The case bank has a dual role for the video-editing agent
The case bank SHALL serve two roles: a **semantic** job — the decision sub-agent checks it BEFORE full reasoning ("has this been done before?") so it does not re-reason from scratch — and an **episodic** job — the video-editing agent checks it standalone after the 2nd failure.

#### Scenario: Reasoning is about to start
- **WHEN** the decision sub-agent is about to reason
- **THEN** it checks the case bank first and reuses a past case if one covers the situation

#### Scenario: A failure is being recovered
- **WHEN** the video-editing agent is recovering from its 2nd failure
- **THEN** it looks up the case bank directly for a past solved error

### Requirement: The video-editing agent's working memory is its own small script
The video-editing agent SHALL treat working memory as its own small routing script — the only thing always running. Working memory routes to the other memory types (documentation, case bank, mental model) as needed and holds nothing permanent; it is not a substitute for consulting the external memories.

#### Scenario: The agent starts a task
- **WHEN** the video-editing agent begins working in a session
- **THEN** its small routing script runs continuously and consults the external memories in the memory-ladder order rather than holding knowledge itself