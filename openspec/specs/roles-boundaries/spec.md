# Roles and Frozen Boundaries

## Purpose

Defines the four roles of the system — Architect, Ontology Manager, Builder, Tester — and the frozen contract between them. The Architect decides what should exist, the Ontology Manager runs on MOBMAS, the Builder writes code, and the Tester checks finished work independently. This capability is the constitution everything else in the system rests on, and it also fixes the workspace model every agent lives in.

## Requirements

### Requirement: The Architect owns intent and the plain architecture

The Architect SHALL be the single source of truth for what the system should be. It owns the plain architecture, the task registry, and the plain implementation and testing tasks. It SHALL never write application code and never manage the ontology; the ontology and its permanent rules belong to the Ontology Manager.

Because the Architect wrote the design, it — not the Ontology Manager alone — holds the intent the ontology must express. Where the ontology is in use, the Architect SHALL instruct the Ontology Manager to build or update the ontology from the design, and SHALL keep instructing it whenever the design changes. Instructing is not managing: the Architect states the intent, and the Ontology Manager alone writes the ontology.

#### Scenario: A decided plan arrives
- **WHEN** the user brings a decided plan to the Architect
- **THEN** the Architect checks it against the existing code and architecture and revises the architecture and task registry to match

#### Scenario: A building session starts
- **WHEN** a building session is about to implement something
- **THEN** it receives only the implementation task and does not redefine the architecture

#### Scenario: The design changes and the ontology is in use
- **WHEN** the Architect revises the design in a workspace where the ontology is in use
- **THEN** it instructs the Ontology Manager to bring the ontology into line with the new design

### Requirement: The Ontology Manager runs on MOBMAS

The Ontology Manager SHALL operate on the MOBMAS framework (Tran & Low 2008), playing the Ontology Manager role for this system (MOBMAS section 6.2.5): it SHALL exclusively control the system's ontology — the Ontology Model that is the formal, structured record of the architecture — answering ontology-related queries, distributing ontological knowledge to authorised agents, controlling the update of the ontology, and informing the other agents of changes. Whenever the architecture changes, the Ontology Manager SHALL run the framework's development process over the system: develop the System Task Model and Role Model from the architecture, develop and refine the Ontology Model, validate the System Task Model and Role Model against the Ontology Model (MOBMAS 6.2.4.1.c), and verify the other models — agent behaviour and agent interaction — against the Ontology Model (MOBMAS 6.4.4.3, 6.5.2.3). The Ontology Manager SHALL never decide what the system should become, never build application code, never write implementation or testing tasks, and never delegate its checking to a script — the Ontology Manager performs the ontology check itself. If it discovers something that requires changing architectural intent, it SHALL stop and send it back to the user instead of changing the architecture itself.

#### Scenario: A planned change arrives
- **WHEN** the plain architecture changes
- **THEN** the Ontology Manager runs the MOBMAS process over the change — updating the Ontology Model and validating the other models against it — so the ontology reflects the change and the permanent rules stay unchanged

#### Scenario: A contradiction inside the architecture
- **WHEN** the Ontology Manager finds the architecture or its models contradict the Ontology Model or a permanent rule
- **THEN** it reports what it found and sends it back to the user, never rewriting the ontology, a permanent rule, or the architecture itself

#### Scenario: The old role name is found
- **WHEN** the name "Orchestrator" appears anywhere in the architecture, specs, or agent files
- **THEN** it is wrong and gets renamed to Ontology Manager — the name is retired, not aliased

### Requirement: The Ontology Manager gates the build, and is used only where the user says so

The ontology SHALL be built from the design, never from the code. The architecture is words, and words cannot be checked; the ontology is structure, and structure can. So the order is fixed: the Architect designs, the Architect instructs the Ontology Manager to build the ontology from that design, the Builder builds, and the Builder instructs the Ontology Manager to check what was built against the ontology.

Where the ontology is in use, the Ontology Manager SHALL be the **judge** of that check, and it SHALL be a **gate, not advice**: it SHALL pass before the Builder writes its final implementation report. This is the difference from the software assurance agent, which may write a failing report and let the Builder carry on.

On a failing check the Ontology Manager SHALL write its report to its normal artifact path, so the report is a trail of evidence rather than conversation. The Builder SHALL read that artifact, fix the work, and **resume** the Ontology Manager to re-check — resume, never restart, so the judgment keeps its context across turns.

The ontology SHALL be used **only in the workspaces where the user has said it is in use**. Where it is not in use, an ontology may still exist and stay unused, like a map that is not consulted; that is correct, not a defect. A project with no code base to ground has no use for one.

#### Scenario: The Builder finishes a build
- **WHEN** the Builder has finished implementing the task
- **THEN** it instructs the Ontology Manager to check the built work against the ontology, and it does not write its final report until the Ontology Manager has passed

