## ADDED Requirements

### Requirement: Agent escalates through research, lookup, then the owner
When the agent hits an error on a command (a failing tool call, render, or check),
it SHALL follow the owner-confirmed flow by failure count for that error:

1. **First time** the error appears → the agent researches it as it does today.
2. **Second time** the same error appears → the agent performs a **read-only
   lookup** in the **current workspace's** case bank itself (no sub-agent spawn):
   when a case matches at or above the lookup threshold, it SHALL reuse or adapt the
   stored fix (implicit adaptation — the case is given to the model to adapt, no
   rule engine), then verify the fix as the case's outcome prescribes; when no case
   matches, it SHALL research and solve as normal.
3. **Third time** the error is still failing → the agent SHALL **raise the matter to
   the owner** instead of continuing to retry.

The agent SHALL NOT write to any case bank — reads are direct and prompt-level
(read-only); writes happen only through the CBR agent.

#### Scenario: Stored fix is reused on the second occurrence
- **WHEN** the agent encounters the same error a second time and its own read-only
  lookup returns a matching case with a difference statement
- **THEN** the agent applies/adapts the stored fix, verifies it, and does not
  re-derive the whole fix from scratch

#### Scenario: No precedent — normal research on the second occurrence
- **WHEN** the agent encounters the same error a second time and the lookup reports
  no similar precedent
- **THEN** the agent proceeds with its existing error-handling behavior (research, no
  blind retries, dry-run first)

#### Scenario: Third occurrence raises to the owner
- **WHEN** the agent encounters the same error a third time without a verified solve
- **THEN** the agent stops retrying and raises the matter to the owner instead

### Requirement: Agent records solved errors as cases only after 3+ failures
After the agent has erred on an operation three or more times and then solved it
with a verified fix, the agent SHALL spawn the CBR agent to record the solved error
as a case in the **current workspace's** case bank, and SHALL run that recording as
a declared non-editing chore (chore track — the same judges, no mental model). When
the same error was solved within two failures, the agent SHALL NOT spawn the CBR
agent and no case SHALL be recorded. The agent SHALL NOT write case files itself, and
SHALL NOT record failures that were never solved.

#### Scenario: Hard-won solve is recorded
- **WHEN** an error took 3+ failures to solve and the fix is verified
- **THEN** the agent spawns the CBR agent inside a declared non-editing chore, the
  CBR agent writes the case file in the current workspace's `case-bank/`, and the
  chore is submitted to the three judges

#### Scenario: Easy solve is not recorded
- **WHEN** an error was solved within two failures
- **THEN** the CBR agent is not spawned and no case is recorded

#### Scenario: Unresolved error is not recorded
- **WHEN** an error was not solved (owner stopped it, or it remains open)
- **THEN** no case is recorded for it

#### Scenario: Bank location follows the workspace
- **WHEN** the agent records a case while working in the framework
- **THEN** the case file is written under the framework's `case-bank/`
- **WHEN** the agent records a case while working in a consumer workspace (e.g.
  shorts-studio)
- **THEN** the case file is written under that workspace's own `case-bank/` — a
  consumer receiving its own case bank for its own mistakes is the design, not a
  violation. No other CBR-related files are written into a consumer.

### Requirement: Agent reads the current workspace's case bank itself but never
maintains it
The agent SHALL do its own read-only case-bank lookups directly (fast path), and
SHALL NOT open or edit any bank for maintenance: case organization, storage
decisions, and documentation are the CBR agent's job. The agent's write-facing
interaction with the bank is limited to spawning the CBR agent for recording (after
a 3+-failure verified solve, inside a declared chore).

#### Scenario: Lookup is direct and read-only
- **WHEN** the agent needs to pattern-match the case bank (second occurrence of an
  error)
- **THEN** it searches the current workspace's bank itself with the failing command
  + error, uses the returned match / no-precedent result, and performs no write to
  the bank

#### Scenario: Bank maintenance is delegated
- **WHEN** a case must be documented or a bank organized
- **THEN** the video agent spawns the CBR agent rather than editing case files itself

### Requirement: Agent spawns the decision sub-agent once and resumes the session
For every decision cycle, the agent SHALL spawn the decision sub-agent exactly
once for the scout dispatch and SHALL resume that same session (same `task_id` +
same `subagent_type`) for every later dispatch in the cycle — it SHALL NOT spawn a
second decision sub-agent. The sub-agent writes the decision document artifact
(`<workspace>/.opencode/artifacts/<decision-id>/decision.md`) and returns only the
minimal fields (the `informed_by` entries, the `Domain consulted` evidence, and the
directive); the agent SHALL use what it returns and SHALL NOT invent citations or
read the sub-agent's full reasoning beyond the returned fields.

#### Scenario: Scout spawns once, consult resumes
- **WHEN** the agent begins a decision cycle and needs the decision sub-agent
- **THEN** it spawns the sub-agent once for the scout and resumes the same session
  for the craft consult, passing the same `subagent_type` so the gate classifies
  the resume the same way

### Requirement: Judges persist verdict artifacts; any judge FAIL stops the work
For every submitted evaluation (decision or chore), each of the three judges SHALL
write its verdict artifact to
`<workspace>/.opencode/artifacts/<decision-id>/judge-<name>.md` (verdict, reason,
evidence used, mental-model or declaration basis) and SHALL return a one-line
confirmation (`Verdict: PASS|FAIL — written to <path>`). The agent SHALL read the
three verdict artifacts before settling the cycle. When all three PASS, the agent
SHALL settle the cycle judged-pass. When ANY judge returns FAIL — or the judges
disagree — the agent SHALL stop and raise the decision/chore record, the work log,
and the verdict artifacts to the owner, and SHALL wait for the owner's ruling
before continuing, revising, or discarding; it SHALL NOT auto-resolve a judge
failure or disagreement itself.

#### Scenario: All three verdicts pass
- **WHEN** the agent reads the three verdict artifacts and all three say PASS
- **THEN** it settles the cycle judged-pass and proceeds to the next step

#### Scenario: A judge fails the work
- **WHEN** any verdict artifact says FAIL (or the judges do not agree)
- **THEN** the agent stops, presents the record, work log, and verdict artifacts to
  the owner, and waits for the ruling — it never settles the failure itself

### Requirement: Gate tools never demand ambient runtime context from the agent
The governance gate SHALL NOT ask the primary agent for runtime context the agent
cannot legitimately read (e.g. the opencode session id). Every gate tool SHALL
source ambient identity from the plugin runtime's own context (the `context`
argument the SDK provides to tool execute handlers, and `input.sessionID` in the
hook callbacks), never from an agent-supplied argument. Tool schemas SHALL NOT
declare parameters for such values.

#### Scenario: The agent calls a gate tool without a session id
- **WHEN** the agent calls `decide_declare` / `decide_validate` / `decide_close` /
  `decide_cycle` / `chore_declare` / `chore_close` / `chore_cycle` (or any gate tool)
  with no `session_id` argument
- **THEN** the call succeeds if it otherwise conforms, and the gate records the
  runtime session id from context — the agent is never blocked or required to
  supply it