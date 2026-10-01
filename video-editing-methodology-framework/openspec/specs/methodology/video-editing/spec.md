# Methodology / Video Editing Specification

## Purpose

Defines the video-editing methodology this repo implements: the shared vocabulary
(shot, beat, sequence), the ordered process lifecycle (probe → discover shots → plan →
assemble → validate → iterate) that no edit is finished without passing, the accepted
input contracts (raw, uncut footage handled inside the agent; pre-cut clips accepted),
and the runtime artifacts (edit plan, shot list, validation report) that make each edit
observable. The framework's enforced checks are mechanical only — they verify structure,
never craft; the one non-mechanical gate is the three judges' evaluation of whether the
work aligns with the framework's mental model, which must pass before a decision cycle
closes.

## Requirements

### Requirement: Framework accepts raw, uncut footage as input
The framework SHALL state that raw, uncut footage is an accepted input for the agent,
and SHALL handle raw-footage processing inside the same video-editing agent — there is
no separate upstream agent that pre-cuts footage before the framework sees it. The
agent itself discovers the shots from the raw footage before planning an edit.

#### Scenario: Raw footage is supplied
- **WHEN** an agent is given raw, uncut footage as input
- **THEN** the agent handles the full flow itself — probing the footage, discovering
  and labeling its shots, then planning the edit — without delegating shot-splitting
  to an upstream agent

#### Scenario: Pre-cut clips are supplied
- **WHEN** an agent is given already pre-cut clips
- **THEN** the agent may accept the provided shot structure when it is sufficient, and
  still discovers shots itself when the input lacks usable shot boundaries

### Requirement: Shot discovery precedes edit planning
The framework's ordered process SHALL include a shot-discovery stage that runs on raw
footage before the plan stage. The units the edit plan operates on SHALL be the
discovered shots (each with a time span and labels), not an assumed pre-existing shot
input.

#### Scenario: Edit starts from raw footage
- **WHEN** an agent starts an edit from raw footage
- **THEN** the process runs probe → discover shots → plan → assemble → validate →
  iterate, and the edit plan references discovered shots by their time spans

#### Scenario: Discovered shots are the planning unit
- **WHEN** the agent plans the edit
- **THEN** the plan is expressed over the shot list discovered in the discovery stage,
  and a shot that has no boundary/labels yet is discovered before it can be planned

### Requirement: Shot discovery uses the housed shot methodology
The framework SHALL derive the shot-discovery and shot-labeling mechanism from the
knowledge-base materials already stored for shot-boundary detection, shot
representation/cataloging, and shot definition/editorial semantics (the Gap 7, Gap 6,
and Gap 8 materials) — the framework SHALL NOT invent its own detection methodology or
require a specific tool. Discovery SHALL be treated as knowledge to reason with, not
as an enforced gate on what is a "correct" shot split.

#### Scenario: Agent discovers shots using the methodology
- **WHEN** the agent discovers shots from raw footage
- **THEN** it consults the knowledge-base materials on shot-boundary detection,
  shot representation, and shot definition to choose its approach, and records which
  material informed the discovery decisions

#### Scenario: Discovery methodology never gates
- **WHEN** the agent's discovered shot split differs from what a knowledge-base
  material suggests
- **THEN** the split is still accepted unless it violates a mechanical invariant;
  the materials guide the discovery, they do not enforce it

### Requirement: Shot list is a runtime artifact
The framework SHALL persist a shot list as a runtime artifact for every edit run on raw
footage — the discovered shots (time spans, labels) that fed the edit plan — alongside
the edit plan and validation report.

#### Scenario: Raw-footage edit leaves a shot list
- **WHEN** an agent finishes an edit that started from raw footage
- **THEN** the output is accompanied by an edit plan, a shot list (the discovered
  shots with their time spans and labels), and a validation report

#### Scenario: Shot labels are recorded
- **WHEN** the agent labels discovered shots (content, quality, editorial status)
- **THEN** the labels are recorded in the shot list artifact so later stages and
  reports can reference them