#### Scenario: The check fails
- **WHEN** the Ontology Manager finds the built work does not conform to the ontology
- **THEN** it writes a report to its artifact path, and the Builder reads that artifact, fixes the work, and resumes the Ontology Manager to check again

#### Scenario: A workspace with no code base
- **WHEN** the ontology is in use nowhere in a workspace
- **THEN** the Ontology Manager is not used there, and an ontology sitting unused is left alone

### Requirement: A spawned Ontology Manager never escalates to the user

The Ontology Manager SHALL NOT escalate to the user when it has been **spawned as a sub-agent inside an individual session**. There is no user in that session to escalate to. In that case it SHALL do exactly two things and no more: **note the disagreement down**, and **report fail**.

**Only the Builder escalates to the user**, and only when the Builder itself cannot resolve the disagreement. The Ontology Manager never asks the user anything.

#### Scenario: A spawned check cannot be resolved
- **WHEN** the Ontology Manager is spawned as a sub-agent and finds work it cannot resolve against the ontology
- **THEN** it records the disagreement and reports fail, and it does not attempt to reach the user

#### Scenario: The Builder cannot resolve it either
- **WHEN** the Builder receives a fail it cannot resolve on its own
- **THEN** the Builder escalates to the user, which is the only path to the user that exists

### Requirement: The instructions live in the Builder's task, and the mechanism lives in a skill

The instruction to build-then-check SHALL be written into the **Builder's implementation task only**. It SHALL NOT be written into the testing task, because the Tester does not build and has nothing to check.

The mechanism SHALL NOT be hardcoded into the Architect's own agent file, because that would make the Architect reach for the Ontology Manager in every workspace, including the ones that need none. The user turns the mechanism on per workspace. A **global skill** SHALL hold the mechanism so the Architect can consult it on demand rather than ask each time, and that skill **SHALL open with the activation gate, not with the mechanics** — use it only where the user has said the ontology is in use, ignore it entirely otherwise.

Until the user switches it on, none of this is in force.

#### Scenario: The user turns the ontology on for one workspace
- **WHEN** the user says the ontology is in use in a given workspace
- **THEN** the Architect notes it and writes the build-then-check instruction into the Builder's task for that workspace, and nowhere else

#### Scenario: The Architect is working somewhere else
- **WHEN** the Architect works in a workspace where the user has not said the ontology is in use
- **THEN** the mechanism does not apply and the Ontology Manager is not used

### Requirement: The Builder implements the one task it is handed

The Builder SHALL implement only the implementation task it receives, and it SHALL not redesign or redefine the architecture while doing so. When the build is finished, the Builder SHALL not change any file to force a pass, and SHALL include in its plain implementation report what actually changed. Where the ontology is in use, the Builder SHALL instruct the Ontology Manager to check the built work against the ontology, and SHALL not write its final report until that check has passed. There is no validation tool: the Ontology Manager performs the check.

#### Scenario: Implementation completes
- **WHEN** the Builder finishes the task
- **THEN** it writes a plain implementation report of what actually changed, and where the ontology is in use it records the Ontology Manager's result

#### Scenario: The ontology check has not passed
- **WHEN** the Builder is ready to write its final report and the Ontology Manager has not yet passed
- **THEN** it does not write the report — it resolves the disagreement, or escalates to the user

### Requirement: The Tester checks finished work independently

The Tester SHALL run in a separate agent session from the one that built the work, and it SHALL check the finished result against the plain testing task the Architect wrote. The Tester SHALL not perform the ontology check; the Ontology Manager's result in the implementation report is information, not the Tester's instrument.

#### Scenario: Testing completes
- **WHEN** the Tester finishes checking
- **THEN** it writes a plain testing report saying whether the result actually works

### Requirement: The files are the memory of the system

Architecture, the ontology, tasks, reports, and validation results SHALL live in files rather than in conversation, so the system can be closed, restarted, changed across models, or hit a context limit and still read its state back from the files.

#### Scenario: A fresh session starts later
- **WHEN** a new session opens after the conversation was closed
- **THEN** it reads the architecture, the ontology, the task registry, and the reports from files instead of relying on anyone's memory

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

### Requirement: An agent owns its mental model and is not allowed to read it

An agent SHALL own its mental model — it lives in that agent's own workspace — and ownership SHALL mean location, not access. The owning agent SHALL NOT access its own mental model, because loading a whole mental model into its own context overloads it and degrades its work.

Every agent therefore obtains decisions through the **Decision agent**, which accesses other agents' mental models on their behalf, does the thinking with the model, and hands the decision back to the agent that asked. The Decision agent has no mental model of its own, so consulting other agents' models does not violate this rule.

The three judges have no mental model of their own either, and they check work **against** the mental model: each answers one yes/no question with the model as its stated basis.

