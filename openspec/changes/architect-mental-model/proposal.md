## Why

The Architect is the only **real** agent with no mental model. It decides what should exist — the highest-consequence decisions in the system — with nothing behind those decisions except the files it reads. The recorded rule (`documentation-framework-review.md` §4.1) is that the mental model *is* the framework, so today a real agent is running without one. Everything else is downstream of that: the model has to exist before the Architect's judgment can be backed by anything.

## What Changes

- Build the **Architect's knowledge base first** (iron rule, no exceptions): **expert system-design and software-architecture material** — the papers, books, and worked accounts of people who design systems: how they decide what should exist, how they weigh architecture against effort, how they set boundaries, and how they know when a decision is settled. Per **ruling 15**, the source is how a designing engineer thinks, **not** the material of the system the Architect happens to administer. OpenSpec's own method, this repository's boundaries, and the Architect/Ontology Manager/Builder/Tester split are the subject the Architect works on, not the expert the model is built from — a knowledge base of them would only restate what the Architect already believes, which this change's own design rejects.
- Run the **Mental Model Agent** over that knowledge base to build the Architect's mental model (Understand → Extract → Analyze → Represent), gated by the three hidden judges, with disagreements flagged to the user and never majority-voted.
- Place the model in **the Architect's own workspace**, mirroring the documentation framework's shape (`<workspace>/mental-model/`).
- Record the classification this change settles: the Architect is a **real** agent (real #2 of 7). The Mental Model Agent, the Decision sub-agent and the three judges are **helpers** and never get a mental model.
- Keep the standing consultation rule (blueprint §4.2): the Architect does **not** read its own model — the Decision sub-agent consults it and hands the decision over.
- Update `openspec/tasks-registry.md` TASK-011 as the work item for this change.

## Capabilities

### New Capabilities

- `architect-mental-model`: the Architect's own mental model — the judgment behind what should exist, built by the Mental Model Agent from an Architect knowledge base, and consulted through the Decision sub-agent rather than read directly.

### Modified Capabilities

- (none at the overseer level — the existing `roles-boundaries` spec stays whole; this change adds the mental-model capability and asserts the real/helper classification for the agents it touches)

## Impact

- **New artifacts**: an Architect knowledge base and an Architect mental model under the Architect's own workspace, which the Architect owns and is not allowed to read.
- **No agent-file change**: the Architect's definition, permissions and tools are untouched. Its behavior only changes once a decision is actually routed through the Decision sub-agent.
- **Planning**: `openspec/tasks-registry.md` TASK-011 moves from planned to in-progress.
- **Not touched**: the other pending mental models (ontology, software assurance, product management) — each is its own change; the CBR and documentation models, which already exist.
