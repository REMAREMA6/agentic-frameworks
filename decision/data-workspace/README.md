# The Decision agent's data workspace — `decisions/`

**This folder is empty on purpose, and it should stay empty in the kit.**

The Decision agent's one writable path is `decisions/`. That is where the decision it hands back
gets recorded, so it can be reviewed and compared later.

- **In this kit**, it is the shape, not the content. No decisions ship here.
- **In a real project**, `dcon init <path>` creates an empty `decisions/` at the project root.

The Decision agent writes nothing anywhere else. Its edit and write permission is
`**/decisions/**` and nothing beyond it.

## Why this folder carries a README

An empty directory cannot be committed to git — it simply disappears. This file is what keeps
`data-workspace/` present in the repository. Every other kit in this repo does the same thing.