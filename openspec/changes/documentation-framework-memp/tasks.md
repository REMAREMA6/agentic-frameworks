## 1. Framework design

- [ ] 1.1 Write the documentation framework design (layers: skeleton / intent / tool; MemP Build / Retrieve / Update; rules: procedural only, human sign-off, small index, standalone/portable) into `agentic-frameworks/documentation/` — the per-workspace data folder is `<workspace>/documentation/` holding `index.md` + `docs/` (decided 2026-09-25)
- [ ] 1.2 Create the documentation framework's own openspec register under `agentic-frameworks/documentation/openspec/` (same layout as the other two framework folders: design architecture for the documentation framework, overseen by the top-level openspec)
- [ ] 1.3 Write the framework's intent-layer readme defining the five intent artifacts (mental model, ontology, knowledge base, case bank, documentation) and where documentation sits in the memory architecture (procedural door after the 1st failure)
- [ ] 1.4 Write the framework's tool-layer map (which tools the Documentation Agent uses for Build/Retrieve/Update)

## 2. MemP knowledge base and mental model

- [ ] 2.1 Gather MemP source material (paper arXiv 2508.06433, code/repo, related procedural-memory research) into a knowledge base under the documentation intent
- [ ] 2.2 Run the Mental Model Agent on the MemP knowledge base to build the MemP mental model (Source Map, Extraction Log, Cue/Strategy Model, Decision Model, Judgment Criteria Model, Mental Model, Build Report) under `mental-models/memp/` (subject slug `memp`, decided 2026-09-25)
- [ ] 2.3 Verify the MemP mental model passed the three-judge gates (traceability, cognitive-content, domain-relevance) and record it in the Build Report

## 3. Documentation Agent (global engine)

- [ ] 3.1 Write the global Documentation Agent definition at `~/.config/opencode/agent/documentation-agent.md` (mode: all: sub-agent + primary; per-workspace data; never writes without declared scope; proposes updates for sign-off; built on the framework; **routes every judgment to the Decision agent, which consults the mental model — the agent never reads its own model**)
- [ ] 3.2 Set the agent's permission block (read/glob/grep/list allow; write/edit allow within declared scope only — the per-workspace data folder `<workspace>/documentation/`, formulated as `**/documentation/**` after the catch-all deny per TASK-004's fixed pattern; task allow for judges; no webfetch/websearch unless needed)
- [ ] 3.3 Establish the mirror discipline: project copy in agentic-frameworks `.opencode/agent/` byte-identical with the global file

## 4. Operational checks (no content written)

- [ ] 4.1 Verify the Documentation Agent loads and reports its scope without writing any content
- [ ] 4.2 Verify the framework's index exists (problemt → where to look) without holding full documentation in context
- [ ] 4.3 Confirm no documentation content was written by this change — content is deferred to the Documentation Agent's later operational tasks

## 5. Validation

- [ ] 5.1 Validate the change: `openspec validate --change documentation-framework-memp` passes
- [ ] 5.2 Validate the whole overseer: `openspec validate --all` passes