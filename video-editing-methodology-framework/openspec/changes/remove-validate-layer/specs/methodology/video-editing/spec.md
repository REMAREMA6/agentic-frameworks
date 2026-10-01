## RENAMED Requirements

- FROM: `### Requirement: Tool calls require an approved decision tag`
  TO: `### Requirement: Tool calls require a declared decision tag`
- FROM: `### Requirement: Scope change is a recorded, approved amendment, not a failure`
  TO: `### Requirement: Scope change is a recorded amendment, not a failure`

## REMOVED Requirements

### Requirement: Decisions are governed by an enforced lifecycle
**Reason**: Replaced by "Decisions are governed by an enforced lifecycle with no approval step". The two scenario titles carrying the word "approved" cannot be renamed in place — OpenSpec's scenario-loss guard keeps every current scenario title verbatim under MODIFIED — so the block is removed and re-added under a new name, per the owner ruling 2026-09-25 (option B).
**Migration**: The new requirement `Decisions are governed by an enforced lifecycle with no approval step` replaces this one at the same position with the same four scenarios, two of which are renamed to drop the "approved" wording.

## MODIFIED Requirements

### Requirement: Decision enforcement is mechanical, never craft
The deterministic decision-governance mechanism SHALL check structure only — that a decision was declared, complete, and legally placed — and SHALL NOT judge whether the edit or the decision is good, right, or stylistically appropriate. The structure check SHALL run at declaration, not as a separate approval step: an incomplete declaration is refused at declare and the agent returns to the declaring state. The deterministic comparison check SHALL only flag work that falls outside the declared scope (a mechanical matter; it does not evaluate the work). Evaluation of whether the work aligns with the framework's mental model is the judges' step: the three judges evaluate that alignment using the decision record, the work log, and the work report — a judgment of alignment with the housed intent, not a deterministic check and not craft scoring. No deterministic check SHALL score or reject a decision or its work on craft grounds. The state machine is process, never judgment — it answers where the agent is in the decision and what is allowed next; it never decides whether an edit is good.

#### Scenario: Structurally valid but unconventional decision passes
- **WHEN** the agent declares a decision that is complete, cites real brain material, is within the process, and its work matches the declared scope — even if the edit is stylistically unconventional
- **THEN** the mechanism passes the decision; no check comments on style

#### Scenario: Incomplete declaration is rejected
- **WHEN** the agent declares a decision missing a required field (for example the rationale or the informed-by citations)
- **THEN** the declaration is refused at declare with the missing field named, and the agent returns to the declaring state

### Requirement: Tool calls require a declared decision tag
A tool call that changes the edit SHALL be valid only if it carries an open, declared decision ID that covers it (invariant family I6+). A call without such a tag, or with a tag whose decision is not open or declared, SHALL be refused at the tool boundary before execution — regardless of how the agent justifies it. There is no `approved` state to gate on: an open declared decision IS the authority to act. Actions inside the declared scope are LOGGED, not declared; a new decision is for a meaningful change of intent (see the scope-change requirement), never per keystroke or per ordinary work item.

#### Scenario: Untagged call is refused
- **WHEN** the agent invokes an edit tool without a decision tag
- **THEN** the tool refuses the call and reports that a declared decision is required

#### Scenario: Stale or closed decision tag is refused
- **WHEN** the agent invokes an edit tool tagged with a decision that is not open and declared (for example already closed)
- **THEN** the tool refuses the call and the agent must open a new decision cycle

### Requirement: Scope change is a recorded amendment, not a failure
Editing is exploratory — discovering work that serves the objective but falls outside the current scope mid-acting is NOT treated as failure and is NOT an automatic violation. The agent SHALL record the change in the work log, then amend the scope through the `decide_amend` governance tool: a re-declaration of the adjusted scope (words plus the mechanical `scope_spec`) re-checked by the same structural shape check (decision_id matches, non-empty), with a reason; the phase stays `acting` (no new Phase value). The conformance check then evaluates the work against the LATEST declared scope — the original or the most recent amendment. An amendment that fails the shape check remains out of scope.

