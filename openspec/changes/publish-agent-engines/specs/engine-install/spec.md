## Purpose

Defines what happens on a machine where an engine is installed: the agent goes live there, every install carries a version stamp, each workspace activates the agents it wants, and updates refresh by diff rather than by hand.

## ADDED Requirements

### Requirement: An installed engine writes the agent live

On install, the engine SHALL place the agent's identity file into that machine's agent folder, the agent's skills into that machine's skills folder, and its engine onto the PATH — the same places the agent occupies today on this machine, nothing new invented.

#### Scenario: An engine installs on a machine
- **WHEN** `npm install -g @<owner>/<agent-name>` completes
- **THEN** the agent is live on that machine: identity registered, skills present, engine runnable

### Requirement: Every install carries a version stamp

The install SHALL record, in the agent's installed folder, the package version it was written from and the install date. The stamp SHALL be written by the engine, never hand-edited.

#### Scenario: The stamp is read after install
- **WHEN** an agent is installed
- **THEN** its folder carries the version and date of the package that wrote it, in a form a refresh can read

### Requirement: Activation is per workspace

The engine SHALL install onto a machine once, but each workspace activates the agents it uses. Activation SHALL be a recorded, listed choice per workspace — an init-style command that writes the chosen agents' files there — not an implicit copy of everything on the machine.

#### Scenario: A workspace chooses its agents
- **WHEN** a workspace activates two of the seven installed agents
- **THEN** only those two agents' files are written into that workspace, and the record of the choice is written where it can be read again

#### Scenario: A second workspace chooses differently
- **WHEN** another workspace on the same machine activates a different set
- **THEN** each workspace's activation is independent and neither sees the other's agents

### Requirement: Refresh diffs installed against published

A refresh SHALL compare each installed agent's stamp against the published version, show what changed, and rewrite only what changed. Files the owner edited locally SHALL be reported, not silently overwritten.

#### Scenario: A newer version is published
- **WHEN** a refresh runs on a machine whose stamp is older than the published version
- **THEN** it reports the version difference, lists the files it would rewrite, waits for the owner, and never silently overwrites a hand edit at the same version
