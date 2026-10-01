# ontology/openspec/ — the Ontology Manager's own register

The governing mechanics of the **Ontology Manager**, written as specifications.

The Ontology Manager is a **standalone agent**. Everything that governs it lives in this
folder and in `ontology/live-global/mental-model/ontology/`. It borrows nothing from any
other agent's workspace.

> **Path corrected 2026-10-01.** This line said `ontology/mental-models/ontology-manager/`.
> The model now lives at `ontology/live-global/mental-model/ontology/` — the kit keeps one
> plainly-named visible copy, per plan v10. Same 568 files; the old folder was a
> byte-identical duplicate and was removed.

## Layout

```
ontology/openspec/
├── config.yaml                                              # schema + context
├── README.md                                                # this file
└── specs/
    └── agent/
        ├── ontology-manager/spec.md                         # the agent itself
        └── the-ontology/spec.md                            # what it keeps
```

## What it owns

| Owned | Where |
|---|---|
| The concepts — what exists | `ontology/ontology.yaml` — **deleted 2026-10-01**; see below |
| The permanent rules — never changed | `ontology/permanent-rules.md` — **deleted 2026-10-01**; see below |
| The source material it learned from | `ontology/intent/knowledge-base/` |
| Its own mental model — **which it never reads** | `ontology/live-global/mental-model/ontology/` — **moved 2026-10-01** |

**It writes nothing anywhere else.** That boundary is the spec, not a preference.

**On the two deleted paths (2026-10-01).** `ontology.yaml` and `permanent-rules.md` were
removed by owner decision under TASK-020: the v9 design has no register and no permanent
rules file. The concepts, relations, and constraints are written into the project's empty
`ontology/` data workspace as real work arrives; the rules that must never change are stated
in the specs, not kept in a file of their own. `bin/om.mjs` records that no code path writes
either name. What was decided here still stands — only the pointers were corrected.

## The ownership rule

> **An agent owns its mental model and is not allowed to read it. The Decision
> sub-agent reads mental models on the agents' behalf, thinks against them, and hands
> the decision back.**

So `ontology/live-global/mental-model/ontology/` belongs to the Ontology Manager, and the
Ontology Manager never opens it. This is not a special case — it is the same rule every
agent follows.

## The boundary that matters most

**The ontology holds concepts, the relations between them, and the constraints on those
relations.** MOBMAS §6.2.4.2 gives the Ontology Model exactly those three, and a map with
no boundaries is not a map. A concept may point at another concept, and a constraint on a
concept is a real part of the record — neither is a fault.

Two things stay out. **A rule about how the system behaves** is procedure, and procedure
is a skill. And **a link between agents** never goes in, because an agent's identity file
names no other agent and the ontology is not a way around that.

This is the same principle the rest of the system is built on, and it is easy to state
badly: relationships between *agents* live in skills, never in the thing itself. That is a
rule about agent identity. It was once misread as a rule about the ontology's content, and
it is not one. The Ontology Manager is the place that misreading does the most damage,
because an ontology is exactly the kind of thing where a relation looks like it belongs.
It does belong.

## Relationship to the other registers

`agentic-frameworks/openspec/` is the **overseer** and holds the rules that govern every
framework here. This one records the Ontology Manager alone: the agent, and the ontology
it keeps.
