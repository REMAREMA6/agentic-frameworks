# BUILD — how to build this engine

For an agent to follow **by hand**. No function runs. Every path below is relative to this file's
folder, so this recipe works on a fresh clone of agentic-frameworks on any machine. If you find an
absolute path in this file, it is a bug — fix it, do not use it.

## What this kit is

A workspace of materials. It is never run. The engine is assembled from it, by an agent, following
this recipe.

## The materials, by name

| material | where it is |
|---|---|
| identity | `live-global/agent/ontology-manager.md` |
| the three skills | `live-global/skills/ontology-build-update/`, `…/ontology-decision-making/`, `…/ontology-validation/` |
| the mental model | `live-global/mental-model/ontology/` (walk it; every file ships) |
| the engine's own runtime | `engine/bin/` and `engine/lib/` — the code that makes the agent run |

| the data workspace | `data-workspace/` (kept, empty, as a shape) |
| the working notes | `README.md` |

> **Required material, currently missing from this kit.** `engine/bin/om.mjs` and `engine/lib/bake.mjs`
> are here and match the live engine. **`engine/lib/master.mjs` is not here** — it is the generated payload
> the runtime imports, and without it this kit is not self-contained, so step 5 cannot be followed as
> written. Adding a generated file to the kit is a change beyond the three granted repairs, so it is put
> to the owner, not improvised.

## How to build

1. Create the engine folder outside agentic-frameworks, named `ontology-manager` (the engine contract
   says where; it is never inside this repo).
2. Assemble `payload/agent/` with the identity file, copied from `live-global/agent/`.
3. Assemble `payload/skills/`, one directory per skill, copied from `live-global/skills/`.
4. Assemble `payload/mental-model/` from `live-global/mental-model/ontology/`.
5. Copy the engine's runtime from `engine/bin/` and `engine/lib/` into the engine's `bin/` and `lib/`.
6. Copy this file in as `RECIPE.md`, unchanged.
7. Write `package.json` per the engine contract: scoped name `@lordwhitefire/ontology-manager`,
   `version` `1.0.0` (the local counter is deliberately overridden — say so in the README),
   `private: false`, `bin`, `main`, the `files` allowlist, `repository`, `license: UNLICENSED`.
8. Write `README.md`: what the agent is, its version, that 1.0.0 overrides the local counter, and that
   it was assembled by an agent following this recipe.
9. **Do not write `STAMP.json`.** The engine writes it when it installs.
10. Put **no credential anywhere** in the folder.

## What must NOT go in

Evidence, PDFs, eval artefacts, run outputs, `.git`. The kit's other directories stay in the kit.

## How this is proved

- no step in this file names a location outside the kit itself (verified: no absolute path appears);
- this file contains no runnable code;
- reading this file on a fresh clone reproduces the same file list;
- the kit's hash before and after the build differs only by the three granted repairs.
