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
| identity | `live-global/agent/judge-cognitive-content.md` |
| the one skill | `live-global/skills/judge-cognitive-content-brain-precedence/` |
| the engine's own runtime | `engine/bin/jcog.mjs`, `engine/lib/bake.mjs` |
| the working notes | `README.md` |

**No mental model, and none is expected.** This agent carries none by design (`MODEL = []` is part of
its contract, documented in `lib/master.mjs`). Do not create one, and do not leave an empty
`payload/mental-model/` behind.

## How to build

1. Create the engine folder outside agentic-frameworks, named `judge-cognitive-content` (the engine contract says
   where; it is never inside this repo).
2. **Bump the patch version in `package.json`** — every change gets its own version. The version is the
   only place it is written; nothing below hardcodes a number.
3. Assemble `payload/agent/` with the identity file, copied from `live-global/agent/`.
4. Assemble `payload/skills/`, the one skill directory copied from `live-global/skills/`.
5. Copy the runtime: `engine/bin/jcog.mjs` → `bin/`, and `engine/lib/bake.mjs` → `lib/`. **Every file in
   both** — `bin/jcog.mjs` imports `../lib/master.mjs` **and** `../lib/bake.mjs`; shipping one without
   the other gives an installed engine that cannot start.
6. Assemble the payload into `lib/master.mjs`: an ES module exporting `STAMPED` with **named keys** —
   `IDENTITY` and `BRAIN_PRECEDENCE_SKILL` — and `MODEL` as an **empty array**. This engine's shape is
   keyed, not positional.
7. Stamp the payload with **the version held in `package.json`** in the identity's frontmatter as
   `metadata.generatedBy: "<version>"`. Never a version written by hand.
8. Add the install stamp: `init` writes `<workspace>/.opencode/.jcog-stamp.json` =
   `{{engine, version, installedAt}}`; `--version` prints the installed stamp beside the program
   version; `check` reports agreement or DRIFT. Written by the engine, never by hand.
9. Copy this file in as `RECIPE.md`, unchanged.
10. **Add the publish workflow** — `.github/workflows/publish.yml`, triggered on a `v*` tag or
    `workflow_dispatch`, with `permissions: packages: write` and
    `NODE_AUTH_TOKEN: ${{{{ secrets.GITHUB_TOKEN }}}}`. Without it a tag push publishes nothing.
11. **After pushing the tag, confirm a run appeared in the Actions tab before believing the package
    exists.** A tag that reaches GitHub proves nothing about the publish — the third agent's first tag
    published nothing until it was deleted and re-pushed.
12. Write `package.json`: `@lordwhitefire/judge-cognitive-content`, `private: false`, `bin` `jcog`, `main` `lib/master.mjs`,
    the `files` allowlist (`bin/`, `lib/`, `payload/`), `publishConfig.registry` = GitHub Packages,
    `repository`, `license: UNLICENSED`. The name matches the folder and the repo.
13. Write `README.md`: what the agent is, its version, that it carries no mental model by design, and
    that it was assembled by an agent following this recipe.
14. **Do not write any stamp by hand.**
15. Put **no credential anywhere** in the folder.

## What must NOT go in

Evidence, eval artefacts, run outputs, `.git`, a mental model this agent does not own, or anything that
is not identity, the one skill, or the engine's own runtime.

## How this is proved

- no step in this file names a location outside the kit itself (verified: no absolute path appears);
- this file contains no runnable code;
- reading this file on a fresh clone reproduces the same file list;
- the kit's hash before and after the build differs only by this file.
