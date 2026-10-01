# Agent / Checkpoint-50 Specification

## Purpose

The checkpoint-50 mechanism: a plugin bound to the video-editing session that triggers
once at 50% context usage — borrowing opencode's own trigger detection, not its
compaction — and makes the agent stop, write its state and remaining chunk plan to an
artifact on disk, and stop for the user's continue-or-not decision, so that the
details of the work survive opencode's later compaction.

## Requirements

### Requirement: Checkpoint triggers once at 50% context usage
The checkpoint SHALL trigger for the video-editing session when the session's context
usage reaches 50% of the model's context limit, using the same size-estimation
mechanism opencode uses to detect when its own compaction is needed — never modifying
or re-triggering opencode's compaction. The checkpoint SHALL fire at most once per
session; a session that already checkpoints SHALL NOT checkpoint again unless a later
compaction frees context room and usage crosses 50% again.

#### Scenario: Session reaches half context
- **WHEN** the video-editing session's accumulated context usage crosses 50% of the
  model limit
- **THEN** the checkpoint instruction is injected into the session once

#### Scenario: Session does not reach half context
- **WHEN** the video-editing session ends while its context usage stays below 50%
- **THEN** no checkpoint instruction is ever injected

#### Scenario: Shorter work session is not checkpointed twice
- **WHEN** a session has already written its checkpoint and continues work below the
  threshold
- **THEN** no second checkpoint instruction is injected

### Requirement: Checkpoint instruction matches the framework's existing procedure
The injected instruction SHALL direct the agent to the framework's already-documented
checkpoint procedure (the tiny-chunk checkpoint: stop, write where the edit stands,
what is done, what is left, and split the remaining work into chunks), and SHALL NOT
introduce a new or different checkpoint procedure of its own.

#### Scenario: Existing procedure is invoked
- **WHEN** the checkpoint instruction arrives
- **THEN** it references the framework's checkpoint procedure and template rather than
  defining a new procedure

### Requirement: Agent writes checkpoint state and stops for the user
When the checkpoint instruction arrives, the agent SHALL stop its current work, write
a checkpoint artifact recording the session state (where the edit stands, what is
complete, what remains, and the remaining chunks), and SHALL NOT continue editing — it
stops and hands the continue-or-not decision to the user.

#### Scenario: Checkpoint artifact persists the session state
- **WHEN** the agent receives the checkpoint instruction mid-edit
- **THEN** it writes the checkpoint artifact to disk before any further editing, and
  then stops without continuing

#### Scenario: User decides whether work continues
- **WHEN** the agent has written the checkpoint artifact and stopped
- **THEN** it waits for the user to decide whether to continue with the next chunk,
  and continues only on the user's word

### Requirement: opencode compaction is untouched
The checkpoint SHALL in no way modify opencode's own compaction behavior, timing,
summary, or configuration. opencode compacts at its own threshold, whenever that is;
the checkpoint only ensures the important work details are already safe in the
artifact before that happens.

#### Scenario: Native compaction still runs on its own
- **WHEN** the session's context later reaches opencode's compaction threshold
- **THEN** opencode compacts normally, with the checkpoint artifact already on disk
  holding the session state