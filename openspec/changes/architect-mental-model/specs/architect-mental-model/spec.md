## Purpose

Defines the Architect's own mental model: the judgment behind what should exist, built by the Mental Model Agent from an Architect knowledge base, and consulted through the Decision sub-agent rather than read directly. Also fixes which agents are real and which are helpers.

## ADDED Requirements

### Requirement: The Architect is a real agent and has a mental model

The Architect SHALL be classified as a **real** agent and SHALL have its own mental model. A mental model SHALL be the essence of an agent's framework; tools, gates and the enforcement layer MAY be built later, on top of it. The knowledge base SHALL exist before the mental model is built (iron rule), and the mental model SHALL exist before it is used to guide a decision. The knowledge base SHALL hold **expert system-design and software-architecture material** — how practitioners who design systems decide what should exist, weigh architecture against effort, set boundaries, and know a decision is settled. It SHALL NOT hold this repository's own architecture, the OpenSpec method the Architect administers, or the Architect's existing practice: a model built from those would restate what the Architect already believes, and the Mental Model Agent declines such material under the `mental-model-agent` source rule.

#### Scenario: The Architect must decide what should exist

- **WHEN** the Architect faces a decision about what should exist or what should change
- **THEN** it asks the Decision sub-agent, which consults the mental model and returns the decision — the Architect does not open its own model

#### Scenario: A tool is proposed before the model exists

- **WHEN** a tool, gate or enforcement layer is proposed for the Architect before its mental model exists
- **THEN** the mental model still comes first, because the tool is built on top of the framework and never instead of it

#### Scenario: The material does not support a pattern

- **WHEN** a candidate pattern has no supporting line in the knowledge base
- **THEN** it does not ship, and the gap is reported rather than filled with a guess

### Requirement: The mental model is consulted through the Decision sub-agent

The Architect SHALL NOT read or consult its own mental model directly. When a decision needs the mental model, the Architect SHALL spawn the Decision sub-agent, which consults the model and hands the decision over.

#### Scenario: A decision needs the Architect's mental model

- **WHEN** the Architect needs a decision that its mental model can settle
- **THEN** it spawns the Decision sub-agent with the whole package and acts on the decision handed back

#### Scenario: The model does not exist yet

- **WHEN** the Architect needs a decision and no mental model has been built
- **THEN** it says so and asks the user, rather than guessing

### Requirement: Helper agents never get a mental model

The Mental Model Agent, the Decision sub-agent, and the three judge sub-agents SHALL NOT be given a mental model. Each acts on the material it is handed, the question it is asked, or the basis it checks — none of them makes the kind of decision a mental model guides.

#### Scenario: A mental model is proposed for a helper

- **WHEN** a mental model is proposed for the Mental Model Agent, the Decision sub-agent, or one of the three judges
- **THEN** it is refused, because the agent does not make decisions of that kind

#### Scenario: The set of real agents is counted

- **WHEN** the real agents are listed
- **THEN** there are seven — video editing, openspec-architecture, documentation, CBR, software assurance, product management, ontology
