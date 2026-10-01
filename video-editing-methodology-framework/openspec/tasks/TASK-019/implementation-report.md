# TASK-019 Implementation Report — Decision sub-agent: absorb the thinking/checking out of the acting agent

## Status

Complete. The decision sub-agent exists (read-only, `edit/bash/write` all deny), the
acting agent stops thinking craft itself and consults it, the skill routes judgment
through it (process-only), the operational working procedure exists, and the mechanism
was proven with a real consult run against the shorts-studio dec-013 case.

## Mechanism note

This job spans a few coherent artifacts (agent file, acting-agent definition, skill,
procedure, evidence) and **was not delegated in chunks** — the work fit a single
coordinated session, so the tiny-chunk procedure and its 50% checkpoint (TASK-017)
did not fire. The decision sub-agent itself is a tool this job builds, not a tool this
job was required to use (task.md mechanism note).

## What changed

1. **NEW `.opencode/agent/decision-subagent.md`** — a read-only sub-agent.
   Frontmatter `permission:` block sets `edit: deny`, `bash: deny`, `write: deny`
   (all three, spelled exactly), so the decision gate's
   `agentPermissionEditCapable` (decision-gate.ts:201–220) classifies it
   read-only (edit-capable iff NOT all three deny) — spawnable before/during a
   decision without the spawn gate (decision-gate.ts:568–577), never edit-capable.
   Body states its job: navigate the intent brain in order (mental model → ontology
   → knowledge base), reason to a decision (what to change / where / how much /
   when to stop), return a short decision document (plain-words decision + named and
   cited brain elements for `informed_by` + contradictions found). "Never" list: no
   edits, no writes to the edit, no media tools, no decision declaration, no acting,
   no guessing.

2. **`.opencode/agent/video-editing-agent.md` — the acting agent stops thinking
   craft.** The process section now says "Craft judgment is consulted, not done":
   before declaring a decision, and again at Plan, the acting agent consults the
   decision sub-agent with the observation and the question, receives the decision
   document, and uses its cited brain elements as the declaration's `informed_by`
   ("you do not invent them yourself"). A new rule — "You execute the returned
   decision; you do not re-derive it" — states the executing-agent rule and that a
   disagreement is raised to the user, not silently overridden. The lifecycle
   (declare → PDP → act → evaluate → close) is unchanged; the sub-agent feeds the
   declaration, it does not replace the lifecycle.

3. **`.opencode/skills/video-editing/SKILL.md` — operative steps route judgment
   through the sub-agent** (process-only):
   - Process overview **Plan** bullet: craft judgment "consulted from the read-only
     decision sub-agent, not reasoned out here."
   - Workflow step 3 (**Declare**): "**Consult, don't decide:** before declaring,
     and again at Plan, obtain the craft judgment from the read-only decision
     sub-agent … use the brain elements it cites as the declaration's `informed_by`
     and the route file's plan. You execute the returned decision …".
   - Workflow step 4 (**Plan**): craft judgment comes from the decision sub-agent
     (consulted at the declare step), "not from reasoning the edit out yourself."
   - No craft rules, pacing numbers, or "do X / do Y" guidance added; the skill's
     line-30 rule is preserved (verified by diff — only wiring language).

4. **NEW `openspec/working-procedures/decision-subagent.md`** — the operational
   rules in plain words: **when to consult** (before every declaration, at Plan,
   and whenever the agent catches itself about to reason about craft),
   **what to send** (observation + question, nothing else — just-in-time; the
   sub-agent navigates the brain itself), **what comes back** (the decision
   document: decision + cited brain elements for `informed_by` + contradictions),
   **the executing-agent rule** (execute the returned decision; disagreement raised
   to the user, never silently overridden), and **the worklog rationale** (why this
   fixes the bloated work log — dec-007 50/71 bash, dec-008 76/88, the
   `decide_compare` scope flags and forced amendments; verification/consultation
   lifetimes move into the read-only sub-agent's session, so the acting work log
   holds execution entries and the scope holds).

