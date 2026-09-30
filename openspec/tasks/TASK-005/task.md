# TASK-005 — Implementation Task

Build change `documentation-framework-memp`: the **MemP documentation framework** and the **Documentation Agent**. This is the flagship of the one-engine family — the documentation framework becomes a first-class framework (alongside mental-model and ontology), and the Documentation Agent is its engine: one global definition, reusable in every workspace, spawnable as a sub-agent and usable as a primary agent.

Work from these planning artifacts (they are the source of truth):
- `openspec/changes/documentation-framework-memp/proposal.md`
- `openspec/changes/documentation-framework-memp/design.md`
- `openspec/changes/documentation-framework-memp/tasks.md`
- `openspec/changes/documentation-framework-memp/specs/documentation-framework/spec.md`
- `openspec/changes/documentation-framework-memp/specs/documentation-agent/spec.md`

## What this task is (and is not)

You are building the **framework + the agent only**. You are **NOT writing any documentation content** — no tool guides, no how-tos, nothing. The Documentation Agent writes content in later work, and nothing else (including you) writes content on its behalf now. If a step looks like "document the tools", stop — that is not this task.

You are also **NOT touching** the video-editing framework, the gates, the validators, or software assurance.

## What to build

### 1. The framework design — `agentic-frameworks/documentation/`

Write the documentation framework design into a new `documentation/` folder in the agentic-frameworks workspace, **design first, folder structure follows design**:

- **Layers**: skeleton (structure and rules), intent (the five intent artifacts: mental model, ontology, knowledge base, case bank, documentation — each distinct, documentation being written by the Documentation Agent), and tool (the tools the framework uses).
- **MemP methodology**: Build (turn verified past runs into step-by-step instructions and script-like patterns), Retrieve (find the right instruction for the task at hand), Update (add, fix, retire instructions over time).
- **Rules**:
  - *Procedural only* — mechanics: how to use a tool, what inputs it needs, what a command does. Never judgment (how to decide, how to judge quality). Judgment stays with the mental-model framework.
  - *Human sign-off* — updates are proposed from verified experience, applied only after human approval. No auto-edit.
  - *Small index* — the agent carries one small index mapping "problem → where to look"; the full documentation lives in the per-workspace data folder, not in the agent's context.
  - *Standalone and portable* — no field-specific words (no video-editing terminology), reusable in any workspace and any field.
  - *One engine + per-workspace data* — the OpenSpec pattern: global engine installed once, each workspace holds its own documentation data.
- An **intent-layer readme** defining the five intent artifacts and where documentation sits in the memory architecture (procedural door after the 1st failure).
- A **tool-layer map** — which tools the Documentation Agent uses for Build / Retrieve / Update.

### 2. The framework's own openspec — `agentic-frameworks/documentation/openspec/`

Create an openspec register under `documentation/openspec/` — same layout as the other two framework folders (software-assurance, video-editing-methodology-framework): the documentation framework's own design architecture, overseen by the top-level agentic-frameworks openspec. Do not invent architecture here — the design you write in step 1 is the content; the register is the structure that holds it.

### 3. The MemP knowledge base — then the MemP mental model (in that order)

The iron rule: **the knowledge base must exist BEFORE the mental model is built.**

- **Knowledge base (KB first)**: gather MemP source material — the paper (arXiv 2508.06433), its code/repo, related procedural-memory research — into a knowledge base under the documentation intent. The KB is what the mental model is derived from.
- **Mental model**: run the **Mental Model Agent** on the MemP knowledge base to build the MemP mental model — Source Map, Extraction Log (items carry source lines), Cue/Strategy Model, Decision Model, Judgment Criteria Model, Mental Model, Build Report — under `mental-models/memp/` (subject slug `memp` — Decision 9 of the change design). The three judge gates (traceability, cognitive-content, domain-relevance) run per the framework; disagreements get flagged in the Build Report, not majority-voted.
- **Gate verification**: confirm the mental model passed the judge gates and record it in the Build Report. The mental model must exist before the Documentation Agent becomes operational.