**Exactly two kinds of agent ever access a mental model: the Decision agent, which reads one to decide, and the three judges, which read one to check.** No other agent accesses a mental model, and the owning agent never accesses its own. This list is closed — there is no third reader and no exception for reading "only a little" or "only once".

#### Scenario: An agent needs a decision its mental model can settle
- **WHEN** an agent needs a decision
- **THEN** it asks the Decision agent, which consults the mental model and returns the decision — the agent does not open its own model

#### Scenario: Someone asks an agent to read its own model
- **WHEN** an agent is asked to consult the mental model it owns
- **THEN** it declines and routes the request through the Decision agent instead

#### Scenario: The Decision agent consults a mental model
- **WHEN** the Decision agent reads another agent's mental model
- **THEN** it does so on that agent's behalf and owns none of what it reads, so it breaks no rule by having no model of its own

#### Scenario: An agent that is neither the Decision agent nor a judge asks to read a mental model
- **WHEN** any other agent asks to open a mental model, its own or another agent's
- **THEN** it is refused, because the Decision agent and the three judges are the only two kinds of agent that access a mental model

#### Scenario: A judge checks work against a mental model
- **WHEN** a judge is given work to check and the relevant mental model as its stated basis
- **THEN** it reads the model to check the work, which is permitted because a judge is one of the two permitted readers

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

### Requirement: Every agent in the agentic frameworks can run shell commands

**Which agents this covers — the owner's ruling, 2026-09-28.** "The agentic frameworks" means the owner's own agents, and the list is closed and named: **cbr-subagent, decision-subagent, documentation-agent, judge-cognitive-content, judge-domain-relevance, judge-traceability, mental-model-agent, ontology-manager, openspec-architect, software-assurance-agent, video-editing-agent.**

**Not the owner's agents, and outside this requirement entirely:** `tester-edit-agent` and `tester-readonly-agent` are **verification dummies** — fixtures used to prove the framework can gate edit-capable and read-only agents. `round2-noperm-agent` is a **deny-by-default dummy**. `alpha-mini` belongs to a **separate workspace** and is not part of the agentic frameworks. **Their permission blocks are test fixtures, not architecture, and `bash: deny` on either tester is correct and must not be "fixed."** The earlier reading of this requirement as a contradiction with `tester-readonly-agent` was wrong: the tester is not an agent this requirement speaks about.

Every agent definition in the agentic frameworks SHALL grant `bash` in its permission block, because an agent that cannot run a shell command cannot verify its own work, cannot compare a file against its mirror, and cannot read the evidence behind a report it is being handed. Denying `bash` does not make an agent safer — it makes it dependent on someone else running every command it needs, and it is the agent itself that ends up unable to answer for itself. **The owner's ruling, 2026-09-28:** all agents in the agentic frameworks must have `bash` allowed to work.

Restriction is expressed through the other tools, not through `bash`: `write` and `edit` stay scoped to the agent's own workspace, and an agent that has no business delegating has `task` denied. A `bash: deny` on a real agent is a defect, not a hardening.

#### Scenario: An agent definition is written or reviewed
- **WHEN** an agent definition in the agentic frameworks is created, changed, or reviewed
- **THEN** its permission block grants `bash`, and any restriction on what the agent may change is expressed by scoping `write` and `edit` to its own workspace

#### Scenario: An agent needs to check its own work
- **WHEN** an agent is asked to verify a file, compare a mirror, or gather the evidence for a claim it is making
- **THEN** it can run the commands itself, instead of the check being pushed onto another agent

### Requirement: The Decision agent's machinery belongs to the Decision agent's workspace

An agent's machinery — its tools, plugins and gates — SHALL live in that agent's own workspace, and the agent SHALL use it in any workspace it works in. Machinery SHALL NOT be shared infrastructure belonging to no agent, and it SHALL NOT be left inside another agent's workspace where that agent's own work would depend on it.

The Decision agent's gate machinery is the Decision agent's own, used in any workspace it works in. Machinery that only operates for one particular agent's session is wrong: it makes every other agent's work depend on that agent.

#### Scenario: The Decision agent works in another workspace
- **WHEN** the Decision agent runs in a workspace that is not its own
- **THEN** its own gate machinery still operates, because it is the Decision agent's and it is not tied to one workspace or one session

#### Scenario: Machinery is found in the wrong workspace
- **WHEN** a piece of machinery is found inside another agent's workspace, gating only that agent's sessions
- **THEN** it is a defect: it belongs to the agent that uses it, and the single-agent restriction goes

---

## Amendment, 2026-09-29 — plan v9 is now the plan of record

**`/home/lordwhitefire/Downloads/agentic-framework-plan-v9.md` supersedes the v8 account.** The full shape lives in the `agent-workspace` spec. Three things change here, and nothing above is weakened.

### 1. The Decision agent reads two mental models, and the workspace's wins