### Requirement: Workspaces declare their brain in a universal three-part format
The framework SHALL recognize one brain format: a brain comprises a mental model, an
ontology, and a knowledge base — three parts that may live in different folders of the
workspace, and a workspace may declare a subset of the three. A workspace SHALL declare
its brain in `.opencode/domain-brain.json` at its own root, with paths relative to that
workspace. The framework's own brain SHALL be declared the same way — a
`.opencode/domain-brain.json` at the framework root declaring the mental model,
ontology, and knowledge base under `methodology/intent/` — so no workspace, including
the framework itself, is special-cased.

#### Scenario: Framework declares its own brain
- **WHEN** the framework workspace is examined
- **THEN** its `.opencode/domain-brain.json` declares mental model, ontology, and
  knowledge base paths under `methodology/intent/`

#### Scenario: A consumer workspace declares a subset in different folders
- **WHEN** a consumer workspace has a mental model folder and a separate knowledge
  store, and no ontology
- **THEN** its declaration lists exactly the parts that exist, each at its own path,
  relative to that workspace's root

### Requirement: Declared brain paths are hard-blocked from the video agent
The methodology SHALL enforce, at the tool boundary and in every lifecycle phase, that
the video editing agent cannot read or write any path a workspace's declaration names
as brain content. The block SHALL be dynamic — read from the current workspace's
`.opencode/domain-brain.json` — and SHALL never be implemented by hardcoding any
workspace's paths into the framework, including the framework's own intent brain. The
declaration file itself SHALL remain accessible to the video agent.

#### Scenario: Any declared brain path is refused
- **WHEN** the video editing agent attempts a read or a write that resolves into a
  declared brain path
- **THEN** the tool boundary refuses it in every phase, independent of decision
  approval

#### Scenario: Workspace without a declaration is unblocked
- **WHEN** a workspace has no `.opencode/domain-brain.json`
- **THEN** no paths are blocked for the video agent, and brain content is reachable
  only through the decision sub-agent (which uses the framework brain)

### Requirement: Brain discovery runs at workspace entry
The methodology SHALL include a T0 discovery step: when the video editing agent enters
a workspace, that workspace SHALL be scouted for brain material — the three parts, in
any folder, declared or undeclared. If brain material is found, the declaration SHALL
be written at the workspace root before edit work proceeds, and the discovery and
declaration write SHALL be permitted before any decision cycle exists. If no brain
material is found, no declaration SHALL be written.

#### Scenario: Entry with an undeclared brain produces a declaration
- **WHEN** the agent enters a workspace that has brain material but no declaration
- **THEN** the brain is scouted, the declaration data is returned, and
  `.opencode/domain-brain.json` is written before the edit lifecycle proceeds

#### Scenario: Entry without a brain produces nothing
- **WHEN** the agent enters a workspace with no brain material
- **THEN** no declaration is written and the framework brain — consulted through the
  decision sub-agent — is the only brain

### Requirement: Decisions are governed by an enforced lifecycle
The framework SHALL govern every decision the agent makes about an edit with an
enforced lifecycle and SHALL NOT allow the agent to act on a decision that has not
been declared and approved. The lifecycle SHALL proceed: the agent declares a decision
(scope, goal, reason, and the mental-model/ontology material that informed it); a
pre-decision permission check evaluates the declaration; if approved, the agent acts
within scope; after acting, the work is evaluated by the three judges against the
framework's mental model (using the decision record, the work log, and the work report);
and the cycle closes only after evaluation has passed — all three judges agree, or the
user ruled on a judge disagreement. The deterministic comparison check (actual work vs
declared scope) is a mechanical conformance aid; it does not evaluate the work and does
not close the lifecycle. This mechanism SHALL be enforced at the tool boundary, not by
trusting the agent's self-report. A declaration is the intended objective: the
DECLARATION states what the agent intends to accomplish, and the SCOPE is the
boundary derived from it, specified mechanically for the gate as a
`{tool, args_includes[]}` array. A declaration is NOT a prediction of every
action; discovery is legal as long as it remains inside the approved scope.

