# The command layer

This directory is **empty on purpose**, and that is the correct state — not a missing one.

Plan v9 puts commands in the shape of every agent:

- v9:8 — "The instructions — the skills **and commands**."
- v9:18 — the engine "sets up the skills, commands, and mental model."
- v9:65 — "Skills and commands: linking is fine. This is where wiring between agents belongs."

The Ontology Manager has no commands yet. The layer is built and ships empty, exactly like the
`ontology/` data workspace: the shape is right before there is anything to put in it.

## This file exists only so git keeps the directory

Git cannot track an empty directory, so a clone would silently lose the layer and the workspace
would no longer match the v9 shape. This placeholder is the standard way round that. **It is not a
command** — it holds no instructions and is not loaded by anything.

## The shape, when a command is written

Borrowed from OpenSpec, which is where the idea comes from:

```
.opencode/commands/<name>.md
```

with `description` in the frontmatter and the instructions in the body. The live reference is
`~/.config/opencode/commands/` — six `opsx-*.md` files, at the same level as `agent/`, `skills/`,
and `mental-models/`.

The name should say what it does, not who calls it, for the same reason the skills do.

## What the engine does with this directory

| action | behaviour |
|---|---|
| `om init` | creates it, empty |
| `om update` | creates it if an older workspace is missing it; never touches its contents |
| cleanup | removes a file here **only** if it carries an om `generatedBy` stamp |

An un-stamped file in this directory belongs to you and is never removed, on either the force path
or the cleanup path.
