## RENAMED Requirements

- FROM: `### Requirement: Decision sub-agent is a read-only reasoner`
  TO: `### Requirement: Decision sub-agent is a non-edit-capable artifact-writer`

## MODIFIED Requirements

### Requirement: Decision sub-agent is a non-edit-capable artifact-writer
The decision sub-agent SHALL be a non-edit-capable artifact-writer: a reader and
reasoner whose only write is its own returned artifacts. It SHALL NOT edit, run media
tools, invoke the framework's probe/edit/validate tools, declare decisions, or execute
the decisions it returns. Its permission profile SHALL deny edit and bash so the
decision gate never classifies it edit-capable; its write capability is confined to its
own thinking artifacts (the scout report and the decision document) via an
artifact-writer marker, and it remains spawnable in any phase. It SHALL be deployed
globally so it is registered in, and can be spawned from, any workspace — not only the
framework repo.

#### Scenario: The decider never mutates
- **WHEN** the video editing agent spawns the decision sub-agent with a dispatch
- **THEN** the decider returns a decision document (or a scout report) without editing,
  running media tools, opening any decision cycle, or changing any file outside its own
  artifact output

#### Scenario: The decider is spawnable from any workspace
- **WHEN** the video editing agent works in any workspace, including a consumer
  workspace with no local agent directory of its own
- **THEN** the decision sub-agent type is registered in that session and can be spawned
  in any lifecycle phase

### Requirement: Decision document carries the domain-consulted evidence
The returned decision document SHALL include a `Domain consulted` field that names
the workspace's consulted domain elements when a workspace brain was found, or states
explicitly that the workspace was checked and none found. The acting agent SHALL record
this evidence in the declaration; the declaration SHALL NOT be rejected at the gate —
the evidence is verified after the work by the traceability judge as part of the
evaluation.

#### Scenario: Evidence present
- **WHEN** a declaration's decision document carries a `Domain consulted` entry that
  either names the workspace's consulted elements or states the workspace was checked
  and none found
- **THEN** the declaration records the evidence and the traceability judge verifies it
  after the work

#### Scenario: Evidence missing
- **WHEN** a declaration's decision document has no `Domain consulted` entry
- **THEN** the declaration is still accepted at declare, and the traceability judge
  fails the evaluation for the missing evidence

## ADDED Requirements

### Requirement: Decision sub-agent decides the methodology from the whole package
In the acting agent's job 2 (execution), the decision sub-agent SHALL decide the
methodology — the concrete sequence of steps that executes the planned edit — from the
whole gathered package, not from a single observation. The acting agent SHALL hand over
the complete package: the skill, the procedure steps, the source materials, the probing
results, the master plan, and the planned edit. The sub-agent SHALL consult the
workspace brain first (then the framework brain) and SHALL return the concrete
methodology steps, which the acting agent executes inside its declared decision cycle.
The sub-agent SHALL NOT derive the methodology from a partial or one-question dispatch.

#### Scenario: The whole package is handed over
- **WHEN** the acting agent enters job 2 and needs the methodology
- **THEN** it hands the sub-agent the complete package (skill, procedures, materials,
  probing results, plan) and receives the concrete methodology steps back

#### Scenario: Brain does not support a judgment
- **WHEN** the brain does not support a methodology judgment for the received package
- **THEN** the sub-agent returns "not enough information" rather than guess, and the
  acting agent asks the user