#### Scenario: Discovery inside the approved scope is not a violation
- **WHEN** while acting under an approved decision the agent discovers work
  relevant to the objective that the declaration did not enumerate, but the
  discovery stays inside the approved scope
- **THEN** the work is legal — the agent may proceed with it under the same
  decision, logging it in the work log, without declaring a new decision

#### Scenario: An undeclared action is refused
- **WHEN** the agent attempts to act on the edit without an open, approved decision
- **THEN** the tool boundary refuses the action before it executes, and the agent must
  declare a decision and get it approved before the action is permitted

#### Scenario: An approved decision is acted within scope
- **WHEN** the agent holds an approved decision and acts within its declared scope
- **THEN** the action executes, is recorded in the work log, is checked by the
  mechanical conformance aid, and is eligible for the judges' evaluation against the
  mental model

#### Scenario: Work outside the declared scope fails comparison
- **WHEN** the actual work log records actions outside the approved decision's scope,
  even if those actions were individually good
- **THEN** the mechanical conformance check flags the out-of-scope work and it is not
  silently accepted — it routes to a new decision cycle or is raised to the user; the
  flag does not evaluate the work and does not close the cycle

### Requirement: Decision enforcement is mechanical, never craft
The deterministic decision-governance mechanism SHALL check structure only — that a
decision was declared, complete, and legally placed — and SHALL NOT judge whether the
edit or the decision is good, right, or stylistically appropriate. The deterministic
comparison check SHALL only flag work that falls outside the declared scope (a
mechanical matter; it does not evaluate the work). Evaluation of whether the work aligns
with the framework's mental model is the judges' step: the three judges evaluate that
alignment using the decision record, the work log, and the work report — a judgment of
alignment with the housed intent, not a deterministic check and not craft scoring. No
deterministic check SHALL score or reject a decision or its work on craft grounds.
The state machine is process, never judgment — it answers where the agent is in
the decision and what is allowed next; it never decides whether an edit is good.

#### Scenario: Structurally valid but unconventional decision passes
- **WHEN** the agent declares a decision that is complete, cites real brain material,
  is within the process, and its work matches the declared scope — even if the edit is
  stylistically unconventional
- **THEN** the mechanism passes the decision; no check comments on style

#### Scenario: Incomplete declaration is rejected
- **WHEN** the agent declares a decision missing a required field (for example the
  rationale or the informed-by citations)
- **THEN** the pre-decision permission check rejects the declaration with the missing
  field named, and the agent returns to the declaring state

### Requirement: Decision record is a runtime artifact
The decision record SHALL be a kind-2 runtime artifact persisted alongside the edit
plan and validation report. It SHALL contain, at minimum: a unique decision ID; the
declared scope; the goal; the stated reason; the mental-model patterns / ontology
concepts that informed the decision; the lifecycle state transitions with timestamps
and verdicts; and, when a judge disagreement or comparison failure occurred, the judge
verdicts and the user's decision.

#### Scenario: Finished edit leaves a decision trail
- **WHEN** an agent finishes an edit
- **THEN** the output is accompanied by the edit plan, the validation report, and the
  decision records — one per decision cycle — each showing its scope, goal, reason,
  informed-by citations, and state history

### Requirement: Work log is a runtime artifact
The framework SHALL persist a work log as a kind-2 runtime artifact: for every tool
call made while acting, the decision ID it was tagged with, the tool and arguments
invoked, the timestamp, and the outcome. The work log SHALL be the machine-recorded
evidence the comparison check and the judges use; it SHALL NOT be the agent's written
account of what it did.

#### Scenario: Tool calls are recorded against decisions
- **WHEN** the agent acts under an approved decision
- **THEN** each permitted tool call is tagged with that decision's ID and recorded in
  the work log with its arguments, timestamp, and outcome, in order

