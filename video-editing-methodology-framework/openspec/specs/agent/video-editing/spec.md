# Agent / Video Editing Specification

## Purpose

Describes the video-editing agent: the opencode agent that runs the framework's
methodology — probing media, discovering shots, planning edits while delegating all
craft judgment to the decision sub-agent (which navigates the declared domain brain
first and the framework brain as fallback), assembling with the repo's own
tools (probe, edit, validate), and persisting the runtime artifacts with the trace of
which brain elements informed each decision. He never delegates to upstream or external
consumer tooling, and only a mechanical invariant from `tools/validate` can stop an
edit.

## Requirements

### Requirement: Agent performs shot discovery on raw footage before planning
The agent SHALL, when given raw, uncut footage, discover and label individual shots
from that footage before planning the edit — using his own in-repo tooling and the
framework's housed shot methodology, not a separate upstream agent or external consumer
tooling.

#### Scenario: Raw footage arrives
- **WHEN** the agent receives raw, uncut footage
- **THEN** he probes the footage, discovers shot boundaries and labels the resulting
  shots, and only then plans the edit over the discovered shot list

#### Scenario: Shot discovery stays in-repo
- **WHEN** the agent discovers shots
- **THEN** he uses the framework's own tools and the knowledge-base shot methodology,
  and does not delegate shot-splitting to an upstream service or consumer

### Requirement: Agent records discovery decisions against the brain
The agent SHALL, when discovering and labeling shots, record in the edit plan or shot
list which brain element informed each discovery/labeling decision, matching the
framework's artifact discipline. The brain elements SHALL come from the decision
sub-agent's decision document — the agent SHALL NOT navigate the brain itself, because
its access to declared brain paths is hard-blocked at the tool boundary, and it SHALL
NOT invent citations.

#### Scenario: Discovery decision is traceable
- **WHEN** the agent chooses a shot-detection approach or assigns shot labels
- **THEN** the shot list or edit plan records the knowledge-base material or map
  concept that informed that decision, as cited by the decision sub-agent

### Requirement: Agent is hard-blocked from declared brain access
The agent SHALL NOT read or write anything inside the paths a workspace's
`.opencode/domain-brain.json` declares (mental model, ontology, knowledge base). The
block SHALL be enforced at the tool boundary — read-capable and write-capable tool
calls whose arguments resolve into a declared brain path SHALL be refused, in every
lifecycle phase, even when an approved decision tag is present. The declaration file
itself (`.opencode/domain-brain.json`) SHALL remain readable and writable by the agent
in any phase. No workspace's brain paths SHALL be hardcoded in the framework: the
block is dynamic, read from the current workspace's declaration.

#### Scenario: Reading a declared brain path is refused
- **WHEN** the agent attempts to read any file under a declared brain path (for
  example `methodology/intent/**` in the framework workspace)
- **THEN** the tool boundary refuses the call before it executes, regardless of the
  lifecycle phase or an approved decision tag

#### Scenario: Writing into a declared brain is refused
- **WHEN** the agent attempts to write or edit any file under a declared brain path
- **THEN** the tool boundary refuses the call before it executes

#### Scenario: The declaration file stays accessible
- **WHEN** the agent reads or writes `.opencode/domain-brain.json`
- **THEN** the call is permitted in any phase — the declaration file is the tool's
  connection point, not brain content

### Requirement: Agent performs T0 brain discovery and writes the declaration
On entering a workspace, before any edit work, the agent SHALL determine whether the
workspace has a brain by consulting the decision sub-agent with a scout dispatch. When
the decider reports brain material, the agent SHALL write the returned declaration data
to `.opencode/domain-brain.json` at the workspace root; this write SHALL be permitted
before any decision cycle exists. When the decider reports no brain, the agent SHALL
write nothing and proceed with the decider consulting the framework brain only.

#### Scenario: Workspace brain is discovered and declared
- **WHEN** the agent enters a workspace that contains undeclared brain material
- **THEN** the decider scouts the workspace and returns the declaration data, and the
  agent writes `.opencode/domain-brain.json` before proceeding with the edit lifecycle

#### Scenario: No brain — no declaration
- **WHEN** the agent enters a workspace with no brain material
- **THEN** no declaration is written, and craft questions are answered from the
  framework brain through the decider

### Requirement: Agent spawns the decision sub-agent
The agent SHALL know how to spawn the decision sub-agent in any workspace, and SHALL
consult it for every craft question — before declaring a decision and again at Plan.
The agent SHALL delegate the observation and one question, receive the decision
document, and use its cited brain elements as the declaration's `informed_by`. The
agent SHALL NOT derive craft judgment itself; it executes the returned decision within
the approved scope and, if it disagrees, raises the disagreement to the user instead of
overriding it.

