## Purpose

Ensures the video editing framework's tools serve any consumer folder the user names,
never hardcoding or defaulting to a specific consumer's path. This makes the video editing
agent work on whatever folder it is pointed at and closes the no-consumer-names discipline
gap found by the TASK-008 coherence gate.

## ADDED Requirements

### Requirement: Tools accept an explicit project folder
The `tools/edit` tool's `remotion-render` subcommand SHALL require an explicit `--project`
argument naming the consumer project directory that has Remotion installed. It SHALL NOT
have, infer, or fall back to any built-in default project path, and it SHALL NOT reference
any concrete consumer path in its help text or defaults. When the given project directory
does not exist or has no `package.json`, the tool SHALL exit non-zero with a message
telling the caller to pass `--project` pointing at the correct project.

#### Scenario: Agent renders in an arbitrary folder
- **WHEN** the agent is told to render a Remotion composition and passes
  `--project /some/other/folder` that exists and has Remotion installed
- **THEN** the tool renders using that folder's Remotion CLI and no other folder is
  consulted

#### Scenario: Missing --project is an error
- **WHEN** `remotion-render` is invoked without `--project`
- **THEN** the tool exits non-zero and does not fall back to any hardcoded consumer path

#### Scenario: Invalid --project is reported
- **WHEN** `--project` names a directory that does not exist or lacks a `package.json`
- **THEN** the tool exits non-zero with a clear message identifying the missing project and
  how to pass the correct one

### Requirement: Framework content does not name a consumer path
The framework's own content — `methodology/`, `tools/`, the agent definition, and the
video-editing skill — SHALL NOT contain any concrete consumer project name or filesystem
path as a default or reference. Captured reference material that must state an installed
engine version SHALL do so without naming a specific consumer's directory.

#### Scenario: No consumer path in framework content
- **WHEN** `rg -in "shorts|/home/lordwhitefire" methodology/ tools/ .opencode/agent/video-editing-agent.md .opencode/skills/video-editing/SKILL.md` is run
- **THEN** it returns zero matches

#### Scenario: Tool help describes an explicit argument
- **WHEN** the `remotion-render --help` text is read
- **THEN** it tells the caller to pass `--project` pointing at the Remotion project and
  names no consumer path
