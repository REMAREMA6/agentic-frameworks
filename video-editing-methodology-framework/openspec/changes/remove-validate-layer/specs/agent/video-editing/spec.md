## RENAMED Requirements

- FROM: `### Requirement: Agent stays within approved decision scope`
  TO: `### Requirement: Agent stays within declared decision scope`

## MODIFIED Requirements

### Requirement: Agent is hard-blocked from declared brain access
The agent SHALL NOT read or write anything inside the paths a workspace's
`.opencode/domain-brain.json` declares (mental model, ontology, knowledge base). The
block SHALL be enforced at the tool boundary — read-capable and write-capable tool
calls whose arguments resolve into a declared brain path SHALL be refused, in every
lifecycle phase, even when a declared decision tag is present. The declaration file
itself (`.opencode/domain-brain.json`) SHALL remain readable and writable by the agent
in any phase. No workspace's brain paths SHALL be hardcoded in the framework: the
block is dynamic, read from the current workspace's declaration.

#### Scenario: Reading a declared brain path is refused
- **WHEN** the agent attempts to read any file under a declared brain path (for
  example `methodology/intent/**` in the framework workspace)
- **THEN** the tool boundary refuses the call before it executes, regardless of the
  lifecycle phase or a declared decision tag

#### Scenario: Writing into a declared brain is refused
- **WHEN** the agent attempts to write or edit any file under a declared brain path
- **THEN** the tool boundary refuses the call before it executes

#### Scenario: The declaration file stays accessible
- **WHEN** the agent reads or writes `.opencode/domain-brain.json`
- **THEN** the call is permitted in any phase — the declaration file is the tool's
  connection point, not brain content

### Requirement: Agent spawns the decision sub-agent
The agent SHALL know how to spawn the decision sub-agent in any workspace, and SHALL
consult it for every craft question and for the methodology ruling on the gathered
package — before declaring a decision and again at Plan. The agent SHALL hand over the
whole gathered package (observation, skill, procedures, materials, probing results)
and receive the decision document, and use its cited brain elements as the
declaration's `informed_by`. The agent SHALL NOT derive craft judgment or methodology
itself; it executes the returned decision within the declared scope and, if it
disagrees, raises the disagreement to the user instead of overriding it.

#### Scenario: Craft judgment is always delegated
- **WHEN** the agent is about to make a craft decision (before declaring, or at Plan)
- **THEN** it spawns the decision sub-agent, sends the observation and the question,
  receives the decision document, and uses its cited brain elements for `informed_by`
  and the plan

### Requirement: Agent declares decisions before acting
The agent SHALL declare a decision — scope, goal, reason, and the mental-model
patterns / ontology concepts that informed it — before performing any action that
changes the edit, and SHALL NOT act until the declaration is recorded: declaration
moves the cycle directly to acting, with no approval step. The agent SHALL write the
declaration into its decision record before executing.

#### Scenario: Agent declares before editing
- **WHEN** the agent intends to perform an edit operation
- **THEN** it first writes a decision record (scope, goal, reason, informed-by) and
  only proceeds to act once the declaration is recorded — there is no approval
  checkpoint

#### Scenario: Agent delegates before declaring
- **WHEN** the agent prepares a decision declaration
- **THEN** it spawns the decision sub-agent with the observation and the question, and
  records in the decision record the brain elements the returned decision document
  cites — the agent does not open the brain itself

### Requirement: Agent stays within declared decision scope
The agent SHALL, while acting under a declared decision, make only the tool calls that
decision covers and SHALL NOT exceed the declared scope — even with a good idea — while
the decision is open. Inside the declared scope the agent SHALL proceed on discovery
without declaring a new decision; actions performed inside the declared scope are logged
in the work log, not declared. If, mid-acting, it discovers work that serves the
objective but lies BEYOND the current scope, it SHALL NOT drift and SHALL NOT silently
close the decision; it SHALL record the change in the work log, then amend the scope via
the `decide_amend` governance tool — amended scope (words) plus scope_spec and reason,
re-checked by the same structural shape check, with the phase staying acting — and
continue under the same decision. The conformance check evaluates the work against the
latest declared scope. An un-amended scope break still routes back as out-of-scope work.

#### Scenario: Agent asks for a wider scope rather than drift
- **WHEN** the agent, mid-execution, sees that the right edit needs actions outside its
  declared decision's scope
- **THEN** it records the change in the work log, amends the scope via `decide_amend`
  (amended scope + scope_spec + reason), the amendment is re-checked by the same
  structural shape check, and it continues under the same decision

#### Scenario: Untagged behavior is corrected by the boundary
- **WHEN** the agent attempts a tool call not tagged with an open, declared decision
- **THEN** the tool boundary refuses it and the agent must establish a declared
  decision before the call is permitted

### Requirement: Agent writes decision records and work logs
The agent SHALL maintain, for every decision cycle, a decision record (scope, goal,
reason, informed-by, state history with timestamps and verdicts) and SHALL ensure every
permitted tool call it makes is recorded in the work log with its decision tag,
arguments, timestamp, and outcome. The agent SHALL log ordinary actions performed
inside the declared scope in the work log WITHOUT declaring each one as a new decision;
it SHALL declare a new decision only for a meaningful change of intent, never per
keystroke or per routine tool call. The agent SHALL persist these artifacts alongside
the edit plan and validation report.

#### Scenario: Run leaves a complete trail
- **WHEN** the agent finishes an edit
- **THEN** the edit plan, validation report, decision records, and work log are all
  persisted with the output, and the work log shows each recorded tool call against the
  decision that covered it

### Requirement: Agent submits work to the judges and accepts the verdict
When the agent completes the actions of a declared decision, it SHALL submit the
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

### Requirement: Agent relies on the enforced workspace-brain check
The agent SHALL rely on the decision sub-agent's now-unconditional workspace-brain
check for its craft questions: it dispatches with the workspace context, and the
sub-agent consults the workspace's mental model first when present, the framework
mental model second. The agent SHALL record the returned `Domain consulted` evidence
in its declarations so the judges can verify it after the work, and SHALL NOT
re-derive the check itself.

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

## ADDED Requirements

### Requirement: Agent performs two jobs — gather everything, then execute
The agent SHALL perform two distinct jobs per edit assignment and SHALL NOT merge them.
Job 1 (gather) SHALL come first and SHALL run without a decision cycle: probing the
media, shot discovery, the shot list, and the master plan (what/when/why, rank,
meme requirements) — using the framework's own tools and the decision sub-agent for
craft judgment. Job 2 (execute) SHALL run only after the decision sub-agent has ruled
the methodology on the gathered package: it applies those results to produce the
finished edit inside a declared decision cycle. When a scripted pipeline exists for the
work, it runs as the gathering procedure in job 1 — it SHALL NOT replace or skip job 1
and SHALL NOT change which job the execution belongs to.

#### Scenario: Probing is job one
- **WHEN** the agent begins work on an edit assignment
- **THEN** it first gathers the whole package: probes the media, discovers shots,
  builds the shot list and the master plan, and collects the skill, procedures, and
  materials — before any declared decision

#### Scenario: Pipelines are not skipped
- **WHEN** the agent has a scripted pipeline for the work (for example the production
  pipeline that stages the compilation inputs)
- **THEN** the pipeline runs as the gathering procedure in job 1 and does not replace
  or shorten job 1

#### Scenario: Execution is job two
- **WHEN** the gathered package is complete and the decision sub-agent has ruled the
  methodology
- **THEN** the agent executes the methodology under a declared decision cycle to
  produce the finished edit