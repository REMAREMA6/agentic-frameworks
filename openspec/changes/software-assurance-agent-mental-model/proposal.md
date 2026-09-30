## Why

Software assurance is already a one-engine framework (global modules in `~/.config/opencode/`, per-workspace `.saa/` data, 11 verified tasks, agent mode: all — usable as a primary agent and spawnable as a sub-agent) — the model the other agents copy. What it lacks is a **mental model**: the software-assurance agent decides things (whether evidence is sufficient, which methodology profile fits, whether a tool approval is warranted, what to trust) and currently decides those without any model of how an expert in that field thinks.

A mental model answers *how an expert judges*, not *how our machinery runs*. So the source material must be **expert assurance and test-engineering material** — how experienced practitioners judge whether evidence is enough, what risk to accept, what to trust, where to stop. It must **not** be our own controller, registries, schemas, or audit tooling. Those describe our machine, and a model built from them would be a manual wearing a mental model's name.

The Decision agent is the only agent that reads a mental model. The software-assurance agent never opens its own; it asks the Decision agent, which consults the model, does the thinking, and hands the decision back. The agent then executes with its own procedures, unchanged.

## What Changes

- The software-assurance agent gets **its own mental model**, built by the Mental Model Agent (the only builder) from a **software-assurance knowledge base of expert field material** — knowledge base first, per the iron rule.
- The knowledge base holds **practitioner material**: how experienced assurance engineers and test engineers judge evidence, weigh risk, choose techniques, and decide a result is trustworthy. It does **not** hold our controller design, registry profiles, schemas, or audit tooling as source material. Those remain machinery and are already documented where they live.
- **The Decision agent is the reader.** It consults the mental model to decide, on the software-assurance agent's behalf. The software-assurance agent is barred from reading its own model, exactly as every other agent is.
- The mental model is **decision support only**. It never replaces, bypasses, or weakens the deterministic controller, the methodology registry, the gates, the evidence-audit tooling, or any verified capability. Where the machinery has a deterministic answer, that answer governs.
- The build happens **after** the knowledge base exists (iron rule) and **before** the model is used for any decision.

## Capabilities

### New Capabilities
- `software-assurance-mental-model`: the software-assurance agent's mental model — built by the Mental Model Agent from an expert knowledge base, read only by the Decision agent, decision support for the agent, never replacing the deterministic machinery.

### Modified Capabilities
- `mental-model-agent`: adds the source rule — a mental model is built from how the expert thinks, never from the system's own documentation. The Mental Model Agent declines material that is the system's own docs.

## Impact

- **New** software-assurance knowledge base of expert assurance and test-engineering material, under the software-assurance workspace.
- **New** mental model under the software-assurance agent's workspace, built by the Mental Model Agent.
- **New** wiring: the Decision agent reads the software-assurance mental model when that agent needs a decision.
- **No change** to the deterministic controller, test-strategy, evidence-audit, visual-inspection, ask-when-uncertain, or mvp-e2e modules.
- **No change** to existing `.saa/` data or the 11 verified tasks.
- **No change** to the rule that an owning agent may not read its own mental model — this change obeys it.

## What this is not

- It is not a summary of our software-assurance machinery. The machinery is already documented and deterministic; a mental model of it would be a manual.
- It is not the software-assurance agent reading its own model. Only the Decision agent reads it.
- It is not a replacement for the gates. Where the controller has an answer, the answer governs.
