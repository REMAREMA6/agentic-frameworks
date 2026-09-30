## Why

Tools are not documented properly, so agents hit errors and guess by trial and error instead of consulting written knowledge. There is no documentation framework at all — no defined mechanism, no document-writing agent, no procedural-memory methodology. Agents need a way to store and retrieve "how to do things" without holding everything in context.

## What Changes

- Introduces the **documentation framework** as a first-class framework alongside the mental-model and ontology frameworks, using **MemP** (procedural memory: Build / Retrieve / Update) as its methodology.
- Introduces the **Documentation Agent** — a standalone agent that runs the framework: it builds documentation from verified experience, retrieves the right document on demand, and proposes updates for human sign-off.
- The documentation framework is **procedural only** (mechanics: how to use a tool, what inputs it needs) — never judgment. Judgment stays with mental models.
- Updates to documentation require **human sign-off** — the agent proposes, the user approves, never auto-edits.
- The agent carries only a **small index** ("problem → where to look"), not the full documentation.
- The framework is **standalone and portable** — no field-specific (video-editing) words inside — so it can be reused in any workspace, spawned as a sub-agent or used as a primary agent (mode: all).
- The Documentation Agent gets its **own mental model** (built by the Mental Model Agent) so it knows how to make decisions; per the framework rule, a knowledge base must exist before that mental model is built.
- This change builds the **framework + the agent only. No documentation content is written here.** The Documentation Agent writes content later; the Architect does not write it.

## Capabilities

### New Capabilities
- `documentation-framework`: the documentation framework itself — layers (skeleton, intent, tools), the MemP methodology (Build / Retrieve / Update), and the rules (procedural only, human sign-off, small index, standalone/portable).
- `documentation-agent`: the standalone Documentation Agent — global engine file, per-workspace data folder, mode: all (sub-agent and primary), never writes without a declared scope, proposes updates for sign-off, and is not the writer of content for this change.

### Modified Capabilities
- (none — no existing spec-level behavior changes)

## Impact

- **New folder**: `documentation/` in the agentic-frameworks workspace (design first, folder structure follows design), carrying **its own openspec design architecture** — same as the other two framework folders (software-assurance, video-editing-methodology-framework) — with the top-level overseer openspec above it.
- **New global agent file**: `~/.config/opencode/agent/documentation-agent.md`.
- **New mental model**: the MemP mental model, built by the Mental Model Agent from a knowledge base of MemP research material — required before the Documentation Agent is operational.
- **No changes** to the video-editing framework, the gates, the validators, or software assurance.
- **No documentation content** is produced by this change.