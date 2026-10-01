# Methodology / Workspace Entry File Specification

## Purpose

Defines the per-workspace entry file: the owner's own notes for a workspace — the
important things the agent must know about it — plus enough identity to orient an
entering agent. The entry file is not a catalogue of the workspace's mechanisms, and
it replaces nothing. The framework's own document `methodology/manifest.md` is a
different thing and is not an entry file.

## Requirements

### Requirement: An entry file holds the owner's notes, not a mechanism index
A workspace's entry file SHALL be `ENTRY.md` at the workspace root, and SHALL hold the
owner's important notes for that workspace — short, dated entries about the things the
agent must know — together with an identity line naming the workspace and what it is.
The entry file SHALL NOT be an index or catalogue of the workspace's mechanisms and
SHALL NOT copy or duplicate their content. It replaces nothing.

#### Scenario: The entry file's content
- **WHEN** an entry file exists at a workspace root
- **THEN** its content is the identity line and the owner's dated notes

#### Scenario: Not a mechanism index
- **WHEN** a workspace holds mechanisms (a mental model, databases, procedures, plugins)
- **THEN** the entry file does not list or index them and does not stand in for them

### Requirement: An entry file exists only with the owner's approval
The video editing agent SHALL ask the owner for explicit approval, naming the exact
workspace, before creating or updating an entry file, and SHALL NOT create one without
that approval. No workspace SHALL receive an entry file automatically. The framework
workspace SHALL have no entry file.

#### Scenario: Approval first
- **WHEN** an entry file is to be created or updated
- **THEN** the agent names the workspace and asks the owner, and proceeds only on the owner's approval

#### Scenario: No approval, no file
- **WHEN** the owner does not approve
- **THEN** no entry file is created or changed

#### Scenario: No automatic creation
- **WHEN** the agent works in a workspace the owner has not approved for an entry file
- **THEN** no entry file is created there

### Requirement: An existing entry file is read first
An agent entering a workspace that has an `ENTRY.md` at its root SHALL read it before
doing anything else — before probing media, before declaring decisions, before
consulting the brain — so the owner's notes are known from the start. When the
workspace has no entry file, the agent SHALL proceed with the framework's own
mechanisms and note that no entry file is present.

#### Scenario: Workspace with an entry file
- **WHEN** the agent enters a workspace that has an `ENTRY.md`
- **THEN** it reads the file first and knows the owner's notes before other work

#### Scenario: Workspace without an entry file
- **WHEN** the agent enters a workspace with no `ENTRY.md`
- **THEN** it proceeds and notes that the workspace has no entry file

### Requirement: methodology/manifest.md is not an entry file
`methodology/manifest.md` SHALL remain the framework's own document. It SHALL NOT be
treated as an entry file, renamed to one, or replaced by one, and the framework
workspace SHALL not receive an entry file in its place.

#### Scenario: The framework's own document
- **WHEN** an agent works inside the framework workspace
- **THEN** it uses `methodology/manifest.md` as the framework's own document, and no entry file exists for the framework

### Requirement: Creating and updating an entry file is owned by the entry-file skill
How an entry file is created and updated — including that the write is non-editing work
performed inside a declared chore — SHALL be specified by the entry-file creation
capability (`agent/entry-file-creation`) and its skill, not by this specification.

#### Scenario: One owner for the mechanism
- **WHEN** the mechanism for creating or updating an entry file is needed
- **THEN** the entry-file skill specifies it, and this capability specifies only what the entry file is, when it exists, and how it is read
