# The Decision agent's master copy — `live-global`

This folder is a plain copy of the three instruction files that make up the Decision
agent, exactly as they sit in the owner's live setup.

It is here so you can read what the agent actually says, without opening anything
under `~/.config`. Open `agent/decision-agent.md` first — it explains the agent, and
the two skills are just its detail sheets.

## Why there are three files and not four

- `agent/decision-agent.md`
- `skills/decision-brain-precedence/SKILL.md`
- `skills/decision-consultation/SKILL.md`

No framework, no mental model, no knowledge base. The Decision agent reads other
agents' frameworks; it owns none of its own. If a fourth file ever appears here, the
bake stops and says so.

## Where changes start

The owner's live setup is the source of truth. Change it there, then run
`dcon build` to bake it and update this folder to match. Do not edit the files here
first and copy backwards — that is how two truths start arguing.

## What is not here

- `.opencode/artifacts/` — deliberately gone. The Decision agent writes one thing:
  the decision it hands back. That lives in its own `decisions/` workspace. It never
  writes anywhere else.
- `commands/` — created empty by `dcon init` when a project is set up, but nothing is
  shipped in it.

## The one thing the agent can write

Exactly one path pattern is allowed:

```
**/decisions/**
```

Everything else is denied. The agent reads whatever it is given, reasons about it,
hands back a decision, and records that decision in its own `decisions/` folder. It
executes nothing and edits nothing else.