## REMOVED Requirements

### Requirement: Every agent is mirrored byte-identically in the agentic framework

**Reason**: v10 supersedes the byte-identical mirror rule (v10 §2, lines 45–49): "The mirror and the
live global are not byte-identical, on purpose." The mirror is a build kit, not a second copy; the
two are compared by content and intent, not by diffing paths. The old rule made byte-identity the
test, which v10 rejects.

**Migration**: Replaced by the ADDED requirement "Every agent has a build-kit mirror in the agentic
framework" below, and by the `agent-workspace` requirement "The mirror is a build kit, not a second
copy". The historical amendment about the video framework's deleted Decision agent mirror is recorded
in the main spec; its absence under the v10 build-kit rule is handled with the same tracked-gap
accounting the amendment described.

## MODIFIED Requirements

### Requirement: Every agent has its own workspace holding everything about it

Every agent SHALL have its own workspace inside the agentic framework, and that workspace SHALL hold
everything about that agent in the v10 shape (v10 §1): the **engine** (the CLI), the **instructions**
(skills and commands, never tools), the **mental model** where the agent is a real agent, and the
**data workspace** — where the agent's real work actually happens. Nothing belonging to an agent SHALL
live only inside another agent's workspace, and no agent SHALL read, write or depend on another
agent's workspace to do its own work. Where a real agent owns a case bank, the case bank lives in the
data workspace of the workspace where the work happened — never in the data workspace of the agent
that called it (the CBR agent is the worked example).

*Owner's ruling, 2026-09-30: openspec is the data workspace of an agent, not part of the build kit.*

#### Scenario: A helper agent is set up

- **WHEN** a helper agent — with no mental model — is given its workspace
- **THEN** the workspace is built exactly the same way as a real agent's, minus the mental model, and
  the agent works from it alone

#### Scenario: An agent is used in another workspace

- **WHEN** an agent is spawned in a workspace that is not its own
- **THEN** it brings its engine and reads its own workspace, and its per-workspace data goes in the
  workspace it is used in — not in another agent's workspace

#### Scenario: An agent needs something its workspace does not have

- **WHEN** an agent finds itself reaching into another agent's workspace for its own method, rules or
  data
- **THEN** that is a defect: the material belongs in its own workspace, and borrowing is what
  "standalone" forbids

## ADDED Requirements

### Requirement: Every agent has a build-kit mirror in the agentic framework

All twelve agent mirrors — the seven real agents and the five helpers — SHALL exist inside the
agentic framework, real or helper with no exceptions. Each mirror SHALL be a **build kit**, not a
second copy (v10 §2): a copy of the live global (`live-global/`), a copy of the live engine
(`engine/`), an empty data workspace with a README (`data-workspace/` + README), and anything else a
builder would need (for this system: the knowledge base as the build-kit's "anything else"). The
mirror SHALL NOT be byte-identical to the live global — the two SHALL be compared by content and
intent, never by diffing paths (v10 lines 45–49).

#### Scenario: A helper agent is mirrored

- **WHEN** a helper agent — a judge, the Decision agent, the Mental Model agent — is mirrored
- **THEN** it gets the same build-kit mirror a real agent gets, because the recipe does not change
  with the agent's kind

#### Scenario: A mirror and its live global differ in layout

- **WHEN** the mirror keeps a plainly-named, visible copy while the live global hides the same content
  per platform convention
- **THEN** that is correct, not a defect — the two are compared by content and intent, not by diffing
  paths

#### Scenario: A mirror drifts in content

- **WHEN** a mirror's rebuilt content no longer matches its live global's content or intent
- **THEN** it is a defect to fix, not a state to accept

### Requirement: The one rule about linking

- **Identity: no linking.** An agent's identity file SHALL name no other agent. Every agent is
  standalone (v10 §5, line 174).
- **Skills and commands: linking is fine.** This is where wiring between agents belongs (line 175).
- **Mental model: thinking only, no linking.** The mental model SHALL capture how the agent reasons —
  nothing more. It SHALL never instruct the agent to call, defer to, or check with another agent (lines
  176–180). An agent may come up *inside* a line of reasoning if that is genuinely how the thinking
  goes; what is not fine is the model telling the agent what to do procedurally, including who to
  contact.

#### Scenario: A skill links to another agent

- **WHEN** a skill needs another agent's capability
- **THEN** it may link to that agent — linking in skills and commands is where cross-agent wiring
  belongs

#### Scenario: The identity names another agent

- **WHEN** an agent's identity file names another agent
- **THEN** that is a defect — the identity is standalone, and the wiring, if any, belongs in a skill or
  command

#### Scenario: The mental model tells the agent who to contact

- **WHEN** a mental model instructs its owning agent to call, defer to, or check with another agent
- **THEN** that is a defect — the model is thinking only and never tells the agent what to do
  procedurally