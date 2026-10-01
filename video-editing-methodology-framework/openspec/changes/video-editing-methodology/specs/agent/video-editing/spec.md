## Purpose

Defines the opencode custom video editing agent in this repo: an agent who knows who he is
and the framework he operates inside, works through his own in-repo tools (probe, edit,
validate), follows the framework's process, navigates the intent brain (mental model →
ontology → knowledge base), uses the tool-skill layer to run his engines (ffmpeg +
Remotion) correctly, and is bound by the framework's validation edges. Invocable by name;
treats all consumers as external.

## ADDED Requirements

### Requirement: Agent exists as an opencode custom agent
The repo SHALL define the video editing agent as an opencode custom agent (agent file in
`.opencode/agent/` plus a `video-editing` skill) so it can be invoked by name like any
opencode agent, with no special tooling or wiring.

#### Scenario: User invokes the agent
- **WHEN** the user wants to edit video
- **THEN** they use the video editing agent by name, and the agent operates with its own
  definitions from this repo

### Requirement: Agent knows who he is and which framework he is in
The agent's definition SHALL state who he is (the video editing agent) and which framework
he operates inside (this repo's video editing methodology framework), pointing to the
framework's manifest so he knows purpose, scope, and how to operate.

#### Scenario: Agent states his identity
- **WHEN** the video editing agent begins an edit
- **THEN** he knows he is the video editing agent operating inside the video editing
  methodology framework, and he reads the framework manifest before working

### Requirement: Agent works through his own in-repo tools
The agent SHALL use tools built in this repo (`tools/probe`, `tools/edit`,
`tools/validate`) — not tools from any consumer project — to probe media, perform edits,
and run validation. The tools SHALL help him work inside the framework and bound him to it;
they SHALL NOT judge his craft.

#### Scenario: Agent edits with in-repo tools
- **WHEN** the agent probes, edits, or validates
- **THEN** he calls only the in-repo tool layer, which wraps the engines (ffmpeg, Remotion)
  and never depends on external consumer tooling

#### Scenario: Tool does not judge craft
- **WHEN** the agent makes a craft choice inside the framework
- **THEN** his tools never score or reject it on craft grounds; only mechanical invariants
  can stop the edit, and only via the validate tool

### Requirement: Agent follows the framework process
The agent SHALL follow the framework's ordered process — plan, assemble, validate,
iterate — and SHALL NOT consider an edit finished without a passing validation.

#### Scenario: Agent completes an edit per the process
- **WHEN** the agent produces an edit
- **THEN** he plans first, assembles second, validates third via `tools/validate`, and only
  a passing validation marks the edit finished

### Requirement: Agent navigates the intent brain
The agent SHALL navigate the intent brain in order — mental model first (how an expert
reasons), then ontology (the map of knowledge), then the specific knowledge-base material
when detail is needed — rather than reading every material page. He SHALL base craft
decisions on what he gleans from the brain.

#### Scenario: Agent reasons from mental model, then map, then material
- **WHEN** the agent faces a craft decision
- **THEN** he first consults the mental model for how an expert would reason, then uses the
  ontology to locate the relevant knowledge, and only then opens the specific
  knowledge-base material for detail — and records in the edit plan which brain element
  informed the decision

#### Scenario: Agent does not read everything
- **WHEN** the agent begins an edit
- **THEN** he does not read the entire knowledge base page by page; he uses the brain's
  structure to get to the relevant knowledge quickly

### Requirement: Agent gleans intent and uses tool-skill correctly
The agent SHALL glean judgment from the intent brain and SHALL consult the tool-skill layer
before technical operations, so he does not guess at ffmpeg/Remotion syntax or patterns.

#### Scenario: Agent makes a craft decision from intent
- **WHEN** the agent makes a craft decision
- **THEN** he consults the mental model, ontology, and/or the housed knowledge-base
  materials (including editing techniques and when to use them) and records in the edit
  plan which element informed the decision

#### Scenario: Agent executes a technical operation correctly
- **WHEN** the agent performs a technical operation (for example, concatenation, seeking, a
  Remotion composition)
- **THEN** he consults the tool-skill layer's authoritative reference instead of guessing

### Requirement: Agent leaves runtime artifacts
The agent SHALL persist, alongside the edited output, an edit plan (what was built and
which intent-brain elements informed decisions) and a validation report (what was checked
and the pass/fail verdicts), per the framework's artifact templates.

#### Scenario: Run leaves artifacts
- **WHEN** the agent finishes an edit
- **THEN** the output is accompanied by an edit plan and a validation report, both
  persisted with the output

### Requirement: Agent treats all consumers as external
The agent SHALL treat any consumer project (for example shorts-studio) as external: he
SHALL NOT depend on consumer tooling, structures, or configuration, and SHALL NOT reference
any consumer by name in his definition.

#### Scenario: Consumer-agnostic operation
- **WHEN** the agent edits video for any consumer
- **THEN** the agent's operation depends only on this repo (framework, tools, engines), and
  his definition contains no consumer names