# The Domain-Relevance Judge's master copy — `live-global`

This folder is a plain copy of the two instruction files that make up the Domain-Relevance Judge,
exactly as they sit in the owner's live setup.

It is here so you can read what the judge actually says, without opening anything under
`~/.config`. Open `agent/judge-domain-relevance.md` first — it explains the judge, and the one
skill is just its detail sheet.

## Why there are two files and not three

- `agent/judge-domain-relevance.md`
- `skills/judge-domain-relevance-brain-precedence/SKILL.md`

No framework, no mental model, no knowledge base. The Judge reads material it is **handed**; it
owns none of its own. If a third file ever appears here, the bake stops and says so.

## The one question this judge asks

> **Is the work about the task it was supposed to be about?**

That is the whole job. It is **not** changed by this kit. The kit gives it an engine, a README and a
skill so it can be installed and run anywhere; the question and the PASS/FAIL answer are exactly what
they were before.

Two other judges exist and are separate agents with their own kits: one asks whether work traces back
to a specific line, the other whether the thinking behind it is real. This judge never takes those
questions, and never gives an overall rating or an opinion about how good the work was.

## "Domain" does not mean a subject

This is worth stating carefully, because the name suggests otherwise. **This judge knows no subject
matter at all.** No field, no craft, nothing. "Domain" here means **the task that was declared**
and nothing wider. It is handed a declaration and a record of the work, and asks whether the work
stays inside it.

## Where changes start

The owner's live setup is the source of truth. Change it there, then run `jdom build` to bake
it and update this folder to match. Do not edit the files here first and copy backwards — that is
how two truths start arguing.

## What is not here

- `.opencode/artifacts/` — deliberately gone. The Judge writes one thing: the verdict it hands
  back. That lives in its own `judge-domain-relevance/` workspace. It never writes anywhere else.
  **This judge's old verdict files still sitting in the old folder are historical records and are
  left untouched** — see `data-workspace/README.md`.
- `commands/` — created empty by `jdom init` when a project is set up, but nothing is shipped
  in it.
- `.mental-model/` — this agent owns no mental model, so nothing is written there, ever.

## The one thing the judge can write

Exactly one path pattern is allowed:

```
**/judge-domain-relevance/**
```

Both `edit` and `write` deny everything else. `task` denies everything too, so the judge cannot
spawn another agent. The judge reads whatever it needs to check the work, and records the verdict in
its own folder. Nothing else.

## One honest limit

`bash: allow` is still unrestricted, so the single write folder is a rule the tools enforce rather
than a wall. **All three judges carry this**, so changing it here alone would make them
inconsistent. It is recorded and left alone; tightening it is the owner's decision, for all three at
once.