### 4. The global Documentation Agent — `~/.config/opencode/agent/documentation-agent.md`

Write the global agent definition. It must:

- **Run the documentation framework** (MemP Build / Retrieve / Update) on the workspace it is used in, operating on that workspace's documentation data.
- **Mode: all (one definition — sub-agent and primary)**: spawnable as a sub-agent for a scoped documentation task, and usable directly as a primary agent in any workspace.
- **Use its own mental model** — the MemP mental model built in step 3 — so it knows how to make decisions; it consults the model instead of guessing (e.g., whether new knowledge belongs in the documentation).
- **Never write without a declared scope**: only write within a declared, scoped task; never rewrite/consolidate/delete outside that scope; never edit the mental-model, ontology, or case-bank intents of a workspace.
- **Propose updates for sign-off**: propose documentation updates from verified experience, wait for human approval before applying, record what was proposed and what was approved. No auto-edit.
- **Carry a small index** ("problem → where to look") and read the full documentation from the per-workspace data folder — do not hold it all in context.
- **Permission block**: read/glob/grep/list allowed; write/edit allowed only within declared scope (the workspace documentation data); task allowed for judge spawns; no webfetch/websearch unless needed. Writes outside the documentation data must be denied — use the permission pattern that is proven to work at runtime (`**/…/**` forms, not bare `…/**`; see TASK-004's permission fix).
- **Established mirror discipline**: the project copy in agentic-frameworks `.opencode/agent/` must be byte-identical with the global file.

### 5. Operational checks — the agent exists but writes nothing

- The agent loads and reports its scope without writing any content.
- The framework's index exists ("problem → where to look") — the agent does not hold full documentation in context.
- **No documentation content was written by this change** — confirmed explicitly. Content is deferred to the Documentation Agent's later operational tasks.

### 6. Validation

- `openspec validate --change documentation-framework-memp` passes.
- `openspec validate --all` from the agentic-frameworks root passes.

## Benchmarks — after this change, when…

- **B1 — the user (or another agent) invokes the Documentation Agent in a workspace**, it runs as one engine, reports its scope, and operates on that workspace's documentation data folder — and **no documentation content exists anywhere yet**, because the framework and agent are the deliverable, not content.
- **B2 — the Documentation Agent is spawned as a sub-agent**, it runs the same global engine with the same rules (declared scope, sign-off, no judgment); used directly as a primary agent it behaves identically.
- **B3 — the Documentation Agent faces a decision** (e.g., "does this new knowledge belong in the documentation?"), it consults the MemP mental model (built from the knowledge base by the Mental Model Agent) instead of guessing.
- **B4 — the Documentation Agent derives a new step-by-step instruction from a verified run**, it proposes the update and waits for human approval — it never applies a documentation change on its own.
- **B5 — the Documentation Agent faces a problem it cannot answer from context**, it uses its small index to find the right document in the data folder rather than holding all documentation in context.
- **B6 — anyone inspects the framework**, they find the layers (skeleton / intent / tool), the MemP methodology (Build / Retrieve / Update), the rules (procedural only, human sign-off, small index, standalone/portable), and its own openspec under `documentation/openspec/` — and no video-editing or field-specific words inside it.
- **B7 — anyone inspects the mental-model artifacts**, they find the MemP mental model under `mental-models/memp/` complete with Build Report showing source lines and gate results — and the knowledge base existed before the mental model was built.

## What to write in your implementation report

- What you built, file by file (framework design, own openspec, KB, mental model build, agent definition, permissions, mirror copy).
- Which benchmarks B1–B7 each artifact satisfies, with evidence.
- The Build Report result of the Mental Model Agent run (sources, gaps, gate verdicts, judge disagreements).
- The explicit confirmation that no documentation content was written.

Never guess — if something in the specs is ambiguous, stop and ask the user.