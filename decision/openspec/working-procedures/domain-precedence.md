# Working procedure — domain-specific precedence

## What this is

The framework brain
(`methodology/intent/` — mental model → ontology → knowledge base) is the
"generating technique" view of editing. The framework declares it like any
workspace: its own `.opencode/domain-brain.json` points at `methodology/intent/`
with the same universal three-part format. A workspace the agent works in (a
consumer project) may have its **own** intent layer — its own domain brain. This
procedure says how the two layers relate and how the agent works with both.

## The precedence rule

The current workspace's declared domain brain has **higher specificity** than
the framework brain.

- **On conflict, the domain rule wins** — and the decision document says so
  explicitly: "Domain rule X wins over framework pattern Y because the domain
  is specific to this workspace."
- **When both say the same, consult both and execute** — cite both in the
  decision document and proceed.
- The framework brain is **not** thrown away in a workspace that declares a
  domain brain: it fills the gaps the domain does not cover.

## The universal brain format

A brain is the same three-part shape everywhere — a workspace's declared domain
brain and the framework's own brain alike. A workspace may declare a **subset**
of the three parts (e.g. only a knowledge base; the framework fills the mental
model and ontology gaps):

1. **Mental model** — how an expert reasons in this workspace: priorities,
   trade-offs, when technique X beats Y.
2. **Ontology** — the map of this workspace's knowledge: concepts, relations,
   hierarchy.
3. **Knowledge base** — this workspace's source materials.

## Discovery: T0 scout + declaration

A workspace declares its brain in a small JSON file at its own root,
`.opencode/domain-brain.json`, whose paths are **relative to that workspace**:

```json
{
  "mental_model": ["<relative path to the domain mental model dir>"],
  "ontology": ["<relative path to the domain ontology dir>"],
  "knowledge_base": ["<relative path to the domain knowledge base dir>"]
}
```

Only the parts the workspace declares appear as keys — a subset is fine. On
entering a workspace, the video editing agent runs the **T0 scout**:

1. It spawns the **decision sub-agent** with a scout dispatch naming the
   workspace. The decider searches the workspace — in any folder — for brain
   material (one or more of the three parts, no fixed location or name).
2. If brain material is found, the decider returns the **declaration data**:
   each found part named with its path **relative to the workspace root**, plus
   the exact `.opencode/domain-brain.json` content to write. The acting agent
   writes it verbatim before proceeding. The declaration file itself is always
   readable/writable by the acting agent — it is the block's configuration,
   not brain content.
3. If the decider reports **"no brain found"**, the acting agent writes nothing
   and proceeds: the workspace gets no declaration, and craft questions for it
   are answered from the framework brain through the decider (unchanged
   behavior).

The declaration is dynamic, never hardcoded: the decision gate reads it from the
workspace root and blocks reads/writes into the declared paths in every phase;
the decision sub-agent navigates it first. Each workspace owns its declaration.
The framework never knows any workspace's name; any workspace can declare its
own brain.

## Never hardcode

A workspace's intent layer must **never** be hardcoded into the framework. The
agent will work in different workspaces; baking in one workspace's paths would
lock the agent to that workspace forever. The framework itself declares its own
brain through the same mechanism — `.opencode/domain-brain.json` in the
framework root pointing at `methodology/intent/` — so the block treats the
framework brain exactly as it treats any workspace's brain. A workspace's brain
is **discovered from the workspace itself** — declared by that workspace, for
any workspace. No concrete workspace name or path appears in the framework's
agent files, skill, working procedure, or plugin, except as a read-only source
in proof reports.

## What the record must say

The decision document carries the domain elements consulted (named + cited), so
the acting agent can put them into the declaration's `informed_by`. When the
domain won a conflict, the record says so explicitly:

- "Domain consulted: …"
- "Domain rule X wins over framework pattern Y because …" (when the domain has
  a rule the framework lacks or opposes)
- Both cited, no conflict (when the domain and the framework agree)

## Where each brain layer sits

| Layer | What it is | When it governs |
|---|---|---|
| Domain brain (workspace-declared) | the workspace's mental model, ontology, knowledge base — specific to its content | anything the domain covers (authority) |
| Framework brain (`methodology/intent/`) | the generic generating-technique mental model, ontology, knowledge base | gaps the domain does not cover |

## Related

- The decision sub-agent navigates the declared domain brain first, then the
  framework brain — see `.opencode/agent/decision-subagent.md`.
- The declared brain is consulted through the decision sub-agent only; the
  declared scope's `informed_by` entries are recorded in the declaration and
  verified by the judges after the work — see the decision-gate plugin.
- The acting agent checks whether the current workspace declares a domain brain
  before declaring — see `.opencode/agent/video-editing-agent.md`.
- The working agent's skill covers the T0 scout flow and the delegate protocol —
  see `.opencode/skills/video-editing/SKILL.md`.