#### Scenario: Discovered work beyond scope is amended and continued
- **WHEN** mid-acting the agent discovers work outside the current scope that serves the objective
- **THEN** it records the change in the work log, calls decide_amend (amended scope + scope_spec + reason), the amendment passes the structural shape check, and the agent continues under the same acting decision; the amended scope is not flagged as a violation

#### Scenario: An unapproved scope expansion stays out of scope
- **WHEN** the agent takes work beyond the scope without a recorded amendment that passes the structural shape check
- **THEN** the work is out of scope: the conformance check flags it and it is not silently accepted — it routes to a new decision cycle or is raised to the user

## ADDED Requirements

### Requirement: Decisions are governed by an enforced lifecycle with no approval step
The framework SHALL govern every decision the agent makes about an edit with an enforced lifecycle and SHALL NOT allow the agent to act on a decision that has not been declared. The lifecycle SHALL proceed: the agent gathers the whole package — probing the media, collecting the skill, procedures, and materials — then declares a decision (scope, goal, reason, and the mental-model/ontology material that informed it); the decision sub-agent decides the methodology from the whole package; then the agent acts within the declared scope; after acting, the work is evaluated by the three judges against the framework's mental model (using the decision record, the work log, and the work report); and the cycle closes only after evaluation has passed — all three judges agree, or the user ruled on a judge disagreement. There SHALL be NO pre-decision permission check and NO `approved` phase: declaration moves the cycle directly to acting, and acting moves it directly to the judges' evaluation. The deterministic comparison check (actual work vs declared scope) is a mechanical conformance aid; it does not evaluate the work and does not close the lifecycle. This mechanism SHALL be enforced at the tool boundary, not by trusting the agent's self-report. A declaration is the intended objective: the DECLARATION states what the agent intends to accomplish, and the SCOPE is the boundary derived from it, specified mechanically for the gate as a `{tool, args_includes[]}` array. A declaration is NOT a prediction of every action; discovery is legal as long as it remains inside the declared scope.

#### Scenario: Discovery inside the declared scope is not a violation
- **WHEN** while acting under a declared decision the agent discovers work relevant to the objective that the declaration did not enumerate, but the discovery stays inside the declared scope
- **THEN** the work is legal — the agent may proceed with it under the same decision, logging it in the work log, without declaring a new decision

#### Scenario: An undeclared action is refused
- **WHEN** the agent attempts to act on the edit without an open, declared decision
- **THEN** the tool boundary refuses the action before it executes, and the agent must declare a decision before the action is permitted

#### Scenario: A declared decision is acted within scope
- **WHEN** the agent holds a declared decision and acts within its declared scope
- **THEN** the action executes, is recorded in the work log, is checked by the mechanical conformance aid, and is eligible for the judges' evaluation against the mental model

#### Scenario: Work outside the declared scope fails comparison
- **WHEN** the actual work log records actions outside the declared decision's scope, even if those actions were individually good
- **THEN** the mechanical conformance check flags the out-of-scope work and it is not silently accepted — it routes to a new decision cycle or is raised to the user; the flag does not evaluate the work and does not close the cycle

### Requirement: Citation integrity is verified by the judges after the work
The framework SHALL NOT pre-validate the declaration's citations at the gate: the `informed_by` and `domain_consulted` fields are recorded from the decision sub-agent's returned decision document at declaration, and their integrity — that each cited element is real and was actually consulted — is verified by the three judges as part of the post-work traceability evaluation. A citation that cannot be traced SHALL fail the traceability judge and be raised to the user exactly like any other judge disagreement. The gate SHALL NOT reject a declaration on citation grounds before acting.

#### Scenario: Unresolvable citation is caught by the judge, not the gate
- **WHEN** a decision's record cites a brain element that does not exist or was not actually consulted
- **THEN** the declaration is still accepted at declare, the work proceeds, and the traceability judge fails the evaluation, raising the matter to the user

#### Scenario: Real citations pass post-work traceability
- **WHEN** a decision's record cites real, consulted brain elements from the decision document
- **THEN** the traceability judge passes that dimension of the evaluation