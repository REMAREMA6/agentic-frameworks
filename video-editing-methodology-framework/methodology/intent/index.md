# intent/ — the brain

This folder is the **intent layer** of the framework: the brain the agent navigates.

It has three parts, all housed here inside the framework:

- **`knowledge-base/`** — the source materials, kept **as-is** (verbatim/faithful,
  attributed, never rewritten).
- **`ontology/`** — the map of that knowledge (concepts, relations, hierarchy),
  **derived** from the knowledge-base materials and produced by the user's
  ontology/orchestrator agent on hand-off.
- **`mental-model/`** — how an expert reasons on the map (priorities, trade-offs),
  **derived** from the knowledge-base materials and produced by the user's mental
  model agent on hand-off.

An agent navigates the brain **mental model → ontology → knowledge base** — it reasons
with the mental model, locates the relevant knowledge with the ontology, and opens the
specific knowledge-base material only when detail is needed. It does not read every page.

The **knowledge base** is populated by TASK-002: the source materials are captured
**as-is** (downloaded, verbatim/faithful, attributed, never rewritten) under
`knowledge-base/`. The **ontology** and **mental model** remain empty stubs in
`ontology/` and `mental-model/`, derived from the knowledge-base materials and awaiting
their tasks (TASK-003, TASK-004). To source a judgment, an agent opens the relevant
knowledge-base material it points to.
