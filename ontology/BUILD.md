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

> **The payload is built, never stored.** `engine/lib/master.mjs` — the glued-together payload the
> runtime imports — is **not** kept in this kit. Step 5 below assembles it from the materials, fresh, at
> every build. Storing it would let it go stale the way the identity copy did, which is the failure this
> kit exists to end (owner's ruling 2026-11-01).

## How to build

1. Create the engine folder outside agentic-frameworks, named `ontology-manager` (the engine contract
   says where; it is never inside this repo).
2. **Bump the patch version in `package.json`** — every change gets its own version, so a pushed version
   says what did what. The version is the only place it is written; nothing below hardcodes a number.
2. Assemble `payload/agent/` with the identity file, copied from `live-global/agent/`.
3. Assemble `payload/skills/`, one directory per skill, copied from `live-global/skills/`.
4. Assemble `payload/mental-model/` from `live-global/mental-model/ontology/`.
5. Assemble the payload and copy the runtime — **both halves, or the engine will not load**:
   - copy `engine/bin/` into `bin/` — every file in it;
   - copy `engine/lib/` into `lib/` — every file in it, **`bake.mjs` as well as anything else that is
     there**;
   - assemble `lib/master.mjs` from the materials (this overwrites the copy where one exists): an ES
     module exporting `STAMPED` (the identity in full, every skill in full) and `MODEL` (each
     mental-model file as a `[relative-path, kind, content]` entry), with `generatedBy: "<version>"`
     in the identity's frontmatter.
   `bin/om.mjs` imports **both** `lib/master.mjs` and `lib/bake.mjs`. Shipping one without the other
   gives an installed engine that cannot start — this step was written the hard way, on 2026-11-02.
6. Copy this file in as `RECIPE.md`, unchanged.
7. Write `package.json` per the engine contract: scoped name `@lordwhitefire/ontology-manager`,
   `version` `1.0.0` (the local counter is deliberately overridden — say so in the README),
   `private: false`, `bin`, `main`, the `files` allowlist, `repository`, `license: UNLICENSED`.
8. Write `README.md`: what the agent is, its version, that 1.0.0 overrides the local counter, and that
   it was assembled by an agent following this recipe.
9. **Do not write `STAMP.json`.** The engine writes it when it installs.
10. Put **no credential anywhere** in the folder.

16. **Add the publish workflow.** Copy `.github/workflows/publish.yml` into the engine repo — the same
    file every engine carries: triggered on a `v*` tag or `workflow_dispatch`, `permissions: packages:
    write`, `setup-node` with `registry-url: https://npm.pkg.github.com`, and `npm publish` with
    `NODE_AUTH_TOKEN: ${{ secrets.GITHUB_TOKEN }}`. **Without it, pushing a tag publishes nothing** — that
    is how the second engine's `v1.0.0` reached GitHub unpublished. No token is ever created by hand.

## What must NOT go in

Evidence, PDFs, eval artefacts, run outputs, `.git`. The kit's other directories stay in the kit.

## How this is proved

- no step in this file names a location outside the kit itself (verified: no absolute path appears);
- this file contains no runnable code;
- reading this file on a fresh clone reproduces the same file list;
- the kit's hash before and after the build differs only by the three granted repairs.
