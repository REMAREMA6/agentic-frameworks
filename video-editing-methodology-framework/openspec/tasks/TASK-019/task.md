# TASK-019 — Decision sub-agent: absorb the thinking/checking out of the acting agent

## What and why

The owner's rule (2026-09-17): the editing agent spends too many tokens
**thinking and comparing** while acting. The checking process should be
absorbed into a new sub-agent — the **decision sub-agent** — whose job is to
consult the intent layer (the mental model) and do all the
thinking/decision-making. The acting agent stops thinking and just executes
within the approved scope.

**Evidence the rule responds to (shorts-studio, real worklogs):**
- dec-007 worklog: 50 of 71 entries are bash; dec-008: 76 of 88 are bash —
  the acting agent does its verification/consultation *inside* the decision
  cycle's own session.
- `decide_compare` flags those read-only consultations when they drift outside
  the approved scope tokens: dec-007 had 6 pre-amendment flags, dec-008 had
  28 — forcing scope amendments (P-2) just to keep checking.
- The result: the acting agent's work log is bloated with verification bash,
  the scope keeps needing amendments for read-only work, and the agent burns
  context thinking instead of executing.

**The fix:** a read-only **decision sub-agent** that the acting agent consults
for judgment. The sub-agent reads the intent brain (mental model → ontology →
knowledge base) and returns a **decision** (what the edit should be and why,
with brain citations). The acting agent declares with that decision's
informed_by, executes within scope, and does not do craft-reasoning itself.

No plugin change is required: the decision gate already classifies subagents by
their permission profile (`agentPermissionEditCapable` in
`~/.config/opencode/plugins/decision-gate.ts`: read-only iff edit, bash, AND
write are all `deny`) and only gates *edit-capable* spawns. A read-only
decision sub-agent is consultable before and during a decision cycle without
tripping the spawn gate — that is the mechanism this task builds on.

## What to change

**1. NEW agent definition `.opencode/agent/decision-subagent.md`** — a
read-only sub-agent (frontmatter `permission:` block with `edit: deny`,
`bash: deny`, `write: deny` so the gate classifies it read-only; never
spawn-gated, never edit-capable). Its job:

- **Input** (from the acting agent, in the dispatch): the observation of the
  edit (probe/discovery output, clip facts), the current question ("what
  should this edit be?" / "what does the mental model say here?"), and the
  workspace when the acting agent is working in a consumer project.
- **Its work** — thinking only, no execution:
  1. Navigate the intent brain in order (mental model first, then ontology,
     then knowledge base — same rule as the acting agent, but read-only).
  2. Reason from the mental model to a decision: what to change, where, how
     much, when to stop.
  3. Return a **decision document** (short): the decision in plain words, the
     brain elements that informed it (each named + cited — these become the
     acting agent's `informed_by`), and anything that contradicts the plan
     observed.
- **Never**: edits, writes to the edit, runs media tools, declares decisions,
  acts on anything. It is a reader and a reasoner only.

**2. `.opencode/agent/video-editing-agent.md` — the acting agent stops
thinking.** Update the process section so that craft judgment is **consulted,
not done**: before declaring a decision and at Plan, the acting agent spawns
the decision sub-agent with the observation and the question, receives the
decision, and uses its brain citations as the declaration's `informed_by`.
Keep the existing lifecycle (declare → PDP → act → evaluate → close) — the
sub-agent feeds the declaration; it does not replace the lifecycle.

**3. `.opencode/skills/video-editing/SKILL.md` — operative steps route
judgment through the sub-agent.** In the workflow bullets/steps where the
agent currently "decides" or consults the brain directly (Plan, and the
declare step), add the decision-sub-agent consult as the judgment source for
craft decisions. Keep it process-only (no craft rules or "do X / do Y"
guidance — the skill's own rule is preserved).

**4. NEW working procedure
`openspec/working-procedures/decision-subagent.md`** — the operational rules:

- **When to consult**: before every decision declaration, and at Plan; also
  whenever the acting agent notices it is about to reason about craft itself
  (stop, delegate the thinking).
- **What to send**: the observation and the question, nothing else (just-in-
  time context; the sub-agent navigates the brain itself).
- **What comes back**: the decision document — plain-words decision + cited
  brain elements for `informed_by`.
- **The executing-agent rule**: the acting agent executes the returned
  decision; it does not re-derive it. Disagreement with the sub-agent's
  decision is raised to the user, not silently overridden.
- **Why this fixes the bloated worklog**: verification/consultation lifetimes
  in the read-only sub-agent's session, not the acting agent's — the acting
  work log holds execution entries and the scope holds.

**5. One executed proof.** In the implementation report, show a **real consult
run**: dispatch the decision sub-agent on the shorts-studio dec-013 case
(observation = scream segment source 247.0–249.0, 3 faces at the scream,
rejected v6 with blended color+replay, lingering zoom, unnoticeable ramp;
question = what should the re-edit be?) and record its returned decision
document — the plain-words decision and the cited brain elements. The proof
must be a real dispatch with a real returned document (files under
`/tmp/opencode/task019/`), not a fictional example.

## Benchmarks

- **B1** — After this change, when the gate classifies the decision sub-agent,
  it is read-only (edit, bash, write all `deny` in its permission block), so it
  is spawnable before/during a decision without the spawn gate and is never
  edit-capable.
- **B2** — After this change, when the acting agent is about to make a craft
  decision, the agent definition and skill tell it to consult the decision
  sub-agent first and execute the returned decision — the agent does not
  re-derive craft judgment itself.
- **B3** — After this change, when someone needs the operational rules, the
  working procedure `openspec/working-procedures/decision-subagent.md` names
  when to consult, what to send, what comes back, the executing-agent rule, and
  the worklog rationale.
- **B4** — After this change, when someone reads the implementation report, it
  contains a real consult run on the dec-013 case — the sub-agent's returned
  decision document with plain-words decision + cited brain elements, saved
  under `/tmp/opencode/task019/` — not a fictional example.
- **B5** — After this change, when the owner reads the section, it is plain
  language consistent with the framework's terms (declare / PDP / act /
  evaluate / close; mental model / ontology / knowledge base; informed_by).

## Scope

- Change: the new agent file, the acting-agent definition, the skill's
  process-only steps, the new working procedure, and TASK-019 evidence.
- Do NOT touch: the decision-gate plugin (no change needed — the read-only
  classification and spawn gate already exist), the specs, the ontology/mental
  model, any tool, any other working procedure, the judges' evaluation step
  (unchanged), any built artifact from earlier tasks.
- The registry entry `DECISION SUB-AGENT` stays UNCHECKED until the work is
  confirmed in moment three.

## Mechanism note

This job spans a few coherent artifacts (agent files + skill + procedure).
If delegated in chunks, the tiny-chunk procedure and its 50% checkpoint
(Step 2.5, TASK-017) apply per their own rules; the decision sub-agent itself
is a tool this job builds, not a tool this job must use.