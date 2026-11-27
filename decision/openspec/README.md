# decision/openspec/ — the Decision sub-agent's design register

The **design architecture** of the Decision sub-agent, written as specifications.

This folder is **design only**. It holds no framework, no mental model, and no
knowledge base, because the Decision sub-agent deliberately owns none. See
*Why this folder is empty of framework* below.

## The rule this folder exists to record

> **No agent consults its own framework directly. Only the Decision sub-agent
> consults frameworks / mental models — it checks the question against them and
> hands the decision over.**

Every agent in this workspace that faces a decision hands it to the Decision
sub-agent instead of opening its own framework. The agent that asks gets a decision
and the basis for it; it never reads the framework itself, and it never decides
from its own opinion.

The rule is stated here, in this folder's `README.md`, and in the change's
`proposal.md`.

## Layout

```
decision/openspec/
├── config.yaml                                        # schema + context
├── README.md                                          # this file — the rule
└── changes/
    └── generic-decision-consultant/
        ├── proposal.md                                # why: the rule, the decision
        ├── design.md                                  # how: consult, precedence, handover
        └── tasks.md                                   # what was built
```

## Why this folder is empty of framework

Every other agent in this workspace has a framework folder beside it:
`documentation/`, `ontology/`, `video-editing-methodology-framework/`. This one
does not, and that absence is the design.

If the Decision sub-agent owned a framework, it would be the one agent allowed to
read its own thinking, and the rule above would carry an exception in it. Its
authority is **borrowed, never owned** — it cites whose rule decided the matter,
because a decision that cites nobody is a guess with a confident tone.

So this folder holds only the design of the thing that consults. The frameworks it
consults live in their own folders, unchanged.

## Relationship to the other registers

`agentic-frameworks/openspec/` is the **overseer** and holds the changes that
built every framework in this workspace. This register is narrower: it describes
one sub-agent and the rule that governs how every other agent gets a decision.
