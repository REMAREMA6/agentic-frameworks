## Purpose

Defines the **engine**: the runnable, versioned artifact built from a kit, the thing that actually installs an agent onto a machine. Engines are build products — they live outside agentic-frameworks, one folder per agent, one git repo each.

## ADDED Requirements

### Requirement: An engine is built from its kit

Nothing SHALL be built by hand. An engine SHALL be produced by a build step that runs from the agent's kit and consumes it: the kit's identity, skills, mental model and data-workspace shape are baked into the engine's payload, and the engine's own source files are carried with it. The existing bake tooling of the seven engines that have one IS the reference pattern; agents without tooling get it built the same way before they can be published.

#### Scenario: A kit is built
- **WHEN** an agent's build runs
- **THEN** it produces one engine directory from that kit and from nothing else — no second kit, no live copy pulled in ad hoc

#### Scenario: An agent has no build tooling
- **WHEN** an engine is requested for an agent whose kit has no build step
- **THEN** the build tooling is written to the kit first, following the existing engines' pattern, and only then is the engine built

### Requirement: Engines live in `~/engines/<agent-name>/`

The home of every engine on this machine SHALL be `~/engines/<agent-name>/` — one folder per agent, outside agentic-frameworks, never nested inside a git repo. Each engine folder IS itself a git repository.

#### Scenario: An engine is created
- **WHEN** an engine is built
- **THEN** it lands at `~/engines/<agent-name>/` and that path is a self-contained git repository

#### Scenario: The engine home is used
- **WHEN** any agent looks for engines on this machine
- **THEN** it finds them all under `~/engines/`, one folder each, and none inside agentic-frameworks