#### Scenario: Craft judgment is always delegated
- **WHEN** the agent is about to make a craft decision (before declaring, or at Plan)
- **THEN** it spawns the decision sub-agent, sends the observation and the question,
  receives the decision document, and uses its cited brain elements for `informed_by`
  and the plan

### Requirement: Agent accepts pre-cut clips without forced re-discovery
The agent SHALL accept already pre-cut clips as input without being forced to
re-discover their boundaries when the provided structure is usable, while remaining
able to discover shots himself when the input is raw or lacks usable boundaries.

#### Scenario: Pre-cut input is accepted
- **WHEN** the agent receives pre-cut clips with usable boundaries
- **THEN** he plans directly over the provided shot structure, and does not force a
  re-discovery pass

#### Scenario: Raw or un-bounded input triggers discovery
- **WHEN** the agent receives raw footage or clips without usable boundaries
- **THEN** he runs the shot-discovery stage before planning

### Requirement: Agent declares decisions before acting
The agent SHALL declare a decision — scope, goal, reason, and the mental-model
patterns / ontology concepts that informed it — before performing any action that
changes the edit, and SHALL NOT act until the declaration is approved. The agent SHALL
write the declaration into its decision record before executing.

#### Scenario: Agent declares before editing
- **WHEN** the agent intends to perform an edit operation
- **THEN** it first writes a decision record (scope, goal, reason, informed-by) and
  only proceeds to act once the pre-decision check approves it

#### Scenario: Agent delegates before declaring
- **WHEN** the agent prepares a decision declaration
- **THEN** it spawns the decision sub-agent with the observation and the question, and
  records in the decision record the brain elements the returned decision document
  cites — the agent does not open the brain itself

### Requirement: Agent stays within approved decision scope
The agent SHALL, while acting under an approved decision, make only the tool calls that
decision covers and SHALL NOT exceed the declared scope — even with a good idea — while
the decision is open. Inside the approved scope the agent SHALL proceed on discovery
without declaring a new decision; actions performed inside the approved scope are logged
in the work log, not declared. If, mid-acting, it discovers work that serves the
objective but lies BEYOND the current scope, it SHALL NOT drift and SHALL NOT silently
close the decision; it SHALL record the change in the work log, then amend the scope via
the `decide_amend` governance tool — amended scope (words) plus scope_spec and reason,
re-approved by the same PDP shape check, with the phase staying acting — and continue
under the same decision. The conformance check evaluates the work against the latest
approved scope. An un-amended scope break still routes back as out-of-scope work.

#### Scenario: Agent asks for a wider scope rather than drift
- **WHEN** the agent, mid-execution, sees that the right edit needs actions outside its
  approved decision's scope
- **THEN** it records the change in the work log, amends the scope via `decide_amend`
  (amended scope + scope_spec + reason), the amendment is re-approved by the same PDP
  shape check, and it continues under the same decision

#### Scenario: Untagged behavior is corrected by the boundary
- **WHEN** the agent attempts a tool call not tagged with an open, approved decision
- **THEN** the tool boundary refuses it and the agent must establish an approved
  decision before the call is permitted

### Requirement: Agent writes decision records and work logs
The agent SHALL maintain, for every decision cycle, a decision record (scope, goal,
reason, informed-by, state history with timestamps and verdicts) and SHALL ensure every
permitted tool call it makes is recorded in the work log with its decision tag,
arguments, timestamp, and outcome. The agent SHALL log ordinary actions performed
inside the approved scope in the work log WITHOUT declaring each one as a new decision;
it SHALL declare a new decision only for a meaningful change of intent, never per
keystroke or per routine tool call. The agent SHALL persist these artifacts alongside
the edit plan and validation report.

#### Scenario: Run leaves a complete trail
- **WHEN** the agent finishes an edit
- **THEN** the edit plan, validation report, decision records, and work log are all
  persisted with the output, and the work log shows each recorded tool call against the
  decision that covered it

### Requirement: Agent submits work to the judges and accepts the verdict
When the agent completes the actions of an approved decision, it SHALL submit the
decision record, the work log, and the work report to the three judges, who evaluate
the work against the framework's mental model — whether the edit aligns with how the
framework says editing should be done. The agent SHALL treat the decision as CLOSED
only after the evaluation has passed: all three judges agree, or the user ruled on a
judge disagreement. The agent SHALL NOT continue editing as if a decision were approved
when its evaluation has not passed. For each verdict, the judges SHALL record the
evidence they used — the decision record, the work log, the work report, or the actual
edit, with a citation — and the mental-model basis for the verdict.

