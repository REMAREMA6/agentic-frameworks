## Purpose

Defines the per-workspace entry file (`ENTRY.md`): a live index of the mechanisms a
workspace holds (brain location, databases, catalogues, procedures, plugins, rules)
that any agent reads first on entering the workspace, so nothing about a workspace is
communicated verbally or rediscovered session by session.

## ADDED Requirements

### Requirement: Every workspace has an entry file
Every workspace SHALL have an entry file named `ENTRY.md` at its root, listing the
mechanisms that exist in that workspace and where they live (declared brain paths,
databases and catalogues, working procedures, plugins, rule files, and other
workspace-specific mechanisms). The framework workspace's entry file SHALL be its
existing `methodology/manifest.md` — no second front door is created for the
framework.

#### Scenario: A workspace is created
- **WHEN** a consumer workspace declares mechanisms (brain, database, procedures,
  plugins)
- **THEN** it SHALL have an `ENTRY.md` at its root indexing them so an entering agent
  can find everything from one file

#### Scenario: The framework is the workspace
- **WHEN** an agent enters the framework workspace itself
- **THEN** its entry file is `methodology/manifest.md`, which already serves as the
  front door

### Requirement: Entry file is the mandatory first read
An agent entering a workspace SHALL read that workspace's `ENTRY.md` (or, for the
framework workspace, `methodology/manifest.md`) before doing anything else — before
probing media, before declaring decisions, before consulting the brain. The read is
procedural and expected of the video-editing agent, the decision sub-agent, and any
agent the framework operates through.

#### Scenario: Agent enters a consumer workspace
- **WHEN** the agent starts work in a workspace that has an `ENTRY.md`
- **THEN** it reads it first and uses it to locate the workspace's mechanisms

#### Scenario: Agent enters a workspace without an entry file
- **WHEN** the agent enters a workspace that has no `ENTRY.md`
- **THEN** it proceeds with the framework's own mechanisms and notes that the
  workspace declares no entry file

#### Scenario: Framework workspace entry
- **WHEN** the agent works inside the framework repo
- **THEN** the mandatory first read is `methodology/manifest.md`

### Requirement: Entry file stays current by manual update
The entry file SHALL be updated manually whenever a mechanism in the workspace
changes (a new database, a new procedure, a renamed brain path, a new plugin). A
change that affects how the workspace is operated SHALL be reflected in the entry
file at the same time the change lands, so "re-read the entry file" is a sufficient
pointer for any later session.

#### Scenario: A mechanism changes in the workspace
- **WHEN** something in the workspace changes (e.g. a new effects database, a
  renamed mental-model path, a new plugin is added)
- **THEN** the entry file is updated with the new location or mechanism, and a later
  session that re-reads it sees the current state

### Requirement: Entry file content is an index, not the mechanisms
The entry file SHALL index and point — it SHALL list what exists and where — and
SHALL NOT copy the mechanisms themselves (no database contents, no craft rules, no
procedure text). The referenced mechanisms remain authoritative in their own
locations.

#### Scenario: Entry file points, not copies
- **WHEN** the entry file lists a mechanism such as an effects database
- **THEN** it names the mechanism and its location, and does not duplicate its content