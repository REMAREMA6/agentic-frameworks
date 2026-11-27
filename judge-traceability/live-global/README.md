# The Traceability Judge's master copy — `live-global`

This folder is a plain copy of the two instruction files that make up the Traceability Judge,
exactly as they sit in the owner's live setup.

It is here so you can read what the judge actually says, without opening anything under
`~/.config`. Open `agent/judge-traceability.md` first — it explains the judge, and the one
skill is just its detail sheet.

## Why there are two files and not three

- `agent/judge-traceability.md`
- `skills/judge-traceability-brain-precedence/SKILL.md`

No framework, no mental model, no knowledge base. The Judge reads a model it is **handed**; it
owns none of its own. If a third file ever appears here, the bake stops and says so.

## Where changes start

The owner's live setup is the source of truth. Change it there, then run `jtrace build` to bake
it and update this folder to match. Do not edit the files here first and copy backwards — that is
how two truths start arguing.

## What is not here

- `.opencode/artifacts/` — deliberately gone. The Judge writes one thing: the verdict it hands
  back. That lives in its own `judge-traceability/` workspace. It never writes anywhere else.
- `commands/` — created empty by `jtrace init` when a project is set up, but nothing is shipped
  in it.

## The one thing the judge can write

Exactly one path pattern is allowed:

```
**/judge-traceability/**
```

Both `edit` and `write` deny everything else. The judge reads whatever it needs to check the
work, and records the verdict in its own folder. Nothing else.