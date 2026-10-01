## ADDED Requirements

### Requirement: Agent reads the workspace entry file first
On entering a workspace, before probing media, declaring decisions, or consulting
the brain, the agent SHALL read the workspace's entry file (`ENTRY.md` at the
workspace root; for the framework workspace, `methodology/manifest.md`) and use it to
locate the workspace's mechanisms. The entry file is the front door of every
workspace, not just the framework's.

#### Scenario: Consumer workspace entry
- **WHEN** the agent enters a consumer workspace that has an `ENTRY.md`
- **THEN** it reads it first and locates the workspace's brain, databases,
  procedures, and plugins from it before any other work

#### Scenario: Framework workspace entry
- **WHEN** the agent enters the framework workspace
- **THEN** it reads `methodology/manifest.md` as the framework's entry file before
  other work

#### Scenario: No entry file
- **WHEN** the agent enters a workspace with no `ENTRY.md`
- **THEN** it proceeds with the framework's own mechanisms and notes the workspace
  entry file is absent

### Requirement: Agent relies on the enforced workspace-brain check
The agent SHALL rely on the decision sub-agent's now-unconditional workspace-brain
check for its craft questions: it dispatches with the workspace context, and the
sub-agent consults the workspace's mental model first when present, the framework
mental model second. The agent SHALL record the returned `Domain consulted` evidence
in its declarations so `decide_validate` passes, and SHALL NOT re-derive the check
itself.

#### Scenario: Declaration carries the checked evidence
- **WHEN** the agent declares a decision
- **THEN** its `informed_by` and declaration record reflect the sub-agent's
  workspace-brain check — the workspace elements cited when present, or the
  "workspace checked, none found" record when absent

#### Scenario: Agent does not skip the workspace brain
- **WHEN** the agent prepares a decision in a workspace whose entry file lists a
  workspace mental model
- **THEN** it does not answer from the framework brain alone — the dispatched
  sub-agent consults the workspace mental model first