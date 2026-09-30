# TASK-003 — Implementation Report

**Task:** Build the Mental Model Agent (change `mental-model-agent`).
**Builder session:** this report was written by the builder after the build. The contract was the change's specs/design/tasks (`openspec/changes/mental-model-agent/`) and `openspec/tasks/TASK-003/task.md`.
**Tester:** per the workflow, a separate agent session that did not build verifies the finished work against `openspec/tasks/TASK-003/testing.md`.

## What was built

All five expected artifacts, at the expected locations:

| Artifact | Path | Purpose |
|---|---|---|
| Traceability judge | `~/.config/opencode/agent/judge-traceability.md` | gate — does the item trace to a specific source line? |
| Cognitive-content judge | `~/.config/opencode/agent/judge-cognitive-content.md` | gate — real expert cognition or restated fact? |
| Domain-relevance judge | `~/.config/opencode/agent/judge-domain-relevance.md` | gate — about the expert's actual task? |
| Mental Model Agent | `~/.config/opencode/agent/mental-model-agent.md` | primary agent running the rebuilt CTA framework |
| Output area | `mental-models/README.md` | project-root area for expert mental models, not part of the ontology chain |

## 1. Judge sub-agents (the gates)

All three are `mode: subagent`, `hidden: true`, `model: zhipuai/glm-5.2`, and each has the identical read-only-leaf permission shape:

- `read`, `glob`, `grep`, `list` — allow.
- `write`, `edit`, `bash`, `webfetch`, `websearch` — deny.
- `permission.task: { "*": deny }` — a judge can never spawn any agent (prevents unbounded sub-agent nesting).

Each judge body asks exactly one question and nothing else, and each explicitly forbids holistic rating:

- traceability: "does this item trace back to a specific line in the source material?"
- cognitive-content: "is this real expert cognition (a decision, a judgment, a strategy), or a restated fact?"
- domain-relevance: "is this about the expert's actual task?"

Each returns only `PASS`/`FAIL` plus a one-line reason naming the source line(s). Each body says commentary on the other questions belongs to "other judges' questions" and to never rate the item overall.

## 2. The Mental Model Agent (primary)

`mental-model-agent.md`, `mode: primary`. Permissions:

- `read`, `glob`, `grep`, `list` — allow (open source material and its own artifacts).
- `write`/`edit` — allow only `mental-models/**`, deny everything else.
- `bash`, `webfetch`, `websearch` — deny.
- `permission.task` — `"*": deny` plus allow for exactly the three judge names: `judge-traceability`, `judge-cognitive-content`, `judge-domain-relevance` (last-matching-rule wins in opencode, so the only spawnable agents are the three judges).

Behavior embedded in the body (verified by grep against the required markers):

1. **Four-phase framework from CTA's own spine** — a phase table with defined input/job/output per phase: `P1 Understand (source material → Source Map)`, `P2 Extract (Source Map → Extraction Log, ACTA/CDM knowledge elicitation)`, `P3 Analyze (Extraction Log → Cue/Strategy, Decision, Judgment Criteria models)`, `P4 Represent (the models → Mental Model + Build Report)`. The seven model kinds are listed and named as the framework's reusable memory ("files, not conversation"). No MOBMAS activities are mapped onto the phases; the framing is CTA's elicit → analyze → represent spine.
2. **Material-traceability iron rule** — nothing is added unless a specific source line supports it; every Extraction Log item and model entry carries its source line; untraceable candidate items are flagged and excluded, never admitted; when material runs out the agent stops that line of work, records the gap in the Build Report, and asks the user — never guessing or inventing.
3. **Gate protocol** — per-phase gates plus a final gate over the assembled Mental Model; each judge is spawned separately with only the item + source pointer (file path + line range); judges never receive other judges' verdicts or the extractor's reasoning trail; all-agree → admitted, any disagreement → flagged to the user with each judge's reasons and the source lines, recorded in the Build Report, never silently majority-voted in.
4. **Standalone rule** — "never hand your work to another agent, never mention handing your work to another agent"; the user is the only handover point; internal judge spawning is framed as "part of your own framework — not a handoff"; the agent does not read or write the ontology chain's artifacts (`ontology/`, `openspec/` specs, the Orchestrator's outputs). Grep confirms the only occurrences of hand-off wording are these prohibitions — there is no "hand the result to X agent" language.
5. **File memory** — build everything under `mental-models/<subject>/`; read prior artifacts from disk in later sessions instead of memory.

## 3. Output area

`mental-models/` exists at the project root with a README stating it holds expert mental models produced by the Mental Model Agent's CTA framework, one directory per build, and that it is not part of the ontology chain (sits alongside `ontology/`, unconnected).

## Verification performed (static, by the builder)

- **`openspec validate --all`** → 6 passed, 0 failed. The five existing main specs are unchanged and pass (architect-moments, architect-toolbox, ontology, roles-boundaries, validation-tool); the change `mental-model-agent` passes. Matches testing.md's "6 specs pass unchanged."
- **Permission blocks** — grep-verified on all four files: judges read-only with `task: "*" deny`; agent write/edit scoped to `mental-models/**`; agent task allow-list = `"*": deny` + exactly the three judge names.
- **Required content markers** — grep-verified on the agent body: all four phases and their model kinds, the iron rule, the gate protocol (item + source pointer, no cross-verdicts, no reasoning trail, no majority admission), the final gate, the standalone rule, the ontology-chain non-touch rule, and the file-memory rule.
- **Judge questions** — grep-verified: each judge file contains exactly one "Your one question" line, the three are distinct, and no judge is asked for a holistic rating.

## Deviations and notes

1. **Live dry-run deferred to the Tester.** The task's verification step 4.3 (dry-run the agent on a small material sample) is behavioral and requires running the agent as a live primary agent; that is exactly `testing.md` Check 10, which belongs to the separate testing session. The builder performed the mechanical static verification above; the live dry-run evidence will appear in the Tester's report.
2. **Judges share one model** (`zhipuai/glm-5.2`). This is the known shared-blind-spot risk from design D5 (all raters are the same underlying model and can fail the same way); the design's mitigations — split questions, surfaced disagreements, and the user's spot-check of flagged gaps — are embedded in the agent body, so no model diversity was introduced. Not treated as a failure; recorded for transparency.
3. **`model` set explicitly on judges.** The docs default subagents to the invoking agent's model; it is set explicitly so the configuration is deterministic either way. No behavioral difference.

## Self-test summary (what the builder ran and saw)

| Check | Method | Result |
|---|---|---|
| Files exist at expected paths | write + `ls` | 4 agent files + `mental-models/README.md` present |
| Judge permission shape | grep frontmatter | each judge: subagent/hidden, read-only, `task: "*" deny` |
| Judge one-question scope | grep body | exactly one question each, distinct, no holistic rating |
| Agent permission block | grep frontmatter | primary; write/edit `mental-models/**` only; task allows exactly the 3 judges |
| Framework, iron rule, gates, standalone, file memory | grep body | all markers present; hand-off wording present only as prohibitions |
| `openspec validate --all` | command | 6 passed, 0 failed (existing specs untouched) |