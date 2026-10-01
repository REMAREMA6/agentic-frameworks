## Purpose

Defines the video editing methodology framework: a container, built with an explicit
design-theory/ontology method, organized into three strictly separated layers — the
framework skeleton with mechanical validation edges, the housed intent (the agent's brain:
knowledge base materials as-is, plus the ontology map and the mental model of expert
reasoning), and the tool-skill layer (technical how-to for the editing engines). An agent
operates inside the container, navigates the brain, uses tool-skill to run its engines
correctly, and is bound only by the mechanical validation edges — like an LLM bound by its
agent's capabilities.

## ADDED Requirements

### Requirement: Framework is a container, not an instruction manual
The framework SHALL be a container that houses the intent of video editing as source
materials. It SHALL NOT prescribe step-by-step "do X, do Y" editing instructions of its
own. All craft knowledge SHALL live in the housed intent materials and their derived map,
not in framework-written rules.

#### Scenario: Framework contains no editing commands
- **WHEN** a reader examines the framework documents
- **THEN** they find a skeleton (parts, vocabulary, process, validation), housed materials,
  and tool references, but no framework-authored list of editing commands

### Requirement: Framework is built by an explicit method
The framework SHALL be constructed following an explicit framework-building method drawn
from the design-theory/ontology/framework literature (anatomy of a design theory,
ontology-building methodology, framework-building steps), and SHALL be evaluated against
those materials before acceptance.

#### Scenario: Framework construction is documented
- **WHEN** the framework documents are read
- **THEN** they record which construction method was used and how the framework was
  evaluated against it

### Requirement: Purpose and scope are stated
The framework SHALL state its purpose and scope: what the methodology is for, when it
applies to an editing task, and when it does not. An agent SHALL be able to determine from
the framework whether the methodology applies to a given task.

#### Scenario: Task in scope
- **WHEN** an agent receives an editing task that is within the stated scope
- **THEN** the agent operates inside the framework, following its process and validation
  and drawing judgment from the intent brain

#### Scenario: Task out of scope
- **WHEN** an agent receives an editing task outside the stated scope
- **THEN** the agent may decline to apply the methodology or request clarification rather
  than silently following it inappropriately

### Requirement: Three layers are strictly separated
The framework SHALL organize its content into three strictly separated layers with distinct
jobs: (1) the framework layer — skeleton, vocabulary, process, validation edges, with no
craft and no tool syntax; (2) the intent layer — the brain: knowledge base materials kept
as-is plus the derived ontology and mental model (see the intent-brain requirements), which
must not answer "how to edit" and must not contain tool syntax; (3) the tool-skill layer —
technical how-to for the editing engines (how to operate ffmpeg and Remotion correctly),
which must not contain craft or judgment. Each layer SHALL have its own index and SHALL be
readable independently. The ontology and mental model live inside the intent layer; they
must not cross into the framework or tool-skill layers.

#### Scenario: Craft and tool content do not mix
- **WHEN** a reader looks up "when to use a J-cut"
- **THEN** they find that guidance in the intent layer (knowledge base or ontology/mental
  model), and the tool-skill layer contains only the technical means to execute it, not
  craft advice about when to use it

#### Scenario: Framework layer contains no craft or syntax
- **WHEN** a reader examines the framework layer (skeleton, process, validation)
- **THEN** it contains no editing-craft guidance and no ffmpeg/Remotion syntax

### Requirement: Intent is a brain of three parts
The intent layer SHALL be organized as a brain with three parts, each with its own index:
(1) the **knowledge base** — the source materials, kept as-is; (2) the **ontology** — a
map of the knowledge base (concepts, relations, hierarchy), derived from the same materials
and produced on hand-off by the user's ontology/orchestrator agent; (3) the **mental
model** — how an expert reasons on the map (priorities, trade-offs), derived from the same
materials and produced on hand-off by the user's mental model agent. Together they form the
intent of video editing that an agent navigates (mental model → ontology → knowledge base).

#### Scenario: Brain navigable
- **WHEN** an agent wants to reason about an edit
- **THEN** it consults the mental model first (how to reason), then the ontology (the map
  of knowledge), then the specific knowledge-base material when detail is needed — instead
  of reading every material page