#### Scenario: The work log is the evidence
- **WHEN** the mechanical conformance check or the judges evaluate a decision
- **THEN** they use the recorded work log — not the agent's narrative of what it did;
  the conformance check compares it against the declared scope, and the judges use it
  alongside the decision record and work report to evaluate alignment with the mental
  model

### Requirement: Tool calls require an approved decision tag
A tool call that changes the edit SHALL be valid only if it carries an open, approved
decision ID that covers it (invariant family I6+). A call without such a tag, or with
a tag whose decision is not open or approved, SHALL be refused at the tool boundary
before execution — regardless of how the agent justifies it. Actions inside the
approved scope are LOGGED, not declared; a new decision is for a meaningful
change of intent (see the scope-change requirement), never per keystroke or per
ordinary work item.

#### Scenario: Untagged call is refused
- **WHEN** the agent invokes an edit tool without a decision tag
- **THEN** the tool refuses the call and reports that an approved decision is required

#### Scenario: Stale or closed decision tag is refused
- **WHEN** the agent invokes an edit tool tagged with a decision that is not open and
  approved (for example already closed, or rejected)
- **THEN** the tool refuses the call and the agent must open a new decision cycle

### Requirement: Scope change is a recorded, approved amendment, not a failure
Editing is exploratory — discovering work that serves the objective but falls
outside the current scope mid-acting is NOT treated as failure and is NOT an
automatic violation. The agent SHALL record the change in the work log, then
amend the scope through the `decide_amend` governance tool: a re-declaration of
the adjusted scope (words plus the mechanical `scope_spec`) re-checked by the
same PDP shape (decision_id matches, non-empty), with a reason; the phase stays
`acting` (no new Phase value). The conformance check then evaluates the work
against the LATEST approved scope — the original or the most recent amendment.
An amendment not approved this way remains out of scope.

#### Scenario: Discovered work beyond scope is amended and continued
- **WHEN** mid-acting the agent discovers work outside the current scope that
  serves the objective
- **THEN** it records the change in the work log, calls decide_amend (amended
  scope + scope_spec + reason), the amendment passes the PDP shape check, and
  the agent continues under the same acting decision; the amended scope is not
  flagged as a violation

#### Scenario: An unapproved scope expansion stays out of scope
- **WHEN** the agent takes work beyond the scope without an approved amendment
- **THEN** the work is out of scope: the conformance check flags it and it is not
  silently accepted — it routes to a new decision cycle or is raised to the user

### Requirement: Comparison check is deterministic and informational
The framework SHALL provide a deterministic comparison check (same shape as I1–I5):
the work log's actual scope vs the decision record's declared scope. A mismatch —
actions outside the declared scope, or declared actions not reflected in the work log
— SHALL yield a FAIL verdict naming the mismatch. The check is a mechanical conformance
aid only: it does NOT evaluate the work, is NOT a substitute for the three judges, and
its PASS/FAIL neither opens nor closes a cycle. A FAIL flags extra work that is not
silently accepted — it routes to a new decision cycle or is raised to the user. The
check SHALL never judge the quality of the work, only its correspondence to the
declared decision.

#### Scenario: In-scope work passes comparison
- **WHEN** the work log's recorded actions are within the decision's declared scope and
  the declared actions are present in the work log
- **THEN** the comparison check reports PASS on the mechanical correspondence and the
  work is eligible for the judges' mental-model evaluation

#### Scenario: Out-of-scope work fails comparison
- **WHEN** the work log contains an action outside the declared scope
- **THEN** the comparison check reports FAIL, names the out-of-scope action, and the
  extra work is not accepted — it routes to a new decision cycle; the FAIL neither
  evaluates the work nor closes the cycle

