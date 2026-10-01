# Agent / Decision Subagent Specification

## Purpose

Describes the decision sub-agent: the read-only reasoner the video editing agent
consults for all craft judgment. It scouts the current workspace for its brain
(mental model, ontology, knowledge base), returns the declaration data for the video
agent to write, then navigates the declared domain brain first and the framework
brain as fallback, and returns decision documents whose citations ground the acting
agent's declarations.

## Requirements

### Requirement: Decision sub-agent is a read-only reasoner
The decision sub-agent SHALL be a reader and reasoner only. It SHALL NOT edit, write,
run media tools, invoke the framework's probe/edit/validate tools, declare decisions,
or execute the decisions it returns. Its permission profile SHALL deny edit, bash, and
write so the decision gate never classifies it edit-capable and it is spawnable in any
phase. It SHALL be deployed globally so it is registered in, and can be spawned from,
any workspace — not only the framework repo.

#### Scenario: The decider never mutates
- **WHEN** the video editing agent spawns the decision sub-agent with a dispatch
- **THEN** the decider returns a decision document (or a scout report) without editing,
  writing, running media tools, or opening any decision cycle

#### Scenario: The decider is spawnable from any workspace
- **WHEN** the video editing agent works in any workspace, including a consumer
  workspace with no local agent directory of its own
- **THEN** the decision sub-agent type is registered in that session and can be spawned
  in any lifecycle phase

### Requirement: Decision sub-agent scouts the current workspace for a brain
When dispatched with a scout request (T0), the decision sub-agent SHALL search the
current workspace — the directory named in the dispatch — for brain material in any
folder: a mental model, an ontology, and a knowledge base (the three parts of the
universal brain format; a workspace may have a subset). If brain material is found, the
decider SHALL return the declaration data — each found part named with its path
relative to the workspace root, plus the exact `.opencode/domain-brain.json` content —
for the video agent to write. If no brain material is found, the decider SHALL say so,
and the workspace gets no declaration.

#### Scenario: A brain exists in the workspace
- **WHEN** the decision sub-agent receives a scout dispatch in a workspace that
  contains brain material — undeclared, in its own locations (for example a mental
  model folder and a separate knowledge store)
- **THEN** it returns the found parts with their paths and the declaration content to
  write, and the video agent writes `.opencode/domain-brain.json`

#### Scenario: No brain exists in the workspace
- **WHEN** the decision sub-agent receives a scout dispatch in a workspace with no
  brain material
- **THEN** it reports "no brain found", no `.opencode/domain-brain.json` is written,
  and for craft questions it consults only the framework brain

### Requirement: Decision sub-agent navigates the declared domain brain first, framework brain as fallback
For every craft decision, the decision sub-agent SHALL navigate the current workspace's
declared domain brain first — the mental model, ontology, and knowledge base declared
in `.opencode/domain-brain.json`, resolved relative to the workspace root — then the
framework brain (`methodology/intent/`) for the gaps the domain does not cover. Where
the domain covers the matter, the domain rule wins; the returned document SHALL state
the precedence explicitly. When the workspace has no declaration, only the framework
brain is consulted.

#### Scenario: Declared domain brain is the authority
- **WHEN** the workspace declares a domain brain and it covers the question
- **THEN** the decider reasons from the declared domain brain first, cites its parts,
  and uses the framework brain only for what the domain does not cover

#### Scenario: No declaration — framework brain only
- **WHEN** the workspace has no `.opencode/domain-brain.json`
- **THEN** the decider consults the framework brain only and says so in the returned
  document

### Requirement: Decision sub-agent returns decision documents
The decision sub-agent SHALL return short decision documents in plain words: the
question asked, the domain elements consulted (each named and cited), the decision
(what to change, where, how much, when to stop), the brain elements that informed it —
each real and citable, for the acting agent's `informed_by` — the precedence statement,
and any contradictions found. If the brain does not support a judgment, the decider
SHALL return "not enough information" rather than guess.

#### Scenario: Decision document grounds the declaration
- **WHEN** the video editing agent asks a craft question with an observation
- **THEN** the decider returns the decision document with citable brain elements, and
  the video agent records those elements in its declaration's `informed_by`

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

### Requirement: Sub-agent reads a workspace's entry file if one exists
When consulted from a workspace, the sub-agent SHALL read that workspace's `ENTRY.md`
if one exists before navigating the brain — the entry file holds the owner's own notes
for the workspace, not an index of its mechanisms. When no entry file exists it SHALL
proceed and note the absence. The framework workspace has no entry file;
`methodology/manifest.md` is the framework's own document, not an entry file.

#### Scenario: Workspace has an entry file
- **WHEN** the sub-agent is consulted from a workspace with an `ENTRY.md`
- **THEN** it reads the owner's notes before brain navigation

#### Scenario: Workspace has no entry file
- **WHEN** the sub-agent is consulted from a workspace without an `ENTRY.md`
- **THEN** it proceeds with the framework's mechanisms and notes the entry file is absent

#### Scenario: The framework workspace
- **WHEN** the sub-agent is consulted from the framework workspace
- **THEN** it uses `methodology/manifest.md` as the framework's own document, and there is no entry file for the framework