### Requirement: Ontology is a derived map, not a rewrite
The ontology SHALL be a map of the knowledge base: a structured set of concepts, relations,
and hierarchy capturing what the materials teach. SHALL be derived from the knowledge-base
materials and SHALL be labeled as derived. Every ontology concept or relation SHALL be
traceable to the source material(s) it comes from. The ontology SHALL NOT replace,
summarize-away, or command the materials — it points to them. It SHALL NOT contain tool
syntax and SHALL NOT be an enforced rule set.

#### Scenario: Ontology traces to sources
- **WHEN** a reader examines an ontology concept
- **THEN** it links to the source material(s) it derives from; a concept with no source
  link is a defect

#### Scenario: Ontology never gates
- **WHEN** validation runs on an edit
- **THEN** the ontology is not part of the enforced checks — only mechanical invariants
  gate, per the validation requirement

### Requirement: Mental model describes expert reasoning, never commands
The mental model SHALL capture how an expert reasons on the ontology: priorities (e.g.
Murch's Rule of Six: emotion → story → rhythm → eye-trace → 2D plane → 3D space),
trade-offs, when one technique beats another — derived from the knowledge-base materials
and SHALL be labeled as derived, with each reasoning pattern traceable to the material(s)
it comes from. It SHALL describe and guide reasoning; it SHALL NOT become "do X, do Y"
editing commands, SHALL NOT be enforced by validation, and SHALL NOT contain tool syntax.

#### Scenario: Mental model informs but never gates
- **WHEN** an agent makes a craft decision that deviates from a mental-model pattern
- **THEN** the edit is still accepted unless a mechanical invariant is violated; the mental
  model guides the reasoning, it does not enforce the outcome

### Requirement: Knowledge-base materials are housed as-is
The framework SHALL house the video-editing intent materials as source materials kept
as-is — Murch's Rule of Six, internal/external rhythm, shot-length-to-genre pacing,
continuity, the DIRECT rule+validator implementation, and the editing-technique references
(techniques and when to use them) — captured verbatim or faithfully with attribution, not
rewritten, summarized, or converted into framework-authored rules. The knowledge base SHALL
have an index describing what each material teaches.

#### Scenario: Intent material is unchanged
- **WHEN** a reader opens a housed intent material
- **THEN** it contains the source material itself (verbatim or faithful capture with
  attribution), and the framework adds an index entry about it rather than replacing it
  with rules

### Requirement: Tool-skill materials are housed as-is
The framework SHALL house technical reference materials for its editing engines — ffmpeg
(official docs, wiki, curated guides, man pages) and Remotion (official docs, API reference,
example projects) — captured verbatim or faithfully with attribution, so an agent operates
its engines correctly and does not guess at syntax, flags, or patterns. The tool-skill
layer SHALL have an index mapping tasks to the right reference.

#### Scenario: Agent looks up tool usage
- **WHEN** an agent needs to know the correct way to perform a technical operation (for
  example, concatenating clips without corruption or structuring a Remotion composition)
- **THEN** the tool-skill layer provides the authoritative reference for it, and the agent
  consults it rather than guessing

### Requirement: Agent moves around the intent inside the framework
An agent operating inside the framework SHALL glean the intent of video editing from its
brain and SHALL reason with that judgment when planning, assembling, and justifying an
edit. The framework SHALL document that the agent moves around the intent within the
framework's boundaries — the way an LLM moves around knowledge inside the capabilities of
its agent.

#### Scenario: Agent uses intent to make a decision
- **WHEN** an agent makes a craft decision during an edit
- **THEN** it navigates the brain (mental model → ontology → knowledge base) and records in
  the edit plan which material or map concept informed the decision and why

### Requirement: Building blocks are named
The framework SHALL define the named units the methodology operates on (shot, beat,
sequence) with plain definitions, so agents and validation share one vocabulary.

#### Scenario: Agent refers to a building block
- **WHEN** an agent plans or describes an edit
- **THEN** it uses the framework's building-block names with their defined meanings, and
  the validation can reference the same names

### Requirement: Rules separate deterministic edges from craft guidance
The framework SHALL define two kinds of Rules: deterministic mechanical invariants (the
only enforced rules — objectively verifiable brokenness such as a clip shorter than its
voiceover, an element outside its window, a gap with no visual, zero-duration or
zero-opacity elements, missing assets) and craft guidance (which comes exclusively from
the housed intent materials, their ontology, and the mental model). Craft guidance SHALL
NOT cause an edit to be rejected; mechanical invariants SHALL.

#### Scenario: Craft choice differs from guidance
- **WHEN** an edit follows the principles but deviates from what an intent material or the
  mental model suggests
- **THEN** the edit is still acceptable and is not rejected by validation on that ground

#### Scenario: Mechanical invariant is not met
- **WHEN** an edit violates a mechanical invariant (for example, clip shorter than its voiceover)
- **THEN** validation rejects the edit with specific feedback naming the invariant and the violation

### Requirement: Tools never judge craft
The framework's tools SHALL help the agent work inside the framework and SHALL bound the
agent to it; they SHALL NOT judge whether an edit is good, right, or acceptable. Judgment
of the edit belongs to the agent, based on the intent it gleaned. No tool SHALL score,
approve, or reject on craft grounds. The only restriction a tool may impose is preventing
work that lies outside the framework (violations of mechanical invariants).

#### Scenario: Tool refuses to judge
- **WHEN** the agent assembles an edit that is mechanically sound but stylistically
  unconventional
- **THEN** no tool comments on the style, and validation passes it because it does not
  violate any invariant

#### Scenario: Tool bounds the agent
- **WHEN** the agent's proposed output would violate a mechanical invariant
- **THEN** validation rejects it with specific feedback, and the agent must revise or
  record an explicit exception

### Requirement: Process is an ordered lifecycle
The framework SHALL define an ordered Process: plan, assemble, validate, and iterate. The
process SHALL be followed in order; an edit SHALL NOT be considered finished without
passing the validate stage.

#### Scenario: Edit follows the lifecycle
- **WHEN** an agent produces an edit
- **THEN** it plans first, assembles second, validates third, and only a passing validation
  marks the edit finished

### Requirement: Artifacts are persistent and of two kinds
The framework SHALL distinguish two kinds of Artifacts: framework documents (the stable
skeleton, process, validation, housed intent brain, and tool-skill layers) and runtime
artifacts (per-edit documents an agent produces: edit plan and validation report). Runtime
artifacts SHALL be persisted alongside the edited output and SHALL be the source of truth
for what was planned, decided, and validated.

#### Scenario: Agent finishes an edit
- **WHEN** an agent finishes producing an edit
- **THEN** it leaves an edit plan (what was built, which decisions/sacrifices were made,
  which intent materials or brain concepts informed them) and a validation report (what was
  checked, what passed or failed) persisted with the output

### Requirement: Validation is deterministic and rejects
The framework SHALL define a Validation mechanism that checks a finished edit against the
mechanical invariants using deterministic, machine-runnable tools — not the agent's
judgment and not aesthetic scoring — and rejects objectively broken output with specific
feedback (which invariant failed, where, and how). Validation SHALL run before an edit is
accepted as finished. The ontology and mental model SHALL NOT be part of the enforced
checks.

#### Scenario: Broken edit is caught
- **WHEN** an edit violates a mechanical invariant (for example, a clip is shorter than its
  voiceover, or an element is scheduled outside the clip's window, or a gap exists with no
  visual scheduled)
- **THEN** validation rejects the edit, identifies the invariant and the violation
  precisely, and the edit is not accepted until fixed or an exception is explicitly recorded

#### Scenario: Validation does not judge craft
- **WHEN** an edit is mechanically sound but stylistically unconventional
- **THEN** validation passes it, because the framework does not certify whether an edit is
  "good" — that judgment belongs to the intent the agent gleaned

### Requirement: Framework is domain-agnostic and consumable
The framework SHALL be independent of any single video pipeline, genre, or format. It
SHALL NOT name or require any specific consumer's structures or any specific tool. Any
pipeline or agent SHALL be able to consume it by declaring that its editing work obeys the
methodology.

#### Scenario: A consumer adopts the methodology
- **WHEN** a pipeline or agent wants to produce quality edits
- **THEN** it can adopt the methodology by declaring its editing work obeys it, and the
  framework itself requires no knowledge of that consumer

#### Scenario: Framework mentions no consumer or tool
- **WHEN** the framework documents are read
- **THEN** they contain no references to a specific pipeline's formats, files, or tool
  names as requirements