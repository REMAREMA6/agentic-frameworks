## Purpose

Defines the CBR agent as a standalone, one-engine reusable agent: one global engine file, its own mental model (the 27 CBR patterns owned by CBR, not by the video-editing framework), per-workspace case-bank data, and mode: all (sub-agent and primary) in any workspace.

## ADDED Requirements

### Requirement: The CBR agent is standalone and reusable in any workspace
The CBR agent SHALL be a standalone agent: one global engine file plus per-workspace `case-bank/` data folders (each workspace holds its own bank at its root). The agent SHALL be usable in any workspace, not only the video-editing framework.

#### Scenario: CBR is used in a new workspace
- **WHEN** the CBR agent operates in a workspace
- **THEN** it derives the bank location from that workspace root and documents solved errors there

### Requirement: The CBR agent works as sub-agent and as primary agent
The CBR agent SHALL use mode: all — spawned by another agent as a **sub-agent** for a scoped error-documentation task, and used directly as a **primary agent** when the user talks to it.

#### Scenario: Another agent spawns it
- **WHEN** a consuming agent has a verified solved error to record
- **THEN** it spawns the CBR agent as a sub-agent inside a declared non-editing chore to document the case

#### Scenario: The user talks to it directly
- **WHEN** the user opens the CBR agent as a primary agent in any workspace
- **THEN** it serves that workspace's case bank directly

### Requirement: The CBR agent owns its mental model, and only the Decision agent reads it
The 27 CBR reasoning patterns (P062–P066, T054–T060, TC091–TC098, V089–V095) SHALL be CBR's own mental model — owned and stored with CBR, not inside the video-editing mental model. The patterns SHALL be copied to CBR's side BEFORE any removal from the video-editing model. Ownership SHALL mean location, not access: the CBR agent SHALL NOT read its own mental model. When a decision needs the model, the CBR agent SHALL ask the Decision agent, which consults it, does the thinking, and hands the decision back; the three judges may read it to check work against it. The CBR agent then executes with its own procedures, unchanged.

#### Scenario: The CBR agent needs a decision its model can settle
- **WHEN** the CBR agent faces a judgement its mental model could settle
- **THEN** it asks the Decision agent, which consults the model and returns the decision — the CBR agent does not open its own model

#### Scenario: The CBR agent is asked to read its own model
- **WHEN** the CBR agent is asked to consult the mental model it owns
- **THEN** it declines and routes the request through the Decision agent instead

#### Scenario: The copy happens first
- **WHEN** the CBR standalone migration begins
- **THEN** the 27 patterns are copied to CBR's side and remain in the video-editing model until the standalone CBR is proven working

#### Scenario: Removal happens only after proof
- **WHEN** the standalone CBR is proven working
- **THEN** the 27 patterns are removed from the video-editing mental model (286 → 259 patterns), and not before

### Requirement: The case bank keeps its established discipline
The case bank SHALL keep its existing rules: created only on the first verified case in a workspace, one plain markdown file per solved error (`case-<NNN>-<slug>.md`), append-only (never rewrite, consolidate, or delete cases), and the verification gate (concrete outcome required) and novelty gate (weighted similarity, threshold τ = 0.5) applied before any write.

#### Scenario: An unverified error is dispatched
- **WHEN** the agent is asked to record an error without a verified fix and outcome evidence
- **THEN** it refuses and writes nothing

#### Scenario: A near-duplicate case exists
- **WHEN** a new problem's symptom fields match an existing case at S ≥ τ
- **THEN** the agent refuses to duplicate it and names the existing case that covers it