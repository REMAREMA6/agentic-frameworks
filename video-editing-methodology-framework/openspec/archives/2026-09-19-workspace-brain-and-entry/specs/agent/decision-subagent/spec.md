## ADDED Requirements

### Requirement: Workspace-brain check is unconditional
For every decision, the decision sub-agent SHALL FIRST determine whether the current
workspace has a workspace-specific mental model — regardless of what the dispatch
mentions. When the workspace has one, the sub-agent SHALL consult it first and then
the framework's general mental model second. When the workspace has none, the
sub-agent SHALL note that the check was performed and proceed with the framework
brain alone. There is no dispatch condition under which the check may be skipped.

#### Scenario: Workspace brain exists
- **WHEN** the sub-agent is consulted from a workspace that has a workspace-specific
  mental model
- **THEN** it consults the workspace mental model first, then the framework general
  mental model, and cites the workspace elements before the framework elements

#### Scenario: Workspace brain does not exist
- **WHEN** the sub-agent is consulted from a workspace that has no workspace-specific
  mental model
- **THEN** it records "workspace absent — checked, none found" and answers from the
  framework brain

### Requirement: Decision document carries the domain-consulted evidence
The returned decision document SHALL include a `Domain consulted` field that names
the workspace's consulted domain elements when a workspace brain was found, or states
explicitly that the workspace was checked and none found. A declaration missing this
evidence SHALL be rejected by the decision gate's `decide_validate` — the check is
enforced the same way `informed_by` citations are enforced.

#### Scenario: Evidence present
- **WHEN** a declaration's decision document carries a `Domain consulted` entry that
  either names the workspace's consulted elements or states the workspace was checked
  and none found
- **THEN** the declaration passes the domain-consulted check

#### Scenario: Evidence missing
- **WHEN** a declaration's decision document has no `Domain consulted` entry
- **THEN** `decide_validate` rejects the declaration

### Requirement: Sub-agent reads the workspace entry file
When consulted from a workspace, the sub-agent SHALL read that workspace's entry file
(`ENTRY.md`, or the framework's `methodology/manifest.md`) before navigating the
brain, so it knows the workspace's declared mechanisms and their locations.

#### Scenario: Workspace has an entry file
- **WHEN** the sub-agent is consulted from a workspace with an `ENTRY.md`
- **THEN** it reads it before brain navigation and uses it to locate the workspace's
  declared brain and mechanisms

#### Scenario: Workspace has no entry file
- **WHEN** the sub-agent is consulted from a workspace without an `ENTRY.md`
- **THEN** it proceeds with the framework's mechanisms and notes the workspace entry
  file is absent