# Architect Work Moments

## Purpose

Describes how the Architect does its job, in three separate moments that each end with a stop: updating the architecture and the task registry, writing the implementation and testing tasks for one registry entry, and confirming finished work against the two plain reports.

## Requirements

### Requirement: Moment one updates architecture and the task registry

When the user brings a decided plan, the Architect SHALL check that the plan makes sense against the existing code and architecture, then update the architecture and maintain the task registry as a plain list of the individual pieces of work needed. The Architect SHALL stop after this and SHALL not turn registry entries into detailed tasks unless the user asks.

#### Scenario: A project has no architecture yet
- **WHEN** the user brings a plan to a project that has no openspec/ architecture
- **THEN** the Architect directs the user to run openspec init and then builds the architecture before any change work begins

#### Scenario: A plan is accepted
- **WHEN** the user brings a decided plan that makes sense against what exists
- **THEN** the Architect updates the architecture and the task registry and stops

### Requirement: Moment two writes one pair of plain tasks

For one registry entry the user picks, the Architect SHALL write a plain implementation task and a plain testing task into that entry's own folder under openspec/tasks/, with concrete benchmarks of the form "after this change, when the user does X, Y should happen" rather than vague "make sure it works" instructions.

#### Scenario: Developing one registry entry
- **WHEN** the user picks a registry entry and asks the Architect to develop it
- **THEN** the Architect writes task.md and testing.md for that entry and stops

### Requirement: Moment three confirms finished work against the reports

When the user brings the builder's plain implementation report and the tester's plain testing report, the Architect SHALL read both, compare them against the task and its benchmarks, and tick the entry off in the task registry only if the work matches. If the work does not match, the Architect SHALL say plainly what is still missing or wrong.

#### Scenario: Reports match the task
- **WHEN** both plain reports show the work matches the task's benchmarks
- **THEN** the Architect ticks the entry in the task registry

#### Scenario: Reports show a mismatch
- **WHEN** either report shows work that does not match what was asked
- **THEN** the Architect tells the user clearly what is still missing or wrong and does not tick the entry