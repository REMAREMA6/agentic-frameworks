## Purpose

Gives the video editing agent a governed path for non-editing work — anything that does not fall under the intent layer and whose correctness the judges can check without the mental model — as a two-state chore track that declares for access, works (tools allowed), is verified by the three judges, and closes before any new declare is accepted.

## ADDED Requirements

### Requirement: A non-editing chore runs on a two-state track

The decision gate SHALL provide a chore track for the video editing agent with exactly two working states: `chore_declared`, entered when the chore is declared and which grants access to the work, and `chore_working`, entered on the first edit-capable tool call, in which the agent SHALL be permitted to use tools. A passed chore cycle SHALL end in the shared `closed` state, from which the next declare is taken. The chore track SHALL be additional to the editing track and SHALL NOT replace or alter it.

#### Scenario: Declaring a chore grants access
- **WHEN** the video editing agent declares a non-editing chore
- **THEN** the chore track enters `chore_declared` and the declare is the agent's access to the work

#### Scenario: Tools are allowed while the chore is being worked
- **WHEN** the workload begins and the agent uses an edit-capable tool (write, edit, bash)
- **THEN** the chore track enters `chore_working` and that tool call is permitted rather than blocked

#### Scenario: A read-only or governed call never blocks the chore
- **WHEN** the agent uses a read-only tool or declares/closes during a chore
- **THEN** the call passes as it does for edit work, unaffected by the chore track

### Requirement: The three judges verify a completed chore without a mental model

When a chore's work is finished, the agent SHALL submit it and the three judges (cognitive-content, domain-relevance, traceability) SHALL check the work against the chore's declaration and its work log. The judges SHALL NOT consult the mental model for a chore. All three verdicts SHALL pass for the chore to close; disagreement or any failure SHALL be raised to the owner.

#### Scenario: All three judges pass
- **WHEN** the three judges check a completed chore against its declaration and work log and all three return pass
- **THEN** the chore cycle is eligible to close

#### Scenario: The mental model is not consulted
- **WHEN** a chore is judged
- **THEN** each judge reaches its verdict from the declaration and the work log, with no mental model basis

#### Scenario: Judge disagreement goes to the owner
- **WHEN** the judges do not all agree, or a judge fails the work
- **THEN** the disagreement is raised to the owner, who rules continue, revise, or discard

### Requirement: A cycle must close before a new declare is accepted

A new declare SHALL NOT be accepted while an open cycle exists, whether the open cycle is an editing decision or a non-editing chore. Only after a passed cycle reaches `closed` SHALL a further declare — of either kind — be accepted.

#### Scenario: New declare blocked while a chore is open
- **WHEN** a chore cycle is open and the agent attempts to declare an editing decision
- **THEN** the declare is refused until the chore cycle closes

#### Scenario: New declare blocked while an editing decision is open
- **WHEN** an editing decision cycle is open and the agent attempts to declare a chore
- **THEN** the declare is refused until the editing cycle closes

#### Scenario: Declare accepted after close
- **WHEN** the open cycle has passed and reached `closed`
- **THEN** the next declare, editing or non-editing, is accepted

### Requirement: The chore track and the editing track do not conflict

The chore track and the editing track SHALL share the same implementation and record machinery but SHALL NOT share a phase value, and neither track's state SHALL overwrite the other's. Closing a chore SHALL NOT alter the editing track's phase, and closing an editing decision SHALL NOT alter the chore track's phase.

#### Scenario: Independent state values
- **WHEN** one track changes state
- **THEN** the other track's state is unchanged

#### Scenario: Shared machinery, separate records
- **WHEN** a chore and an editing decision each write a record and a work log
- **THEN** each cycle's record and work log are its own, and neither is written into the other

### Requirement: Non-editing scope

A chore SHALL be work that does not fall under the intent layer of the editing framework — work whose correctness the judges can check from the declaration and work log without consulting the mental model. Work whose correctness depends on craft judgment drawn from the mental model SHALL remain an editing decision.

#### Scenario: Maintenance work is a chore
- **WHEN** the work is workspace or repository upkeep, artifact or mirror maintenance, or writing an entry file
- **THEN** it may be declared and run as a non-editing chore

#### Scenario: Craft work is an editing decision
- **WHEN** the correctness of the work depends on how an expert would edit, judged from the mental model
- **THEN** it SHALL be declared and run as an editing decision, not a chore
