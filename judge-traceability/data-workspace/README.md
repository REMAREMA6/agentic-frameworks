# The Traceability Judge's data workspace — `judge-traceability/`

**This folder is empty on purpose, and it should stay empty in the kit.**

The Traceability Judge's one writable path is `judge-traceability/`. That is where the verdict it
hands back gets recorded, so the caller can read it and so verdicts can be compared later.

- **In this kit**, it is the shape, not the content. No verdicts ship here.
- **In a real project**, `jtrace init <path>` creates an empty `judge-traceability/` at the project
  root.

The Judge writes nothing anywhere else. Its edit and write permission is
`**/judge-traceability/**` and nothing beyond it.

## Why this folder is named after the agent

Not after what lands in it. The folder is shared space, so the name has to be unique: when separate
agents share a folder name, nobody can tell later whose is whose. Three folders all called
`verdicts/` would leave nothing to tell them apart.

## Why this folder carries a README

An empty directory cannot be committed to git — it simply disappears. This file is what keeps
`data-workspace/` present in the repository. Every other kit in this repo does the same thing.