# The ontology — what the Ontology Manager keeps

## What it is

A formal record of the system's concepts: **what exists**, and how those concepts link to each
other.

## What it holds

`ontology/ontology.yaml` — the concepts, each with what it is and what must be true of
it, **and the links between them**. A concept is a thing the system recognises, described
once and in one place. **A concept may point at other concepts.** The ontology is a map, and
a map has connections — ruling 42, 2026-09-28.

> **This path no longer exists, deleted 2026-10-01.** Plan v9 removed the register: there is
> no `ontology.yaml`, no `specs/`, no `changes/`, and no `config.yaml`. The concepts, their
> links, and their constraints are written into the project's empty `ontology/` data
> workspace as real work arrives — the same three parts, the same map, in the agent's own
> folder instead of a register file. `bin/om.mjs` records that no code path writes this name.
> What is described here still stands; only the pointer changed.

## What it must never hold

- **Links between agents.** The ontology describes concepts, not agents. An agent's identity
  file names no other agent, so that each agent is standalone, and the ontology does not become
  a back door around that.
- **Rules about how the system acts.** Those are either permanent rules or skills, and both
  live elsewhere.

The test is simple: if it describes *what something is*, or how two things in the system's
vocabulary connect, it belongs here. If it describes *how the system behaves*, it does not.

## The permanent rules

`ontology/permanent-rules.md` — the part that never changes. Each rule is stated once and
is not restated anywhere else in the ontology.

A permanent rule is not edited. If one is found to be wrong, that is surfaced and
escalated as a finding. It is not corrected in place, because a rule that can be edited
is not permanent and nothing downstream can then rely on it.

> **This path no longer exists, deleted 2026-10-01.** The v9 design has no permanent rules
> file. The rule itself is unchanged and still holds: a rule that cannot be edited is not
> permanent, and finding one wrong is a thing to surface, not to correct in place. What
> changed is where such a rule lives — stated in the specs and in the skills, never in a
> register file of its own.

## How it stays correct

The Ontology Manager keeps it current through its four FIPA tasks. When the ontology
changes, holders of copies are informed — that is what makes "never stale" a property of
the record rather than an intention.

## Honesty about absence

Where the gathered sources do not carry enough to support a demand, the honest answer is
a **declared gap** — recorded as a real absence, with its status and who decided it.

**Inventing the missing content is worse than the absence.** It would place unsourced
cognition behind a check that never weighed it, and every later reader would have no way
to tell it apart from something that was actually earned.