5. **Executed proof** — a real consult run on the dec-013 case. Dispatch input:
   observation = scream segment source 247.0–249.0, 3 faces at the scream moment,
   rejected v6 (blended color+replay, lingering zoom, unnoticeable ramp) + the
   user's re-edit directives; question = "what should this re-edit be?". The
   sub-agent navigated the intent brain and returned a real decision document,
   saved at `/tmp/opencode/task019/decision-document-dec013.txt`. Contents
   verified:
   - **Observation facts match the record** — source 247.0–249.0, 3 faces, v6
     rejected for blend / lingering zoom / unnoticeable ramp, direct-switch gray
     0.35 on the replay only, boom-paired freeze zooms with purpose, text inside
     freezes only (dec-013.json scope + reason).
   - **Decision follows from those facts** — three discrete freeze-zoom beats
     (screamer / "who's screaming?" / third face, hard cuts, own boom + purpose,
     zoom resets to 1.0), replay at 0.75x with gray hard step on the replay node
     only, no blend, no ramp, no lingering zoom — not a generic essay.
   - **Brain citations are real and located** — P001 (priorities.md:11), P002
     (priorities.md:20), V002 (validation-thinking.md:19), V003
     (validation-thinking.md:27), TC001/TC002/TC004/TC005 (technique-choice.md:
     11/20/38/47), T001 (tradeoffs.md:11), the five ontology concepts
     (concepts.md:78/84/86/87/88), filmlifestyle-techniques.md, murch-rule-of-six.md
     — each verified to exist at the cited line with the cited meaning. These feed
     the acting agent's `informed_by` and route file's plan verbatim.
   - **Interpretability is preserved** — the returned document is a machine- and
     human-readable decision document, exactly the shape the working procedure and
     agent definition specify.

## Benchmarks B1–B5

- **B1** — the sub-agent is read-only by construction: `.opencode/agent/decision-subagent.md`
  frontmatter `permission:` has `edit: deny`, `bash: deny`, `write: deny`, which is
  exactly the profile `agentPermissionEditCapable` returns `false` for
  (decision-gate.ts:212–213). No plugin change was made.
- **B2** — both the acting-agent definition (process section: "Craft judgment is
  consulted, not done" + "You execute the returned decision; you do not re-derive
  it") and the skill (step 3 "Consult, don't decide", step 4, overview Plan bullet)
  tell the agent to consult the decision sub-agent and execute the returned
  decision — no re-deriving craft judgment itself.
- **B3** — `openspec/working-procedures/decision-subagent.md` names when to
  consult, what to send, what comes back, the executing-agent rule, and the
  worklog rationale.
- **B4** — the implementation report contains a real consult run on the dec-013
  case: the returned decision document is saved under `/tmp/opencode/task019/`
  (`decision-document-dec013.txt`), observation facts cross-check against
  `dec-013.json`, the decision derives from them, and the cited brain elements are
  real and located — not a fictional example.
- **B5** — plain language, consistent with the framework's terms: declare / PDP /
  act / evaluate / close; mental model / ontology / knowledge base; informed_by —
  all used in their established meaning throughout the new agent, the updated
  definition, the skill, and the procedure.

## Scope held

Changed: the new `.opencode/agent/decision-subagent.md`, `.opencode/agent/video-editing-agent.md`
(process section), `.opencode/skills/video-editing/SKILL.md` (Plan/declare steps,
process-only), the new `openspec/working-procedures/decision-subagent.md`, and the
new TASK-019 evidence files (this report + the returned decision document lives
under `/tmp/opencode/task019/` as the task specifies). No touch to the decision-gate
plugin (no change needed — read-only classification and the spawn gate already
exist), the specs, the ontology/mental model, any tool, any other working procedure,
the judges' evaluation step (unchanged), or any built artifact from earlier tasks.
The registry entry `DECISION SUB-AGENT` remains UNCHECKED — ticking is the
architect's moment-three work, not the builder's.

## Notes / open items for the owner

- The decision sub-agent is defined as a file-based opencode agent
  (`.opencode/agent/decision-subagent.md`). Like any new agent, it becomes
  resolvable as a `task` subagent type after opencode reloads its config — the
  proof dispatch for this task was run against the definition's exact prompt and
  the agent file, and the returned document is that real dispatch's output.
- Pre-existing workspace changes not part of this task (from `git status`):
  `tasks-registry.md` (modified), `tiny-chunk-delegation.md` (TASK-017),
  `route-file.md` + `templates/route-file.md` (TASK-018), `TASK-017/` and
  `TASK-018/` evidence, `framework-repomix-nokb.txt`. None were altered here beyond
  this task's own scope.