# The Cognitive-Content Judge's data workspace — `judge-cognitive-content/`

**This folder is empty on purpose, and it should stay empty in the kit.**

The Cognitive-Content Judge's one writable path is `judge-cognitive-content/`. That is where the
verdict it hands back gets recorded, so the caller can read it and so verdicts can be compared later.

- **In this kit**, it is the shape, not the content. No verdicts ship here.
- **In a real project**, `jcog init <path>` creates an empty `judge-cognitive-content/` at the project
  root.

The Judge writes nothing anywhere else. Its edit and write permission is
`**/judge-cognitive-content/**` and nothing beyond it.

## Why this folder is named after the agent

Not after what lands in it. The folder is shared space, so the name has to be unique: when separate
agents share a folder name, nobody can tell later whose is whose. Three folders all called
`verdicts/` would leave nothing to tell them apart.

## Why this folder carries a README

An empty directory cannot be committed to git — it simply disappears. This file is what keeps
`data-workspace/` present in the repository. Every other kit in this repo does the same thing.

## A note on old verdicts elsewhere in the repository

This judge used to write to `.opencode/artifacts/<check-id>/`. That habit is gone — see
`live-global/README.md`. **177 verdicts from earlier runs still sit in that old location**: 13 in
`.opencode/artifacts/` at the repository root, and 164 in the ontology kit's `gate-verdicts/`. They
are historical records written by this judge and by other judges, and **they are not this kit's to
move or delete.** A new verdict goes to `judge-cognitive-content/`; the old ones stay where they are.