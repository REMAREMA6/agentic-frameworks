# TASK-003 — Implementation Task

Build the **Mental Model Agent** (change `mental-model-agent`, planned at `openspec/changes/mental-model-agent/`). The change's specs and design are the contract; this task is the plain-language guide to what to build and how to know it is done.

## Context: what this is and why

CTA (Cognitive Task Analysis) is today only a methodology — real material methods (knowledge elicitation, data analysis, knowledge representation) with no framework structure around them. This task rebuilds CTA into a **framework methodology** and builds the agent that runs it.

MOBMAS is used only as a comparison point for what a framework methodology looks like (ordered phases, defined model kinds, checks between phases, a discipline). The framework you build must come from **CTA's own spine** (elicit → analyze → represent) — do not map MOBMAS's activities onto it.

The framework's phases:

- **P1 Understand** — read the source material, map what it covers → output: **Source Map**
- **P2 Extract** — knowledge elicitation (ACTA/CDM techniques) → output: **Extraction Log**, every item tagged to its source line
- **P3 Analyze** — group the extractions into patterns → outputs: **Cue/Strategy Model**, **Decision Model**, **Judgment Criteria Model**
- **P4 Represent** — assemble the final artifact → outputs: **Mental Model** + **Build Report**

Every phase output passes a **gate** (three judge sub-agents) before the next phase may consume it. There is also a final gate over the assembled mental model.

## What to build

### 1. Three judge sub-agents (the gates) — files in `~/.config/opencode/agent/`

- `judge-traceability.md` — `mode: subagent`, `hidden: true`. Its only question: does this item trace back to a specific line in the source material?
- `judge-cognitive-content.md` — `mode: subagent`, `hidden: true`. Its only question: is this real expert cognition (decision, judgment, strategy), or a restated fact?
- `judge-domain-relevance.md` — `mode: subagent`, `hidden: true`. Its only question: is this about the expert's actual task?

All three judges: read/glob/grep/list allowed (to open source material); write/edit/bash denied; `permission.task` denied for all targets (`{"*": "deny"}`) so a judge can never spawn any further agent. They are read-only leaves that only return a verdict. Each judge answers only its own question — never give them extra questions or instructions that let them rate the item holistically.

### 2. The Mental Model Agent — file `~/.config/opencode/agent/mental-model-agent.md`

`mode: primary`. Permissions:

- read/glob/grep/list allowed (read source material and its own outputs)
- write/edit allowed **only** under `mental-models/**`
- `permission.task` allow-lists only the three judge agents (`"*": "deny"` plus the three judge names)
- bash and web denied

Its behavior must embed:

1. **The four-phase framework** (P1 Understand → P2 Extract → P3 Analyze → P4 Represent), each phase with a defined input, a defined job, and a defined output written to a file under `mental-models/<subject>/`.
2. **The material-traceability iron rule**: nothing is added unless a specific source line supports it; when the material runs out, stop that line of work, record the gap in the Build Report, and ask the user for more material — never guess or invent.
3. **The gate protocol**: at each per-phase gate and the final gate, spawn each judge separately with only the extracted item + source pointer (file path + line range). Never pass other judges' verdicts or the agent's reasoning trail. Collect verdicts. Disagreement → flag the item for the user with the judges' reasons; never silently majority-vote an item into a model.
4. **The standalone rule**: never hand work to another agent, never mention handing over to another agent — the user is the only handover point. Spawning the judge sub-agents internally is framework, not handoff. Never read or write the ontology chain's artifacts (`ontology/`, `openspec/` specs, orchestrator outputs).
5. **File memory**: write the model kinds, the Mental Model, and a Build Report (source lines, gaps, judge disagreements) to `mental-models/<subject>/`; in later sessions read prior artifacts from disk instead of memory.

### 3. Output area

Create `mental-models/` at the project root (alongside `ontology/`, not connected to it), with a short README stating the area holds expert mental models produced by the Mental Model Agent's CTA framework and is not part of the ontology chain.

## Benchmarks — how you know it is done

After this change:

- **B1** When the user invokes the Mental Model Agent with a small piece of source material, the agent runs the four phases in order and writes the model kinds + a Mental Model + a Build Report to `mental-models/<subject>/`.
- **B2** Every item in the Extraction Log and every entry in the models carries the source line it came from. Any candidate item without a traceable source line is flagged and excluded, not admitted.
- **B3** When the material is insufficient for a phase, the agent stops that line of work, records the gap in the Build Report, and asks the user — no invented content appears in any model.
- **B4** Judge spawns are isolated: each judge invocation receives only the item + source pointer, never other judges' verdicts and never the extractor's reasoning trail.
- **B5** When judges disagree on an item, the item is flagged and the disagreement is shown to the user in the Build Report — it is not admitted on the strength of a majority.
- **B6** The three judge definitions have `mode: subagent`, `hidden: true`, read-only permissions, and `permission.task` fully denied; the agent definition's `permission.task` allows only the three judge names.
- **B7** The agent definition contains no hand-off language to other agents (nothing like "hand the result to X agent"), and the agent does not read or write `ontology/`, `openspec/` specs, or orchestrator outputs.
- **B8** `openspec validate --all` passes (the existing 6 specs unchanged) — this change adds a standalone capability only.
- **B9** `mental-models/` exists at the project root with the README.