The rule above — exactly two kinds of agent ever access a mental model, the Decision agent and the three judges, nobody else, and never the owning agent — is **unchanged and still closed.**

What v9 adds is what the Decision agent reads *when it is consulted*: the mental model of the **agent asking**, and the mental model of the **workspace it is operating in**, when that workspace has one of its own.

**Where the two disagree, the workspace's model takes precedence.** The workspace defines how things are done there, so its model wins over the agent's general thinking. The asking agent's model is still read — it is the baseline expert judgment.

Worked example: the video editing agent working inside Shorts Studio. Shorts Studio is a workspace with a mental model of its own. Both models are read, and Shorts Studio's wins any disagreement.

#### Scenario: The two models disagree
- **WHEN** the Decision agent is consulted by an agent, inside a workspace that has a mental model of its own, and the two models point different ways
- **THEN** it decides by the workspace's model, because the workspace defines how things are done there, and it says which one won

#### Scenario: The workspace has no mental model
- **WHEN** the Decision agent is consulted inside a workspace that has none
- **THEN** it reads only the asking agent's model, and the rule is otherwise unchanged

### 2. The mirror is a whole workspace, not only a copy of the agent file

The requirement above — a byte-identical mirror of the agent file — **still holds and is not weakened.** What v9 adds is the scale. Each agent's mirror in `agentic-frameworks/` holds the **whole workspace**: the engine, the instructions, the mental model where the agent has one, and the data. That is what makes the framework self-contained and pushable to GitHub carrying everything the agent needs.

Every mirror SHALL also carry a **README** good enough that someone who has never seen this project can install the agent's engine and make it live from the mirror alone. See `agent-workspace`.

### 3. Methodology and mental model never come from the same source

An agent's **methodology** is how it does its procedural work — the format it writes in, the steps it follows. Its **mental model** is expert judgment, built from a separate knowledge base about the domain the agent actually has to reason about. The two are different things and **SHALL never be built from the same source.** A mental model built from the system's own documentation of its own tooling is a manual, not a mental model, and it is wrong at the root.

**This bears directly on the Architect.** Its methodology is **OpenSpec** — that is how it writes proposals and specs. Its mental model is built from real architecture and system-design material, and **never from OpenSpec's own documentation**, which teaches spec-writing and not judgment. Any earlier note in this file recording the Architect's mental model as simply "to build" is incomplete on this point and is corrected here.

**Also recorded here, because it is a ruling and not a detail:** skills and commands depend on what an agent actually has. No agent is required to carry commands, or any number of them, in order to conform. See `agent-workspace`.

---

## Amendment, 2026-09-30 — plan v10 is now the plan of record

**`/home/lordwhitefire/Downloads/agentic-framework-plan-v10.md` supersedes the v9 account.** The full shape lives in the `agent-workspace` spec, which now carries v10. The v9 amendment above still holds in its two points that v10 keeps, and is replaced on the mirror point. Nothing above is weakened.

### 1. The Decision agent reads two mental models, and the workspace's wins — unchanged

The rule that exactly two kinds of agent ever access a mental model — the Decision agent and the three judges, nobody else, and never the owning agent — is **unchanged and still closed** (v10 §4, lines 149–158). The Decision agent reads the mental model of the agent asking, plus the mental model of the workspace it is operating in when that workspace has one, and **the workspace's model takes precedence** on disagreement (lines 159–170). This is the same rule the v9 amendment recorded; v10 restates it without weakening it.

### 2. The mirror is a build kit, not a whole workspace copy — replaced

The v9 mirror-as-whole-workspace rule is **superseded.** Under v10 the mirror is a **build kit** that lets someone starting from nothing reconstruct every live piece of the agent (v10 §2, lines 35–43): a copy of the live global, a copy of the live engine, an empty data workspace with a README, and anything else a builder would need (here: the knowledge base). The mirror is **not byte-identical** to the live global, on purpose (lines 45–49) — compare the two by content and intent, never by diffing paths. The requirement above that demanded byte-identical mirrors is replaced by the build-kit-mirror requirement in this spec, and `agent-workspace` carries the concrete shape.

**The recorded gap survives:** the video framework's Decision agent still has no mirror — that was recorded in the 2026-09-27 amendment and remains correct, not a drift. Under the v10 build-kit rule the same tracked-gap accounting applies: the Decision agent's mirror is created with the rest of the build kits, tracked separately, and its absence is not to be reported as a defect.

### 3. Methodology and mental model never come from the same source — unchanged

An agent's **methodology** is how it does its procedural work; its **mental model** is expert judgment built from a separate knowledge base about the domain the agent reasons about. The two are different things and **SHALL never be built from the same source** (v10 §3, lines 122–127). v10 restates this unchanged, including the Architect worked example: its methodology is OpenSpec, and its mental model is never built from OpenSpec's own documentation.