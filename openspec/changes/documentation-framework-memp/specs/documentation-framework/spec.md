## Purpose

Defines the documentation framework as a first-class framework alongside the mental-model and ontology frameworks: its layer structure, its MemP methodology (Build / Retrieve / Update), and its rules (procedural only, human sign-off, small index, standalone and portable across workspaces).

## ADDED Requirements

### Requirement: The documentation framework is a first-class framework with layers
The documentation framework SHALL be a framework in its own right, structured in layers: a **skeleton** layer (the framework's structure and rules), an **intent** layer (mental model, ontology, knowledge base, case bank, documentation — each a distinct intent artifact, documentation being written by the Documentation Agent), and a **tool** layer (the tools the framework uses). The framework SHALL be designed before any folder structure is created — the design is the guide, not the folder structure.

#### Scenario: A new agent needs documentation
- **WHEN** the documentation framework is used
- **THEN** it provides written "how to do this" knowledge through the layers, and its design (not its folder layout) defines how

### Requirement: The documentation framework uses MemP as its methodology
The documentation framework SHALL use **MemP** (procedural memory) as its methodology, with three functions: **Build** (turn verified past runs into step-by-step instructions and script-like patterns), **Retrieve** (find the right instruction for the task at hand), and **Update** (add, fix, retire instructions over time). Documentation built by the framework SHALL be procedural knowledge — how to use a tool, what inputs it needs — not judgment.

#### Scenario: A run is verified and becomes documentation
- **WHEN** a past run is verified as working
- **THEN** the framework can turn it into a step-by-step instruction through the MemP Build function

#### Scenario: An agent needs to know how to do something
- **WHEN** an agent needs procedural knowledge
- **THEN** the framework's Retrieve function finds the right instruction instead of the agent guessing

### Requirement: The documentation framework is procedural only
The documentation framework SHALL store and teach **mechanics only** — how to use tools, what inputs they need, what a command does. It SHALL NOT store or teach judgment (how to decide, how to judge quality) — judgment SHALL remain with the mental-model framework and mental models. The framework SHALL NOT replace or interfere with any framework-methodology step of any other framework.

#### Scenario: A judgment is needed
- **WHEN** an agent needs to deliberate a decision
- **THEN** it asks the Decision agent, which consults the mental model on its behalf — not the documentation framework, because documentation does not carry judgment, and not its own model, because the owning agent never opens it

### Requirement: The documentation framework is standalone and portable
The documentation framework SHALL be standalone: it SHALL contain no field-specific words (for example, no video-editing terminology) so it can be reused in any workspace and any field. It SHALL be usable in mode: all — spawned as a sub-agent, and used directly as a primary agent.

#### Scenario: The framework is used in another field
- **WHEN** the framework is taken to a different workspace or field
- **THEN** it works unchanged because it holds no field-specific content

### Requirement: The documentation framework is one engine with per-workspace data
The documentation framework SHALL follow the OpenSpec pattern: one global engine (the framework definition and the agent that runs it) and one data folder per workspace where the framework is used. The engine is installed once; each workspace holds its own documentation data.

#### Scenario: Two workspaces use the framework
- **WHEN** the framework is used in two different workspaces
- **THEN** the engine is the same global one and each workspace has its own documentation data folder

### Requirement: Updates require human sign-off
The documentation framework SHALL NOT auto-edit documentation. The framework MAY propose updates (from verified experience), but a documentation change SHALL only be applied after human approval.

#### Scenario: New verified knowledge is found
- **WHEN** the framework detects new verified procedural knowledge
- **THEN** it proposes the update and waits for human approval before applying it

### Requirement: The agent carries a small index, not the full documentation
The Documentation Agent SHALL carry a small index that maps problems to where to look ("problem → where to find the answer"), keeping the agent's context small. The full documentation SHALL live in the per-workspace data folder, not in the agent's context.

#### Scenario: A problem occurs
- **WHEN** the agent faces a problem it cannot answer from context
- **THEN** it uses its index to find the right document in the data folder rather than holding all documentation in context