#### Scenario: Agent stops while judges disagree
- **WHEN** the judges do not all agree on the agent's completed decision
- **THEN** the agent stops and does not proceed as if approved

### Requirement: Agent raises disagreements and failures to the user
When the three judges do not all agree, the agent SHALL stop and raise the matter to
the user: it SHALL present what it declared, what actually happened in the work log,
and the judge verdicts, and SHALL wait for the user's ruling before continuing,
revising, or discarding. The user is called ONLY when the judges disagree; the user's
ruling passes evaluation so the cycle may close. The agent SHALL record the user's
decision in the decision record. A deterministic comparison FAIL is a separate
mechanical matter — extra work beyond the declared scope is never silently accepted; it
routes to a new decision cycle or is raised to the user. The agent SHALL NOT auto-resolve
judge disagreement itself.

#### Scenario: Judge disagreement escalates to the user
- **WHEN** the judging step does not reach agreement on a decision
- **THEN** the agent presents the declaration, the recorded work log, and the judge
  verdicts to the user, waits for the user's ruling, and records that ruling in the
  decision record before doing anything further; the user's ruling passes evaluation

#### Scenario: Comparison failure is not silently accepted
- **WHEN** the deterministic comparison check flags work that exceeds the declared
  scope
- **THEN** the agent does not keep the extra work silently; it raises the matter to the
  user or opens a new decision cycle that declares the additional work before it is
  accepted

### Requirement: Agent responds to the checkpoint-50 instruction
When the checkpoint-50 instruction arrives, the agent SHALL stop editing immediately,
perform the framework's existing checkpoint procedure — record where the edit stands,
what is complete, what remains, and split the remaining work into chunks — write the
checkpoint artifact to disk, and SHALL NOT continue working until the user decides
whether to continue with the next chunk. The checkpoint is a save-point, not the end
of the edit: after the user's decision, the agent resumes the current edit lifecycle
with the remaining chunk plan.

#### Scenario: Checkpoint fires mid-edit
- **WHEN** the checkpoint instruction arrives while the agent is working on an edit
- **THEN** it stops, writes the checkpoint artifact (state, done, remaining, chunks)
  per the framework's checkpoint procedure, and stops for the user's decision

#### Scenario: User says continue
- **WHEN** the user decides to continue after the checkpoint
- **THEN** the agent resumes work on the next chunk according to the remaining chunk
  plan in the checkpoint artifact

#### Scenario: User says stop
- **WHEN** the user decides not to continue after the checkpoint
- **THEN** the agent stops and leaves the checkpoint artifact as the record of the
  session's state

### Requirement: Agent reads a workspace's entry file if one exists
On entering a workspace, before probing media, declaring decisions, or consulting the
brain, the agent SHALL read that workspace's `ENTRY.md` if one exists — the entry file
holds the owner's own notes for the workspace, not an index of its mechanisms. When the
workspace has no entry file, the agent SHALL proceed with the framework's own
mechanisms and note the absence. The framework workspace has no entry file;
`methodology/manifest.md` is the framework's own document, not an entry file.

#### Scenario: Workspace has an entry file
- **WHEN** the agent enters a workspace that has an `ENTRY.md`
- **THEN** it reads it first and knows the owner's notes for that workspace before any other work

#### Scenario: Workspace has no entry file
- **WHEN** the agent enters a workspace with no `ENTRY.md`
- **THEN** it proceeds with the framework's own mechanisms and notes the entry file is absent

#### Scenario: The framework workspace
- **WHEN** the agent enters the framework workspace
- **THEN** it uses `methodology/manifest.md` as the framework's own document, and there is no entry file for the framework

### Requirement: Agent relies on the enforced workspace-brain check
The agent SHALL rely on the decision sub-agent's now-unconditional workspace-brain
check for its craft questions: it dispatches with the workspace context, and the
sub-agent consults the workspace's mental model first when present, the framework
mental model second. The agent SHALL record the returned `Domain consulted` evidence
in its declarations so `decide_validate` passes, and SHALL NOT re-derive the check
itself.

#### Scenario: Declaration carries the checked evidence
- **WHEN** the agent declares a decision
- **THEN** its `informed_by` and declaration record reflect the sub-agent's
  workspace-brain check — the workspace elements cited when present, or the
  "workspace absent — checked, none found" record when absent

#### Scenario: Agent does not skip the workspace brain
- **WHEN** the agent prepares a decision in a workspace that has a workspace-specific
  mental model
- **THEN** it does not answer from the framework brain alone — the dispatched
  sub-agent consults the workspace mental model first
