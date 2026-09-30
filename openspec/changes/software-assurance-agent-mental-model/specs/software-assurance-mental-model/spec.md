## Purpose

Define the software-assurance agent's mental model: how an expert in software assurance judges, so the Decision agent can settle the decisions the deterministic machinery does not decide. Built by the Mental Model Agent from an expert knowledge base, read only by the Decision agent, and never a replacement for the deterministic machinery.

## ADDED Requirements

### Requirement: The software-assurance agent has a mental model built from expert field material
The software-assurance agent SHALL have its own mental model, built by the Mental Model Agent from a software-assurance knowledge base. The knowledge base SHALL hold **expert assurance and test-engineering material** — how experienced practitioners judge evidence sufficiency, weigh risk, choose techniques, and decide a result is trustworthy. The knowledge base SHALL exist before the mental model is built (iron rule), and the mental model SHALL be built before it is used for any decision.

The knowledge base SHALL NOT be built from the system's own software-assurance machinery — not the controller design, the methodology or tool registry profiles, the schemas, or the audit tooling. That material describes our machine, and a model built from it would be a manual, not a mental model. The Mental Model Agent declines such material under the `mental-model-agent` source rule.

#### Scenario: The agent must decide something the machinery does not decide
- **WHEN** the software-assurance agent faces a judgment with no deterministic answer — for example whether evidence is sufficient, which methodology profile actually fits, whether a tool approval is warranted, what to trust
- **THEN** it asks the Decision agent, which consults the software-assurance mental model and returns the decision

#### Scenario: The knowledge base is the system's own documentation
- **WHEN** the knowledge base for the software-assurance mental model is assembled from the controller, the registries, the schemas, or the audit tooling
- **THEN** that is a fail — the material is the system's own documentation and must be replaced with expert field material before the build proceeds

### Requirement: Only the Decision agent reads the software-assurance mental model
Ownership of the software-assurance mental model SHALL mean location, not access, exactly as the `roles-boundaries` requirement states for every agent. The software-assurance agent SHALL NOT read its own mental model. The Decision agent SHALL be the reader: it consults the model, does the thinking, and hands the decision back. The three judges may read it to check work against it.

#### Scenario: The software-assurance agent is asked for a decision its model can settle
- **WHEN** the software-assurance agent needs a judgement its mental model could settle
- **THEN** it asks the Decision agent, which consults the mental model and returns the decision — the agent does not open its own model

#### Scenario: The software-assurance agent is asked to read its own model
- **WHEN** the software-assurance agent is asked to consult the mental model it owns
- **THEN** it declines and routes the request through the Decision agent instead

#### Scenario: The agent still executes with its own procedures
- **WHEN** the Decision agent returns advice on a judgment call
- **THEN** the software-assurance agent carries the decision out with its own procedures, unchanged by the consultation

### Requirement: The mental model never replaces the deterministic machinery
The mental model SHALL be decision support only. It SHALL NOT replace, bypass, or weaken the deterministic controller, the methodology registry, the gates, the evidence-audit tooling, or any verified software-assurance capability. Where the machinery has a deterministic answer, that answer SHALL win; the mental model only informs judgments the machinery does not decide.

#### Scenario: The machinery has a deterministic answer
- **WHEN** the deterministic controller has an answer for a decision
- **THEN** that answer governs, and the mental model does not override it

#### Scenario: A judgment is needed
- **WHEN** a decision has no deterministic answer
- **THEN** the agent asks the Decision agent, which consults the mental model to inform the judgment, subject to the existing gates and sign-off rules

### Requirement: The model records what it does not know
The mental model SHALL record coverage gaps explicitly rather than inferring unstated criteria, following the material-traceability iron rule. Each pattern SHALL be traceable to the expert material it came from.

#### Scenario: The material runs out mid-build
- **WHEN** the expert material does not cover a decision the agent will face
- **THEN** the gap is recorded as a gap in the build report, and no pattern is invented to fill it
