# Ontology Specification

## Purpose

Defines the system's Ontology Model — an MAS Application Ontology in the MOBMAS framework (Tran & Low 2008) — the formal, structured record of the architecture that the Ontology Manager owns and governs: the concepts that exist, the relations between them, the constraints on those relations, and the permanent rules that never change. MOBMAS §6.2.4.2 gives the Ontology Model exactly this content — concepts as classes and attributes, relations as relationships (specialisation, aggregation, association, cardinality), and OCL constraints. Links between concepts belong in the ontology; links between agents do not, because an agent's identity names no other agent so that each agent is standalone — that rule is about agent identity, not about the ontology. It is the yardstick every other model and piece of built work is validated and verified against.

## Requirements

### Requirement: The ontology is the system's Ontology Model

The ontology SHALL be an MAS Application Ontology of this system, in the sense of MOBMAS section 6.2.4: it SHALL conceptualise the application provided by the system — the concepts the system's agents need to know and share — together with the relations between those concepts and the constraints on those relations, expressed in the language of MOBMAS 6.2.4.2. It SHALL NOT hold links between agents; agent identity names no other agent, and the ontology does not become a way around that. It SHALL live as a structured, formal record in its own folder at the project root (`ontology/`), outside `openspec/`, and it SHALL mirror the plain architecture without adding, dropping, or re-categorizing content.

#### Scenario: A planned change is captured
- **WHEN** the plain architecture changes
- **THEN** the ontology reflects the same change in its concepts

#### Scenario: A new session looks for the architecture record
- **WHEN** any session needs the formal, structured record of the architecture
- **THEN** it is found in the `ontology/` folder, not in `openspec/`

### Requirement: Ontological access is governed by the Ontology Manager

Access to the ontology SHALL be governed by the Ontology Manager (MOBMAS section 6.2.5): the Ontology Manager reads and updates the ontology, and it is the Ontology Manager that reads the ontology to check built work. No other agent SHALL read it directly; other agents receive the ontological knowledge they need — their scope — from the Ontology Manager or from the tasks they are handed, never by opening the ontology themselves.

#### Scenario: A Builder needs its scope
- **WHEN** the Builder receives an implementation task
- **THEN** the task carries the scope derived from the ontology, and the Builder does not open the ontology itself

#### Scenario: Built work is checked
- **WHEN** the Builder instructs the Ontology Manager to check built work
- **THEN** the Ontology Manager reads the ontology and compares the built work against it, returning pass or fail with the failing part named

### Requirement: the Ontology Manager keeps the ontology true through the MOBMAS process

the Ontology Manager SHALL maintain the ontology through the MOBMAS development process: whenever the architecture changes, it SHALL treat the changed architecture as input to the framework's models — the System Task Model and Role Model — SHALL develop and refine the Ontology Model from those, SHALL validate the System Task Model and Role Model against the Ontology Model (MOBMAS 6.2.4.1.c), and SHALL verify the other models against it (MOBMAS 6.4.4.3, 6.5.2.3). It SHALL not invent architecture content; it only reflects what the plain architecture and the real system already contain.

#### Scenario: The architecture moves
- **WHEN** the plain architecture gains a new part or rule
- **THEN** the Ontology Manager runs the process and the ontology ends with the corresponding concept added

#### Scenario: The real system drifts from the ontology
- **WHEN** the ontology and the real system disagree
- **THEN** the Ontology Manager reports the drift instead of silently changing the ontology or the architecture

### Requirement: The permanent rules are recorded once and never changed

The ontology SHALL contain a permanent-rules list that states each permanent rule exactly once and clearly. No agent — the Ontology Manager included — SHALL change, weaken, or reinterpret a permanent rule, and a permanent rule SHALL never be changed to make a validation check pass.

#### Scenario: A change would alter a permanent rule
- **WHEN** an architecture change or a validation failure touches a permanent rule
- **THEN** the permanent rule stays as recorded and the conflict is reported to the user instead