### Requirement: Judges evaluate the work against the mental model and disagreements are raised to the user
The framework SHALL require the decision sub-agent to have navigated the brain for the
craft judgment of a decision (the workspace's declared domain brain first, the
framework brain as fallback). When completing a decision, the framework SHALL require
all three judges to evaluate the work against the mental model that governs the
decision — the workspace's declared domain brain when one is declared (the domain
mental model is the authority), the framework's mental model otherwise — whether the
edit aligns with how that mental model says editing should be done — using the decision
record, the work log, and the work report. All three SHALL agree for the evaluation to
pass and the cycle to reach CLOSED; the user is called to rule ONLY when the judges do
not all agree, and the user's ruling passes evaluation so the cycle may close. A
deterministic comparison FAIL is a separate mechanical matter — extra work beyond the
declared scope is not silently accepted and routes to a new decision cycle or is raised
to the user — and is not the work evaluation. The framework SHALL also record
engineering guidance for keeping the judging step itself trustworthy (independent,
adversarial, non-self-rated evaluation), citing the judge-reliability materials, and
SHALL NOT treat a judge's verdict as infallible. Each judge SHALL record the evidence
it used (the decision record, the work log, the work report, and the actual edit — a
citation) and the mental-model basis of its verdict; these verdict records are part of
the decision record. The mental model is the refinable source of editing judgment — it
is never a gate and never a hardcoded rulebook; when judgment is missing or wrong, the
response is to refine the mental model (see the failure-observation requirement), not
to encode more rules.

#### Scenario: All judges agree — evaluation passes and the decision closes
- **WHEN** all three judges agree that the work aligns with the mental model that
  governs the decision (the declared domain brain when present, the framework brain
  otherwise)
- **THEN** the evaluation passes, the decision reaches CLOSED, and a new decision cycle
  may open

#### Scenario: Judges disagree — user decides
- **WHEN** the judges do not all agree on a decision
- **THEN** the agent stops and raises the matter to the user, records the judge
  verdicts and the user's ruling in the decision record, and proceeds only per the
  user's ruling; the user's ruling passes evaluation and lets the cycle close

### Requirement: Failure observations feed mental-model refinement, not new guardrails
When observations show the mental model to be wrong — repeated user rulings
overturning the judges, or a real-world result exposing a wrong pattern — the
framework SHALL route the observation through the recorded feedback path
(analysis, then a proposed refinement to the mental model via the mental-model
agent, per the working procedure
`openspec/working-procedures/mental-model-refinement.md`). The response SHALL be
refinement of the mental model, NOT the addition of another guardrail or
hardcoded rule.

#### Scenario: Repeated user overturns trigger a refinement proposal
- **WHEN** the user keeps ruling against the judges on the same class of decision
- **THEN** the observation is recorded and routed to analysis and a proposed
  mental-model refinement, not to a new enforced rule

### Requirement: Mechanical conformance never means a good edit
The framework distinguishes "did the agent do what it said" from "was what it
did a good edit". Correspondence to scope is checkable mechanically and builds a
confidence ladder — the work is properly scoped; the work matches the declared
intention; the work is supported by the mental model; the judges found it
consistent with the mental model — but the framework NEVER claims "objectively a
good edit". No mechanical check produces or implies an aesthetic or quality
verdict.

#### Scenario: In-scope, mechanically-PASS work is still not declared good
- **WHEN** work passes the mechanical conformance check and the edit is assembled
- **THEN** the framework records it as properly scoped and conformant — never as
  "objectively a good edit"

### Requirement: Decision-governance construction material is cited as framework material
The framework SHALL cite the decision-governance mechanism's construction material
from the stored knowledge-base materials (provenance, policy checkpoints, conformance
checking, state persistence, judge reliability) in the same style `skeleton.md` cites
its construction material — directly, as framework-layer sources — and SHALL NOT add
these materials to `methodology/intent/mental-model/` as reasoning patterns.

#### Scenario: Framework docs cite the enforcement material
- **WHEN** a reader examines the framework's Rules / Process / Artifacts / Validation
  parts that gained the decision-governance mechanism
- **THEN** each part names the stored knowledge-base material(s) that shaped it, in the
  skeleton.md construction-material style, and none of those materials appear in the
  mental model as new patterns