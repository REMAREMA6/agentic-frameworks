## Purpose

Defines the private GitHub repositories that hold the engines. One private repo per agent, named by the agent, pushed from the engine's folder — never from inside agentic-frameworks.

## ADDED Requirements

### Requirement: One private repo per agent, named by the agent

There SHALL be exactly one private GitHub repo per agent, named after the agent (`ontology-manager`, `decision-agent`, `product-management-agent`, …), all under one owner. The repo holds the **engine** — the built, runnable artifact — not the kit.

#### Scenario: An engine is published
- **WHEN** an agent's engine is complete
- **THEN** its repo is `<owner>/<agent-name>`, private, and holds the engine build

#### Scenario: The repo is read
- **WHEN** someone opens the private repo
- **THEN** they find the engine — the thing that installs the agent — and the build that produced it, not a second copy of the kit

### Requirement: The push happens from the engine's own folder

The repo SHALL be pushed from `~/engines/<agent-name>/`, which is its own git repository. Publishing SHALL NOT create a git repository inside agentic-frameworks or inside any other repo — no nested repositories, ever.

#### Scenario: The engine is pushed
- **WHEN** `git push` is run from `~/engines/<agent-name>/`
- **THEN** the remote is that agent's private GitHub repo, and no git repository exists inside agentic-frameworks

#### Scenario: The folder is checked
- **WHEN** the engine's folder is inspected
- **THEN** it is a standalone git repository whose parent (`~/engines/`) is not itself a repository
