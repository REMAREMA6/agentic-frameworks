# Proposal — the generic Decision sub-agent

## The rule

> **No agent consults its own framework directly. Only the Decision sub-agent
> consults frameworks / mental models — it checks the question against them and
> hands the decision over.**

## Why

Agents in this workspace are paired with a framework: a mental model, an ontology,
a knowledge base, and a memory that knows what the work is. That pairing is the
point — the agent reasons the way an expert reasons rather than the way a prompt
says to.

It has a failure mode. An agent that can open its own framework will open it, and
what it finds there depends on the moment: a confident paragraph read in a hurry
beats a careful one, and nothing in the read tells the agent which it got. The
same agent, same framework, two different decisions, and no record of why they
differed.

Consultation that belongs to the doer is consultation that gets skipped when it is
awkward. A decision the agent does not want to make is a decision it will make
from its own opinion instead — and nothing downstream can tell the difference,
because the opinion arrives dressed as a conclusion.

So the reading moves out of the agent. The agent that must act stops being the
agent that reads, and a sub-agent that never acts does the reading. Three things
follow, and they are the whole proposal:

1. **Every agent hands its decisions over.** Not "may consult" — hands over. The
   acting agent never navigates its own framework; it spawns the Decision
   sub-agent, passes the whole package, and receives a decision with its basis.
2. **The Decision sub-agent decides nothing on its own authority.** It reports
   what the frameworks say. Its answer is always traceable to a named, located
   source, and where the sources are silent it says so instead of filling the gap.
3. **It has no framework of its own.** Deliberately. If the consultant owned one,
   it would be the single reader of its own thinking and the rule would have a
   hole in it exactly where it matters most. It borrows authority and cites whose
   it was.

## What changes

- `~/.config/opencode/agent/decision-subagent.md` becomes the **generic decision
  consultant for every agent**: `mode: all`, no field-specific wording, read-only
  except for its own decision artifact (`edit: deny` / `write: deny` with a single
  allow for `.opencode/artifacts/**`).
- `agentic-frameworks/decision/` is created — this register, design only. No
  framework, no mental model, no knowledge base goes in it.

## What does not change

- No existing framework folder. The documentation framework, the ontology, and the
  video editing methodology framework are untouched — the consultant reads them
  exactly as they are.
- No mental model is created, moved, or edited.
- No other agent's definition changes. They keep their frameworks; what changes is
  that they hand decisions over instead of reading.

## The cost, stated honestly

An agent can no longer decide quickly on its own. Every decision is now a
hand-over: a spawn, a package, a wait, a reply. That is a real latency on a real
path, paid for a decision that is traceable and reproducible. This proposal takes
that trade deliberately, because an untraceable decision costs more the first time
it is wrong and nobody can say why.
