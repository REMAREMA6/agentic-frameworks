## Purpose

Defines the video editing agent's owner-gated mechanism for creating and updating a workspace entry file: a skill that teaches how to make and refresh the file, always asking the owner first, so the owner has one place to leave the important things an agent must know about a workspace.

## ADDED Requirements

### Requirement: The entry-file creation mechanism is a skill held by the video editing agent

The entry-file creation and update mechanism SHALL be a skill file held by the video editing agent (a SKILL.md, not an agent definition and not a rules file). The skill SHALL describe how to create a workspace entry file and how to update one.

#### Scenario: The mechanism is a skill
- **WHEN** the video editing agent needs to create or update an entry file
- **THEN** it follows the entry-file skill rather than an agent definition or a rules file

### Requirement: The agent asks the owner before creating or updating an entry file

The video editing agent SHALL ask the owner for explicit approval, naming the exact workspace, before creating or updating an entry file. Without the owner's approval the agent SHALL NOT create the file. The creation write SHALL pass through the governed chore path — creating an entry file is non-editing work.

#### Scenario: Approval requested first
- **WHEN** an entry file is to be created or updated
- **THEN** the agent names the workspace and asks the owner first, and proceeds only on the owner's approval

#### Scenario: No approval, no file
- **WHEN** the owner does not approve
- **THEN** no entry file is created or changed

#### Scenario: The write is governed
- **WHEN** the owner approves and the agent writes the entry file
- **THEN** the write happens inside a declared non-editing chore, not as an ungoverned edit

### Requirement: No workspace is given an entry file automatically

No workspace SHALL receive an entry file without the owner's approval for that specific workspace. The framework workspace SHALL NOT be given an entry file by this mechanism, and no existing file SHALL be changed to make room for one.

#### Scenario: No automatic creation anywhere
- **WHEN** the agent enters a workspace that has no entry file
- **THEN** it does not create one on its own

#### Scenario: The framework workspace is not touched
- **WHEN** the agent works in the framework workspace
- **THEN** no entry file is created there and no existing file is changed

### Requirement: An entry file holds the owner's important notes

An entry file SHALL hold the important information the owner wants the agent to know about that workspace — short, owner-authored notes — together with enough identity to orient the agent. It SHALL NOT be a catalogue of every mechanism, and it SHALL NOT replace or duplicate any existing document.

#### Scenario: Owner notes are recorded
- **WHEN** the owner wants the agent to know something about the workspace (for example, a change that was made)
- **THEN** it is recorded as a short note in the entry file

#### Scenario: The file stays small
- **WHEN** an entry file would grow into a full catalogue or a manual
- **THEN** it is kept to the important notes only

### Requirement: The entry file is read first on entering the workspace

When an entry file exists, the video editing agent SHALL read it first on entering that workspace, before other work.

#### Scenario: First read on entry
- **WHEN** the video editing agent enters a workspace that has an entry file
- **THEN** it reads the entry file before doing anything else in that workspace
